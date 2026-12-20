const fs = require('node:fs')
const file = 'src/App.jsx'
let code = fs.readFileSync(file, 'utf8')
if (!code.includes('<Download')) {
  const target = /\)\s*:\s*\(\s*<main className="stage-content inner-page">/
  if (!target.test(code)) throw Error('App.jsx layout differs. No changes made.')
  code = code.replace(target, `) : activePage === 'download' ? (
        <Download />
      ) : (
        <main className="stage-content inner-page">`)
}
if (!/import\s+Download\s+from/.test(code)) code += "\nimport Download from './pages/Download.jsx'\n"
if(code !== fs.readFileSync(file,'utf8')) {
  fs.copyFileSync(file, file + '.' + Date.now() + '.bak')
  fs.writeFileSync(file,code)
}
console.log('Download route connected.')
