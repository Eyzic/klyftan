"""Create a deduplicated public review issue; never edit company data."""
import hashlib
import json
import os
import pathlib
import re
import subprocess

ROOT = pathlib.Path(__file__).resolve().parent
TITLE = 'Veckans granskningsunderlag'
SCB_TITLE = 'SCB – företagskandidater'
MARKER = re.compile(r'<!-- klyftan:([a-f0-9]{24}) -->')
GROUPS = [('report_finding','Rapportfynd att verifiera'),('company_candidate','Företagskandidater från SCB'),('source_broken','Befintliga länkar som kan vara trasiga'),('source_moved','Befintliga länkar som har flyttats')]

def gh(*args, input=None):
    return subprocess.check_output(['gh',*args],input=input,text=True)

def identifier(event):
    if event['kind']=='company_candidate':
        return hashlib.sha256(('company_candidate:'+event['orgnr']).encode()).hexdigest()[:24]
    if event['kind']=='report_finding' and event.get('period_hint'):
        return hashlib.sha256(json.dumps(['report_finding',event['company'],event['period_hint']],ensure_ascii=False).encode()).hexdigest()[:24]
    fields = [event['kind'],event.get('company') or event.get('companies'),event['url'],event.get('resolved') if event['kind']=='source_moved' else None]
    return hashlib.sha256(json.dumps(fields,ensure_ascii=False,sort_keys=True).encode()).hexdigest()[:24]

def safe(value):
    return re.sub(r'[\r\n<>\[\]@\x00-\x1f]',' ',str(value))[:250]

def link(url):
    if not isinstance(url,str) or not url.startswith('https://') or re.search(r'[\s<>\\]',url):
        return ''
    return f' <{url}>'

def eligible(event):
    return event['kind'] in ('report_finding','company_candidate') or (event['kind'] in ('source_broken','source_moved') and event.get('consecutive_failures',0)>=2)

def make_body(events, seen):
    unique = {}
    for e in events:
        if eligible(e):
            key = identifier(e)
            if key not in seen:
                unique[key] = e
    body = ['Granska endast nedanstående förslag. Inga publicerade uppgifter har ändrats. Markera varje punkt när du har godkänt en ändring eller avfärdat förslaget.','']
    count = 0
    for kind, title in GROUPS:
        batch = [(k,e) for k,e in unique.items() if e['kind']==kind][:12]
        if not batch:
            continue
        body += ['## '+title,'']
        instructions={'report_finding':'Öppna angivna PDF-sidor. Sökorden och talen är automatiska textträffar, inte verifierade kvoter. Kontrollera rätt rapportperiod, enhet, median, koncern och eventuell förklaring till utebliven uppgift.', 'company_candidate':'Kontrollera storlek, verksamhet och koncerntillhörighet. Hitta en offentlig årsredovisning innan ett nytt bolag läggs till.', 'source_broken':'Länken har svarat 404 eller 410 vid upprepade kontroller. Kontrollera i webbläsare; ersätt endast om den verkligen är trasig.', 'source_moved':'Länken har permanent omdirigerats vid upprepade kontroller. Kontrollera att den nya adressen innehåller samma underlag innan källan ändras.'}
        body += [instructions[kind],'']
        if kind=='company_candidate':
            body += ['Källa: SCB, egen bearbetning. Storleksklasser är inte exakta årsredovisningsvärden. Kontrollera koncern och eventuell befintlig post. Reklamspärrar: post, telefon, e-post (SCB:s koder).','']
        for k,e in batch:
            name = safe(e.get('company') or ', '.join(e.get('companies',[])))
            if kind=='company_candidate':
                flags=e['advertising_restrictions']
                name+=f" · org.nr {safe(e['orgnr'])} · SNI {safe(', '.join(e['sni']))} · anställdklass {e['employee_class']} · omsättningsklass {safe(e['turnover_class'] if e['turnover_class'] is not None else 'ej kontrollerad')} ({safe(e['turnover_year'] or 'år saknas')}) · reklamspärr {flags['reklamsparrtyp']}/{flags['telefonsparrtyp']}/{flags['epostsparrtyp']}"
            if kind=='report_finding' and e.get('period_hint'):
                name+=f" · möjlig rapportperiod {e['period_hint']}"
            body.append(f"- [ ] {name}{link(e['url'])} <!-- klyftan:{k} -->")
            if kind=='report_finding':
                for p in e['pages']:
                    page=p['page']
                    terms=safe(', '.join(p['terms']))
                    numbers=safe(', '.join(p['nearby_numbers'])) or 'inga säkra talträffar'
                    hint=' · möjlig utebliven uppgift' if p['possible_omission'] else ''
                    body.append(f"  - PDF-sida {page}: {terms}{hint}. Närliggande tal (ej tolkade): {numbers}."+link(e['url'].split('#')[0]+f'#page={page}'))
            if kind=='source_moved':
                body.append('  - Ny adress:'+link(e['resolved']))
            if kind=='source_broken':
                body.append(f"  - HTTP {e.get('http_status')}; {e['consecutive_failures']} kontroller.")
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
            if issue.get('user',{}).get('login')=='github-actions[bot]' and issue.get('title','').startswith((TITLE,SCB_TITLE)):
                seen.update(MARKER.findall(issue.get('body') or ''))
    body = make_body(events,seen)
    if not body:
        print('No new review leads.')
        return
    title=SCB_TITLE if os.getenv('KLYFTAN_REVIEW_TITLE')==SCB_TITLE else TITLE
    run=os.getenv('KLYFTAN_SCAN_RUN','')
    if title==SCB_TITLE and run.isdigit():
        total=sum(e['kind']=='company_candidate' for e in events)
        body+=f'\n\nUrvalet ovan visar högst 12 nya kandidater. Hela det filtrerade underlaget ({total} kandidater, inklusive tidigare granskade) finns som artefakten `companies-queue` i [körningen](https://github.com/{repo}/actions/runs/{run}) i upp till 90 dagar. Inga rådata eller kontaktuppgifter ingår.'
    print(gh('issue','create','--repo',repo,'--title',title,'--assignee','Eyzic','--body-file','-',input=body))

if __name__ == '__main__':
    main()
