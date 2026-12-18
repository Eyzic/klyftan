import json
import unittest
from discover_companies import query_for,screen,collect,SafeError

def parameter(name,location='query'):
    return {'name':name,'in':location,'schema':{'type':'string'}}
SPEC={'openapi':'3.0.0','paths':{'/v1/juridiskaenheter/jurform/{jurform}/full':{'get':{'parameters':[parameter('jurform','path'),parameter('naringsgren'),parameter('limit'),parameter('cursorId')]}}}}
ROW={'peOrgNr':'165560000001','orgNr':'5560000001','namn':'Exempelbutik AB','jurform':'49','ftgStat':1,'anstKl':6,'omsKl':7,'omsAr':2025,'naringsgrenar':[{'naringsgren':'47111'}],'reklamSparrTyp':1,'telefonSparrTyp':2,'epostSparrTyp':1,'tel':'NOT RETAINED','epost':'NOT RETAINED'}

class CompanyTests(unittest.TestCase):
    def test_query(self):
        path,params,cursor=query_for(SPEC)
        self.assertIn('/49/full',path)
        self.assertEqual(params['naringsgren'],'47')
        self.assertEqual(params['limit'],'1000')
        self.assertEqual(cursor,'cursorId')
    def test_version_placeholder(self):
        spec=json.loads(json.dumps(SPEC))
        old='/v1/juridiskaenheter/jurform/{jurform}/full'
        new='/v{v}/juridiskaenheter/jurform/{jurform}/full'
        spec['paths'][new]=spec['paths'].pop(old)
        spec['paths'][new]['get']['parameters'].append(parameter('v','path'))
        path,params,cursor=query_for(spec)
        self.assertEqual(path,'/v1/juridiskaenheter/jurform/49/full')
        self.assertEqual(params['naringsgren'],'47')
    def test_no_broad_query(self):
        bad=json.loads(json.dumps(SPEC))
        bad['paths']['/v1/juridiskaenheter/jurform/{jurform}/full']['get']['parameters'].pop(1)
        with self.assertRaises(SafeError): query_for(bad)
    def test_screen(self):
        c=screen(ROW,set())
        self.assertEqual(c['orgnr'],'5560000001')
        self.assertNotIn('NOT RETAINED',json.dumps(c))
        self.assertEqual(c['advertising_restrictions']['telefonsparrtyp'],2)
        self.assertIsNone(screen(dict(ROW,peOrgNr='199001010001'),set()))
        self.assertIsNone(screen(dict(ROW,ftgStat=9),set()))
        self.assertIsNone(screen(dict(ROW,anstKl=5),set()))
        self.assertIsNotNone(screen(dict(ROW,anstKl=5,omsKl=8),set()))
        self.assertIsNone(screen(ROW,{'exempelbutik'}))
    def test_pagination(self):
        calls=[]
        def get(path,key):
            calls.append(path)
            return json.dumps({'data':[ROW],'pagination':{'hasMore':len(calls)==1,'nextCursorId':'next'}})
        self.assertEqual(len(collect(SPEC,'fake',set(),get,0)),1)
        self.assertIn('cursorId=next',calls[1])
    def test_reject_non_ab_response(self):
        def get(path,key):
            return json.dumps({'data':[dict(ROW,jurform='10')],'pagination':{'hasMore':False}})
        with self.assertRaises(SafeError): collect(SPEC,'fake',set(),get,0)

if __name__=='__main__': unittest.main()
