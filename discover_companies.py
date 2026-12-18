"""SCB company discovery. Fail closed if official schema cannot provide narrow filters."""
import datetime
import json
import os
import pathlib
import re
import time
import unicodedata
import urllib.error
import urllib.parse
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent
ORIGIN = 'https://apiafr.scb.se'
SOURCE = 'https://www.scb.se/foretagsregistret'
LIMIT = 1000
MAX_PAGES = 80
MAX_BYTES = 16 * 1024 * 1024

class SafeError(Exception):
    pass

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None

def request(path, key=None):
    if not path.startswith('/') or path.startswith('//') or '\\' in path:
        raise SafeError('Invalid SCB path.')
    headers={'Accept':'application/json, text/html','User-Agent':'Klyftan/1.0 editorial company discovery'}
    if key:
        headers['X-API-Key']=key
    req=urllib.request.Request(ORIGIN+path,headers=headers)
    try:
        with urllib.request.build_opener(NoRedirect()).open(req,timeout=30) as res:
            raw=res.read(MAX_BYTES+1)
        if len(raw)>MAX_BYTES:
            raise SafeError('SCB response exceeded size limit.')
        return raw.decode('utf-8-sig')
    except urllib.error.HTTPError as e:
        raise SafeError(f'SCB returned HTTP {e.code}.') from None
    except (OSError, UnicodeError):
        raise SafeError('SCB connection or decoding failed.') from None

def load_spec():
    candidates=['/swagger/v1/swagger.json','/openapi/v1.json','/scalar/v1/openapi.json']
    try:
        html=request('/scalar/')
        # Read only same-origin JSON spec paths, never follow arbitrary URLs.
        for value in re.findall(r'["\x27]((?:https://apiafr\.scb\.se)?/[^"\x27\s<>]*\.json)["\x27]',html):
            url=urllib.parse.urlsplit(value)
            if not url.netloc or url.netloc=='apiafr.scb.se':
                candidates.insert(0,url.path)
    except SafeError:
        pass
    for path in dict.fromkeys(candidates):
        try:
            spec=json.loads(request(path))
            if isinstance(spec,dict) and 'openapi' in spec and isinstance(spec.get('paths'),dict):
                return spec
        except (SafeError,ValueError):
            continue
    raise SafeError('SCB OpenAPI JSON could not be read. Export the specification from Scalar for inspection.')

def resolve(spec,obj):
    if '$ref' not in obj:
        return obj
    ref=obj['$ref']
    if not ref.startswith('#/'):
        raise SafeError('External schema references are not allowed.')
    item=spec
    for part in ref[2:].split('/'):
        item=item[part.replace('~1','/').replace('~0','~')]
    return item

def compact(value):
    return ''.join(c for c in unicodedata.normalize('NFKD',str(value).lower()) if c.isascii() and c.isalnum())

def param_kind(name):
    name=compact(name)
    if name in ('jurform','jurformkod','juridiskform','juridiskformkod','juridiskformkoder','jurformkoder'):
        return 'legal'
    if name in ('naringsgren','naringsgrenskod','naringsgrenkod','naringsgrenskoder','sni','snikod','snikoder'):
        return 'industry'
    if name in ('ftgstat','foretagsstatus','foretagsstatuskod','ftgstatkod'):
        return 'active'
    return ''

def versioned(path):
    return re.sub(r'^/v\{v\}(?=/)', '/v1', path, flags=re.I)

def legal_routes(spec):
    return [(path,item) for path,item in spec['paths'].items() if versioned(path).lower().startswith('/v1/juridiskaenheter') and isinstance(item.get('get'),dict)]

def describe_legal_routes(spec):
    result=[]
    for path,item in legal_routes(spec):
        params=[resolve(spec,p) for p in item.get('parameters',[])+item['get'].get('parameters',[])]
        line={'path':path,'parameters':[{'name':p.get('name'),'in':p.get('in'),'required':p.get('required',False),'schema':p.get('schema',{})} for p in params]}
        result.append(line)
    return result

def routes(spec):
    choices=[]
    for original,item in legal_routes(spec):
        path=versioned(original)
        if not path.lower().endswith('/full'):
            continue
        op=item['get']
        params=[resolve(spec,p) for p in item.get('parameters',[])+op.get('parameters',[])]
        fields={}
        unsupported=False
        for p in params:
            name=p.get('name','')
            kind=param_kind(name)
            if name.lower()=='v' and p.get('in')=='path' and path!=original:
                continue
            if kind and p.get('in') in ('path','query'):
                fields[kind]=p
            elif p.get('in')=='path' or (p.get('required') and p.get('in')=='query' and name.lower() not in ('limit','cursorid')):
                unsupported=True
        if not unsupported and 'legal' in fields and 'industry' in fields:
            choices.append((path,fields,params))
    return sorted(choices,key=lambda r:('active' not in r[1],len(r[0])))

def query_for(spec):
    options=routes(spec)
    if not options:
        # Metadata only, no response rows and no credentials in diagnostic.
        print('Documented legal-entity routes and parameters (public OpenAPI metadata only):')
        print(json.dumps(describe_legal_routes(spec),ensure_ascii=False,indent=2))
        raise SafeError('No documented full-list route supports both legal form and industry filters; no company request was made.')
    path,fields,params=options[0]
    values={'legal':'49','industry':'47','active':'1'}
    query={}
    for kind,p in fields.items():
        name=p['name']; schema=resolve(spec,p.get('schema',{}))
        value=values[kind]
        if schema.get('minLength',0)>len(value) or (schema.get('pattern') and not re.search(schema['pattern'],value)):
            raise SafeError('SCB requires a more specific filter code; inspect the official schema before querying.')
        if p['in']=='path':
            path=path.replace('{'+name+'}',urllib.parse.quote(value,safe=''))
        else:
            query[name]=value
    if '{' in path or '}' in path:
        raise SafeError('Unresolved SCB path parameter.')
    names={p['name'].lower():p['name'] for p in params if p.get('in')=='query'}
    if not {'limit','cursorid'} <= names.keys():
        raise SafeError('SCB pagination parameters not verified.')
    query[names['limit']]=str(LIMIT)
    return path,query,names['cursorid']

def norm(name):
    value=re.sub(r'\s*\(?publ\)?\s*$','',str(name).casefold()).strip()
    value=re.sub(r'\s+(?:ab|aktiebolag|group|gruppen)$','',value).strip()
    return re.sub(r'\W+',' ',value).strip()

def integer(row,key):
    try:
        return int(row.get(key,-1))
    except (TypeError,ValueError):
        return -1

def screen(raw,known):
    row={k.lower():v for k,v in raw.items()}
    org=str(row.get('orgnr','')).replace('-','')
    pe=str(row.get('peorgnr',''))
    # Legal entities only. Reject any response row that violates the legal-form filter.
    if integer(row,'jurform')!=49 or not re.fullmatch(r'55\d{8}',org) or pe!='16'+org:
        return None
    if integer(row,'ftgstat')!=1:
        return None
    industries=row.get('naringsgrenar') or [row.get('primarnaringsgren')]
    if not isinstance(industries,list):
        return None
    sni=sorted({str(i.get('naringsgren','')) for i in industries if isinstance(i,dict) and re.fullmatch(r'47\d{3}',str(i.get('naringsgren','')))})
    if not sni:
        return None
    employee,turnover=integer(row,'anstkl'),integer(row,'omskl')
    if not (6<=employee<=16 or 8<=turnover<=12):
        return None
    name=str(row.get('namn','')).strip()
    if not name or norm(name) in known:
        return None
    flags={k:integer(row,k) for k in ('reklamsparrtyp','telefonsparrtyp','epostsparrtyp')}
    if any(v<0 for v in flags.values()):
        return None
    year=integer(row,'omsar')
    return {'kind':'company_candidate','company':name,'orgnr':org,'sni':sni,'employee_class':employee,'turnover_class':turnover,'turnover_year':year if 1900<=year<=datetime.date.today().year else None,'advertising_restrictions':flags,'url':SOURCE}

def collect(spec,key,known,getter=request,pause=1):
    path,query,cursor_key=query_for(spec)
    results,seen={},set()
    for _ in range(MAX_PAGES):
        doc=json.loads(getter(path+'?'+urllib.parse.urlencode(query),key))
        if not isinstance(doc,dict) or not isinstance(doc.get('pagination'),dict):
            raise SafeError('Unexpected response envelope. No raw response saved.')
        lists=[v for v in doc.values() if isinstance(v,list)]
        if len(lists)!=1:
            raise SafeError('Unexpected result list. No raw response saved.')
        for raw in lists[0]:
            if not isinstance(raw,dict):
                raise SafeError('Unexpected record format.')
            if integer({k.lower():v for k,v in raw.items()},'jurform')!=49:
                raise SafeError('Legal-form filter not enforced. Stopping without publishing any rows.')
            candidate=screen(raw,known)
            if candidate:
                results[candidate['orgnr']]=candidate
        pag=doc['pagination']
        if pag.get('hasMore') is False:
            return sorted(results.values(),key=lambda x:(-x['turnover_class'],-x['employee_class'],x['company']))
        cursor=pag.get('nextCursorId')
        if not cursor or str(cursor) in seen:
            raise SafeError('Invalid SCB pagination.')
        seen.add(str(cursor))
        query[cursor_key]=str(cursor)
        if pause:
            time.sleep(pause)
    raise SafeError('SCB page limit reached; narrow the query.')

def main():
    key=os.environ.get('SCB_API_KEY')
    if not key:
        raise SafeError('SCB_API_KEY is missing.')
    known={norm(r[k]) for r in json.loads((ROOT/'sources.json').read_text()) for k in ('name','scope')}
    spec=load_spec()
    # The OpenAPI specification is public; make a copy for debugging independently of credentials.
    (ROOT/'scb-openapi.json').write_text(json.dumps(spec,ensure_ascii=False,indent=2)+'\n')
    events=collect(spec,key,known)
    out={'events':events,'note':'Källa: SCB, egen bearbetning. Kandidater; storleksklasser är inte verifierad nettoomsättning. Reklamspärrar bevaras. Inga kontaktuppgifter eller rådata sparas.'}
    (ROOT/'companies-queue.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
    print(f'{len(events)} candidate legal entities. No raw records or contact details saved.')

if __name__=='__main__':
    try:
        main()
    except SafeError as e:
        raise SystemExit(str(e)) from None
    except (ValueError,TypeError,KeyError,AttributeError):
        raise SystemExit('SCB schema or response did not match expectations. No raw response saved.') from None
