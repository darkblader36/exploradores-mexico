// Junta plantilla.html, mapa.json y src/ en un solo index.html, y renueva la versión de sw.js
import fs from 'node:fs';
import {createHash} from 'node:crypto';
const lee=f=>fs.readFileSync(f,'utf8');
const html=lee('plantilla.html').replace('__ESTILO__',()=>lee('src/estilo.css')).replace('__MAPA__',()=>lee('mapa.json').trim()).replace('__CODIGO__',()=>['contenido','dibujos','lecciones','app'].map(f=>lee(`src/${f}.js`)).join('\n'));
fs.writeFileSync('index.html',html);
const audios=fs.readdirSync('audio').filter(f=>f.endsWith('.mp3')).map(f=>'audio/'+f);
const h=createHash('sha1').update(html);for(const a of audios)h.update(fs.readFileSync(a));
fs.writeFileSync('sw.js',lee('src/sw.js').replace('__VERSION__',h.digest('hex').slice(0,10)).replace('__AUDIOS__',JSON.stringify(audios)));
