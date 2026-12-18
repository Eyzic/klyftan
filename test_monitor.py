import unittest
from monitor import check
class TestMonitor(unittest.TestCase):
    def test_change_detection(self):
        url='https://example.com/report'
        rows=[{'name':'A','sources':[{'url':url+'#p=1'}]},{'name':'B','sources':[{'url':url}]}]
        state={}
        def get(u): return 'a',u
        first=check(rows,state,get,0); self.assertEqual(len(first),1); self.assertEqual(first[0]['kind'],'baseline'); self.assertEqual(first[0]['companies'],['A','B'])
        self.assertEqual(check(rows,state,get,0),[])
        self.assertEqual(check(rows,state,lambda u:('b',u),0)[0]['kind'],'changed')
        def failed(u): raise RuntimeError('unavailable')
        self.assertEqual(check(rows,state,failed,0)[0]['kind'],'fetch_failed');self.assertEqual(state[url],'b')
if __name__=='__main__':unittest.main()
