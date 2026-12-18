import unittest
from discover_reports import discover
from editorial_review import make_body, identifier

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
        e={'kind':'fetch_failed','companies':['Example'],'url':'https://example.com/report.pdf','consecutive_failures':1}
        self.assertEqual(make_body([e],set()),'')
        self.assertTrue(make_body([dict(e,consecutive_failures=2)],set()))
    def test_issue_dedup(self):
        e={'kind':'report_candidate','company':'Example','url':'https://example.com/annual-report-2026.pdf'}
        self.assertIn('Example',make_body([e,e],set()))
        self.assertEqual(make_body([e,e],set()).count('- [ ]'),1)
        self.assertEqual(make_body([e],{identifier(e)}),'')
    def test_no_html_change_or_baseline(self):
        a={'kind':'changed','companies':['Example'],'url':'https://example.com/archive','sha256':'x'}
        self.assertEqual(make_body([a,dict(a,kind='baseline')],set()),'')
    def test_changed_pdf_is_new_if_digest_differs(self):
        a={'kind':'changed','companies':['Example'],'url':'https://example.com/report.pdf','sha256':'x'}
        self.assertTrue(make_body([dict(a,sha256='y')],{identifier(a)}))

    def test_company_attribution(self):
        a={'kind':'company_candidate','company':'Example AB','orgnr':'5560000001','url':'https://www.scb.se/foretagsregistret','sni':['47111'],'employee_class':6,'turnover_class':8,'turnover_year':2025,'advertising_restrictions':{'reklamsparrtyp':1,'telefonsparrtyp':2,'epostsparrtyp':1}}
        self.assertIn('Källa: SCB, egen bearbetning',make_body([a],set()))
        self.assertIn('1/2/1',make_body([a],set()))
        self.assertEqual(make_body([dict(a,company='Changed name')],{identifier(a)}),'')
if __name__=='__main__':
    unittest.main()
