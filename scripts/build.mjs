import {mkdir,copyFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import path from 'node:path';
const require=createRequire(import.meta.url);
const base=path.dirname(require.resolve('pdfjs-dist/package.json'));
await mkdir('public/vendor',{recursive:true});
for(const file of ['build/pdf.min.mjs','build/pdf.worker.min.mjs','LICENSE']) await copyFile(path.join(base,file),path.join('public/vendor',path.basename(file)));
await copyFile('lib/research.mjs','public/vendor/research-client.mjs');
console.log('PDF.js and browser-compatible research API assets copied; ResearchAI ready.');
