/* Collage · tipografías de fábrica y de cada persona. © 2026 Carlos Moreno Otto. Todos los derechos reservados. */
"use strict";
/* ===================== MIS TIPOGRAFÍAS ===================== */
// Las letras que añade cada persona se quedan en su dispositivo: la app no las trae ni las envía a ningún sitio
const FF=new Map(),TOPE_L=8e6,MAX_L=80;
const slug=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,40);
const deArchivo=n=>n.replace(/\.[a-z0-9]+$/i,"").replace(/\([^)]*\)/g," ").replace(/[-_]+/g," ");
const bonito=s=>{s=s.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/\s+/g," ").trim().slice(0,40).trim();return s.charAt(0).toUpperCase()+s.slice(1)};
const SIGNOS="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789áéíóúüñÁÉÍÓÚÜÑ¡¿!?.,;:-–—«»\"'()&@#%/+·€ªº";
// De un .otf o .ttf saca el nombre y los signos que le faltan. Con cualquier archivo raro devuelve null, sin romperse
function leeSfnt(buf){try{const v=new DataView(buf),m=v.getUint32(0);if(m!==0x4f54544f&&m!==0x10000&&m!==0x74727565)return null;const T={};
  for(let i=0,n=v.getUint16(4);i<n;i++){const o=12+i*16;T[String.fromCharCode(v.getUint8(o),v.getUint8(o+1),v.getUint8(o+2),v.getUint8(o+3))]=v.getUint32(o+8)}
  const N={};if(T.name!=null){const o=T.name,s=o+v.getUint16(o+4);for(let i=0,c=v.getUint16(o+2);i<c;i++){const r=o+6+i*12,pl=v.getUint16(r),id=v.getUint16(r+6),len=v.getUint16(r+8),p=s+v.getUint16(r+10);if(![1,2,16,17].includes(id)||pl===2||pl===1&&N[id])continue;
    let t="";if(pl===1)for(let k=0;k<len;k++)t+=String.fromCharCode(v.getUint8(p+k));else for(let k=0;k+1<len;k+=2)t+=String.fromCharCode(v.getUint16(p+k));if(t.trim())N[id]=t.trim()}}
  let tiene=null;if(T.cmap!=null){const o=T.cmap;let s4=0,s12=0;for(let i=0,n=v.getUint16(o+2);i<n;i++){const r=o+4+i*8,pl=v.getUint16(r),en=v.getUint16(r+2),p=o+v.getUint32(r+4),f=v.getUint16(p);if(f===12&&(pl===0||pl===3&&en===10))s12=p;else if(f===4&&(pl===0||pl===3&&en===1))s4=p}
    if(s12){const n=Math.min(v.getUint32(s12+12),5e4);tiene=c=>{for(let i=0;i<n;i++){const g=s12+16+i*12;if(c<v.getUint32(g))return false;if(c<=v.getUint32(g+4))return true}return false}}
    else if(s4){const sx=v.getUint16(s4+6),e=s4+14,st=e+sx+2,dl=st+sx,ro=dl+sx;tiene=c=>{for(let i=0;i<sx;i+=2){if(v.getUint16(e+i)<c)continue;const a=v.getUint16(st+i);if(a>c)return false;const r=v.getUint16(ro+i);return r?v.getUint16(ro+i+r+2*(c-a))!==0:((c+v.getUint16(dl+i))&65535)!==0}return false}}}
  const fam=N[16]||N[1]||"",sub=N[17]||N[2]||"",conSub=sub&&!/^(regular|normal|roman|book)$/i.test(sub)&&!fam.toLowerCase().replace(/\s/g,"").includes(sub.toLowerCase().replace(/\s/g,""));
  return {nombre:(fam+(conSub?" "+sub:"")).trim(),faltan:tiene?[...SIGNOS].filter(c=>!tiene(c.codePointAt(0))).join(""):""}}catch(e){return null}}
// Un .zip con tipografías: se abre aquí mismo, sin pasar de un tamaño por archivo aunque el .zip diga otra cosa
async function infla(d,tope){const r=d.stream().pipeThrough(new DecompressionStream("deflate-raw")).getReader(),ps=[];let n=0;for(;;){const {done,value}=await r.read();if(done)break;n+=value.length;if(n>tope){r.cancel().catch(()=>{});throw 0}ps.push(value)}return new Blob(ps).arrayBuffer()}
// El índice de un .zip, leyendo solo el final del archivo: cada cosa se abre luego por separado, y así una copia grande no pasa entera por la memoria
async function indiceZip(f,tope=2e4){const cola=await f.slice(Math.max(0,f.size-66000)).arrayBuffer(),c=new DataView(cola);let e=-1;for(let i=cola.byteLength-22;i>=0;i--)if(c.getUint32(i,true)===0x06054b50){e=i;break}if(e<0)throw 0;
  const n=c.getUint16(e+10,true),b=await f.slice(c.getUint32(e+16,true),c.getUint32(e+16,true)+c.getUint32(e+12,true)).arrayBuffer(),v=new DataView(b),sal=[];let o=0;
  for(let k=0;k<n&&k<tope&&o+46<=b.byteLength&&v.getUint32(o,true)===0x02014b50;k++){const met=v.getUint16(o+10,true),cs=v.getUint32(o+20,true),us=v.getUint32(o+24,true),nl=v.getUint16(o+28,true),lo=v.getUint32(o+42,true),nombre=new TextDecoder().decode(new Uint8Array(b,o+46,nl));o+=46+nl+v.getUint16(o+30,true)+v.getUint16(o+32,true);
    if(/(^|\/)(__MACOSX\/|\._)|\/$/.test(nombre)||met!==0&&met!==8)continue;
    sal.push({nombre,us,abre:async max=>{if(us>max)throw 0;const h=new DataView(await f.slice(lo,lo+30).arrayBuffer()),d=lo+30+h.getUint16(26,true)+h.getUint16(28,true),t=f.slice(d,d+cs);return met?infla(t,max):t.arrayBuffer()}})}return sal}
async function abreZip(f){const sal=[];for(const x of await indiceZip(f)){if(sal.length>=MAX_L)break;if(!/\.(otf|ttf|woff2?)$/i.test(x.nombre)||x.us>TOPE_L)continue;try{sal.push({nombre:x.nombre.split("/").pop(),datos:await x.abre(TOPE_L)})}catch(e){}}return sal}
// Escribe un .zip sin comprimir (las fotos ya lo están): cada archivo se lee solo un momento, para su suma de control
const CRC=(()=>{const t=new Uint32Array(256);for(let i=0;i<256;i++){let c=i;for(let k=0;k<8;k++)c=c&1?0xedb88320^c>>>1:c>>>1;t[i]=c}return t})(),crc32=u=>{let c=-1;for(let i=0;i<u.length;i++)c=CRC[(c^u[i])&255]^c>>>8;return (c^-1)>>>0};
function hazZip(){const ps=[],ds=[],h=new Date(),hora=h.getHours()<<11|h.getMinutes()<<5|h.getSeconds()>>1,dia=h.getFullYear()-1980<<9|h.getMonth()+1<<5|h.getDate();let o=0,n=0;
  return {async pon(nombre,blob){const nb=new TextEncoder().encode(nombre),crc=crc32(new Uint8Array(await blob.arrayBuffer())),l=new DataView(new ArrayBuffer(30)),d=new DataView(new ArrayBuffer(46));if(o+blob.size>4e9)throw 0;
    l.setUint32(0,0x04034b50,true);d.setUint32(0,0x02014b50,true);d.setUint16(4,20,true);for(const [v,p] of [[l,4],[d,6]]){v.setUint16(p,20,true);v.setUint16(p+2,0x800,true);v.setUint16(p+6,hora,true);v.setUint16(p+8,dia,true);v.setUint32(p+10,crc,true);v.setUint32(p+14,blob.size,true);v.setUint32(p+18,blob.size,true);v.setUint16(p+22,nb.length,true)}
    d.setUint32(42,o,true);ps.push(l.buffer,nb,blob);ds.push(d.buffer,nb);o+=30+nb.length+blob.size;n++},
   cierra(){const c=new Blob(ds),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,n,true);e.setUint16(10,n,true);e.setUint32(12,c.size,true);e.setUint32(16,o,true);return new Blob([...ps,c,e.buffer],{type:"application/zip"})}}}
// Pone una letra en uso: la da de alta en el navegador y mide lo que ocupan sus rasgos más altos y más bajos.
// Muchas caligráficas tienen la minúscula muy pequeña: se agrandan lo justo para que, al mismo tamaño, se lean como las demás
async function activa(r){const fam="U-"+r.id.slice(2),f=new FontFace(fam,r.datos);await f.load();const v=FF.get(r.id);if(v)document.fonts.delete(v);document.fonts.add(f);FF.set(r.id,f);
  mide.font=`400 100px ${fam}`;const m=mide.measureText("ÁÑbdfhklgjpqyQ"),as=M.lim((m.actualBoundingBoxAscent||80)/100,.5,1.5),de=M.lim((m.actualBoundingBoxDescent||25)/100,.1,.9);
  const xh=(mide.measureText("x").actualBoundingBoxAscent||45)/100,k=M.lim(.42/xh,1,Math.max(1,Math.min(1.8,1.2/as)));
  LETRAS[r.id]=[r.nombre,fam,400,M.lim((as+de)*1.02,.95,1.9),CAT[r.cat]?r.cat:"manuscrita",as,de,r.faltan||"",Math.round(k*100)/100]}
async function cargaLetras(){try{for(const r of (await todo("letras"))||[])try{await activa(r)}catch(e){}}catch(e){}}
let anadiendo=false;
async function importaLetras(files){const l=[],av=[];let mal=0,n=0,ya=0;anadiendo=true;espera("Añadiendo tipografías");
  try{for(const f of files){let b=null;try{if(f.size<=6e7)b=await f.arrayBuffer()}catch(e){}if(!b||b.byteLength<100){mal++;continue}
      if(new DataView(b).getUint32(0)===0x504b0304){if(!("DecompressionStream" in window)){av.push("Este navegador no abre .zip: elige los archivos sueltos");continue}try{l.push(...await abreZip(f))}catch(e){mal++}}else l.push({nombre:f.name,datos:b})}
    const hay=new Set((await bd("letras","readonly",s=>s.getAllKeys()))||[]);
    for(const {nombre,datos} of l){if(datos.byteLength>TOPE_L||datos.byteLength<100){mal++;continue}const i=leeSfnt(datos),nom=bonito(i&&i.nombre||deArchivo(nombre)),id="u:"+slug(nom);if(id==="u:"){mal++;continue}
      if(!hay.has(id)&&hay.size>=MAX_L){av.push(`Caben ${MAX_L}: quita alguna antes`);break}
      const v=hay.has(id)?await lee("letras",id).catch(()=>null):null,r={id,nombre:v?v.nombre:nom,cat:v?v.cat:SABIDAS[id.slice(2)]||(/^montserrat/.test(id.slice(2))?"minimal":"manuscrita"),t:Date.now(),faltan:i?i.faltan:"",datos};
      try{await activa(r)}catch(e){mal++;continue}try{await pon("letras",r)}catch(e){av.push("No queda sitio en el dispositivo");break}if(hay.has(id))ya++;else n++;hay.add(id)}
  }finally{anadiendo=false;espera("")}
  toast([n?cu(n,"tipografía añadida","tipografías añadidas"):"",ya?ya===1?"Una ya estaba":`${ya} ya estaban`:"",mal?mal===1?"Un archivo no es una tipografía":`${mal} archivos no son tipografías`:"",...av].filter(Boolean).join(". ")||"No había tipografías");return n+ya}
async function quitaLetra(id){await borraDe("letras",id);const f=FF.get(id);if(f)document.fonts.delete(f);FF.delete(id);delete LETRAS[id];if(PREF.fav.includes(id)){PREF.fav=PREF.fav.filter(k=>k!==id);guardaPref()}}
const letras=Promise.all([document.fonts?Promise.all(DE_FABRICA.map(l=>document.fonts.load(`${l[2]} 40px ${l[1]}`,"Aañ"))).catch(()=>{}):0,cargaLetras()]);
