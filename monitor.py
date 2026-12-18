#!/usr/bin/env python3
"""Public-source change detector; never changes ratings. Python standard library only."""
import argparse, datetime, hashlib, json, pathlib, time, urllib.request, urllib.parse
ROOT = pathlib.Path(__file__).resolve().parent
MAX_BYTES = 30 * 1024 * 1024

def fetch(url):
    url = urllib.parse.urldefrag(url).url
    if urllib.parse.urlsplit(url).scheme != 'https':
        raise ValueError('Only HTTPS public sources are supported')
    req = urllib.request.Request(url, headers={'User-Agent':'Klyftan-Public-Source-Monitor/0.1 (weekly; editorial review)'})
    with urllib.request.urlopen(req, timeout=30) as response:
        body = response.read(MAX_BYTES + 1)
        if len(body) > MAX_BYTES:
            raise ValueError('Document exceeds size limit; review manually')
        return hashlib.sha256(body).hexdigest(), response.geturl()

def check(records, state, getter=fetch, pause=1):
    urls = {}
    for r in records:
        for s in r['sources']:
            u = urllib.parse.urldefrag(s['url']).url
            urls.setdefault(u, set()).add(r['name'])
    events=[]
    failures=state.setdefault('__consecutive_failures__',{})
    for url, companies in sorted(urls.items()):
        try:
            digest, resolved = getter(url)
            failures.pop(url,None)
            before = state.get(url)
            if before != digest:
                events.append({'kind':'baseline' if before is None else 'changed', 'url':url,'resolved':resolved,'companies':sorted(companies),'previous_sha256':before,'sha256':digest})
                state[url]=digest
        except Exception as e:
            failures[url]=failures.get(url,0)+1
            events.append({'kind':'fetch_failed','url':url,'companies':sorted(companies),'error':str(e),'consecutive_failures':failures[url]})
        if pause: time.sleep(pause)
    return events

def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--state',type=pathlib.Path,default=ROOT/'monitor-state.json')
    ap.add_argument('--output',type=pathlib.Path,default=ROOT/'review-queue.json')
    args=ap.parse_args()
    records=json.loads((ROOT/'sources.json').read_text())
    state=json.loads(args.state.read_text()) if args.state.exists() else {}
    events=check(records,state)
    result={'checked_at_utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'events':events,'note':'Changes and fetch failures are review leads only; no rating has changed. A baseline is not verification. Content changes can be unrelated to pay.'}
    for path,obj in [(args.state,state),(args.output,result)]:
        path.parent.mkdir(parents=True,exist_ok=True)
        path.write_text(json.dumps(obj,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps(result,ensure_ascii=False,indent=2))

if __name__=='__main__': main()
