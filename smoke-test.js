const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { pathToFileURL } = require('node:url');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const ctx=vm.createContext({});
vm.runInContext(fs.readFileSync('data.js','utf8')+'\nthis.count=data.length;',ctx);
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'klyftan-chrome-'));
function render(name,query='') {
  const file=path.resolve('_site',name);
  const html=fs.readFileSync(file,'utf8');
  assert(!/<script src="(?:data|site-config|correction-log)\.js"/.test(html),'Local script must be inlined');
  // Serialize the live textarea value, which is not reflected in ordinary DOM markup.
  const probe = '<script>const detailsProbe=document.getElementById("details");if(detailsProbe)detailsProbe.setAttribute("data-test-value",detailsProbe.value);</script>';
  const testFile=path.join(profile,name);
  fs.writeFileSync(testFile,html.replace('</body>',probe+'</body>'));
  const result=spawnSync(process.env.CHROME_BIN || 'google-chrome',[
    '--headless','--no-sandbox','--disable-dev-shm-usage','--disable-gpu',
    '--no-first-run','--no-default-browser-check','--user-data-dir='+profile,
    '--dump-dom',pathToFileURL(testFile).href+query
  ],{encoding:'utf8',timeout:45000,maxBuffer:16*1024*1024});
  if(result.error)throw result.error;
  assert.equal(result.status,0,result.stderr);
  // Ignore script templates; only count elements in the rendered document.
  return result.stdout.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
}
try{
  for(const lang of ['sv','en']){
    const home=render('index.html','?lang='+lang);
    assert.equal((home.match(/<article class="company"/g)||[]).length,ctx.count,'Directory must render every company: '+lang);
    assert.equal((home.match(/<button style="--c:[^"]*" data-tier=/g)||[]).length,6,'Legend must render six bands');
    assert(home.includes('data-sort="ratio"'));
    const company=render('company.html','?id=synsam&lang='+lang);
    assert(company.includes('34,4×')||company.includes('34.4×'),'Reported mean must render');
    assert(company.includes('href="median.html?lang='+lang+'"'),'Mean explanation link must render');
    const corrections=render('corrections.html','?id=axfood&lang='+lang);
    assert(corrections.includes('data-test-value="Axfood — "'),'Company must be prefilled');
    const median=render('median.html','?lang='+lang);
    assert(/id="medianRatio">10×</.test(median),'Median example must render');
  }
  console.log('Browser smoke tests passed in Swedish and English.');
}finally{fs.rmSync(profile,{recursive:true,force:true});}
