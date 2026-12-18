// Build an atomic Pages release: inline local JS to avoid mixing cached HTML and data versions.
const fs = require('node:fs');
const path = require('node:path');
const pages = ['index.html', 'company.html', 'corrections.html', 'median.html'];
const scripts = ['data.js', 'site-config.js', 'correction-log.js'];
const out = path.resolve('_site');
fs.mkdirSync(out, { recursive: true });
for (const name of pages) {
  const html = fs.readFileSync(name, 'utf8');
  const compiled = html.replace(/<script src="([^"]+)"><\/script>/g, (_, src) => {
    if (!scripts.includes(src)) throw new Error('Unexpected script: ' + src);
    const code = fs.readFileSync(src, 'utf8');
    if (/<\/script/i.test(code)) throw new Error('Unsafe script terminator: ' + src);
    return '<script>\n' + code + '\n</script>';
  });
  fs.writeFileSync(path.join(out, name), compiled);
}
for (const name of scripts) fs.copyFileSync(name, path.join(out, name));
for(const name of ['LICENSE','icon.svg','manifest.webmanifest']) fs.copyFileSync(name,path.join(out,name));
require('node:child_process').execFileSync(process.env.PYTHON_BIN || 'python',['build-icons.py'],{stdio:'inherit'});
fs.writeFileSync(path.join(out, '.nojekyll'), '');
console.log('Pages assets built with self-contained HTML.');
