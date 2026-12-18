import unittest
from monitor import check
class TestMonitor(unittest.TestCase):
    def test_existing_links_only(self):
        url='https://example.com/report'
        rows=[{'name':'A','sources':[{'url':url+'#p=1'}]},{'name':'B','sources':[{'url':url}]}]
        state={}
        self.assertEqual(check(rows,state,lambda u:(200,u,False),0),[])
        for n in (1,2):
            events=check(rows,state,lambda u:(404,u,False),0)
            self.assertEqual(events[0]['kind'],'source_broken')
            self.assertEqual(events[0]['consecutive_failures'],n)
            self.assertEqual(events[0]['companies'],['A','B'])
        self.assertEqual(check(rows,state,lambda u:(200,u,False),0),[])
        self.assertEqual(check(rows,state,lambda u:(403,u,False),0)[0]['kind'],'inconclusive')
        self.assertEqual(check(rows,state,lambda u:(200,'https://example.com/new',True),0)[0]['kind'],'source_moved')
        self.assertEqual(check(rows,state,lambda u:(200,'https://example.com/new',False),0),[])
if __name__=='__main__':unittest.main()
