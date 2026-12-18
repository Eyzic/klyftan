const fs=require('fs');
eval(fs.readFileSync('data.js','utf8')+';fs.writeFileSync("sources.json", JSON.stringify(data.map(r=>({name:r.name,scope:r.scope,year:r.year,status:evidenceStatus(r),sources:[...r.sources,...(r.brandGroups||[]).map(g=>({label:"Brand relationship · "+g.label[1],url:g.url}))]})),null,2)+"\\n")');
