// Une plantilla.html con mapa.json y genera index.html
import fs from 'node:fs';
const m=fs.readFileSync('mapa.json','utf8').trim();
fs.writeFileSync('index.html',fs.readFileSync('plantilla.html','utf8').replace('__MAPA__',()=>m));
