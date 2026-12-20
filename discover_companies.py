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

# SCB OpenAPI 3.0.4, v1: list filters are separate. Use partial size-class
# endpoints, not full records. Partial responses still contain addresses and
# identifiers, so scanning requires an approved processing environment.
def validate_contract(spec):
    for segment,param in [('anstalldaklass','anstKlKod'),('omsattningsklass','omsKlKod')]:
        path=f'/v{{v}}/juridiskaenheter/{segment}/{{{param}}}'
        operation=spec['paths'][path]['get']
        names={(x['name'],x['in']) for x in operation['parameters']}
        if not {('v','path'),(param,'path'),('limit','query'),('cursorId','query')}<=names:
            raise SafeError('SCB partial-list parameters changed.')
        response=operation['responses']['200']['content']['application/json']['schema']
        if response.get('$ref')!='#/components/schemas/jePartialDataCollectionResponseData':
            raise SafeError('SCB partial-list response changed.')
    schema=spec['components']['schemas']['jePartialData']['properties']
    required={'peOrgNr','orgNr','namn','primarNaringsgren','anstKl','ftgStat','jurform','reklamSparrTyp','telefonSparrTyp','epostSparrTyp'}
    if not required<=schema.keys():
        raise SafeError('SCB required partial fields changed.')

def norm(name):
    value=re.sub(r'\s*\(?publ\)?\s*$','',str(name).casefold()).strip()
    value=re.sub(r'\s+(?:ab|aktiebolag|group|gruppen)$','',value).strip()
    return re.sub(r'\W+',' ',value).strip()

def integer(row,key):
    try:
        return int(row.get(key,-1))
    except (TypeError,ValueError):
        return -1

def screen(raw,known,turnover=None):
    row={k.lower():v for k,v in raw.items()}
    # Discard natural persons before processing name, addresses or other fields.
    org=str(row.get('orgnr','')).replace('-','')
    pe=str(row.get('peorgnr',''))
    if integer(row,'jurform')!=49 or not re.fullmatch(r'55\d{8}',org) or pe!='16'+org:
        return None
    if integer(row,'ftgstat')!=1:
        return None
    industry=row.get('primarnaringsgren')
    if not isinstance(industry,dict):
        return None
    sni=str(industry.get('naringsgren',''))
    if not re.fullmatch(r'47\d{3}',sni):
        return None
    employee=integer(row,'anstkl')
    if not (6<=employee<=16 or turnover is not None and 8<=turnover<=12):
        return None
    name=str(row.get('namn','')).strip()
    if not name or norm(name) in known:
        return None
    flags={k:integer(row,k) for k in ('reklamsparrtyp','telefonsparrtyp','epostsparrtyp')}
    if any(v<0 for v in flags.values()):
        return None
    return {'kind':'company_candidate','company':name,'orgnr':org,'sni':[sni],
            'employee_class':employee,'turnover_class':turnover,'turnover_year':None,
            'advertising_restrictions':flags,'url':SOURCE}

def collect(spec,key,known,getter=request,pause=1):
    validate_contract(spec)
    result={}
    # Turnover route establishes the class; partial data does not contain omsKl/omsAr.
    # Run larger companies first. Never fetch the unfiltered registry or /full.
    groups=[('omsattningsklass',n) for n in range(12,7,-1)]+[('anstalldaklass',n) for n in range(16,5,-1)]
    for segment,code in groups:
        path=f'/v1/juridiskaenheter/{segment}/{code}'
        query={'limit':LIMIT}
        seen=set()
        for _ in range(MAX_PAGES):
            doc=json.loads(getter(path+'?'+urllib.parse.urlencode(query),key))
            if not isinstance(doc,dict) or not isinstance(doc.get('pagination'),dict) or not isinstance(doc.get('jes'),list):
                raise SafeError('Unexpected SCB list response; no raw response saved.')
            for raw in doc['jes']:
                if not isinstance(raw,dict):
                    raise SafeError('Unexpected SCB record.')
                candidate=screen(raw,known,code if segment=='omsattningsklass' else None)
                if candidate:
                    org=candidate['orgnr']
                    if org not in result or (candidate['turnover_class'] or 0)>(result[org]['turnover_class'] or 0):
                        result[org]=candidate
            pag=doc['pagination']
            if pause:
                time.sleep(pause)
            if pag.get('hasMore') is False:
                break
            cursor=pag.get('nextCursorId')
            if not isinstance(cursor,int) or cursor in seen:
                raise SafeError('Invalid SCB cursor.')
            seen.add(cursor)
            query['cursorId']=cursor
        else:
            raise SafeError('SCB page cap reached; no incomplete candidate list published.')
    return sorted(result.values(),key=lambda x:(-(x['turnover_class'] or 0),-x['employee_class'],x['company']))

def main():
    if os.getenv('GITHUB_ACTIONS')=='true':
        raise SafeError('SCB discovery must run in an approved private environment, not GitHub Actions.')
    key=os.environ.get('SCB_API_KEY')
    if not key:
        raise SafeError('SCB_API_KEY is missing.')
    spec=load_spec()
    validate_contract(spec)
    # A count has no personal records and tests actual authentication.
    response=json.loads(request('/v1/juridiskaenheter/juridiskform/49/count',key))
    if not isinstance(response,dict) or not isinstance(response.get('count'),int):
        raise SafeError('Unexpected SCB count response.')
    print('SCB authentication and count-only request succeeded.')
    if os.getenv('SCB_SCAN_APPROVED')!='true':
        print('Company scan disabled: approve the processing environment before retrieving mixed-entity partial records.')
        return
    time.sleep(1)
    known={norm(r[k]) for r in json.loads((ROOT/'sources.json').read_text()) for k in ('name','scope')}
    events=collect(spec,key,known)
    out={'events':events,'note':'Källa: SCB, egen bearbetning. Kandidater; storleksklasser är inte verifierad nettoomsättning. Reklamspärrar bevaras. Inga kontaktuppgifter eller rådata sparas.'}
    private=ROOT/'private'
    private.mkdir(mode=0o700,exist_ok=True)
    (private/'companies-queue.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
    print(f'{len(events)} candidate limited companies. No raw records or contact details saved.')

if __name__=='__main__':
    try:
        main()
    except SafeError as e:
        raise SystemExit(str(e)) from None
    except (ValueError,TypeError,KeyError,AttributeError):
        raise SystemExit('SCB schema or response did not match expectations. No raw response saved.') from None
