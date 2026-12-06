/* Copia os arquivos do app para a pasta www (usada pelo Capacitor no app Android). */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const out = path.join(root, 'www');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
for (const item of ['index.html', 'icon.png', 'css', 'js', 'img', 'fonts']) {
  fs.cpSync(path.join(root, item), path.join(out, item), { recursive: true });
}
fs.copyFileSync(path.join(root, 'node_modules/@capacitor/core/dist/capacitor.js'), path.join(out, 'capacitor.js'));
console.log('www pronto');
