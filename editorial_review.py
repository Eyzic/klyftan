"""Create a deduplicated public review issue; never edit company data."""
import hashlib
import json
import os
import pathlib
import re
import subprocess

ROOT = pathlib.Path(__file__).resolve().parent
TITLE = 'Veckans granskningsunderlag'
MARKER = re.compile(r'<!-- klyftan:([a-f0-9]{24}) -->')
GROUPS = [('report_candidate','Rapportlänkar att granska'),('company_candidate','Företagskandidater från SCB'),('changed','Ändrade rapportfiler'),('fetch_failed','Källor som inte kunde nås')]

def gh(*args, input=None):
    return subprocess.check_output(['gh',*args],input=input,text=True)

def identifier(event):
    if event['kind']=='company_candidate':
        return hashlib.sha256(('company_candidate:'+event['orgnr']).encode()).hexdigest()[:24]
    fields = [event['kind'],event.get('company') or event.get('companies'),event['url'],event.get('sha256') if event['kind']=='changed' else None]
    return hashlib.sha256(json.dumps(fields,ensure_ascii=False,sort_keys=True).encode()).hexdigest()[:24]

def safe(value):
    return re.sub(r'[\r\n<>\[\]@\x00-\x1f]',' ',str(value))[:250]

def link(url):
    if not isinstance(url,str) or not url.startswith('https://') or re.search(r'[\s<>\\]',url):
        return ''
    return f' <{url}>'

def eligible(event):
    return event['kind'] in ('report_candidate','company_candidate','fetch_failed') or (event['kind']=='changed' and '.pdf' in event['url'].lower())

def make_body(events, seen):
    unique = {}
    for e in events:
        if eligible(e):
            key = identifier(e)
            if key not in seen:
                unique[key] = e
    body = ['Automatiska granskningsförslag. Inga kvoter eller företag har ändrats. En rapportlänk kan avse ett äldre eller redan känt dokument; kontrollera originalkälla, period och omfattning. Ett hämtningsfel behöver inte betyda att länken är trasig.','']
    count = 0
    for kind, title in GROUPS:
        batch = [(k,e) for k,e in unique.items() if e['kind']==kind][:12]
        if not batch:
            continue
        body += ['## '+title,'']
        if kind=='company_candidate':
            body += ['Källa: SCB, egen bearbetning. Storleksklasser är inte exakta årsredovisningsvärden. Kontrollera koncern och eventuell befintlig post. Reklamspärrar: post, telefon, e-post (SCB:s koder).','']
        for k,e in batch:
            name = safe(e.get('company') or ', '.join(e.get('companies',[])))
            if kind=='company_candidate':
                flags=e['advertising_restrictions']
                name+=f" · org.nr {safe(e['orgnr'])} · SNI {safe(', '.join(e['sni']))} · anställdklass {e['employee_class']} · omsättningsklass {e['turnover_class']} ({safe(e['turnover_year'] or 'år saknas')}) · reklamspärr {flags['reklamsparrtyp']}/{flags['telefonsparrtyp']}/{flags['epostsparrtyp']}"
            body.append(f"- [ ] {name}{link(e['url'])} <!-- klyftan:{k} -->")
            count += 1
        body.append('')
    if not count:
        return ''
    body += ['Markera granskade uppgifter och stäng ärendet när det är klart. Ingen automatisk publicering.']
    return '\n'.join(body)

def main():
    repo = os.environ['GITHUB_REPOSITORY']
    events = []
    for path in sorted((ROOT/'queues').glob('**/*-queue.json')):
        events.extend(json.loads(path.read_text()).get('events',[]))
    prior = json.loads(gh('api','--paginate','--slurp',f'repos/{repo}/issues?state=all&per_page=100'))
    seen = set()
    for page in prior:
        for issue in page:
            if issue.get('user',{}).get('login')=='github-actions[bot]' and issue.get('title','').startswith(TITLE):
                seen.update(MARKER.findall(issue.get('body') or ''))
    body = make_body(events,seen)
    if not body:
        print('No new review leads.')
        return
    print(gh('issue','create','--repo',repo,'--title',TITLE,'--assignee','Eyzic','--body-file','-',input=body))

if __name__ == '__main__':
    main()
