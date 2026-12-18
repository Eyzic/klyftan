const fs=require('fs');
eval(fs.readFileSync('data.js','utf8')+';fs.writeFileSync("sources.json", JSON.stringify(data.map(({name,scope,year,sources,brandGroups})=>({name,scope,year,sources:[...sources,...(brandGroups||[]).map(g=>({label:'Brand relationship · '+g.label[1],url:g.url}))]})),null,2)+"\\n")');
