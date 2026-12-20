const fs = require('node:fs')
const path = 'src/App.jsx'
const original = fs.readFileSync(path, 'utf8')
let code = original
if (!/<About\s*\/>/.test(code)) {
  const home = /\{\s*activePage\s*===\s*['"]home['"]\s*\?/
  if (!home.test(code)) throw Error('Unrecognized App.jsx. No changes made to it.')
  code = code.replace(home, "{activePage === 'about' ? (\n        <About />\n      ) : activePage === 'home' ?")
}
if (!/import\s+About\s+from/.test(code)) code = "import About from './pages/About.jsx'\n" + code
if (code !== original) {
  const backup = require('node:path').join(require('node:os').homedir(),'Understudy-App-'+Date.now()+'.jsx.bak')
  fs.copyFileSync(path,backup)
  console.log('Backup:',backup)
  fs.writeFileSync(path,code)
}
console.log('Behind the Curtain connected at #about')
