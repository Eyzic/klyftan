const fs=require('fs');
eval(fs.readFileSync('data.js','utf8')+';fs.writeFileSync("sources.json", JSON.stringify(data.map(({name,scope,year,sources})=>({name,scope,year,sources})),null,2)+"\\n")');
