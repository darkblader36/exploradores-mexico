/* ================= ESTADO ================= */
const $=s=>document.querySelector(s),K='exploradores-v1',PASOS=['aprende','juega','reto'];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const mez=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const num=(x,m=1e13)=>Math.min(m,Math.max(0,Math.floor(+x)||0));
const NUEVO=()=>({nombre:'',tel:'',listo:false,nectar:0,ropa:'',son:true,voz:true,edos:[],hecho:{},est:{},debil:{},hist:[],leido:{},lect:0,resp:0,racha:0,dia:'',hoy:'',ses:null});
// Reconstruye el avance solo con datos válidos (sirve también para el código de respaldo).
const sano=(o,conSes)=>{const s=NUEVO();if(!o||typeof o!='object')return s;
 s.nombre=String(o.nombre||'').slice(0,30);s.tel=String(o.tel||'').replace(/\D/g,'').slice(0,15);s.listo=!!o.listo;s.nectar=num(o.nectar,99999);s.lect=num(o.lect,1e6);s.son=o.son!==false;s.voz=o.voz!==false;
 s.resp=num(o.resp);s.racha=num(o.racha,9999);for(const k of['dia','hoy'])if(/^\d+-\d+-\d+$/.test(o[k]))s[k]=o[k];
 s.ropa=ROPA.some(r=>r[0]==o.ropa)?o.ropa:'';s.edos=[...new Set(Array.isArray(o.edos)?o.edos:[])].filter(e=>e in CAPITALES);
 for(const m in MISIONES){for(const p of PASOS)if(o.hecho?.[m+p])s.hecho[m+p]=1;s.est[m]=num(o.est?.[m],3)}
 for(const l of TODASL)if(o.leido?.[l.id])s.leido[l.id]=1;
 for(const k in o.debil||{})if(/^\dx\d$/.test(k))s.debil[k]=num(o.debil[k],5);
 s.hist=(Array.isArray(o.hist)?o.hist:[]).filter(h=>h&&Object.hasOwn(TODAS,h.m)).slice(-80).map(h=>({m:h.m,f:num(h.f),a:num(h.a,99),b:num(h.b,99),n:num(h.n,99)||10,t:num(h.t,1e5),r:(Array.isArray(h.r)?h.r:[]).filter(x=>Object.hasOwn(HAB,x)),x:String(h.x||'').slice(0,60)}));
 if(conSes&&o.ses&&Object.hasOwn(TODAS,o.ses.m)&&(!o.ses.paso||o.ses.v==2))s.ses=o.ses;return s};
let S=NUEVO(),vista='mapa',sel=null,msg='',juegoE=null,confirmar=false,aviso='',TARJ=null,L=null;
const codigo=()=>btoa(unescape(encodeURIComponent(JSON.stringify({...S,ses:null}))));
const mil=n=>String(n).replace(/\B(?=(\d{3})+$)/g,',');
const subeL=n=>{const k=R(1,8)*1000,s=new Set();while(s.size<n)s.add(k+[R(1,9)*100+R(0,99),R(1,9)*10,R(100,999)][R(0,2)]);return[...s]};
const guarda=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch{}};
const clave=(d=new Date())=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
const ayer=()=>{const d=new Date();d.setDate(d.getDate()-1);return clave(d)};

/* ================= SONIDO ================= */
let ac,vozF=null,turno=0;const buf={};
const audio=()=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state!='running')ac.resume();return ac}catch{return null}};
const carga=n=>buf[n]=buf[n]||fetch('audio/'+n+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((s,e)=>audio().decodeAudioData(b,s,e))).catch(()=>{delete buf[n];return null});
const suena=(b,v=1)=>{const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;g.gain.value=v;s.connect(g).connect(ac.destination);s.start();return s};
const pip=(...f)=>{if(!S.son||!audio())return;f.forEach((h,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.09;o.type='triangle';o.frequency.value=h;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.18);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.2)})};
const efecto=async(n,...f)=>{if(!S.son||!audio())return;const b=await carga(n);b?suena(b,.7):pip(...f)};
const puedeVoz='speechSynthesis'in window;
const calla=()=>{turno++;if(puedeVoz)speechSynthesis.cancel();if(vozF){try{vozF.stop()}catch{}vozF=null}const b=$('[data-a=oir] span');if(b)b.textContent='Escuchar'};
// Huitzi habla con las grabaciones de audio/. espera: milisegundos para no encimarse con el efecto.
const huitzi=async(n,espera=0)=>{if(!S.voz||!audio())return;const t=++turno,b=await carga(n);if(espera)await new Promise(r=>setTimeout(r,espera));if(!b||t!=turno)return;if(vozF)try{vozF.stop()}catch{}vozF=suena(b);const yo=vozF;yo.onended=()=>{if(vozF==yo)calla()}};
const ORD={2:'medio',3:'tercio',4:'cuarto',5:'quinto',6:'sexto',7:'séptimo',8:'octavo',9:'noveno',10:'décimo'};
const enVoz=t=>t.replace(/(\d+)\/(\d+)/g,(_,a,b)=>ORD[b]?(a==1?'un '+ORD[b]:a+' '+ORD[b]+'s'):a+' sobre '+b).replace(/×/g,'por').replace('▢','cuánto').replace(/=/g,'es igual a').replace(/→/g,' a ').replace(/\$(\d+)/g,'$1 pesos');
const habla=t=>{if(!puedeVoz)return;const u=new SpeechSynthesisUtterance(enVoz(t)),v=speechSynthesis.getVoices();u.lang='es-MX';u.voice=v.find(x=>/es[-_]MX/i.test(x.lang))||v.find(x=>/^es/i.test(x.lang))||null;u.rate=.92;const yo=turno;u.onend=()=>{if(yo==turno){calla();oyendo=false}};speechSynthesis.speak(u)};
const bVoz='<button data-a="oir"><span>Escuchar</span></button>';
const bien=()=>{efecto('ok',523,659,784);if(Math.random()<.5)huitzi('bien'+R(1,4),450)},mal=()=>efecto('no',300,260);

/* ================= PREGUNTAS ================= */
const opsNum=(r,cand)=>{const s=new Set([r]);for(const c of mez(cand))if(c>0&&s.size<4)s.add(c);while(s.size<4)s.add(Math.max(1,r+R(-9,9)));return mez([...s])};
const val=f=>{const[a,b]=f.split('/');return a/b};
const opsFr=(r,cand,extra)=>{const o=[r],cabe=f=>{const v=val(f);return v>0&&v<1&&!o.some(x=>Math.abs(val(x)-v)<1e-9)&&(!extra||Math.abs(val(extra)-v)>1e-9)};for(const c of mez(cand))if(o.length<4&&cabe(c))o.push(c);while(o.length<4){const d=R(3,10),c=R(1,d-1)+'/'+d;if(cabe(c))o.push(c)}return mez(o)};
const par=()=>[R(3,9),R(3,9)];
const GEN={
tablas(k){const[a,b]=k?k.split('x').map(Number):par();return{k:a+'x'+b,q:`¿Cuánto es ${a} × ${b}?`,r:a*b,c:[a*(b+1),a*(b-1),(a+1)*b,(a-1)*b,a*b+10],p:`Pártelo: ${a} × ${b-1} = ${a*(b-1)}. Súmale otro ${a}.`}},
arreglo(){const a=R(3,6),b=R(4,8);return{fig:{t:'arr',a,b},q:'¿Cuántos mangos hay en la mesa?',r:a*b,c:[a+b,a*(b+1),a*(b-1),(a+1)*b],p:`No los cuentes uno por uno. Hay ${a} filas con ${b} mangos cada una.`}},
falta(){const[a,b]=par();return{q:`${a} × ▢ = ${a*b}`,r:b,c:[b+1,b-1,b+2,a==b?b+3:a],p:`Cuenta de ${a} en ${a} hasta llegar a ${a*b}. ¿Cuántos saltos diste?`}},
diez(){const a=R(3,9),b=R(2,9);return{q:`¿Cuánto es ${a} × ${b*10}?`,r:a*b*10,c:[a*b,a*b*10+10,a*(b+1)*10,(a-1)*b*10],p:`Primero calcula ${a} × ${b}. Luego recuerda que son decenas.`}},
grande(){const a=R(3,6),d=R(1,4),u=R(2,9),n=d*10+u;return{q:`¿Cuánto es ${a} × ${n}?`,r:a*n,c:[a*n+10,a*n-10,a*d*10+u,a*(n+1)],p:`Separa ${n} en ${d*10} + ${u}. Calcula ${a} × ${d*10} y ${a} × ${u}, y suma.`}},
problema(){const[a,b]=par(),t=[`Una bolsa trae ${b} tlayudas. Compras ${a} bolsas. ¿Cuántas tlayudas llevas?`,`Cada pulsera cuesta $${b}. Quieres ${a} pulseras. ¿Cuánto pagas en pesos?`,`En la plaza hay ${a} filas de ${b} sillas. ¿Cuántas personas se pueden sentar?`,`Doña Lupe vende ${b} alebrijes cada día. ¿Cuántos vende en ${a} días?`][R(0,3)];return{q:t,r:a*b,c:[a+b,a*(b+1),(a-1)*b,a*b+10],p:`Se repite ${a} veces el mismo número: ${b}. ¿Qué operación junta grupos iguales?`}},
leeF(){let d,n;do{d=R(3,8);n=R(1,d-1)}while(n*2==d);const r=n+'/'+d;return{fig:{t:'rueda',n,d},q:'¿Qué fracción del queso está pintada?',r,o:opsFr(r,[(d-n)+'/'+d,n+'/'+(d+1),(n+1)+'/'+d,Math.min(n,d-n)+'/'+Math.max(n,d-n)]),p:`Abajo va el total de partes: ${d}. Arriba, las pintadas.`}},
compF(){if(R(0,1)){const ds=mez([2,3,4,5,6,8,10]).slice(0,4),n=1,r='1/'+Math.min(...ds);return{q:'¿Cuál es la fracción más grande?',r,o:ds.map(d=>n+'/'+d),p:'Todas toman una sola parte. Entre menos cortes, más grande es cada parte.'}}
 const d=R(6,10),ns=mez([1,2,3,4,5]).slice(0,4);return{q:'¿Cuál es la fracción más pequeña?',r:Math.min(...ns)+'/'+d,o:ns.map(n=>n+'/'+d),p:'Las partes son del mismo tamaño. Solo compara cuántas tomas.'}},
eqF(){const[n,d]=[[1,2],[1,3],[1,4],[2,3],[3,4]][R(0,4)],k=R(2,3),r=n*k+'/'+d*k,b=n+'/'+d;return{fig:{t:'tira',n,d},q:`¿Qué fracción vale lo mismo que ${b}?`,r,o:opsFr(r,[n+'/'+d*k,(n*k+1)+'/'+d*k,n*k+'/'+(d*k+1),(n*k-1)+'/'+d*k]),p:`Multiplica arriba y abajo por el mismo número. Prueba con ${k}.`}},
sumaF(){const d=R(5,10),a=R(1,d-3),b=R(1,d-1-a),r=(a+b)+'/'+d;return{q:`¿Cuánto es ${a}/${d} + ${b}/${d}?`,r,o:opsFr(r,[(a+b)+'/'+2*d,(a+b+1)+'/'+d,Math.abs(a-b)+'/'+d,a+'/'+d]),p:`Las partes son iguales, así que el ${d} no cambia. Suma solo los de arriba.`}},
restaF(){let d,n;do{d=R(5,10);n=R(2,d-2)}while(n*2==d);const r=(d-n)+'/'+d;return{fig:{t:'rueda',n:d-n,d},q:`Un queso se cortó en ${d} partes iguales. Ya se vendieron ${n}. ¿Qué fracción queda?`,r,o:opsFr(r,[n+'/'+d,(d-n)+'/'+(d+1),(d-n-1)+'/'+d,'1/'+d]),p:`Tenías ${d}/${d}. Quita ${n} partes.`}},
conjF(){const d=R(2,5),k=R(3,7);return{q:`¿Cuánto es 1/${d} de ${d*k} manzanas?`,r:k,c:[d*k-d,d,k+1,k*2,k-1],p:`Reparte ${d*k} manzanas en ${d} grupos iguales. ¿Cuántas hay en un grupo?`}},
valorN(){const n=mez([1,2,3,4,5,6,7,8,9]).slice(0,4),i=R(0,3),v=n.join('')*1,p=10**(3-i);return{q:`¿Cuánto vale el ${n[i]} en ${mil(v)}?`,r:mil(n[i]*p),o:[1000,100,10,1].map(x=>mil(n[i]*x)),l:0,p:'Mira en qué lugar está: miles, centenas, decenas o unidades.'}},
compN(){const[a,b,c]=mez([1,2,3,4,5,6,7,8,9]).slice(0,3).sort((x,y)=>y-x),k=R(1,8)*1000,o=[k+a*100+b*10+c,k+a*100+c*10+b,k+b*100+a*10+c,k+c*100+a*10+b],may=R(0,1);const r=may?Math.max(...o):Math.min(...o);return{q:`¿Cuál es el número ${may?'mayor':'menor'}?`,r:mil(r),o:o.map(mil),p:'Compara desde la izquierda: primero los miles, luego las centenas y después las decenas.'}},
sumaN(){const a=R(1,4)*1000+R(100,899),b=R(120,899),r=a+b;return{q:`¿Cuánto es ${mil(a)} + ${b}?`,r:mil(r),o:[r,r+10,r-100,r+100].map(mil),p:'Suma primero las unidades, luego las decenas y las centenas. No olvides lo que llevas.'}},
restaN(){const a=R(3,9)*100+R(0,5)*10+R(0,5),b=R(1,2)*100+R(6,9)*10+R(6,9),r=a-b;return{q:`¿Cuánto es ${a} − ${b}?`,r:mil(r),o:[r,r+10,r+100,r>12?r-10:r+20].map(mil),p:'Si arriba no alcanza, cambia una decena por diez unidades.'}},
serieN(){const d=[10,50,100,250,1000][R(0,4)],a=R(12,49)*50,r=a+3*d;return{q:`¿Qué número sigue? ${mil(a)}, ${mil(a+d)}, ${mil(a+2*d)}, …`,r:mil(r),o:[r,r+d,r+d*2,r+5].map(mil),p:`Resta dos números seguidos: aumenta de ${mil(d)} en ${mil(d)}.`}},
redonN(){const c=R(2,8)*100,x=c+[R(6,44),R(56,94)][R(0,1)],r=Math.round(x/100)*100;return{q:`¿Cuál es la centena más cercana a ${x}?`,r:mil(r),o:[c,c+100,c-100,c+200].map(mil),p:`${x} está entre ${c} y ${c+100}. La mitad es ${c+50}.`}},
probN(){const a=R(3,8)*100+R(10,90),b=R(110,240),c=R(20,90),t=R(0,2);if(t==0){const r=a-b;return{q:`Una mina tenía ${a} costales y vendió ${b}. ¿Cuántos quedan?`,r:mil(r),o:[r,a+b,r+10,r+100].map(mil),p:'Si vendió, ahora tiene menos. ¿Sumas o restas?'}}if(t==1){const r=a+b;return{q:`En la mañana llegaron ${a} visitantes al museo y en la tarde, ${b}. ¿Cuántos fueron en total?`,r:mil(r),o:[r,a-b,r+10,r-100].map(mil),p:'Te piden juntar los dos grupos.'}}const r=a-b+c;return{q:`Ana tenía ${a} pesos. Gastó ${b} y luego le dieron ${c}. ¿Cuánto tiene ahora?`,r:mil(r),o:[r,a-b,a+b+c,r+10].map(mil),p:'Son dos pasos: primero quita lo que gastó y después suma lo que le dieron.'}},
repartoD(){const[d,q]=par();return{q:`Repartes ${d*q} jitomates en ${d} cajas iguales. ¿Cuántos van en cada caja?`,r:q,c:[q+1,q-1,d==q?q+3:d,q+2],p:`Busca el número que multiplicado por ${d} da ${d*q}.`}},
agrupaD(){const[c,q]=par();return{q:`Tienes ${c*q} jitomates. En cada bolsa caben ${c}. ¿Cuántas bolsas llenas?`,r:q,c:[q+1,q-1,c==q?q+3:c,q+2],p:`Cuenta de ${c} en ${c} hasta ${c*q}.`}},
basicaD(){const[d,q]=par();return{q:`¿Cuánto es ${d*q} ÷ ${d}?`,r:q,c:[q+1,q-1,q+2,d==q?q+3:d],p:`Piensa: ${d} × ▢ = ${d*q}.`}},
restoD(){const d=R(4,8),q=R(2,6),s=R(1,d-1);return{q:`Repartes ${d*q+s} jitomates en ${d} cajas iguales. ¿Cuántos sobran?`,r:s,c:[q,s+1,s-1,s+2,d],p:`${d} × ${q} = ${d*q}. ¿Cuánto falta para llegar a ${d*q+s}?`}},
inversaD(){const[d,q]=par();return{q:`▢ ÷ ${d} = ${q}`,r:d*q,c:[d+q,d*(q+1),d*(q-1),d*q+d*2],p:`Deshaz la división: multiplica ${q} × ${d}.`}},
grandeD(){const d=R(2,4),a=R(1,2)*10,b=R(1,4),q=a+b;return{q:`¿Cuánto es ${d*q} ÷ ${d}?`,r:q,c:[q+1,q-1,q+10,q-10,q+2],p:`Parte ${d*q} en ${d*a} + ${d*b}. Divide cada parte entre ${d} y suma.`}},
perimG(){const b=R(2,5),a=R(b+1,8);return{fig:{t:'rect',a,b},q:'¿Cuánto mide la orilla completa? Cada cuadro mide 1 cm de lado.',r:2*(a+b),c:[a*b,a+b,2*(a+b)+2,2*a+b],p:`Suma los cuatro lados: ${a} + ${b} + ${a} + ${b}.`}},
areaG(){const b=R(2,5),a=R(b+1,8);return{fig:{t:'rect',a,b},q:'¿Cuántos cuadros cubren la figura?',r:a*b,c:[2*(a+b),a+b,a*(b+1),a*b-1],p:`Hay ${b} filas de ${a} cuadros.`}},
relojG(){const h=R(1,12),m=R(1,11)*5,f=(h,m)=>((h+11)%12+1)+':'+String(m).padStart(2,'0'),r=f(h,m);const o=[r];for(const x of mez([f(h+1,m),f(h-1,m),f(h,(m+30)%60),f(m/5,(h*5)%60),f(h,(m+15)%60)]))if(o.length<4&&!o.includes(x))o.push(x);return{fig:{t:'reloj',h,m},q:'¿Qué hora marca el reloj?',r,o,p:'La manecilla corta dice la hora. En la larga, cada número vale 5 minutos.'}},
anguloG(){const t=['Agudo','Recto','Obtuso','Llano'],i=R(0,3),g=[R(25,65),90,R(115,155),180][i];return{fig:{t:'ang',g},q:'¿Qué tipo de ángulo es?',r:t[i],o:t,l:1,p:'Compáralo con la esquina de una hoja, que es un ángulo recto.'}},
figuraG(){const[f,n]=[['cuadrado',4],['pentágono',5],['hexágono',6],['octágono',8]][R(0,3)];return{fig:{t:'poli',n},q:`¿Cuántos lados tiene un ${f}?`,r:n,c:[n+1,n-1,n+2,n+3],p:'Pon el dedo en una esquina y cuenta los lados hasta volver.'}},
numM(){const n=R(6,19);return{fig:{t:'maya',n},q:'¿Qué número escribieron los mayas?',r:n,c:[n+1,n-1,n+5,n-5,Math.floor(n/5)+n%5],p:'Cada barra vale 5 y cada punto vale 1.'}}};
const RETO={num:['valorN','compN','sumaN','restaN','serieN','valorN','redonN','sumaN','restaN','probN'],div:['repartoD','basicaD','agrupaD','basicaD','inversaD','restoD','basicaD','agrupaD','restoD','grandeD'],geo:['figuraG','areaG','perimG','relojG','anguloG','relojG','areaG','anguloG','perimG','relojG'],mul:['tablas','arreglo','tablas','falta','problema','tablas','diez','falta','problema','grande'],fra:['leeF','leeF','compF','eqF','sumaF','restaF','conjF','compF','eqF','sumaF']};
const haz1=(h,k)=>{const g=GEN[h](k);return{h,k:g.k,q:g.q,r:g.r,o:g.o?mez(g.o):opsNum(g.r,g.c),p:g.p,fig:g.fig,l:g.l}};
const serie=l=>{const w=mez(Object.keys(S.debil).filter(k=>S.debil[k]>0)).slice(0,3),vis=new Set();return l.map(h=>{let g,n=0;do g=haz1(h,h=='tablas'&&w.length?w.pop():0);while(vis.has(g.q+g.r+JSON.stringify(g.fig))&&n++<20);vis.add(g.q+g.r+JSON.stringify(g.fig));return g})};
const deBanco=([h,q,o,p])=>({h,q,r:o[0],o:mez(o),p,l:1});
const hazReto=m=>RETO[m]?serie(RETO[m]):m=='lec'?LECTURAS[S.lect%LECTURAS.length].q.map(deBanco):m=='exa'?examen():m=='eco'||m=='pal'?mez(BANCO[m]).slice(0,10).map(deBanco):m=='may'?mez([...mez(BANCO.may).slice(0,7).map(deBanco),...serie(['numM','numM','numM'])]):vueloDia();
// Dos preguntas de cada tema, de habilidades distintas. La lectura se evalúa en su propia misión.
const examen=()=>Object.keys(MISIONES).filter(m=>m!='lec').flatMap(m=>{const l=mez(hazReto(m)),a=l[0];return[a,l.find(q=>q.h!=a.h)||l[1]]});
// Cinco preguntas de misiones ya practicadas; primero lo que más se ha fallado.
const vueloDia=()=>{const f={};S.hist.slice(-8).forEach(h=>h.r.forEach(r=>f[r]=(f[r]||0)+1));let l=Object.keys(MISIONES).filter(m=>m!='lec').filter(m=>S.hecho[m+'juega']||S.hecho[m+'reto']).flatMap(hazReto);if(!l.length)l=hazReto('mul');l=mez(l).sort((a,b)=>(f[b.h]||0)-(f[a.h]||0));const cu={},o=[];for(const q of l)if(o.length<5&&(cu[q.h]=(cu[q.h]||0)+1)<=2)o.push(q);for(const q of l)if(o.length<5&&!o.includes(q))o.push(q);return mez(o)};
const JUEGOS={
num:()=>[{tipo:'arma',n:R(2,9)*100+R(1,9)*10+R(1,9)},{tipo:'arma',n:R(1,5)*1000+R(1,9)*10+R(1,9)},{tipo:'sube',l:subeL(3)},{tipo:'arma',n:R(1,5)*1000+R(1,9)*100+R(1,9)},{tipo:'sube',l:subeL(4)}],
div:()=>[[3,4,0],[4,3,0],[5,3,2],[4,5,1],[6,3,4]].map(([d,q,s])=>({tipo:'reparte',d,q,s})),
pal:()=>[...mez([0,1,2,3,4,5,6,7]).slice(0,4).map(i=>({tipo:'clas',g:'pal',i})),...mez(TONICAS.map((_,i)=>i)).slice(0,3).map(i=>({tipo:'tonica',i}))],
geo:()=>[{tipo:'marco',p:R(5,6)*2},{tipo:'pon',h:R(1,12),m:30},{tipo:'marco',p:R(7,8)*2},{tipo:'pon',h:R(1,12),m:[15,45][R(0,1)]},{tipo:'pon',h:R(1,12),m:[10,20,40,50][R(0,3)]}],
mul:()=>Array.from({length:5},()=>{const c=R(3,9),n=R(2,7);return{tipo:'canasta',c,t:c*n,n,q:['Don Beto','Doña Lupe','Mariana','El señor Ruiz','Paola'][R(0,4)]}}),
lec:()=>[0,1].map(ord).concat(mez(INTRUSAS.map((_,i)=>i)).slice(0,4).map(i=>({tipo:'intrusa',i}))),
fra:()=>[[3,4,4],[2,5,5],[1,2,8],[2,3,6],[3,4,8]].map(([n,d,p])=>({tipo:'pinta',n,d,p})),
eco:()=>[ord(2),...mez(CLASIFICA.map((_,i)=>i)).slice(0,5).map(i=>({tipo:'clas',g:'eco',i})),ord(3)],
may:()=>[...mez([3,7,9]).slice(0,1),R(10,12),R(13,15),R(16,19)].map(n=>({tipo:'maya',n})).concat([ord(4)])};
const ord=i=>({tipo:'orden',i,mz:mez([0,1,2,3])});
const INI={num:[{m:0,c:2,d:3,u:5},{v:0},{v:0},{n:340}],div:[{v:0},{v:0},{t:14,d:4},{v:0}],pal:[{v:''},{v:''},{v:''},{v:''}],geo:[{a:5,b:3},{h:3,m:15},{v:'Recto'}],mul:[{f:3,c:4},{f:3,c:5},{k:2},{a:4,n:23,v:0}],lec:[{v:''},{v:-1},{v:0}],fra:[{d:4,n:3},{d:2},{v:0},{a:2,b:3,d:6,v:0}],eco:[{v:0},{v:''},{v:''}],may:[{n:7},{v:0},{v:''}]};
const abre=(m,paso)=>{const s={v:2,m,paso,i:0,x:{},t:0,u:Date.now(),reg:[],leyendo:false};
 if(paso=='juega')s.d=JUEGOS[m]();
 if(paso=='reto'){s.d=hazReto(m);if(m=='lec'){s.lec=S.lect%LECTURAS.length;s.leyendo=true}}
 if(paso=='aprende'){s.d=INI[m].map(()=>0);s.x={...INI[m][0]}}S.ses=s;vista='mision'};
const siguiente=()=>{for(const m in MISIONES)for(const p of PASOS)if(!S.hecho[m+p])return[m,p];return S.hoy!=clave()?['dia','reto']:[Object.keys(MISIONES).sort((a,b)=>S.est[a]-S.est[b])[0],'reto']};

/* ================= PIEZAS ================= */
const NP={aprende:'Aprende',juega:'Juega',reto:'Reto'};
const fr=(n,d)=>`<span class="fra" role="img" aria-label="${enVoz(n+'/'+d)}"><span>${n}</span><span>${d}</span></span>`;
const txt=t=>String(t).replace(/(\d+)\/(\d+)/g,(_,a,b)=>fr(a,b));
const arr=(f,c,corte=0)=>`<div class="arr" role="img" aria-label="${f} filas de ${c}" style="grid-template-columns:repeat(${c},auto)">${Array.from({length:f*c},(_,i)=>`<span class="${i<corte*c?'b':''}">${dib('mango')}</span>`).join('')}</div>`;
const canastas=(n,c)=>`<div class="can" role="img" aria-label="${n} canastas con ${c} mangos">${`<div class="canasta">${dib('mango').repeat(c)}</div>`.repeat(n)}</div>`;
const rueda=(on,d,toca)=>{const p=i=>{const a=i/d*6.28318-1.5708;return(100+92*Math.cos(a)).toFixed(1)+' '+(100+92*Math.sin(a)).toFixed(1)};return`<svg class="rueda" viewBox="0 0 200 200" role="${toca?'group':'img'}" aria-label="Queso cortado en ${d} partes">${Array.from({length:d},(_,i)=>`<path class="${on(i)?'on':''}" ${toca?`data-a="pinta" data-v="${i}" role="button" tabindex="0" aria-pressed="${!!on(i)}" aria-label="Parte ${i+1}"`:''} d="M100 100L${p(i)}A92 92 0 ${d<2?1:0} 1 ${p(i+1)}Z"/>`).join('')}</svg>`};
const tira=(n,d)=>`<div class="tiras" role="img" aria-label="${n} de ${d} partes">${Array.from({length:d},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</div>`;
const concha='<svg viewBox="0 0 80 44" width="80" aria-hidden="true"><ellipse cx="40" cy="22" rx="37" ry="19" fill="#7a3b14"/><path d="M12 22C26 8 54 8 68 22M16 26C30 16 50 16 64 26M24 32C34 24 46 24 56 32" stroke="#f2e3bd" stroke-width="3.5" fill="none"/></svg>';
const maya=(u,b)=>`<div class="maya" role="img" aria-label="${b} barras y ${u} puntos">${u+b?(u?`<div>${'<b></b>'.repeat(u)}</div>`:'')+'<i></i>'.repeat(b):concha}</div>`;
const monedas=(...l)=>`<div class="mons" role="img" aria-label="${l.map((n,i)=>n?`${n} de ${[1000,100,10,1][i]}`:'').filter(Boolean).join(', ')||'Sin monedas'}">${l.map((n,i)=>n?`<div>${`<i class="mon m${i}">${[1000,100,10,1][i]}</i>`.repeat(n)}</div>`:'').join('')}</div>`;
const cajas=(d,q)=>`<div class="can" role="img" aria-label="${d} cajas con ${q} jitomates">${`<div class="canasta caja">${dib('jitomate').repeat(q)}</div>`.repeat(d)}</div>`;
const sueltos=n=>n?`<div class="row suel" role="img" aria-label="${n} jitomates sueltos">${dib('jitomate').repeat(n)}</div>`:'';
const rect=(a,b)=>`<svg class="geo" viewBox="-3 -3 ${a*30+6} ${b*30+6}" style="max-width:${a*42}px" role="img" aria-label="Rectángulo de ${a} por ${b} cuadros"><rect width="${a*30}" height="${b*30}" fill="#ffd9c9"/><path d="${Array.from({length:a-1},(_,i)=>`M${(i+1)*30} 0V${b*30}`).join('')}${Array.from({length:b-1},(_,i)=>`M0 ${(i+1)*30}H${a*30}`).join('')}" stroke="#d98f78" stroke-width="1.500"/><rect width="${a*30}" height="${b*30}" fill="none" stroke="#b3203a" stroke-width="5"/></svg>`;
const reloj=(h,m)=>{const p=(g,r)=>(100+r*Math.sin(g*Math.PI/180)).toFixed(1)+' '+(100-r*Math.cos(g*Math.PI/180)).toFixed(1);return`<svg class="geo" viewBox="0 0 200 200" style="max-width:230px" role="img" aria-label="Reloj de manecillas"><circle cx="100" cy="100" r="95" fill="#fff" stroke="#b3203a" stroke-width="8"/>${Array.from({length:60},(_,i)=>`<path d="M${p(i*6,89)}L${p(i*6,i%5?85:80)}" stroke="#14282b" stroke-width="${i%5?1:3}"/>`).join('')}${Array.from({length:12},(_,i)=>{const[x,y]=p((i+1)*30,67).split(' ');return`<text x="${x}" y="${+y+7}" text-anchor="middle" font-size="20" font-weight="900" fill="#14282b">${i+1}</text>`}).join('')}<path d="M100 100L${p((h%12)*30+m/2,34)}" stroke="#14282b" stroke-width="9" stroke-linecap="round"/><path d="M100 100L${p(m*6,54)}" stroke="#d01f6b" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="100" r="7" fill="#14282b"/></svg>`};
const angulo=g=>{const r=g*Math.PI/180,x=(l)=>(110+l*Math.cos(r)).toFixed(1)+' '+(110-l*Math.sin(r)).toFixed(1);return`<svg class="geo" viewBox="0 0 220 130" style="max-width:300px" role="img" aria-label="Ángulo"><path d="M110 110H150A40 40 0 0 0 ${x(40)}Z" fill="#ffc93c"/><path d="M212 110H110L${x(100)}" stroke="#b3203a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>`};
const poli=n=>`<svg class="geo" viewBox="0 0 200 200" style="max-width:190px" role="img" aria-label="Figura geométrica"><path d="M${Array.from({length:n},(_,i)=>{const a=(i+(n%2?0:.5))/n*6.28318-1.5708;return(100+88*Math.cos(a)).toFixed(1)+' '+(100+88*Math.sin(a)).toFixed(1)}).join('L')}Z" fill="#ffd9c9" stroke="#b3203a" stroke-width="7" stroke-linejoin="round"/></svg>`;
const hora=(h,m)=>h+':'+String(m).padStart(2,'0');
const figura=f=>!f?'':`<div class="mesa">${f.t=='arr'?arr(f.a,f.b):f.t=='rueda'?rueda(i=>i<f.n,f.d):f.t=='tira'?tira(f.n,f.d):f.t=='rect'?rect(f.a,f.b):f.t=='reloj'?reloj(f.h,f.m):f.t=='ang'?angulo(f.g):f.t=='poli'?poli(f.n):maya(f.n%5,Math.floor(f.n/5))}</div>`;
const sig=(t='Siguiente')=>`<button class="pri gde" data-a="sig">${t}</button>`;
const mm=(id,t,v,a,b,p=1)=>`<div class="row"><b style="min-width:92px">${t}</b><button data-a="mas" data-v="${id},-${p}" aria-label="Menos ${t}" ${v<=a?'disabled':''}>−</button><b class="cuenta" style="min-width:1.300em;text-align:center">${v}</b><button data-a="mas" data-v="${id},${p}" aria-label="Más ${t}" ${v>=b?'disabled':''}>+</button></div>`;
const dice=(ok,t)=>t?`<div class="aviso ${ok?'si':'no'}" role="status">${ave(S.ropa)}<span>${txt(t)}</span></div>`:'';
const cua=t=>`<div class="cuenta">${txt(t)}</div>`;

/* ================= EJEMPLOS SIMPLES (uno por habilidad) ================= */
const EJ={
tablas:()=>canastas(2,3)+cua('3 + 3 = 6')+'<p>Hay 2 canastas con 3 mangos. Por eso 2 × 3 = 6.</p>',
arreglo:()=>arr(2,4)+cua('2 × 4 = 8')+'<p>Son 2 filas de 4 mangos: 4 + 4 = 8.</p>',
falta:()=>cua('2 × ▢ = 6')+'<p>Salta de 2 en 2: <b>2, 4, 6</b>. Diste 3 saltos. El número que falta es 3.</p>',
diez:()=>cua('2 × 30')+'<p>30 son 3 decenas. 2 × 3 decenas son 6 decenas, o sea <b>60</b>.</p>',
grande:()=>cua('2 × 13')+'<p>13 es 10 + 3.<br>2 × 10 = 20<br>2 × 3 = 6<br>20 + 6 = <b>26</b></p>',
problema:()=>'<p>Hay 2 bolsas con 5 panes cada una.</p>'+cua('5 + 5 = 10')+'<p>Es lo mismo que 2 × 5 = 10 panes.</p>',
dato:()=>'<p>«Ana compró manzanas <mark>en la tienda</mark>.»</p><p><b>¿Dónde compró Ana?</b> En la tienda. La respuesta está escrita ahí mismo.</p>',
idea:()=>'<p>«<mark>Mi perro es muy juguetón.</mark> Corre tras la pelota. Salta los charcos.»</p><p>La primera oración dice de qué trata todo. Las demás son ejemplos.</p>',
inferir:()=>'<p>«Luis <mark>bostezó</mark> y <mark>se talló los ojos</mark>.»</p><p>El texto no dice que Luis tiene sueño, pero las pistas te lo muestran.</p>',
vocab:()=>'<p>«El cachorro es <b>diminuto</b>: <mark>cabe en mi mano</mark>.»</p><p>Lo que está cerca te ayuda: diminuto quiere decir muy pequeño.</p>',
orden:()=>'<p><b>Primero</b> me pongo los calcetines. <b>Después</b>, los zapatos.</p><p>Pregúntate: ¿qué tuvo que pasar antes?</p>',
proposito:()=>'<p>Una <b>receta</b> enseña a cocinar.<br>Un <b>cuento</b> entretiene.<br>Una <b>noticia</b> informa.</p><p>¿A cuál se parece más el texto?</p>',
leeF:()=>rueda(i=>i<1,4)+`<p>El queso tiene 4 partes y 1 está pintada. Es ${fr(1,4)}.</p>`,
compF:()=>`<div class="row">${rueda(i=>i<1,2)}${rueda(i=>i<1,4)}</div><p>${fr(1,2)} es más grande que ${fr(1,4)}: con menos cortes, cada parte es mayor.</p>`,
eqF:()=>tira(1,2)+tira(2,4)+`<p>${fr(1,2)} y ${fr(2,4)} ocupan lo mismo. Multiplicamos arriba y abajo por 2.</p>`,
sumaF:()=>tira(3,4)+`<p>${fr(1,4)} + ${fr(2,4)} = ${fr(3,4)}. Sumas 1 + 2 y el 4 se queda igual.</p>`,
restaF:()=>rueda(i=>i<3,4)+`<p>De 4 partes comes 1. Quedan 3 de 4: ${fr(3,4)}.</p>`,
conjF:()=>'<div class="row">'+`<div class="canasta">${dib('manzana').repeat(3)}</div>`.repeat(2)+`</div><p>${fr(1,2)} de 6 manzanas: haz 2 grupos iguales. En cada uno hay <b>3</b>.</p>`,
cadena:()=>cua('pasto → conejo → coyote')+'<p>El pasto usa la luz del sol. El conejo come pasto. El coyote come conejos. Si falta el pasto, todos lo notan.</p>',
papel:()=>'<p>🌱 <b>Productor:</b> el pasto fabrica su alimento.<br>🐇 <b>Consumidor:</b> el conejo se lo come.<br>🍄 <b>Descomponedor:</b> el hongo deshace los restos.</p>',
habitat:()=>'<p>En un charco hay ranas y plantas (<b>vivos</b>), y también agua, piedras y luz (<b>sin vida</b>). Todo junto es un ecosistema.</p>',
cuida:()=>'<p>Si dejas una bolsa en la playa, un animal puede tragarla. Si la recoges, lo proteges.</p><p>Pregúntate: ¿esto ayuda o molesta al animal?</p>',
numM:()=>maya(2,1)+cua('5 + 2 = 7')+'<p>Una barra vale 5. Dos puntos valen 2.</p>',
vidaM:()=>'<p>Los mayas comían tortillas y tamales de <b>maíz</b>, igual que hoy. Muchas de sus costumbres siguen vivas.</p><p>Piensa qué cosas de hoy vienen de ellos.</p>',
lugarM:()=>'<p>La zona maya está en el <b>sureste</b>: Yucatán, Campeche, Quintana Roo, Chiapas y Tabasco.</p><p>Búscala abajo a la derecha del mapa.</p>',
cienciaM:()=>'<p>Los mayas miraban el <b>cielo</b> para saber cuándo sembrar. Anotaban todo con dibujos y números.</p><p>¿Qué respuesta se parece a eso?</p>',
valorN:()=>monedas(0,2,4,3)+'<p>En 243, el 2 está en las centenas: vale <b>200</b>. El 4 vale 40. El 3 vale 3.</p>',
compN:()=>cu('325 &nbsp;y&nbsp; 352')+'<p>Las centenas son iguales. En las decenas, 5 es más que 2. El mayor es <b>352</b>.</p>',
sumaN:()=>cu('126 + 38')+'<p>6 + 8 = 14: escribo 4 y llevo 1.<br>2 + 3 + 1 = 6.<br>Queda 1 centena. Son <b>164</b>.</p>',
restaN:()=>cu('52 − 17')+'<p>A 2 no le puedo quitar 7. Cambio una decena: 12 − 7 = 5.<br>Quedan 4 decenas: 4 − 1 = 3.<br>Son <b>35</b>.</p>',
serieN:()=>cu('20, 25, 30, …')+'<p>Aumenta de 5 en 5. Sigue <b>35</b>.</p>',
redonN:()=>cu('100 ··· 130 ·········· 200')+'<p>130 está a 30 pasos del 100 y a 70 del 200. La centena más cercana es <b>100</b>.</p>',
probN:()=>'<p>«Tenía 10 canicas y perdí 4.»</p><p>Perder es quitar: 10 − 4 = <b>6</b>. Siempre imagina qué pasó antes de hacer la cuenta.</p>',
arma:()=>EJ.valorN(),sube:()=>EJ.compN(),
repartoD:()=>cajas(2,3)+cu('6 ÷ 2 = 3')+'<p>Repartes 6 en 2 cajas, de uno en uno. A cada una le tocan 3.</p>',
agrupaD:()=>cajas(3,2)+cu('6 ÷ 2 = 3')+'<p>Tienes 6 y caben 2 en cada caja. Llenas 3 cajas.</p>',
basicaD:()=>cu('8 ÷ 2 = ▢')+'<p>Pregúntate: 2 por ¿cuánto? da 8. Como 2 × 4 = 8, la respuesta es <b>4</b>.</p>',
restoD:()=>cajas(2,3)+sueltos(1)+'<p>Repartes 7 en 2 cajas. Tocan 3 a cada una y <b>sobra 1</b>.</p>',
inversaD:()=>cu('▢ ÷ 2 = 5')+'<p>Dos cajas con 5 cada una. Antes de repartir había 2 × 5 = <b>10</b>.</p>',
grandeD:()=>cu('26 ÷ 2')+'<p>26 es 20 + 6.<br>20 ÷ 2 = 10<br>6 ÷ 2 = 3<br>10 + 3 = <b>13</b></p>',
claseP:()=>'<p>«El <b>perro</b> <b>negro</b> <b>ladra</b>.»</p><p><b>perro</b> nombra: sustantivo.<br><b>negro</b> dice cómo es: adjetivo.<br><b>ladra</b> dice qué hace: verbo.</p>',
acentoP:()=>'<p>Llama a alguien desde lejos: «¡To-<mark>MÁS</mark>!», «¡<mark>LU</mark>-pe!»</p><p>La sílaba que alargas es la más fuerte.</p>',
ortoP:()=>'<p>Busca palabras de la misma familia: <b>h</b>ueso, <b>h</b>uesudo. <b>V</b>aca, <b>v</b>aquero.</p><p>Casi siempre conservan la misma letra.</p>',
sinoP:()=>'<p><b>Sinónimos</b> (parecidos): feliz y contento.<br><b>Antónimos</b> (contrarios): feliz y triste.</p>',
puntoP:()=>'<p>«<mark>M</mark>i tía <mark>R</mark>osa canta<mark>.</mark>»</p><p>Mayúscula al empezar y en los nombres. Punto al terminar.</p>',
perimG:()=>rect(3,2)+'<p>Camina por la orilla: 3 + 2 + 3 + 2 = <b>10</b>.</p>',
areaG:()=>rect(3,2)+'<p>Son 2 filas de 3 cuadros: 2 × 3 = <b>6 cuadros</b>.</p>',
relojG:()=>reloj(4,10)+'<p>La corta pasó del 4. La larga está en el 2: 5, 10. Son las <b>4:10</b>.</p>',
anguloG:()=>angulo(90)+'<p>Así es un ángulo <b>recto</b>, como la esquina de una hoja. Más cerrado es agudo. Más abierto es obtuso.</p>',
figuraG:()=>poli(3)+'<p>Un <b>tri</b>ángulo tiene <b>3</b> lados y 3 esquinas.</p>',
reparte:()=>EJ.restoD(),tonica:()=>EJ.acentoP(),marco:()=>EJ.perimG(),pon:()=>EJ.relojG(),
canasta:d=>canastas(2,3)+`<p>Alguien pide 6 mangos y caben 3 por canasta: 3 + 3 = 6. Necesita <b>2 canastas</b>.</p><p>Ahora cuenta de ${d.c} en ${d.c} hasta ${d.t}.</p>`,
pinta:d=>d.p==d.d?EJ.leeF():tira(1,2)+tira(2,4)+`<p>Para servir ${fr(1,2)} de un queso de 4 partes, sirves 2.</p><p>Aquí divide ${d.p} partes en ${d.d} grupos iguales.</p>`,
clas:d=>d.g=='pal'?EJ.claseP():EJ.papel(),maya:()=>EJ.numM(),intrusa:()=>'<p>«El gato <mark>ladra</mark>.» Los gatos no ladran: esa es la palabra intrusa.</p>'};
const ejemplo=h=>`<div class="ejem" role="note"><h3>Un ejemplo fácil</h3>${EJ[h.h||h.tipo](h)}</div>`;

/* ================= VISTAS ================= */
const mapa=()=>{const[qm]=siguiente();return`<div class="mapa"><svg viewBox="-6 -4 805 510" role="group" aria-label="Mapa de México"><g transform="translate(5 9)">${ESTADOS.map(e=>`<path class="sombra" d="${e.d}"/>`).join('')}</g>${ESTADOS.map((e,i)=>{const mi=Object.values(MISIONES).some(m=>m.edo==e.id);
 const c=juegoE?(juegoE.ok.includes(e.id)?'bien':juegoE.no.includes(e.id)?'mal':''):sel==e.id?'sel':mi?'mis':S.edos.includes(e.id)?'c'+i%4:'';
 return`<path tabindex="0" role="button" aria-label="${juegoE?'Estado '+(i+1):e.n}" class="${c}" data-a="edo" data-v="${e.id}" d="${e.d}"/>`}).join('')}</svg>${juegoE?'':Object.entries(MISIONES).map(([k,m])=>`<button class="pin ${S.hecho[k+'reto']?'ya':''} ${qm==k?'hoy':''}" data-pin="${m.edo}" data-a="mision" data-v="${k}" aria-label="Misión: ${m.n}"><svg viewBox="0 0 44 52"><path d="M22 51C10 36 2 30 2 20a20 20 0 0 1 40 0c0 10-8 16-20 31Z" fill="#d01f6b" stroke="#fff" stroke-width="3"/><svg x="9" y="7" width="26" height="26" viewBox="0 0 24 24" fill="#ffc93c"><path d="M12 1.800l3.100 6.600 7.100.9-5.200 5 1.300 7.200L12 18l-6.300 3.500L7 14.300l-5.200-5 7.100-.9z"/></svg></svg></button>`).join('')}</div>`};
const papel=`<svg class="pap" viewBox="0 0 1500 56" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${picado(25)}</svg>`;
const V={
bienvenida:()=>`${papel}<section class="band mar" style="min-height:calc(100vh - 50px)"><div class="in hero"><div style="max-width:330px">${ave('')}</div><form id="alta" class="col"><h1 tabindex="-1">Exploradores de México</h1><p>Soy Huitzi. Mi nombre viene de <i>huitzilin</i>, que es colibrí en náhuatl. Volemos juntos por el país para aprender jugando.</p><label class="full">¿Cómo te llamas?<input id="nombre" maxlength="30" autocomplete="off" value="${esc(S.nombre)}" required></label><button class="amar gde">Empezar el viaje</button></form></div></section>`,
mapa(){const e=ESTADOS.find(x=>x.id==sel),[m,p]=siguiente(),M=TODAS[m];let g;
 if(juegoE){const o=ESTADOS.find(x=>x.id==juegoE.l[juegoE.i]);g=!o?`¡Terminaste! Encontraste <b>${juegoE.pts} de ${juegoE.l.length}</b> al primer intento.`:`${msg?msg+' ':''}${juegoE.cap?`¿En qué estado está la capital <b>${CAPITALES[o.id]}</b>?`:`¿Dónde está <b>${o.n}</b>?`}`}
 else g=e?(e.id=='cmx'?'<b>Ciudad de México</b> es la capital de todo el país.':`<b>${e.n}</b>. Su capital es ${CAPITALES[e.id]}.`):`¡Hola, ${esc(S.nombre)}! ${m=='dia'?'¡Ya completaste todas las misiones!':'¿Listo para volar?'}`;
 return`${papel}<section class="band mar"><div class="in hero"><div class="col lado"><div class="saluda full"><div>${ave(S.ropa)}</div><div class="globo" aria-live="polite">${g}</div></div>${juegoE?`<div class="row"><button class="amar" data-a="juegoE" data-v="${juegoE.cap?'cap':''}">Jugar otra vez</button><button data-a="finE">Volver al mapa</button></div>`:`<div class="sigue" style="background:${M.col}">${dib(M.art)}<div><p><b>Sigue aquí</b></p><h3>${m=='dia'?M.n:NP[p]+': '+M.tema}</h3></div><button class="pri gde" data-a="sigue" data-v="${m},${p}">¡Vamos!</button></div><div class="dato"><span>${S.nectar} gotas de néctar</span><span>${S.edos.length} de 32 estados</span>${S.racha>1&&[clave(),ayer()].includes(S.dia)?`<span>${S.racha} días seguidos</span>`:''}</div>`}</div><div>${mapa()}${juegoE?'':'<p style="text-align:center;margin:auto">Toca un estado para conocer su capital.</p>'}</div></div></section>
 ${juegoE?'':`<section class="band"><div class="in col"><h2>Misiones</h2><div class="misiones full">${Object.entries(MISIONES).map(([k,m])=>`<article class="mision" style="background:${m.col}"><div class="escena">${dib(m.art)}</div><div class="cu"><div class="col" style="gap:8px"><h3>${m.n}</h3><p><b>${m.tema}.</b> ${m.sub}</p><div class="av">${PASOS.map(p=>`<span class="${S.hecho[k+p]?'ya':''}">${S.hecho[k+p]?'✓ ':''}${NP[p]}</span>`).join('')}</div>${estr(S.est[k]||0)}</div><button class="pri" data-a="mision" data-v="${k}">${S.hecho[k+'reto']?'Volver a jugar':S.hecho[k+'aprende']?'Continuar':'Empezar'}</button></div></article>`).join('')}
 <article class="mision" style="background:${TODAS.exa.col}"><div class="escena">${dib('medalla')}</div><div class="cu"><div class="col" style="gap:8px"><h3>Examen: listo para cuarto</h3><p>16 preguntas de ocho temas, sin ejemplos ni segundos intentos. Al final sabrás qué repasar.</p></div><button class="pri" data-a="sigue" data-v="exa,reto">Hacer el examen</button></div></article>
 <article class="mision" style="background:${TODAS.dia.col}"><div class="escena">${dib('sol')}</div><div class="cu"><div class="col" style="gap:8px"><h3>Vuelo del día</h3><p>Cinco preguntas para repasar lo que más trabajo te ha costado.</p><div class="av"><span class="${S.hoy==clave()?'ya':''}">${S.hoy==clave()?'✓ Hecho hoy':'Pendiente hoy'}</span></div></div><button class="pri" data-a="sigue" data-v="dia,reto">Volar</button></div></article></div>
 <h2>El porqué de las cosas</h2><p>¿Por qué 1/8 es más pequeño que 1/4? ¿Por qué los cactus tienen espinas? Hay ${TODASL.length} preguntas por descubrir.</p><button class="pri" data-a="ir" data-v="porques">Descubrir porqués</button><h2>Juegos con el mapa</h2><div class="row"><button class="amar" data-a="juegoE" data-v="">¿Dónde está el estado?</button><button class="amar" data-a="juegoE" data-v="cap">¿De quién es la capital?</button></div></div></section>`}`},
album:()=>{const n=ESTAMPAS.filter(tiene).length;return`${papel}<section class="band mar"><div class="in col"><h1 tabindex="-1">Mi álbum</h1><p>${n} de ${ESTAMPAS.length} estampas</p><div class="album full">${ESTAMPAS.map(e=>timbre(e,tiene(e))).join('')}</div></div></section>`},
huitzi:()=>{const p=ROPA.find(r=>r[2]>S.nectar);return`${papel}<section class="band mar"><div class="in hero"><div style="max-width:360px;padding:14px">${ave(S.ropa)}</div><div class="col"><h1 tabindex="-1">Viste a Huitzi</h1><p>Tienes <b>${S.nectar} gotas de néctar</b>. ${p?`Con ${p[2]} abres: ${p[1].toLowerCase()}.`:'¡Ya abriste todo!'} Ganas néctar al aprender y responder.</p><div class="row">${ROPA.map(r=>`<button data-a="ropa" data-v="${r[0]}" aria-pressed="${S.ropa==r[0]}" class="${S.ropa==r[0]?'amar':''}" ${S.nectar<r[2]?'disabled':''}>${r[1]}${S.nectar<r[2]?` · ${r[2]} gotas`:''}</button>`).join('')}</div></div></div></section>`},
familia(){const w=flojos().slice(0,4),pr=progreso();
 return`${papel}<section class="band"><div class="in col"><h1 tabindex="-1">Para la familia</h1>${aviso?`<div class="aviso solo si" role="status">${aviso}</div>`:''}<div class="fam full"><div class="col"><h2>Avance</h2>${S.hist.length?`<div class="prog">${pr.map(p=>`<div><span>${p.t}</span><span>${p.v}% a la primera</span><u><i style="width:${p.v}%"></i></u></div>`).join('')}</div>${w.length?`<p><b>Conviene reforzar:</b> ${w.map(x=>HAB[x]).join(', ')}.</p>`:'<p>Por ahora no hay temas por reforzar.</p>'}${compara()?`<h3>Examen general</h3>${compara()}`:''}<button class="wa gde" data-a="comparte">Compartir resumen como imagen</button><div id="plan"></div><table class="hist"><thead><tr><th>Día</th><th>Tema</th><th>A la primera</th><th>Tiempo</th></tr></thead><tbody>${S.hist.slice(-8).reverse().map(h=>`<tr><td>${fecha(h.f)}</td><td>${TODAS[h.m].tema}</td><td>${h.a} de ${h.n}</td><td>${tiempo(h.t)}</td></tr>`).join('')}</tbody></table>`:'<p>Aquí aparecerán los resultados cuando termine su primer reto.</p>'}</div>
 <div class="col"><h2>Ajustes</h2><label class="full">Nombre del explorador<input id="nombre" maxlength="30" autocomplete="off" value="${esc(S.nombre)}"></label><label class="full">WhatsApp para enviar solo texto<input id="tel" inputmode="tel" maxlength="20" autocomplete="off" placeholder="10 dígitos" value="${esc(S.tel)}"></label><p>Es opcional y se guarda solo en este aparato. Para enviar la imagen, el contacto se elige en WhatsApp.</p><div class="row"><button data-a="son">Sonidos: ${S.son?'sí':'no'}</button><button data-a="voz">Voz de Huitzi: ${S.voz?'sí':'no'}</button></div></div>
 <div class="col"><h2>Respaldo del avance</h2><p>El avance se guarda solo en este navegador, y el teléfono puede borrarlo si pasan días sin jugar. Envíate el código por WhatsApp una vez por semana.</p>${S.hist.length?`<p><b>${S.resp?'Último respaldo: '+fecha(S.resp):'Todavía no hay respaldo'}.</b></p>`:''}<button class="wa gde" data-a="mandaCod">Enviar respaldo</button><p>Para recuperar el avance, pega aquí el código.</p><label class="full">Código<textarea id="codigo" rows="3" spellcheck="false"></textarea></label><div class="row"><button data-a="copiaCod">Copiar mi código</button><button data-a="ponCod">Usar este código</button></div></div>
 <div class="col"><h2>Empezar de cero</h2>${confirmar?'<p>Se borrarán estampas, néctar y resultados de este aparato.</p><div class="row"><button class="pri" data-a="borra">Sí, borrar todo</button><button data-a="noBorra">Cancelar</button></div>':'<button data-a="pideBorra">Borrar el avance</button>'}<p style="font-size:14px">Voz y sonidos creados con ElevenLabs (elevenlabs.io). Mapa: @svg-maps/mexico, de Victor Cazanave, licencia CC BY 4.0, con colores y sombra modificados.</p></div></div></div></section>`},
porques(){const f=flojos().map(leccionDe).filter((l,i,a)=>l&&!S.leido[l.id]&&a.indexOf(l)==i).slice(0,3),n=Object.keys(S.leido).length;
 return`${papel}<section class="band mar"><div class="in col"><h1 tabindex="-1">El porqué de las cosas</h1><p>Elige una pregunta, piensa tu respuesta y descubre la explicación. Llevas ${n} de ${TODASL.length}.</p>${f.length?`<div class="sigue" style="background:${TODAS.dia.col};grid-template-columns:1fr"><p><b>Te pueden ayudar</b></p>${f.map(tarL).join('')}</div>`:''}</div></section><section class="band"><div class="in col" style="gap:34px">${Object.entries(LECCIONES).map(([m,l])=>`<div class="col full"><div class="row" style="flex-wrap:nowrap">${dib(MISIONES[m].art,'style="width:62px;flex:none"')}<h2>${MISIONES[m].tema}</h2></div><div class="porq full">${l.map(tarL).join('')}</div></div>`).join('')}</div></section>`},
leccion(){const l=TODASL.find(x=>x.id==L.id),m=MISIONES[l.m],i=L.i,vuelve=S.ses?.paso?'Volver a la misión':'Ver más porqués',q=l.q;
 const c=[()=>`<h2 tabindex="-1">${txt(l.t)}</h2><div class="mesa col">${l.ve()}</div><div class="ejem"><h3>Piensa primero</h3><p><b>${txt(l.piensa)}</b></p></div><button class="pri gde" data-a="lsig">Ya pensé, ¡quiero saber!</button>`,
 ()=>`<h2 tabindex="-1">El porqué</h2><div class="mesa col">${l.por()}</div><div class="ejem"><h3>En tu vida</h3><p>${l.vida}</p></div><button class="pri gde" data-a="lsig">Comprobar lo que aprendí</button>`,
 ()=>`<h2 tabindex="-1">${txt(q[0])}</h2><div class="ops largo">${L.o.map((o,k)=>{const n=L.no.includes(k);return`<button data-a="lresp" data-v="${k}" class="${L.ok&&o==q[1][0]?'si':n?'no':''}" ${L.ok||n?'disabled':''}>${txt(o)}</button>`}).join('')}</div>${L.ok?dice(1,'¡Eso es! '+q[2]):L.no.length?dice(0,'Todavía no. Puedes volver a ver el porqué.'):''}${L.ok?`${L.gana?`<p><b>Ganaste ${L.gana} gotas de néctar.</b></p>`:''}<button class="pri gde" data-a="lfin">${vuelve}</button>`:'<button data-a="latras">Ver el porqué otra vez</button>'}`][i]();
 return`<div class="tira" style="background:${m.col}"><div class="in est8"><button data-a="lfin">${S.ses?.paso?'Volver':'Salir'}</button><div class="barra" role="img" aria-label="${i+1} de 3"><i style="width:${(L.ok?3:i)/3*100}%"></i></div><b>${i+1} de 3</b></div></div><section class="band"><div class="in col est8">${c}${bVoz}</div></section>`},
mision(){const s=S.ses,m=TODAS[s.m];
 if(!s.paso)return`<section class="cab" style="background:${m.col}"><div class="in est8">${dib(m.art)}<div class="col"><h1 tabindex="-1">${m.n}</h1><p>${m.sub}</p></div></div></section><section class="band"><div class="in col est8"><ol class="pasos">${[['aprende','Toca y descubre cómo funciona'],['juega','Practica sin calificación'],['reto',m.reto]].map((p,i,a)=>{const ya=S.hecho[s.m+p[0]],si=!ya&&(!i||S.hecho[s.m+a[i-1][0]]);return`<li><button class="${si?'pri':''}" data-a="paso" data-v="${p[0]}"><span>${NP[p[0]]}<small>${p[1]}</small></span><span>${ya?'✓ Listo':si?'¡Vamos!':''}</span></button></li>`}).join('')}</ol><h2>Descubre el porqué</h2><div class="porq full">${LECCIONES[s.m].map(tarL).join('')}</div><button data-a="ir" data-v="mapa">Volver al mapa</button></div></section>`;
 const tot=s.d.length;
 return`<div class="tira" style="background:${m.col}"><div class="in est8"><button data-a="${SUELTAS.includes(s.m)?'ir':'mision'}" data-v="${SUELTAS.includes(s.m)?'mapa':s.m}">Salir</button><div class="barra" role="img" aria-label="${s.fin?'Terminado':`${s.i+1} de ${tot}`}"><i style="width:${(s.fin?tot:s.i)/tot*100}%"></i></div><b>${s.fin?'':`${s.i+1} de ${tot}`}</b></div></div><section class="band"><div class="in col est8">${s.fin?fin(s):P[s.paso](s)}</div></section>`}};
const tarL=l=>`<button class="tarl" data-a="leccion" data-v="${l.id}"><span>${txt(l.t)}</span>${S.leido[l.id]?'<small>✓ Visto</small>':''}</button>`;
const bPor=h=>{const l=leccionDe(h);return l?`<button class="amar" data-a="leccion" data-v="${l.id}">Entender el porqué</button>`:''};
const timbre=(e,ya)=>`<div class="timbre ${ya?'':'falta'}">${dib(e[2],`style="background:${ya?MISIONES[e[0]].col:'#eee'}"`)}<h3>${e[3]}</h3><span>${ya?e[4]:COMO[e[1]]+' en '+MISIONES[e[0]].n+'.'}</span></div>`;
const FRASE=[['quién','Doña Rosa'],['cuándo','ayer por la mañana'],['dónde','en el mercado de Morelia'],['qué hizo','vendió cincuenta corundas']];
const IDEA=['Las abejas viven juntas y se reparten el trabajo.','Unas limpian la colmena.','Otras cuidan a las crías.','Las más grandes salen a buscar néctar.'];
const PISTAS=['Mateo se puso las botas de hule.','Tomó su paraguas azul.','Al salir, saltó sobre un charco.'];
const elige=(l,v)=>`<div class="row">${l.map(([k,t])=>`<button class="${v==k?'amar':''}" data-a="pon" data-v="${k}" aria-pressed="${v==k}">${t}</button>`).join('')}</div>`;
const FALTA={sol:['Sin sol','Las plantas no pueden fabricar su alimento. Poco a poco, todos se quedan sin comida.'],planta:['Sin plantas','El chapulín no tiene qué comer. Después, la lagartija y la aguililla pasan hambre.'],aguililla:['Sin aguililla','Al principio hay demasiadas lagartijas. Se comen a casi todos los chapulines y el equilibrio se rompe.']};
const CIUDAD={cenote:['Cenote','Es un pozo natural de agua dulce. De ahí tomaban agua, y también era un lugar sagrado.'],milpa:['Milpa','Es el campo donde maíz, frijol y calabaza crecen juntos y se ayudan.'],pelota:['Juego de pelota','Golpeaban una pelota de hule pesada. Era deporte y también ceremonia.'],codice:['Códice','Es un libro doblado como acordeón, con dibujos sobre el cielo y las fechas importantes.']};
const TIPOS=[['sus','Sustantivo'],['adj','Adjetivo'],['ver','Verbo']];
const FUERTE={ultima:['ca-MIÓN','La última es la fuerte. Se llama palabra <b>aguda</b>.'],penultima:['ca-MI-sa','La penúltima es la fuerte. Se llama palabra <b>grave</b>.'],ante:['MÚ-si-ca','La antepenúltima es la fuerte. Se llama <b>esdrújula</b> y siempre lleva acento escrito.']};
const REGLAS={mb:['m antes de b y p','ta<b>mb</b>ién, ca<b>mp</b>o, so<b>mb</b>ra'],hue:['h antes de ue','<b>hue</b>so, <b>hue</b>vo, <b>hue</b>rta'],zc:['z cambia por c','pez y pe<b>ce</b>s, lápiz y lápi<b>ce</b>s'],br:['b antes de r y l','li<b>br</b>o, ca<b>bl</b>e, <b>br</b>azo']};
const SIGNOS={mayus:['Mayúscula','<b>M</b>i amiga <b>A</b>na vive en <b>S</b>altillo. Va al empezar y en nombres propios.'],coma:['Coma','Vi huesos<b>,</b> dientes<b>,</b> garras y huellas. Separa una lista.'],preg:['¿ ?','<b>¿</b>Cuándo vivieron los dinosaurios<b>?</b> Abre y cierra la pregunta.'],punto:['Punto','El museo cierra a las seis<b>.</b> Avisa que la idea terminó.']};
const pasos=(x,l,fin)=>l.slice(0,x.v+1).map(cua).join('')+(x.v<l.length-1?`<button data-a="ver">Ver el paso ${x.v+1}</button>`:`<b>${fin}</b>`);
const AP={
num:x=>[
()=>{const n=x.m*1000+x.c*100+x.d*10+x.u;return`<h2 tabindex="-1">Cada lugar vale diez veces más</h2><p>Agrega y quita monedas. Mira cómo cambia el número.</p><div class="mesa col">${cua(mil(n))}${monedas(x.m,x.c,x.d,x.u)}${mm('m','Miles',x.m,0,9)}${mm('c','Centenas',x.c,0,9)}${mm('d','Decenas',x.d,0,9)}${mm('u','Unidades',x.u,0,9)}</div>`},
()=>`<h2 tabindex="-1">Suma y lleva</h2><p>Empieza por las unidades. Si juntas diez, cámbialas por una del siguiente lugar.</p><div class="mesa col">${pasos(x,['368 + 275','8 + 5 = 13: escribo 3, llevo 1','6 + 7 + 1 = 14: escribo 4, llevo 1','3 + 2 + 1 = 6','368 + 275 = 643'],'¡Listo! Revisa: 400 + 300 son 700, y 643 está cerca.')}</div>`,
()=>`<h2 tabindex="-1">Resta con cambio</h2><p>Si arriba no alcanza, cambia una del lugar vecino por diez.</p><div class="mesa col">${pasos(x,['432 − 158','A 2 no le quito 8. Cambio: 12 − 8 = 4','A 2 no le quito 5. Cambio: 12 − 5 = 7','3 − 1 = 2','432 − 158 = 274'],'Comprueba sumando: 274 + 158 = 432.')}</div>`,
()=>{const c=Math.floor(x.n/100)*100,r=Math.round(x.n/100)*100;return`<h2 tabindex="-1">¿Cuál centena está más cerca?</h2><p>Mueve el número por la recta.</p><div class="mesa col"><svg class="geo" viewBox="0 0 320 84" role="img" aria-label="Recta de 300 a 400, marca en ${x.n}"><path d="M20 50H300" stroke="#14282b" stroke-width="4" stroke-linecap="round"/>${[0,1,2,3,4,5,6,7,8,9,10].map(i=>`<path d="M${20+i*28} ${i%5?44:38}V${i%5?56:62}" stroke="#14282b" stroke-width="3"/>`).join('')}<g font-size="17" font-weight="900" text-anchor="middle" fill="#14282b"><text x="20" y="81">300</text><text x="160" y="81">350</text><text x="298" y="81">400</text></g><circle cx="${20+(x.n-300)*2.8}" cy="50" r="10" fill="#d01f6b"/><text x="${20+(x.n-300)*2.8}" y="26" font-size="20" font-weight="900" text-anchor="middle" fill="#a3124f">${x.n}</text></svg>${mm('n','Número',x.n,310,390,10)}<b>${x.n==350?'Está justo a la mitad. Cuando pasa eso, subimos a 400.':`Está más cerca de ${r}.`}</b></div>`}],
div:x=>[
()=>`<h2 tabindex="-1">Dividir es repartir parejo</h2><p>Hay 12 jitomates y 3 cajas. Da uno a cada caja hasta terminar.</p><div class="mesa col">${cajas(3,x.v)}${sueltos(12-3*x.v)}${x.v<4?'<button data-a="ver">Dar uno a cada caja</button>':cua('12 ÷ 3 = 4')+'<b>A cada caja le tocaron 4.</b>'}</div>`,
()=>`<h2 tabindex="-1">Dividir es multiplicar al revés</h2><p>La misma mesa te da tres cuentas.</p><div class="mesa col">${arr(3,5)}${cua('3 × 5 = 15')}${x.v>0?cua('15 ÷ 3 = 5'):''}${x.v>1?cua('15 ÷ 5 = 3'):''}${x.v<2?'<button data-a="ver">Ver otra cuenta</button>':'<b>Si sabes las tablas, ya sabes dividir.</b>'}</div>`,
()=>`<h2 tabindex="-1">A veces sobran</h2><p>Cambia los números y mira cuántos quedan fuera.</p><div class="mesa col">${cajas(x.d,Math.floor(x.t/x.d))}${sueltos(x.t%x.d)}${mm('t','Jitomates',x.t,6,24)}${mm('d','Cajas',x.d,2,6)}<b>Tocan ${Math.floor(x.t/x.d)} por caja y ${x.t%x.d==1?'sobra 1':x.t%x.d?'sobran '+x.t%x.d:'no sobra nada'}.</b></div>`,
()=>`<h2 tabindex="-1">Divide números grandes por partes</h2><p>Separa 84 en 80 + 4. Reparte cada parte entre 4.</p><div class="mesa col">${cua('84 ÷ 4')}${x.v>0?cua('80 ÷ 4 = 20'):''}${x.v>1?cua('4 ÷ 4 = 1'):''}${x.v>2?cua('20 + 1 = 21'):''}${x.v<3?`<button data-a="ver">Ver el paso ${x.v+1}</button>`:'<b>¡Listo! Y si multiplicas 21 × 4, vuelves a 84.</b>'}</div>`],
pal:x=>[
()=>`<h2 tabindex="-1">Cada palabra tiene un trabajo</h2><p>Toca un tipo de palabra y mira cuál se ilumina.</p><div class="mesa col"><p class="lee">El ${[['sus','dinosaurio'],['adj','hambriento'],['ver','buscaba']].map(([k,t])=>x.v==k?`<mark>${t}</mark>`:t).join(' ')} hojas.</p>${elige(TIPOS,x.v)}<p>${{sus:'El sustantivo <b>nombra</b> personas, animales, lugares o cosas.',adj:'El adjetivo dice <b>cómo es</b> el sustantivo.',ver:'El verbo dice <b>qué hace</b> o qué le pasa.'}[x.v]||'¿Quién? ¿Cómo es? ¿Qué hace?'}</p></div>`,
()=>`<h2 tabindex="-1">Una sílaba suena más fuerte</h2><p>Di cada palabra en voz alta.</p><div class="mesa col">${elige(Object.keys(FUERTE).map(k=>[k,FUERTE[k][0].replace(/-/g,'').toLowerCase()]),x.v)}${x.v?cua(FUERTE[x.v][0])+`<p>${FUERTE[x.v][1]}</p>`:'<p>¿En qué parte sube tu voz?</p>'}</div>`,
()=>`<h2 tabindex="-1">Reglas que te ayudan a escribir</h2><p>Toca cada regla y busca las letras marcadas.</p><div class="mesa col">${elige(Object.entries(REGLAS).map(([k,v])=>[k,v[0]]),x.v)}<p class="lee">${REGLAS[x.v]?.[1]||'Estas reglas funcionan muchas veces.'}</p></div>`,
()=>`<h2 tabindex="-1">Los signos guían al lector</h2><p>Sin ellos, el texto se vuelve un enredo.</p><div class="mesa col">${elige(Object.entries(SIGNOS).map(([k,v])=>[k,v[0]]),x.v)}<p class="lee">${SIGNOS[x.v]?.[1]||'¿Qué signo quieres ver?'}</p></div>`],
geo:x=>[
()=>`<h2 tabindex="-1">La orilla y el interior</h2><p>Cambia el tejido. La orilla roja es el <b>perímetro</b>. Los cuadros de adentro son el <b>área</b>.</p><div class="mesa col">${rect(x.a,x.b)}${mm('a','Ancho',x.a,1,8)}${mm('b','Alto',x.b,1,6)}<div><b>Perímetro:</b> ${x.a} + ${x.b} + ${x.a} + ${x.b} = ${2*(x.a+x.b)}</div><div><b>Área:</b> ${x.b} × ${x.a} = ${x.a*x.b} cuadros</div></div>`,
()=>`<h2 tabindex="-1">Lee el reloj</h2><p>La corta marca la hora. La larga, los minutos: cada número vale 5.</p><div class="mesa col"><div class="row">${reloj(x.h,x.m)}<div class="cuenta">${hora(x.h,x.m)}</div></div>${mm('h','Hora',x.h,1,12)}${mm('m','Minutos',x.m,0,55,5)}<p>${{0:'Es la hora en punto.',15:'También se dice «y cuarto».',30:'También se dice «y media».',45:'Falta un cuarto para la siguiente hora.'}[x.m]||'Cuenta de 5 en 5 desde el 12.'}</p></div>`,
()=>`<h2 tabindex="-1">Los ángulos son aberturas</h2><p>Compara cada uno con la esquina de una hoja.</p><div class="mesa col">${elige(['Agudo','Recto','Obtuso','Llano'].map(a=>[a,a]),x.v)}${angulo({Agudo:40,Recto:90,Obtuso:135,Llano:180}[x.v])}<p>${{Agudo:'Más <b>cerrado</b> que la esquina de una hoja.',Recto:'<b>Igual</b> que la esquina de una hoja: mide 90 grados.',Obtuso:'Más <b>abierto</b> que la esquina de una hoja.',Llano:'Totalmente abierto: forma una <b>línea recta</b>.'}[x.v]}</p></div>`],
mul:x=>[
()=>`<h2 tabindex="-1">Multiplicar es juntar grupos iguales</h2><p>Cambia las canastas y los mangos. Mira qué pasa con la cuenta.</p><div class="mesa col">${canastas(x.f,x.c)}${mm('f','Canastas',x.f,1,6)}${mm('c','Mangos',x.c,1,9)}<div>${Array(x.f).fill(x.c).join(' + ')} = ${x.f*x.c}</div>${cua(`${x.f} × ${x.c} = ${x.f*x.c}`)}</div>`,
()=>`<h2 tabindex="-1">Gira la mesa: el total no cambia</h2><p>${x.f} filas de ${x.c}. Gírala y cuenta otra vez.</p><div class="mesa col">${arr(x.f,x.c)}${cua(`${x.f} × ${x.c} = 15`)}<button data-a="gira">Girar la mesa</button></div><p>Si sabes 3 × 5, ¡ya sabes 5 × 3!</p>`,
()=>`<h2 tabindex="-1">Parte una tabla difícil</h2><p>8 × 7 parece difícil. Mueve el corte y busca dos partes fáciles.</p><div class="mesa col">${arr(8,7,x.k)}<label class="full">Filas en la parte amarilla<input id="corte" type="range" min="1" max="7" value="${x.k}"></label><div>${x.k} × 7 = ${x.k*7} &nbsp;y&nbsp; ${8-x.k} × 7 = ${(8-x.k)*7}</div>${cua(`${x.k*7} + ${(8-x.k)*7} = 56`)}${x.k==5?'<b>¡Buen corte! La tabla del 5 es muy fácil.</b>':''}</div>`,
()=>{const d=Math.floor(x.n/10)*10,u=x.n%10;return`<h2 tabindex="-1">Multiplica números grandes</h2><p>Separa ${x.n} en ${d} + ${u}. Multiplica cada parte y suma.</p><div class="mesa col">${cua(`${x.a} × ${x.n}`)}${x.v>0?cua(`${x.a} × ${d} = ${x.a*d}`):''}${x.v>1?cua(`${x.a} × ${u} = ${x.a*u}`):''}${x.v>2?cua(`${x.a*d} + ${x.a*u} = ${x.a*x.n}`):''}<button data-a="${x.v<3?'ver':'otro'}">${x.v<3?'Ver el paso '+(x.v+1):'Otro ejemplo'}</button></div>`}],
lec:x=>[
()=>`<h2 tabindex="-1">Lee como detective</h2><p>Toca una pregunta y mira dónde está la respuesta.</p><div class="mesa col"><p class="lee"><span>${FRASE.map((f,i)=>(x.v==f[0]?`<mark>${f[1]}</mark>`:f[1])+(i<2?', ':i<3?' ':'')).join('')}.</span></p>${elige(FRASE.map(f=>[f[0],`¿${f[0][0].toUpperCase()+f[0].slice(1)}?`]),x.v)}</div>`,
()=>`<h2 tabindex="-1">Encuentra la idea principal</h2><p>La idea principal es la que abarca a todas las demás. Tócala.</p><div class="mesa lee"><p>${IDEA.map((t,i)=>`<button class="fr ${x.v==i?(i?'no':'si'):''}" data-a="idea" data-v="${i}">${t}</button>`).join(' ')}</p></div>${x.v>=0?dice(x.v==0,x.v==0?'¡Esa es! Las otras oraciones son ejemplos de cómo se reparten el trabajo.':'Ese es un detalle. Busca la oración que explica a todas las demás.'):''}`,
()=>`<h2 tabindex="-1">Descubre lo que el texto no dice</h2><p>Junta las pistas. ¿Qué tiempo hace?</p><div class="mesa col lee">${PISTAS.slice(0,x.v+1).map(p=>`<p>${p}</p>`).join('')}${x.v<2?'<button data-a="ver">Otra pista</button>':cua('¡Llovió!')+'<p>El texto nunca dice «lluvia», pero las pistas juntas lo muestran. Eso es deducir.</p>'}</div>`],
fra:x=>[
()=>`<h2 tabindex="-1">Una fracción son partes iguales</h2><p>Abajo va en cuántas partes cortas el queso. Arriba, cuántas tomas.</p><div class="mesa col"><div class="row">${rueda(i=>i<x.n,x.d)}<div style="font-size:52px">${fr(x.n,x.d)}</div></div>${mm('n','Tomas',x.n,1,x.d)}${mm('d','Partes',x.d,2,10)}${x.n==x.d?'<b>¡Tomaste el queso entero!</b>':''}</div>`,
()=>`<h2 tabindex="-1">Más cortes, partes más chicas</h2><p>Corta el queso en más partes. ¿Qué le pasa a tu rebanada?</p><div class="mesa col"><div class="row">${rueda(i=>i<1,x.d)}<div style="font-size:52px">${fr(1,x.d)}</div></div>${mm('d','Partes',x.d,2,10)}<b>${x.d>5?'¡Qué rebanada tan pequeña!':'Tu rebanada todavía es grande.'}</b></div>`,
()=>{const k=2**x.v;return`<h2 tabindex="-1">Distinto nombre, misma cantidad</h2><p>Corta cada parte a la mitad. Lo pintado no crece ni se achica.</p><div class="mesa col">${tira(k,2*k)}<div style="font-size:40px">${Array.from({length:x.v+1},(_,i)=>fr(2**i,2**i*2)).join(' = ')}</div>${x.v<2?'<button data-a="ver">Cortar otra vez</button>':'<b>¡Son fracciones equivalentes!</b>'}</div>`},
()=>`<h2 tabindex="-1">Suma partes del mismo tamaño</h2><p>Si las partes son iguales, solo sumas las de arriba.</p><div class="mesa col">${cua(`${x.a}/${x.d} + ${x.b}/${x.d}`)}${tira(x.v>1?x.a+x.b:x.v?x.a:0,x.d)}${x.v>0?`<div>Pinta ${x.a} partes.</div>`:''}${x.v>1?`<div>Pinta ${x.b} más. Hay ${x.a+x.b} pintadas.</div>`:''}${x.v>2?cua(`${x.a+x.b}/${x.d}`):''}<button data-a="${x.v<3?'ver':'otro'}">${x.v<3?'Ver el paso '+(x.v+1):'Otro ejemplo'}</button></div>`],
eco:x=>[
()=>`<h2 tabindex="-1">Así viaja la energía</h2><p>En el desierto, cada ser vivo le pasa energía al siguiente.</p><div class="mesa col">${['El Sol da luz.','La planta fabrica su alimento con esa luz.','El chapulín se come la planta.','La lagartija se come al chapulín.','La aguililla se come a la lagartija.'].slice(0,x.v+1).map(t=>`<b>${t}</b>`).join('<span aria-hidden="true">↓</span>')}${x.v<4?'<button data-a="ver">¿Y después?</button>':'<p>Esto es una <b>cadena alimenticia</b>.</p>'}</div>`,
()=>`<h2 tabindex="-1">Cada quien tiene su trabajo</h2><p>Toca cada papel para conocerlo.</p><div class="mesa col">${elige(CAJONES.map(c=>[c,c]),x.v)}${dib(x.v=='Productor'?'cardon':x.v=='Consumidor'?'ballena':x.v?'oyamel':'sol','style="height:120px"')}<p>${{Productor:'<b>Fabrica su alimento</b> con la luz del sol. Ejemplo: el cardón.',Consumidor:'<b>Come a otros</b> seres vivos. Ejemplo: la ballena gris.',Descomponedor:'<b>Deshace los restos</b> y alimenta el suelo. Ejemplo: los hongos que crecen junto a un árbol.'}[x.v]||'¿Quién fabrica, quién come y quién deshace?'}</p></div>`,
()=>`<h2 tabindex="-1">¿Y si falta alguien?</h2><p>Quita una pieza y mira qué pasa.</p><div class="mesa col">${elige(Object.entries(FALTA).map(([k,v])=>[k,v[0]]),x.v)}<p>${FALTA[x.v]?.[1]||'En un ecosistema todos están conectados.'}</p></div>`],
may:x=>[
()=>`<h2 tabindex="-1">Cuenta como los mayas</h2><p>Un punto vale 1. Una barra vale 5. La concha vale 0.</p><div class="mesa col"><div class="row">${maya(x.n%5,Math.floor(x.n/5))}<div class="cuenta">= ${x.n}</div></div>${mm('n','Número',x.n,0,19)}<p>${x.n%5==0&&x.n?'¡Cinco puntos se cambian por una barra!':x.n?`${Math.floor(x.n/5)} × 5 + ${x.n%5} = ${x.n}`:'La concha significa que no hay nada.'}</p></div>`,
()=>`<h2 tabindex="-1">Una pirámide que es calendario</h2><p>El Castillo de Chichén Itzá tiene 4 escaleras de 91 escalones. Súbelas.</p><div class="mesa col">${dib('piramide','style="height:150px"')}${cua(x.v>4?'364 + 1 = 365':`${x.v} × 91 = ${x.v*91}`)}${x.v<5?`<button data-a="ver">${x.v<4?'Subir la escalera '+(x.v+1):'Subir a la plataforma'}</button>`:'<b>¡365, como los días del año!</b>'}</div>`,
()=>`<h2 tabindex="-1">Pasea por la ciudad</h2><p>Toca cada lugar u objeto.</p><div class="mesa col">${elige(Object.entries(CIUDAD).map(([k,v])=>[k,v[0]]),x.v)}<p>${CIUDAD[x.v]?.[1]||'¿Qué quieres conocer primero?'}</p></div>`]};
const J={
arma(d,x){const v=['m','c','d','u'].map(k=>x[k]||0);return`<h2 tabindex="-1">Junta ${mil(d.n)} pesos</h2><p>Usa las monedas que necesites. ¡Cuidado con los ceros!</p><div class="mesa col">${monedas(...v)}${x.ok?cua(mil(d.n)):mm('m','De 1,000',v[0],0,9)+mm('c','De 100',v[1],0,9)+mm('d','De 10',v[2],0,9)+mm('u','De 1',v[3],0,9)}</div>${x.ok?'':'<button class="pri gde" data-a="cuenta">Contar mi dinero</button>'}`},
sube(d,x){const e=x.e||[];return`<h2 tabindex="-1">Ordena de menor a mayor</h2><p>Toca primero el número más pequeño.</p>${e.length?`<div class="mesa">${cua(e.map(mil).join(' &lt; '))}</div>`:''}<div class="ops">${d.l.filter(n=>!e.includes(n)).map(n=>`<button data-a="sube" data-v="${n}">${mil(n)}</button>`).join('')}</div>`},
reparte(d,x){const t=d.d*d.q+d.s,n=x.n||0,s=t-n*d.d;return`<h2 tabindex="-1">Reparte ${t} jitomates en ${d.d} cajas</h2><p>Todas deben llevar lo mismo. Da vueltas hasta que ya no alcance.</p><div class="mesa col">${cajas(d.d,n)}<b>${s==1?'Queda 1 jitomate':`Quedan ${s} jitomates`}</b>${sueltos(s)}</div>${x.ok?'':'<div class="row"><button class="amar" data-a="vuelta">Dar uno a cada caja</button><button class="pri" data-a="cierra">Ya no alcanza</button></div>'}`},
tonica(d,x){const w=TONICAS[d.i],s=w.slice(0,-1);return`<h2 tabindex="-1">¿Qué sílaba suena más fuerte?</h2><p>Di la palabra en voz alta: <b>${s.join('')}</b>.</p><div class="row">${s.map((t,i)=>`<button style="font-size:28px;min-height:70px;opacity:1" class="${x.ok&&i==w[w.length-1]?'amar':''}" data-a="silaba" data-v="${i}" ${x.ok?'disabled':''}>${t}</button>`).join('')}</div>`},
marco:(d,x)=>`<h2 tabindex="-1">Teje un rectángulo con orilla de ${d.p} cm</h2><p>Cada cuadro mide 1 cm de lado. Hay varias respuestas correctas.</p><div class="mesa col">${rect(x.a||2,x.b||1)}${x.ok?'':mm('a','Ancho',x.a||2,1,8)+mm('b','Alto',x.b||1,1,8)}</div>${x.ok?'':'<button class="pri gde" data-a="mide">Medir la orilla</button>'}`,
pon:(d,x)=>`<h2 tabindex="-1">Pon el reloj a las ${hora(d.h,d.m)}</h2><p>Mueve las manecillas con los botones.</p><div class="mesa col">${reloj(x.h??12,x.m??0)}${x.ok?'':mm('h','Hora',x.h??12,1,12)+mm('m','Minutos',x.m??0,0,55,5)}</div>${x.ok?'':'<button class="pri gde" data-a="daHora">¡Listo!</button>'}`,
canasta:(d,x)=>`<h2 tabindex="-1">${d.q} pide ${d.t} mangos</h2><p>En cada canasta caben ${d.c}. ¿Cuántas canastas necesita?</p><div class="mesa">${canastas(x.n||0,d.c)}</div>${x.ok?'':`<div class="row"><button data-a="can" data-v="-1" ${x.n?'':'disabled'}>Quitar</button><button class="amar" data-a="can" data-v="1" ${(x.n||0)>9?'disabled':''}>Poner canasta</button><button class="pri" data-a="entrega" ${x.n?'':'disabled'}>Entregar</button></div>`}`,
orden(d,x){const o=ORDENA[d.i],e=x.e||[];return`<h2 tabindex="-1">Ordena: ${o.t}</h2><p>${o.ay||'Toca las oraciones en el orden en que pasaron.'}</p>${e.length?`<ol class="mesa lee" style="padding-left:44px">${e.map(i=>`<li>${o.e[i]}</li>`).join('')}</ol>`:''}<div class="ops largo">${d.mz.filter(i=>!e.includes(i)).map(i=>`<button data-a="orden" data-v="${i}">${o.e[i]}</button>`).join('')}</div>`},
intrusa(d,x){const f=INTRUSAS[d.i];return`<h2 tabindex="-1">Caza la palabra intrusa</h2><p>Una palabra no tiene sentido. ¡Atrápala!</p><div class="mesa lee"><p>${f[0].split(' ').map(w=>`<button class="fr ${x.ok&&limpia(w)==f[1]?'si':''}" data-a="caza" data-v="${esc(limpia(w))}" ${x.ok?'disabled style="opacity:1"':''}>${w}</button>`).join(' ')}</p></div>`},
pinta:(d,x)=>`<h2 tabindex="-1">Sirve ${fr(d.n,d.d)} del queso</h2><p>Está cortado en ${d.p} partes. Toca las que vas a servir.</p><div class="mesa col">${rueda(i=>(x.p||[]).includes(i),d.p,!x.ok)}<b>${(x.p||[]).length} de ${d.p} partes</b></div>${x.ok?'':`<button class="pri gde" data-a="sirve" ${(x.p||[]).length?'':'disabled'}>Servir</button>`}`,
clas(d,x){const G=GRUPOS[d.g||'eco'],c=G.l[d.i];return`<h2 tabindex="-1">${c[0]}</h2><p>${G.p}</p><div class="ops largo">${G.caj.map((t,i)=>`<button data-a="clas" data-v="${i}" class="${x.ok&&i==c[1]?'si':''}" ${x.ok?'disabled':''}>${t}</button>`).join('')}</div>`},
maya:(d,x)=>`<h2 tabindex="-1">Escribe el número ${d.n}</h2><p>Un punto vale 1 y una barra vale 5.</p><div class="mesa col">${maya(x.u||0,x.b||0)}</div>${x.ok?'':`<div class="row"><button class="amar" data-a="signo" data-v="u" ${(x.u||0)>6?'disabled':''}>Punto</button><button class="amar" data-a="signo" data-v="b" ${(x.b||0)>3?'disabled':''}>Barra</button><button data-a="signo" data-v="">Borrar</button></div><button class="pri gde" data-a="talla" ${x.u||x.b?'':'disabled'}>Listo</button>`}`};
const HJ={canasta:'tablas',intrusa:'vocab',pinta:'eqF',maya:'numM',arma:'valorN',sube:'compN',reparte:'restoD',tonica:'acentoP',marco:'perimG',pon:'relojG'};
const P={
aprende:s=>AP[s.m](s.x)[s.i]()+`<div class="row full">${sig(s.i+1<s.d.length?'Siguiente':'Terminar')}${bVoz}</div>`,
juega(s){const x=s.x,d=s.d[s.i];return J[d.tipo](d,x)+dice(x.ok,x.t)+(x.ay&&!x.ok?ejemplo(d.tipo=='orden'?{h:s.m=='eco'?'cadena':'orden'}:d)+bPor(HJ[d.tipo]||(d.tipo=='clas'?(d.g=='pal'?'claseP':'papel'):s.m=='eco'?'cadena':s.m=='may'?'vidaM':'orden')):'')+(x.ok?sig():`<div class="row">${x.ay?'':'<button data-a="ayuda">Ver un ejemplo</button>'}${bVoz}</div>`)},
reto(s){const x=s.x,d=s.d[s.i];
 if(s.leyendo){const L=LECTURAS[s.lec];return`<h2 tabindex="-1">${L.t}</h2>${bVoz}<div class="mesa lee">${L.p.map(p=>`<p>${p}</p>`).join('')}</div><button class="pri gde" data-a="leido">${s.i||x.no?'Volver a la pregunta':'Ya leí, vamos al reto'}</button>`}
 return`<h2 tabindex="-1">${txt(d.q)}</h2>${figura(d.fig)}<div class="ops ${d.l?'largo':''}">${d.o.map((o,i)=>{const n=(x.no||[]).includes(i);return`<button data-a="resp" data-v="${i}" class="${x.ok&&o===d.r?'si':n?'no':''}" ${x.ok||n?'disabled':''}>${txt(o)}</button>`}).join('')}</div>${dice(x.ok&&x.g,x.t)}${x.ay&&!(x.ok&&x.g)?ejemplo(d)+bPor(d.h):''}${x.ok?sig(s.i+1<s.d.length?'Siguiente':'Ver mi resultado'):''}<div class="row">${x.ay||x.ok||s.m=='exa'?'':'<button data-a="ayuda">Ver un ejemplo</button>'}${s.m=='lec'?'<button data-a="releer">Ver la lectura</button>':''}${bVoz}</div>`}};
const nuevas=s=>(s.nuevas||[]).length?`<h3>${s.nuevas.length>1?'Estampas nuevas':'Estampa nueva'}</h3><div class="nuevas">${s.nuevas.map(i=>timbre(ESTAMPAS[i],true)).join('')}</div>`:'';
const fin=s=>{if(s.paso!='reto'){const p=s.paso=='aprende'?'juega':'reto';return`<div style="width:min(60%,210px)">${ave(S.ropa)}</div><h2 tabindex="-1">${s.paso=='aprende'?'¡Ya sabes el truco!':'¡Muy buen trabajo!'}</h2><p>Ganaste ${s.gana} gotas de néctar.</p>${nuevas(s)}<button class="pri gde" data-a="paso" data-v="${p}">${p=='juega'?'Ir a jugar':'Ir al reto'}</button><button data-a="ir" data-v="mapa">Volver al mapa</button>`}
 const h=S.hist[S.hist.length-1],e=estrellas(h),[m,p]=siguiente();return`<div class="final"><div class="col"><h2 tabindex="-1">${e==3?'¡Vuelo perfecto!':e==2?'¡Gran vuelo!':'¡Terminaste el reto!'}</h2>${SUELTAS.includes(s.m)?'':estr(e)}${cua(`${h.a} de ${h.n} a la primera`)}${s.m=='exa'?compara():''}<p>${h.b?`Lograste ${h.b} más con ayuda. `:''}Ganaste ${s.gana} gotas de néctar.${e<3&&!SUELTAS.includes(s.m)?` Con ${s.m=='lec'?'7 de 8':'9 de 10'} a la primera llegas a tres estrellas.`:''}</p>${s.m=='exa'?`<ul class="temas">${porTema(h).map(([t,x])=>`<li class="${x?'':'si'}"><span>${t}</span><b>${x?'Repasar':'Bien'}</b></li>`).join('')}</ul>`:''}${h.r.length?`<p><b>Para practicar:</b> ${h.r.map(r=>HAB[r]).join(', ')}.</p><div class="porq full">${[...new Set(h.r.map(leccionDe))].filter(Boolean).slice(0,2).map(tarL).join('')}</div>`:''}${nuevas(s)}</div><div class="col"><img class="tarj" id="tarj" alt="Tarjeta con el resultado de ${esc(S.nombre)}"><button class="wa gde" data-a="comparte">Compartir imagen por WhatsApp</button><div id="plan"></div></div></div><div class="col full"><button class="pri gde" data-a="sigue" data-v="${m},${p}">Siguiente: ${TODAS[m].tema}</button><div class="row"><button data-a="${SUELTAS.includes(s.m)?'ir':'paso'}" data-v="${SUELTAS.includes(s.m)?'huitzi':'reto'}">${SUELTAS.includes(s.m)?'Vestir a Huitzi':'Intentar otro reto'}</button><button data-a="ir" data-v="album">Ver mi álbum</button><button data-a="ir" data-v="mapa">Volver al mapa</button></div></div>`};

/* ================= RESULTADOS ================= */
const limpia=w=>w.replace(/[.,¿?¡!]/g,'');
const estrellas=h=>h.a/h.n>=.87?3:h.a/h.n>=.7?2:1;
const tiene=e=>e[1]=='tres'?S.est[e[0]]==3:!!S.hecho[e[0]+e[1]];
const fecha=f=>new Date(f).toLocaleDateString('es-MX',{day:'numeric',month:'short'});
const tiempo=t=>t<60?t+' s':Math.round(t/60)+' min';
// Temas fallados en los últimos resultados de cada misión.
const flojos=()=>{const u={};S.hist.forEach(h=>u[h.m]=h);const c={};Object.values(u).forEach(h=>h.r.forEach(r=>c[r]=(c[r]||0)+1));return Object.entries(c).sort((a,b)=>b[1]-a[1]).map(x=>x[0])};
const progreso=()=>Object.keys(TODAS).map(m=>{const l=S.hist.filter(h=>h.m==m).slice(-3);return l.length&&{t:TODAS[m].tema,v:Math.round(l.reduce((a,h)=>a+h.a,0)/l.reduce((a,h)=>a+h.n,0)*100)}}).filter(Boolean);
// El primer examen tenía 14 preguntas y no incluía números grandes.
const porTema=h=>Object.keys(MISIONES).filter(m=>m!='lec'&&(m!='num'||h.n>14)).map(m=>[MISIONES[m].tema,h.r.some(k=>LECCIONES[m].some(l=>l.h.includes(k)))]);
const mensaje=h=>`🗺️ *Exploradores de México*\n👤 Explorador: ${S.nombre}\n🎯 Misión: ${TODAS[h.m].tema}${h.x?`\n📖 Lectura: ${h.x}`:''}\n✅ A la primera: ${h.a} de ${h.n}${SUELTAS.includes(h.m)?'':' '+'⭐'.repeat(estrellas(h))}${h.m=='exa'?'\n'+porTema(h).map(([t,x])=>(x?'🔸 Repasar: ':'✔️ Bien: ')+t).join('\n'):`\n💡 Con ayuda: ${h.b}`}\n⏱️ Tiempo: ${tiempo(h.t)}\n📅 ${fecha(h.f)}\n${h.r.length?'💪 Por reforzar: '+h.r.map(r=>HAB[r]).join(', '):'🏆 ¡Sin temas por reforzar!'}`;
const compara=()=>{const l=S.hist.filter(h=>h.m=='exa');if(l.length<2)return'';const a=l[0],b=l[l.length-1],p=h=>Math.round(h.a/h.n*100),d=p(b)-p(a);return`<p><b>Primer examen:</b> ${a.a} de ${a.n} (${p(a)}%).<br><b>Examen más reciente:</b> ${b.a} de ${b.n} (${p(b)}%).<br>${d>0?`¡Subió ${d} puntos!`:d<0?`Bajó ${-d} puntos. Conviene repasar con calma.`:'Se mantiene igual.'}</p>`};
const resumen=()=>`🗺️ *Exploradores de México*\nAvance de ${S.nombre}\n\n`+progreso().map(p=>`• ${p.t}: ${p.v}% a la primera`).join('\n')+(flojos().length?'\n\n💪 Por reforzar: '+flojos().slice(0,4).map(r=>HAB[r]).join(', '):'');
const wa=t=>{let n=S.tel.replace(/\D/g,'');if(n.length==10)n='52'+n;if(n.length==13&&n.startsWith('521'))n='52'+n.slice(3);return'https://wa.me/'+(n.length>=11?n:'')+'?text='+encodeURIComponent(t)};
const copia=async t=>{try{await navigator.clipboard.writeText(t);return true}catch{return false}};

/* Tarjeta: dibuja el resultado en una imagen PNG de 1080 × 1350 */
const imagen=svg=>new Promise((s,e)=>{const i=new Image();i.onload=()=>s(i);i.onerror=e;i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});
const svgDe=(cont,caja,w,h)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${caja}" width="${w}" height="${h}">${cont}</svg>`;
const tarjeta=async h=>{try{await Promise.all([document.fonts.load('60px "Lilita One"'),document.fonts.load('700 40px Nunito')])}catch{}
 const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),M=h?TODAS[h.m]:TODAS.dia,L='"Lilita One",sans-serif',N='Nunito,sans-serif';
 const t=(s,x,y,f,col,al='left',max)=>{g.font=f;g.fillStyle=col;g.textAlign=al;let z=+f.match(/(\d+)px/)[1];while(max&&g.measureText(s).width>max&&z>22)g.font=f.replace(/\d+px/,--z+'px');g.fillText(s,x,y)};
 const parte=(s,x,y,f,col,max,alto,lin)=>{g.font=f;g.fillStyle=col;g.textAlign='left';let l='',n=0;for(const w of s.split(' ')){if(g.measureText(l+w).width>max&&l){if(++n==lin){g.fillText(l.trim()+'…',x,y);return}g.fillText(l.trim(),x,y);y+=alto;l=''}l+=w+' '}g.fillText(l.trim(),x,y)};
 const caja=(x,y,w,a,r,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+a,r);g.arcTo(x+w,y+a,x,y+a,r);g.arcTo(x,y+a,x,y,r);g.arcTo(x,y,x+w,y,r);g.fill()};
 const z=g.createLinearGradient(0,0,0,H);z.addColorStop(0,'#0d8794');z.addColorStop(1,'#07505a');g.fillStyle=z;g.fillRect(0,0,W,H);
 g.drawImage(await imagen(svgDe(picado(18),'0 0 1080 56',1080,56)),0,0,1080,56);
 const av=ave(S.ropa).replace(/<svg[^>]*>|<\/svg>$/g,'').replace(/class="[^"]*"/g,'');g.drawImage(await imagen(svgDe(av,'-6 -6 250 220',400,352)),50,90,400,352);
 t('Exploradores de México',1030,170,'50px '+L,'#ffc93c','right',540);t(S.nombre,1030,270,'92px '+L,'#fff','right',540);t(new Date(h?h.f:Date.now()).toLocaleDateString('es-MX',{day:'numeric',month:'long',year:'numeric'}),1030,335,'700 36px '+N,'#d5f3f3','right',540);
 caja(50,470,980,830,48,'#fff');caja(50,470,980,178,48,M.col);g.fillStyle=M.col;g.fillRect(50,560,980,88);
 const ink='#14282b';
 if(h){g.drawImage(await imagen(svgDe(ART[M.art],'0 0 100 100',150,150)),84,484,150,150);t(M.tema,260,560,'60px '+L,ink,'left',740);t(h.x||M.n,260,612,'700 34px '+N,ink,'left',740);
  t(h.a+' de '+h.n,95,800,'130px '+L,'#d01f6b','left',500);t('a la primera',95,858,'700 40px '+N,ink);
  if(!SUELTAS.includes(h.m)){const st=await imagen(svgDe(`<g fill="COL">${star.match(/<path.*?>/)[0]}</g>`.replace('COL','#f0a800'),'0 0 24 24',130,130)),so=await imagen(svgDe(`<g fill="#d9e4e4">${star.match(/<path.*?>/)[0]}</g>`,'0 0 24 24',130,130));for(let i=0;i<3;i++)g.drawImage(i<estrellas(h)?st:so,575+i*140,700,130,130)}
  if(h.m=='exa'){caja(610,740,375,110,26,'#e3f6f4');t('Tiempo: '+tiempo(h.t),797,809,'900 40px '+N,ink,'center');porTema(h).forEach(([n,x],i)=>{const z=porTema(h).length>7?47:54,y=905+i*z;caja(95,y,890,z-7,14,x?'#ffe9d6':'#dcf5e3');t(n,120,y+z-18,'900 32px '+N,ink,'left',560);t(x?'Repasar':'Bien',960,y+z-18,'900 32px '+N,x?'#8a2d00':'#0b6632','right')})}else{
  caja(95,900,430,110,26,'#e3f6f4');caja(555,900,430,110,26,'#e3f6f4');t('Con ayuda: '+h.b,310,969,'900 40px '+N,ink,'center');t('Tiempo: '+tiempo(h.t),770,969,'900 40px '+N,ink,'center');
  t(h.r.length?'Para reforzar':'¡Sin temas por reforzar!',95,1090,'46px '+L,ink);if(h.r.length)parte(h.r.map(r=>HAB[r]).join(', ')+'.',95,1145,'700 36px '+N,ink,890,48,3)}}
 else{t('Avance general',95,585,'70px '+L,ink);const pr=progreso(),al=Math.min(76,460/pr.length);let y=698;for(const p of pr){t(p.t,95,y,`900 ${al<60?28:36}px `+N,ink,'left',400);t(p.v+'%',985,y,`${al<60?32:44}px `+L,'#d01f6b','right');const x0=al<60?500:95,an=al<60?380:890,yb=al<60?y-20:y+14;caja(x0,yb,an,20,10,'#e3f6f4');caja(x0,yb,Math.max(20,an*p.v/100),20,10,'#d01f6b');y+=al}
  const w=flojos().slice(0,4);t(w.length?'Para reforzar':'¡Sin temas por reforzar!',95,1185,'42px '+L,ink);if(w.length)parte(w.map(r=>HAB[r]).join(', ')+'.',95,1232,'700 32px '+N,ink,890,42,2)}
 const b=await new Promise(r=>c.toBlob(r,'image/png'));return{file:new File([b],'resultado-exploradores.png',{type:'image/png'}),url:c.toDataURL('image/png')}};
// La imagen se prepara antes del toque: Safari solo deja compartir justo al tocar el botón.
const preparaTarjeta=async()=>{const h=S.ses?.fin&&S.ses.paso=='reto'?S.hist[S.hist.length-1]:vista=='familia'&&S.hist.length?null:undefined;if(h===undefined)return;const k=(h?h.f:'r'+S.hist.length)+S.nombre+S.ropa;if(TARJ?.k!=k){TARJ={k};try{const x=await tarjeta(h);if(TARJ.k==k)Object.assign(TARJ,x)}catch(e){console.warn(e)}}const i=$('#tarj');if(i&&TARJ.url)i.src=TARJ.url};
const planB=()=>{const h=S.ses?.fin?S.hist[S.hist.length-1]:null,en=window.claude?'':`<a class="btn" download="resultado-exploradores.png" href="${TARJ?.url||''}">Guardar imagen</a>`;$('#plan').innerHTML=`<div class="col">${!h&&TARJ?.url?`<img class="tarj" src="${TARJ.url}" alt="Resumen del avance">`:''}<p>Aquí no se pudo abrir el menú de compartir. Mantén presionada la imagen para guardarla o compartirla.</p><div class="row">${TARJ?.url?en:''}<a class="btn wa" target="_blank" rel="noopener" href="${esc(wa(h?mensaje(h):resumen()))}">Enviar como texto</a></div></div>`};
const confeti=()=>{const d=document.createElement('div');d.className='conf';d.innerHTML=Array.from({length:44},(_,i)=>`<i style="left:${R(0,100)}%;background:${PAPEL[i%5]};animation-delay:${R(0,900)}ms"></i>`).join('');document.body.append(d);setTimeout(()=>d.remove(),4200)};
const termina=s=>{const k=s.m+s.paso,nueva=!S.hecho[k],antes=ESTAMPAS.map(tiene);s.fin=true;let e=0;if(!SUELTAS.includes(s.m))S.hecho[k]=1;
 if(s.paso=='aprende')s.gana=nueva?3:1;if(s.paso=='juega')s.gana=s.d.length*2;
 if(s.paso=='reto'){const a=s.reg.filter(r=>r==1).length,b=s.reg.filter(r=>r==2).length;s.gana=a*2+b;
  const h={m:s.m,f:Date.now(),a,b,n:s.d.length,t:Math.round(s.t/1000),r:[...new Set(s.d.filter((_,i)=>s.reg[i]!=1).map(d=>d.h))],x:s.m=='lec'?LECTURAS[s.lec].t:''};
  S.hist.push(h);S.hist=S.hist.filter((h,i,a)=>h.m=='exa'||i>=a.length-60).slice(-80);e=estrellas(h);if(s.m=='dia')S.hoy=clave();else if(s.m!='exa')S.est[s.m]=Math.max(S.est[s.m]||0,e);if(s.m=='lec')S.lect++;
  if(S.dia!=clave()){S.racha=S.dia==ayer()?S.racha+1:1;S.dia=clave()}}
 S.nectar+=s.gana;s.nuevas=ESTAMPAS.map((x,i)=>i).filter(i=>!antes[i]&&tiene(ESTAMPAS[i]));
 efecto('logro',523,659,784,1047);huitzi(s.paso=='reto'?(e==3?'tres':'fin'):s.nuevas.length?'estampa':'bien4',2300);confeti()};

/* ================= ACCIONES (1: cambia de pantalla, 2: no repintar) ================= */
const A={
leccion(v){const l=TODASL.find(x=>x.id==v);L={id:v,i:0,no:[],o:mez(l.q[1]),y:scrollY};pip(600);return 1},
lsig(){L.i++;pip(660);return 1},latras(){L.i=1;return 1},
lresp(v){const l=TODASL.find(x=>x.id==L.id);if(L.o[v]==l.q[1][0]){L.ok=1;if(!S.leido[L.id]){S.leido[L.id]=1;L.gana=3;S.nectar+=3}bien()}else{L.no.push(+v);mal()}},
lfin(){L=null;return 1},
ir(v){L=null;vista=v;sel=null;juegoE=null;msg='';aviso='';confirmar=false;S.ses=null;return 1},
mision(v){S.ses={m:v};vista='mision';juegoE=null;aviso='';huitzi(v);return 1},
paso(v){aviso='';abre(S.ses.m,v);return 1},
sigue(v){const[m,p]=v.split(',');juegoE=null;aviso='';if(S.ses?.m!=m)huitzi(m);abre(m,p);return 1},
edo(v){if(!juegoE){sel=v;pip(660);if(!S.edos.includes(v))S.edos.push(v);return}
 const j=juegoE;if(j.i>=j.l.length||j.ok.includes(v))return;
 if(v==j.l[j.i]){if(!j.no.length){j.pts++;S.nectar++}j.ok.push(v);if(!S.edos.includes(v))S.edos.push(v);j.no=[];j.i++;msg='¡Sí!';bien();if(j.i==j.l.length)confeti()}
 else if(!j.no.includes(v)){j.no.push(v);msg=`Ese es ${ESTADOS.find(e=>e.id==v).n}.`;if(j.no.length==3){j.ok.push(j.l[j.i]);msg='Era el que pinté de verde.';j.no=[];j.i++}mal()}},
juegoE(v){juegoE={cap:v=='cap',l:mez(GRANDES.filter(e=>v!='cap'||!CAPITALES[e].includes(ESTADOS.find(x=>x.id==e).n))).slice(0,8),i:0,ok:[],no:[],pts:0};sel=null;msg='';return 1},
finE(){juegoE=null;msg='';return 1},
ropa(v){S.ropa=S.ropa==v?'':v;pip(784)},
son(){S.son=!S.son;pip(660)},voz(){S.voz=!S.voz;huitzi('hola')},
mas(v){const[k,n]=v.split(','),x=S.ses.x;if(S.ses.paso=='juega'){x[k]??={a:2,b:1,h:12,m:0,c:0,d:0,u:0}[k];x.t=''}x[k]+=+n;if(S.ses.m=='fra'&&x.n>x.d)x.n=x.d;pip(500+Math.min(x[k],20)*30)},
gira(){const x=S.ses.x;[x.f,x.c]=[x.c,x.f];pip(600,700)},
ver(){S.ses.x.v++;pip(500+S.ses.x.v*80)},
otro(){if(S.ses.m=='fra'){const d=R(5,10),a=R(1,d-3);S.ses.x={a,b:R(1,d-1-a),d,v:0}}else S.ses.x={a:R(3,6),n:R(1,4)*10+R(2,9),v:0}},
pon(v){S.ses.x.v=v;pip(660)},
idea(v){S.ses.x.v=+v;+v?mal():bien()},
ayuda(){S.ses.x.ay=1;huitzi('ejemplo')},
sig(){const s=S.ses,tot=s.d.length;s.i++;s.x=s.paso=='aprende'&&s.i<tot?{...INI[s.m][s.i]}:{};if(s.i>=tot)termina(s);else pip(600);return 1},
can(v){const x=S.ses.x;x.n=(x.n||0)+ +v;x.t='';pip(400+x.n*40)},
entrega(){const s=S.ses,x=s.x,d=s.d[s.i],h=x.n*d.c;if(h==d.t)bueno(`¡Perfecto! ${x.n} × ${d.c} = ${d.t}.`);else malo(`Llevas ${x.n} × ${d.c} = ${h}. ${h<d.t?'Faltan '+(d.t-h):'Sobran '+(h-d.t)} mangos.`)},
pinta(v){const x=S.ses.x;x.p=x.p||[];x.p=x.p.includes(+v)?x.p.filter(i=>i!=v):[...x.p,+v];x.t='';pip(400+x.p.length*50)},
sirve(){const s=S.ses,d=s.d[s.i],n=s.x.p.length,m=d.n*d.p/d.d;if(n==m)bueno(`¡Bien servido! ${n}/${d.p}${d.p!=d.d?` es lo mismo que ${d.n}/${d.d}`:' del queso'}.`);else malo(n<m?'Todavía falta queso.':'Serviste de más. Quita alguna parte.')},
clas(v){const d=S.ses.d[S.ses.i],G=GRUPOS[d.g||'eco'],c=G.l[d.i];+v==c[1]?bueno('¡Correcto! '+c[2]):malo('Todavía no. '+G.ay)},
cuenta(){const s=S.ses,x=s.x,n=(x.m||0)*1000+(x.c||0)*100+(x.d||0)*10+(x.u||0),r=s.d[s.i].n;n==r?bueno(`¡Exacto! Son ${mil(r)} pesos.`):malo(`Juntaste ${mil(n)}. ${n<r?'Te falta':'Te sobra'} dinero: revisa el lugar de cada cifra.`)},
sube(v){const s=S.ses,x=s.x,d=s.d[s.i],e=x.e||[],q=d.l.filter(n=>!e.includes(n));if(+v!=Math.min(...q))return malo('Hay uno más pequeño. Compara desde la izquierda.');x.e=[...e,+v];x.t='';if(x.e.length==d.l.length)bueno('¡Muy bien ordenados!');else pip(440+x.e.length*90)},
vuelta(){const s=S.ses,x=s.x,d=s.d[s.i],n=x.n||0;if((n+1)*d.d>d.d*d.q+d.s)malo('Ya no alcanza para dar uno a todas las cajas.');else{x.n=n+1;x.t='';pip(440+n*60)}},
cierra(){const s=S.ses,x=s.x,d=s.d[s.i],t=d.d*d.q+d.s;x.n==d.q?bueno(`¡Bien repartido! ${t} ÷ ${d.d} = ${d.q}${d.s?` y ${d.s==1?'sobra 1':'sobran '+d.s}`:''}.`):malo('Todavía puedes dar otra vuelta.')},
silaba(v){const s=S.ses,w=TONICAS[s.d[s.i].i],n=w.length-1,k=w[n];+v==k?bueno(`¡Muy bien! Suena ${w.slice(0,-1).map((t,i)=>i==k?t.toUpperCase():t).join('-')}. Es ${['aguda','grave','esdrújula'][n-1-k]}.`):malo('Dila otra vez alargando cada sílaba. ¿Cuál suena mejor?')},
mide(){const s=S.ses,x=s.x,d=s.d[s.i],a=x.a||2,b=x.b||1,p=2*(a+b);p==d.p?bueno(`¡Exacto! ${a} + ${b} + ${a} + ${b} = ${p} cm.`):malo(`Tu orilla mide ${p} cm. ${p<d.p?'Le faltan':'Le sobran'} ${Math.abs(d.p-p)} cm.`)},
daHora(){const s=S.ses,x=s.x,d=s.d[s.i],h=x.h??12,m=x.m??0;h==d.h&&m==d.m?bueno(`¡Son las ${hora(h,m)}!`):malo(h!=d.h?`Marcaste las ${hora(h,m)}. Revisa la manecilla corta.`:'La hora está bien. Revisa la manecilla larga: cada número vale 5.')},
signo(v){const x=S.ses.x;if(v)x[v]=(x[v]||0)+1;else x.u=x.b=0;x.t='';pip(v=='b'?440:660)},
talla(){const s=S.ses,x=s.x,n=(x.u||0)+(x.b||0)*5,d=s.d[s.i];if(n!=d.n)malo(`Eso vale ${n}. Buscamos ${d.n}.`);else if(x.u>4)malo('Vale lo mismo, pero cambia cinco puntos por una barra.');else bueno(`¡Escribiste ${n} como los mayas!`)},
orden(v){const s=S.ses,x=s.x;x.e=x.e||[];if(+v==x.e.length){x.e.push(+v);x.t='';if(x.e.length==4)bueno('¡Quedó en orden!');else pip(600+x.e.length*60)}else malo(x.e.length?'Todavía no. ¿Qué tuvo que pasar antes?':'Busca lo primero de todo.')},
caza(v){const s=S.ses,f=INTRUSAS[s.d[s.i].i];v==f[1]?bueno(`¡La atrapaste! «${v}» no tenía sentido ahí.`):malo('Esa sí queda. Pista: '+f[2])},
leido(){S.ses.leyendo=false;return 1},releer(){S.ses.leyendo=true;return 1},
resp(v){const s=S.ses,x=s.x,d=s.d[s.i];x.no=x.no||[];
 if(d.o[v]===d.r){const sola=!x.no.length&&!x.ay;x.ok=1;x.g=1;s.reg[s.i]=sola?1:2;x.t=sola?['¡Muy bien!','¡Excelente!','¡Así se vuela!','¡Correcto!'][R(0,3)]:'¡Eso es! Lo lograste con ayuda.';if(d.k&&sola&&S.debil[d.k])S.debil[d.k]--;bien()}
 else{x.no.push(+v);if(d.k)S.debil[d.k]=Math.min(5,(S.debil[d.k]||0)+1);if(s.m=='exa'){x.ok=1;s.reg[s.i]=0;x.t=`La respuesta es ${d.r}. ${d.p}`}else if(x.no.length>1){x.ok=1;x.ay=1;s.reg[s.i]=0;x.t=`La respuesta es ${d.r}. ${d.p}`;huitzi('ejemplo',700)}else{x.t='Casi. Pista: '+d.p;huitzi('casi',700)}mal()}},
oir(b){if(oyendo){oyendo=false;return 2}oyendo=true;const s=L?{}:S.ses,d=s.d?.[s.i];const t=$('[data-a=oir] span');if(t)t.textContent='Parar';audio();
 if(s.leyendo){const n='lec'+s.lec,yo=turno,texto=LECTURAS[s.lec].p.join(' ');carga(n).then(b=>{if(yo!=turno)return;if(b){vozF=suena(b);const f=vozF;f.onended=()=>{if(vozF==f){calla();oyendo=false}}}else habla(texto)})}
 else habla(s.paso=='reto'?d.q+'. '+(d.l?d.o.join('. '):''):[...document.querySelectorAll('#app h2,#app h3,#app p,#app .cuenta,#app .ops button')].map(e=>{const c=e.cloneNode(true);c.querySelectorAll('.fra').forEach(f=>f.textContent=f.getAttribute('aria-label'));return c.textContent}).join('. '));return 2},
comparte(){const f=TARJ?.file;if(f&&navigator.canShare?.({files:[f]}))navigator.share({files:[f]}).catch(e=>{if(e.name!='AbortError')planB()});else planB();return 2},
async mandaCod(){const c=codigo();let ok=false;if(navigator.share)try{await navigator.share({text:c});ok=true}catch(e){if(e.name=='AbortError')return 2}else ok=await copia(c);if(ok){S.resp=Date.now();aviso=navigator.share?'Respaldo enviado.':'Código copiado. Pégalo en un chat de WhatsApp.'}else aviso='Selecciona el código y cópialo.';guarda();dibuja();if(!ok)$('#codigo').value=c;return 2},
async copiaCod(){const c=codigo();const ok=await copia(c);aviso=ok?'Código copiado.':'Selecciona el código y cópialo.';dibuja();$('#codigo').value=c;return 2},
ponCod(){try{const o=JSON.parse(decodeURIComponent(escape(atob($('#codigo').value.trim()))));if(!o||!o.listo)throw 0;S=sano(o);S.listo=true;aviso='Avance recuperado.'}catch{aviso='Ese código no funciona. Revisa que esté completo.'}return 1},
pideBorra(){confirmar=true},noBorra(){confirmar=false},
borra(){S=NUEVO();confirmar=false;vista='mapa';return 1}};
let oyendo=false;
const bueno=t=>{const x=S.ses.x;x.ok=1;x.t=t;bien()};
// En los juegos, al segundo error aparece solo el ejemplo.
const malo=t=>{const x=S.ses.x;x.t=t;x.f=(x.f||0)+1;mal();if(x.f==2&&!x.ay){x.ay=1;huitzi('ejemplo',700)}};

/* ================= PINTAR ================= */
const dibuja=mueve=>{const ini=!S.listo,act=document.activeElement,fk=act?.dataset?.a&&[act.dataset.a,act.dataset.v],enSes=L||vista=='mision'&&S.ses?.paso&&!S.ses.fin;
 document.body.classList.toggle('sin',ini||!!enSes);
 $('#nav').innerHTML=ini||enSes?'':`<nav aria-label="Secciones">${[['mapa','Mapa'],['porques','Porqués'],['album','Álbum'],['huitzi','Huitzi'],['familia','Familia']].map(n=>`<button data-a="ir" data-v="${n[0]}" ${vista==n[0]||(vista=='mision'&&n[0]=='mapa')?'aria-current="page"':''}>${ico(n[0])}${n[1]}</button>`).join('')}</nav>`;
 $('#app').innerHTML=ini?V.bienvenida():L?V.leccion():V[vista]();
 document.querySelectorAll('[data-pin]').forEach(b=>{const r=$(`path[data-v=${b.dataset.pin}]`).getBBox();b.style.left=(r.x+r.width/2+6)/805*100+'%';b.style.top=(r.y+r.height/2+4)/510*100+'%'});
 if(mueve){scrollTo(0,0);$('#app h1[tabindex],#app h2[tabindex]')?.focus({preventScroll:true})}
 else if(fk)[...document.querySelectorAll(`[data-a="${fk[0]}"]`)].find(b=>b.dataset.v==fk[1])?.focus({preventScroll:true});
 preparaTarjeta()};
const haz=async b=>{const s=S.ses;if(s?.paso=='reto'&&!s.fin){const n=Date.now();if(!L)s.t+=Math.min(n-s.u,180000);s.u=n}
 calla();document.querySelectorAll('.conf').forEach(c=>c.remove());if(b.dataset.a!='oir')oyendo=false;const r=await A[b.dataset.a](b.dataset.v);guarda();if(r!=2)dibuja(r==1)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled)haz(b)});
document.addEventListener('keydown',e=>{if((e.key=='Enter'||e.key==' ')&&e.target.matches('path[data-a]')){e.preventDefault();haz(e.target)}});
document.addEventListener('submit',e=>{e.preventDefault();S.nombre=$('#nombre').value.trim();if(!S.nombre)return;S.listo=true;guarda();huitzi('hola');dibuja(1)});
document.addEventListener('input',e=>{const t=e.target;if(t.id=='nombre'){S.nombre=t.value;if(S.listo)preparaTarjeta()}if(t.id=='tel')S.tel=t.value.replace(/\D/g,'').slice(0,15);if(t.id=='corte'){S.ses.x.k=+t.value;dibuja();$('#corte').focus()}guarda()});
const empieza=d=>{let o=d?.S;if(!o)try{o=JSON.parse(localStorage.getItem(K))}catch{}
 S=sano(o,true);vista=d?.vista||'mapa';if(S.ses)vista='mision';else if(vista=='mision')vista='mapa';
 try{dibuja()}catch{S.ses=null;vista='mapa';dibuja()}};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S,vista}));
hot?.ready?hot.ready(empieza):empieza(hot?.data);
if('serviceWorker'in navigator&&location.hostname.endsWith('.github.io'))navigator.serviceWorker.register('sw.js').catch(()=>{});
if(navigator.storage?.persist)navigator.storage.persist().catch(()=>{});
