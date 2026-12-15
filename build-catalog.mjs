import { cpSync, mkdirSync } from 'node:fs';
mkdirSync('out', { recursive: true });
for (const path of ['index.html','app.js','catalog.css','vista-qa.html','products.json','assets','catalogo']) {
  cpSync(path, 'out/' + path, { recursive: true });
}
