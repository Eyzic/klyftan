import unittest
from discover_reports import discover
from editorial_review import make_body, identifier
from report_reader import analyze_pages, review_candidates

class EditorialTests(unittest.TestCase):
    def test_report_links(self):
        base='https://example.com/archive'
        known='https://example.com/annual-report-2025.pdf'
        rows=[{'name':'Example','year':'2025','sources':[{'label':'official report archive','url':base},{'label':'PDF','url':known}]}]
        html='<a href="/annual-report-2026.pdf">Annual report 2026</a><a href="/annual-report-2025.pdf">Annual report 2025</a><a href="/annual-report-2021.pdf">Annual report 2021</a><a href="https://elsewhere.test/annual-report-2026.pdf">Annual report 2026</a><a href="/annual-report-2026.pdf#p=2">Annual report 2026</a>'
        result=discover(rows,lambda u:(html,base),0,2026)
        self.assertEqual([x['url'] for x in result['events']],['https://example.com/annual-report-2026.pdf'])
    def test_ignore_images_and_duplicate_year(self):
        base='https://example.com/archive'
        rows=[{'name':'Example','year':'2025','sources':[{'label':'official report archive','url':base}]}]
        html='<a href="/annual-report-2026.jpg">Annual report 2026</a><a href="/annual-report-2025.pdf">Annual report 2025</a><a href="/annual-report-2026.pdf">Annual report 2026</a><a href="/annual-report-2026-sv.pdf">Annual report 2026</a>'
        result=discover(rows,lambda u:(html,base),0,2026)
        self.assertEqual(len(result['events']),1)
        self.assertEqual(result['events'][0]['period_hint'],2026)
    def test_transient_failure_not_actionable(self):
        e={'kind':'source_broken','companies':['Example'],'url':'https://example.com/report.pdf','consecutive_failures':1}
        self.assertEqual(make_body([e],set()),'')
        self.assertTrue(make_body([dict(e,consecutive_failures=2)],set()))
    def test_issue_dedup(self):
        e={'kind':'report_finding','company':'Example','url':'https://example.com/annual-report-2026.pdf','pages':[]}
        self.assertIn('Example',make_body([e,e],set()))
        self.assertEqual(make_body([e,e],set()).count('- [ ]'),1)
        self.assertEqual(make_body([e],{identifier(e)}),'')
    def test_no_html_change_or_baseline(self):
        a={'kind':'changed','companies':['Example'],'url':'https://example.com/archive','sha256':'x'}
        self.assertEqual(make_body([a,dict(a,kind='baseline')],set()),'')
    def test_changed_pdf_is_new_if_digest_differs(self):
        a={'kind':'changed','companies':['Example'],'url':'https://example.com/report.pdf','sha256':'x'}
        self.assertEqual(make_body([dict(a,sha256='y')],{identifier(a)}),'')

    def test_reader(self):
        pages=['ESRS S1-16 contents 97(b)','S1-16 Total remuneration ratio 13.2 12.9\nHighest paid individual to median annual total remuneration','CEO pay ratio not material']
        hits=analyze_pages(pages)
        self.assertEqual(hits[0]['page'],2)
        self.assertIn('13.2',hits[0]['nearby_numbers'])
        self.assertTrue(any(x['possible_omission'] for x in hits))
        self.assertFalse(any(x['page']==1 for x in hits))
        lead={'kind':'report_candidate','company':'Example','url':'https://example.com/report.pdf','period_hint':2026}
        result=review_candidates({'events':[lead]},lambda u:hits,0)
        self.assertEqual(result['events'][0]['kind'],'report_finding')
        self.assertIn('#page=2',make_body(result['events'],set()))
        self.assertEqual(review_candidates({'events':[lead]},lambda u:[],0)['events'],[])
    def test_both_esrs_versions(self):
        pages=[
            'ESRS S1-16 97(b) Total remuneration ratio 13.2',
            'ESRS S1-15 41(b) Annual total remuneration ratio 14.1',
            'ESRS S1-16 Discrimination and human rights incidents 3',
            'ESRS S1-15 Work-life balance',
            'ESRS S1-15 41(b) contents',
            'GRI 2-21 CEO pay ratio 12.5'
        ]
        hits=analyze_pages(pages)
        self.assertEqual({h['page'] for h in hits},{1,2,6})
        self.assertIn('41(b)',next(h for h in hits if h['page']==2)['terms'])
        self.assertIn('97(b)',next(h for h in hits if h['page']==1)['terms'])
    def test_status_aware(self):
        url='https://example.com/annual-report-2025.pdf'
        rows=[{'name':'A','year':'2025','status':'reported','sources':[{'label':'Annual report 2025','url':url}]},{'name':'B','year':'2025','status':'ambiguous','sources':[{'label':'Annual report 2025','url':url}]}]
        self.assertEqual([x['company'] for x in discover(rows,pause=0,year=2026,include_existing=True)['events']],['B'])
    def test_company_candidates_are_never_published(self):
        candidate={'kind':'company_candidate','company':'Example AB','orgnr':'5560000001','url':'https://www.scb.se/foretagsregistret','advertising_restrictions':{'reklamsparrtyp':1}}
        self.assertEqual(make_body([candidate],set()),'')
        report={'kind':'report_finding','company':'Public example','url':'https://example.com/report.pdf','pages':[]}
        body=make_body([candidate,report],set())
        self.assertIn('Public example',body)
        self.assertNotIn('5560000001',body)
        self.assertNotIn('Example AB',body)
if __name__=='__main__':
    unittest.main()
