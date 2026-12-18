#!/usr/bin/env python3
"""Check existing public source URLs only; never compare document contents."""
import argparse, datetime, json, pathlib, time, urllib.request, urllib.parse, urllib.error
ROOT = pathlib.Path(__file__).resolve().parent

class Redirects(urllib.request.HTTPRedirectHandler):
    def __init__(self):
        self.permanent=False
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        if code in (301,308):
            self.permanent=True
        if urllib.parse.urlsplit(newurl).scheme!='https':
            raise ValueError('Non-HTTPS redirect')
        return super().redirect_request(req,fp,code,msg,headers,newurl)

def fetch(url):
    if urllib.parse.urlsplit(url).scheme!='https':
        raise ValueError('Only HTTPS public sources are supported')
    redirect=Redirects()
    opener=urllib.request.build_opener(redirect)
    req=urllib.request.Request(url,headers={'User-Agent':'Klyftan-Source-Check/2.0','Range':'bytes=0-1023'})
    try:
        with opener.open(req,timeout=18) as res:
            return res.status,res.geturl(),redirect.permanent
    except urllib.error.HTTPError as e:
        return e.code,e.geturl(),False

def check(records,state,getter=fetch,pause=.5):
    urls={}
    for row in records:
        for s in row['sources']:
            urls.setdefault(urllib.parse.urldefrag(s['url']).url,set()).add(row['name'])
    previous=state.get('link_checks',{})
    current={}
    events=[]
    for url,companies in sorted(urls.items()):
        try:
            status,resolved,permanent=getter(url)
            resolved=urllib.parse.urldefrag(resolved).url
            if status in (404,410):
                kind='source_broken'
            elif 200<=status<300 and permanent and url!=resolved:
                kind='source_moved'
            else:
                kind='ok' if 200<=status<300 else 'inconclusive'
        except Exception:
            status,resolved,kind=None,url,'inconclusive'
        old=previous.get(url,{})
        n=old.get('count',0)+1 if old.get('kind')==kind and old.get('resolved')==resolved else 1
        current[url]={'kind':kind,'resolved':resolved,'count':n}
        if kind!='ok':
            events.append({'kind':kind,'url':url,'resolved':resolved,'companies':sorted(companies),'http_status':status,'consecutive_failures':n})
        if pause:
            time.sleep(pause)
    state.clear()
    state['link_checks']=current
    return events

def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--state',type=pathlib.Path,default=ROOT/'monitor-state.json')
    ap.add_argument('--output',type=pathlib.Path,default=ROOT/'review-queue.json')
    args=ap.parse_args()
    state=json.loads(args.state.read_text()) if args.state.exists() else {}
    events=check(json.loads((ROOT/'sources.json').read_text()),state)
    result={'checked_at_utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'events':events,'note':'Only existing URLs. 404/410 and permanent redirects need repeated confirmation; other failures are inconclusive.'}
    for path,obj in [(args.state,state),(args.output,result)]:
        path.write_text(json.dumps(obj,ensure_ascii=False,indent=2)+'\n')
    print(f"Checked {len(state['link_checks'])} existing links; {len(events)} non-OK observations.")
if __name__=='__main__': main()
