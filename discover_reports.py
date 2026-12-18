"""Discover report-link candidates on known issuer pages, without retaining documents."""
import datetime
import json
import pathlib
import re
import time
import urllib.parse
import urllib.request
from html.parser import HTMLParser

ROOT = pathlib.Path(__file__).resolve().parent
LIMIT = 2 * 1024 * 1024
REPORT = re.compile(r'annual[\s_-]*(?:and[\s_-]*sustainability[\s_-]*)?report|års[\s_-]*(?:och[\s_-]*hållbarhets[\s_-]*)?redovisning|ars[\s_-]*(?:och[\s_-]*hallbarhets[\s_-]*)?redovisning|sustainability[\s_-]*report|hållbarhetsredovisning|hallbarhetsredovisning', re.I)
YEAR = re.compile(r'(?<!\d)20\d{2}(?!\d)')
SEED = re.compile(r'archive|reports and presentations|official reports|financial reports|report.*publication|sustainability report', re.I)
DISTRIBUTORS = ('mfn.se', 'cision.com', 'nasdaq.com')

class Links(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.links, self.href, self.parts = [], None, []
    def handle_starttag(self, tag, attrs):
        if tag == 'a':
            self.href, self.parts = dict(attrs).get('href'), []
    def handle_data(self, data):
        if self.href:
            self.parts.append(data)
    def handle_endtag(self, tag):
        if tag == 'a' and self.href:
            self.links.append((self.href, ' '.join(self.parts)))
            self.href = None

def clean(url):
    try:
        p = urllib.parse.urlsplit(url)
        if p.scheme != 'https' or not p.hostname or p.username or p.password or p.port not in (443, None):
            return None
        if re.search(r'[\s<>\\]', url):
            return None
        return urllib.parse.urldefrag(url).url
    except ValueError:
        return None

def get(url):
    req = urllib.request.Request(url, headers={'User-Agent':'Klyftan-Public-Source-Monitor/1.1 (weekly; editorial review)'})
    with urllib.request.urlopen(req, timeout=12) as res:
        if 'html' not in res.headers.get('Content-Type','').lower():
            return '', res.geturl()
        raw = res.read(LIMIT+1)
        if len(raw) > LIMIT:
            raise ValueError('HTML exceeds size limit')
        return raw.decode(res.headers.get_content_charset() or 'utf-8', errors='replace'), res.geturl()

def allowed(url, base):
    host = urllib.parse.urlsplit(url).hostname
    home = urllib.parse.urlsplit(base).hostname or ''
    return host == home or any(host == h or host.endswith('.'+h) for h in DISTRIBUTORS)

def discover(records, getter=get, pause=.7, year=None, include_existing=False):
    year = year or datetime.date.today().year
    events, seen, pages, failures = [], set(), 0, 0
    for row in records:
        known = {clean(s['url']) for s in row['sources']}
        existing = [int(x) for x in YEAR.findall(row.get('year',''))]
        y = re.search(r'(20\d{2})/(\d{2})$',row.get('year',''))
        if y:
            existing.append(int(y[1][:2]+y[2]))
        status=row.get('status','reported' if existing else 'review')
        newer_only=status in ('reported','notMaterial','notDisclosed')
        threshold = max([year-1, *(x+1 for x in existing)]) if newer_only else max([year-1, *existing])
        company_years = set()
        if include_existing and not newer_only:
            for s in row['sources']:
                url=clean(s['url'])
                if not url or not urllib.parse.urlsplit(url).path.lower().endswith('.pdf') or not REPORT.search(s['label']):
                    continue
                years=[int(x) for x in YEAR.findall(s['label'])] or [int(x) for x in YEAR.findall(urllib.parse.urlsplit(url).path.rsplit('/',1)[-1])]
                hint=max(years) if years else (max(existing) if existing else None)
                if hint is not None and hint<threshold: continue
                key=(row['name'],url)
                if key not in seen:
                    seen.add(key)
                    events.append({'kind':'report_candidate','company':row['name'],'url':url,'source':url,'period_hint':hint,'status':status})
        seeds = [s['url'] for s in row['sources'] if SEED.search(s['label']) and '.pdf' not in s['url'].lower() and '(PDF)' not in s['label']]
        for source in dict.fromkeys(seeds):
            try:
                html, base = getter(source)
                pages += 1
                parser = Links()
                parser.feed(html)
                for href, title in parser.links:
                    url = clean(urllib.parse.urljoin(base, href))
                    if not url or url in known or not allowed(url, base):
                        continue
                    filename=urllib.parse.unquote(urllib.parse.urlsplit(url).path.rsplit('/',1)[-1])
                    if not filename.lower().endswith('.pdf') or re.match(r'(?i)pr[-_ ]',filename) or re.search(r'(?i)press[-_ ]release|pressmeddelande',filename):
                        continue
                    description = filename+' '+title
                    years = [int(x) for x in YEAR.findall(title)] or [int(x) for x in YEAR.findall(filename)]
                    period=re.search(r'(20\d{2})\s*[-_/]\s*(\d{2}|20\d{2})(?!\d)',description)
                    if period and len(period[2])==2 and int(period[2])==int(period[1][-2:])+1:
                        years.append(int(period[1][:2]+period[2]))
                    if re.search(r'(?i)interim report|quarterly report|delårsrapport|bokslutskommunik|helårsrapport|year.end report|sustainability.summary|hållbarhetssammanfattning',description) or not REPORT.search(description) or not years or not threshold <= max(years) <= year+1:
                        continue
                    key = (row['name'], url)
                    if key not in seen and (include_existing or max(years) not in company_years):
                        seen.add(key)
                        company_years.add(max(years))
                        events.append({'kind':'report_candidate','company':row['name'],'url':url,'source':source,'period_hint':max(years),'status':status})
            except Exception:
                failures += 1
            if pause:
                time.sleep(pause)
    return {'events':events,'checked_pages':pages,'failed_pages':failures,'note':'Candidate links only; not verified new reports or ratios.'}

if __name__ == '__main__':
    from report_reader import review_candidates
    result = discover(json.loads((ROOT/'sources.json').read_text()),include_existing=True)
    result=review_candidates(result)
    (ROOT/'reports-queue.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
    print(f"Checked {result['checked_pages']} pages; {len(result['events'])} candidates; {result['failed_pages']} failures.")
