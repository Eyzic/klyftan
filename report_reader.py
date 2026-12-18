"""Read bounded public PDFs in temporary storage; emit page-level review leads only."""
import collections
import pathlib
import re
import subprocess
import tempfile
import time
import urllib.parse
import urllib.request

MAX_BYTES=60*1024*1024
MAX_TEXT=8*1024*1024
MAX_REPORTS=75
MAX_PER_COMPANY=5
PATTERNS={
    'ESRS S1-16':r'\bS1\s*[-–−]\s*16\b',
    'ESRS S1-15':r'\bS1\s*[-–−]\s*15\b',
    '41(b)':r'\b41\s*(?:\(\s*b\s*\)|b\b)',
    '97(b)':r'\b97\s*(?:\(\s*b\s*\)|b\b)',
    'ersättningskvot':r'ersättnings(?:kvot|grad)|total\s+remuneration\s+ratio|annual\s+total\s+compensation\s+ratio',
    'högst betald':r'highest[\s-]+paid|högst\s+betald',
    'medianersättning':r'median.{0,55}(?:remuneration|compensation|salary|pay|ersättning|lön)|medianvärde',
    'VD/lönekvot':r'CEO\s+(?:pay|remuneration|compensation)\s+ratio|employee\s+to\s+CEO\s+ratio|lönekvot|lönespridning',
    'GRI 2-21':r'\bGRI\s*2\s*[-–]\s*21\b',
    'beräkningsprinciper':r'reporting principles for S1|beräkningsprinciper|calculation methodology',
}
COMPILED={k:re.compile(v,re.I) for k,v in PATTERNS.items()}
OMISSION=re.compile(r'not\s+material|ej\s+väsentlig|icke\s+väsentlig|not\s+disclosed|ej\s+redovisad|not\s+available|inte\s+tillgänglig',re.I)
NUMBERS=re.compile(r'(?<![\w/])\d{1,4}(?:[.,]\d{1,3})?(?:\s*[%×])?(?![\w/])')
PERIOD=re.compile(r'20\d{2}')
def analyze_pages(pages):
    hits=[]
    for page,text in enumerate(pages,1):
        normalized=' '.join(text.split())
        tags=[k for k,p in COMPILED.items() if p.search(normalized)]
        direct=bool(set(tags)&{'ersättningskvot','VD/lönekvot'}) or {'högst betald','medianersättning'}<=set(tags)
        omission=direct and bool(OMISSION.search(normalized))
        if not direct:
            continue
        lines=text.splitlines()
        nums=[]
        for i,line in enumerate(lines):
            if any(COMPILED[k].search(line) for k in ('ersättningskvot','VD/lönekvot','medianersättning','högst betald')):
                window=' '.join(lines[max(0,i-1):i+3])
                for n in NUMBERS.findall(window):
                    n=n.strip()
                    if not PERIOD.fullmatch(n) and n not in nums:
                        nums.append(n)
        score=5*direct+3*('medianersättning' in tags)+2*bool(set(tags)&{'ESRS S1-16','ESRS S1-15'})+2*bool(nums)+int(omission)
        hits.append({'page':page,'terms':tags,'nearby_numbers':nums[:10],'possible_omission':omission,'score':score})
    return sorted(hits,key=lambda h:(-h['score'],h['page']))[:3]

def read_pdf(url):
    if urllib.parse.urlsplit(url).scheme!='https':
        raise ValueError('HTTPS required')
    req=urllib.request.Request(url,headers={'User-Agent':'Klyftan-Report-Reader/1.0'})
    with tempfile.TemporaryDirectory() as tmp:
        pdf=pathlib.Path(tmp)/'report.pdf'
        with urllib.request.urlopen(req,timeout=25) as res:
            if urllib.parse.urlsplit(res.geturl()).scheme!='https':
                raise ValueError('HTTPS required')
            length=0
            with pdf.open('wb') as out:
                while True:
                    b=res.read(1024*1024)
                    if not b: break
                    length+=len(b)
                    if length>MAX_BYTES: raise ValueError('PDF too large')
                    out.write(b)
        with pdf.open('rb') as src:
            if b'%PDF-' not in src.read(1024): raise ValueError('Not a PDF')
        txt=pathlib.Path(tmp)/'report.txt'
        subprocess.run(['pdftotext','-layout',str(pdf),str(txt)],check=True,timeout=60,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
        if txt.stat().st_size>MAX_TEXT: raise ValueError('Extracted text too large')
        pages=txt.read_text(errors='replace').split('\f')
        if not any(len(p.strip())>100 for p in pages): raise ValueError('No searchable text')
        return analyze_pages(pages)

def review_candidates(result,reader=read_pdf,pause=.7):
    findings={}
    attempts=collections.Counter()
    diagnostics=collections.Counter()
    candidates=sorted(result['events'],key=lambda x:(x.get('status') in ('reported','notMaterial','notDisclosed'),-(x.get('period_hint') or 0)))
    total=0
    for e in candidates:
        company=e['company']
        if total>=MAX_REPORTS or attempts[company]>=MAX_PER_COMPANY:
            diagnostics['deferred']+=1
            continue
        total+=1
        attempts[company]+=1
        try:
            hits=reader(e['url'])
            if not hits:
                diagnostics['no_specific_match']+=1
                continue
            key=(company,e.get('period_hint'))
            item=dict(e,kind='report_finding',pages=hits)
            if key not in findings or hits[0]['score']>findings[key]['pages'][0]['score']:
                findings[key]=item
            diagnostics['matched']+=1
        except Exception:
            diagnostics['unreadable']+=1
        finally:
            if pause: time.sleep(pause)
    return {**result,'events':list(findings.values()),'pdf_checks':dict(diagnostics),'note':'Heuristic page matches, not verified ratios. No PDF or extracted text retained; no match is not proof of absence.'}
