import json
import unittest
from discover_companies import validate_contract,screen,collect,SafeError

def parameter(name,location='query'):
    return {'name':name,'in':location}
SPEC={'paths':{},'components':{'schemas':{'jePartialData':{'properties':{k:{} for k in ('peOrgNr','orgNr','namn','primarNaringsgren','anstKl','ftgStat','jurform','reklamSparrTyp','telefonSparrTyp','epostSparrTyp')}}}}}
for segment,param in [('anstalldaklass','anstKlKod'),('omsattningsklass','omsKlKod')]:
    SPEC['paths'][f'/v{{v}}/juridiskaenheter/{segment}/{{{param}}}']={'get':{'parameters':[parameter('v','path'),parameter(param,'path'),parameter('limit'),parameter('cursorId')],'responses':{'200':{'content':{'application/json':{'schema':{'$ref':'#/components/schemas/jePartialDataCollectionResponseData'}}}}}}}
ROW={'peOrgNr':'165560000001','orgNr':'5560000001','namn':'Exempelbutik AB','jurform':'49','ftgStat':'1','anstKl':'6','primarNaringsgren':{'naringsgren':'47111'},'reklamSparrTyp':1,'telefonSparrTyp':2,'epostSparrTyp':1,'postAdress':{'adress':'NOT RETAINED'}}
class CompanyTests(unittest.TestCase):
    def test_contract(self):
        validate_contract(SPEC)
        with self.assertRaises((SafeError,KeyError)): validate_contract({'paths':{}})
    def test_screen(self):
        c=screen(ROW,set())
        self.assertEqual(c['orgnr'],'5560000001')
        self.assertNotIn('NOT RETAINED',json.dumps(c))
        self.assertIsNone(c['turnover_class'])
        self.assertIsNone(screen(dict(ROW,peOrgNr='199001010001'),set()))
        self.assertIsNone(screen(dict(ROW,jurform='10'),set()))
        self.assertIsNone(screen(dict(ROW,ftgStat='9'),set()))
        self.assertIsNone(screen(dict(ROW,anstKl='5'),set()))
        self.assertEqual(screen(dict(ROW,anstKl='5'),set(),8)['turnover_class'],8)
        self.assertIsNone(screen(ROW,{'exempelbutik'}))
    def test_pagination_and_dedup(self):
        calls=[]
        def get(path,key):
            calls.append(path)
            more=len(calls)==1
            rows=[ROW,dict(ROW,jurform='10')]
            return json.dumps({'jes':rows,'pagination':{'hasMore':more,'nextCursorId':123 if more else None}})
        result=collect(SPEC,'fake',set(),get,0)
        self.assertEqual(len(result),1)
        self.assertEqual(result[0]['turnover_class'],12)
        self.assertIn('cursorId=123',calls[1])
        self.assertEqual(len(calls),17)
        self.assertTrue(all('/full' not in p for p in calls))
if __name__=='__main__': unittest.main()
