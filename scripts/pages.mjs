import {cp, mkdir, readFile, writeFile} from 'node:fs/promises';
await mkdir('dist-pages',{recursive:true});
await cp('public','dist-pages',{recursive:true});
const html=await readFile('dist-pages/index.html','utf8');
await writeFile('dist-pages/index.html',html.replace('<head>','<head><meta name="researchai-host" content="pages">'));
await writeFile('dist-pages/.nojekyll','');
console.log('GitHub Pages build: dist-pages');
