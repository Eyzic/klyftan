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
function render(name,query='',width=1280) {
  const file=path.resolve('_site',name);
  const html=fs.readFileSync(file,'utf8');
  assert(!/<script src="(?:data|site-config|correction-log)\.js"/.test(html),'Local script must be inlined');
  // Serialize the live textarea value, which is not reflected in ordinary DOM markup.
  const probe = '<script>const detailsProbe=document.getElementById("details");if(detailsProbe)detailsProbe.setAttribute("data-test-value",detailsProbe.value);const slogan=document.querySelector(".slogan");if(slogan){const lines=[...slogan.children];const fits=lines.every(x=>{const r=document.createRange();r.selectNodeContents(x);return r.getBoundingClientRect().width<=x.clientWidth+1});document.body.dataset.sloganFits=String(fits);document.body.dataset.sloganLines=String(lines.length);document.body.dataset.searchBeforeLegend=String(document.getElementById("search").getBoundingClientRect().top<document.getElementById("legendDetails").getBoundingClientRect().top);document.body.dataset.compact=String(matchMedia("(max-width: 850px)").matches);document.body.dataset.researchClosed=String(!document.getElementById("researchDetails").open);document.body.dataset.legendClosed=String(!document.getElementById("legendDetails").open);const visible=x=>getComputedStyle(x).display!=="none";const headers=[...document.querySelectorAll("#sortHeaders button")].filter(visible);document.body.dataset.sortCount=String(headers.length);document.body.dataset.proofVisible=String(visible(document.querySelector(".company .proof")));document.body.dataset.columnsMatch=String(getComputedStyle(document.getElementById("sortHeaders")).gridTemplateColumns.split(" ").length===getComputedStyle(document.querySelector(".company")).gridTemplateColumns.split(" ").length);const search=document.getElementById("search");search.focus();search.value="Teknikmagasinet";search.dispatchEvent(new Event("input",{bubbles:true}));const found=document.querySelectorAll(".company").length===1&&document.querySelector(".company").textContent.includes("Clas Ohlson");search.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:true,cancelable:true}));document.body.dataset.searchWorks=String(found&&document.activeElement!==search&&search.value==="Teknikmagasinet");search.value="";search.dispatchEvent(new Event("input",{bubbles:true}));}const profileEl=document.getElementById("profile");if(profileEl){const p=getComputedStyle(profileEl);document.body.dataset.profileGutters=String(parseFloat(p.paddingLeft)>=16&&parseFloat(p.paddingRight)>=16);document.body.dataset.noOverflow=String(document.documentElement.scrollWidth<=document.documentElement.clientWidth);}</script>';
  const testFile=path.join(profile,name);
  fs.writeFileSync(testFile,html.replace('</body>',probe+'</body>'));
  const result=spawnSync(process.env.CHROME_BIN || 'google-chrome',[
    '--headless','--window-size='+width+',900','--no-sandbox','--disable-dev-shm-usage','--disable-gpu',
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
    assert(home.includes('data-sort="ratio"'));assert(home.includes('data-sort-count="3"')&&home.includes('data-proof-visible="true"'),'Desktop evidence retained');assert(home.includes('data-search-works="true"'),'Search submit and filter');
    assert(home.includes('data-slogan-lines="3"')&&home.includes('data-slogan-fits="true"'),'Desktop slogan layout');
    const mobile=render('index.html','?lang='+lang,360);
    assert(mobile.includes('data-compact="true"'),'Compact viewport required');
    assert(mobile.includes('data-slogan-lines="3"')&&mobile.includes('data-slogan-fits="true"'),'Compact slogan layout');
    assert(mobile.includes('data-search-before-legend="true"'),'Search precedes legend');
    assert(mobile.includes('data-research-closed="true"')&&mobile.includes('data-legend-closed="true"'),'Supporting sections collapsed on compact screens');
    assert(mobile.includes('data-sort-count="2"')&&mobile.includes('data-proof-visible="false"')&&mobile.includes('data-columns-match="true"'),'Mobile two-column directory');assert(mobile.includes('data-search-works="true"'),'Mobile search submit and filter');const profileMobile=render('company.html','?id=axfood&lang='+lang,360);assert(profileMobile.includes('data-profile-gutters="true"')&&profileMobile.includes('data-no-overflow="true"'),'Mobile profile gutters and overflow');assert(profileMobile.includes('28×'),'Profile ratio retained');const restored=render('index.html','?lang='+lang+'&q=Teknikmagasinet');assert(restored.includes('Clas Ohlson'),'Restored search');const company=render('company.html','?id=synsam&lang='+lang+'&return='+encodeURIComponent('?q=Teknikmagasinet&tier=unknown'));assert(company.includes('q=Teknikmagasinet'),'Profile return preserves search');
    assert(company.includes('34,4×')||company.includes('34.4×'),'Reported mean must render');
    assert(company.includes('href="median.html?lang='+lang+'"'),'Mean explanation link must render');
    const corrections=render('corrections.html','?id=axfood&lang='+lang);
    assert(corrections.includes('data-test-value="Axfood — "'),'Company must be prefilled');
    const median=render('median.html','?lang='+lang);
    assert(/id="medianRatio">10×</.test(median),'Median example must render');
  }
  console.log('Browser smoke tests passed in Swedish and English.');
}finally{fs.rmSync(profile,{recursive:true,force:true});}
