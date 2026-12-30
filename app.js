/* Collage · © 2026 Carlos Moreno Otto. Todos los derechos reservados. */
"use strict";
const VERSION=document.querySelector('meta[name="app-version"]').content;
const REPO="https://github.com/indalo-apps/collage";
const NOVEDADES=[["1.5",["🔤 Tipos de letra por categorías: en un texto, Letra › Ver todas. Cada nombre con su letra o con tu propio texto, y ♡ para tus favoritas.","🗂️ Mis tipografías: añade tus archivos .otf o .ttf, o un .zip con varios, en Ajustes. Se quedan en tu dispositivo.","✍️ Combinaciones de título y subtítulo, en Texto: Mediterráneo, Viajes, Recuerdos, Fine Art, Boda, De autor y Vintage.","🅰️ Letra nueva: Montserrat, en tres grosores."]],["1.4",["🧰 Las opciones de un texto van en cuatro apartados: Estilo, Letra, Color y Sitio. Tócalo otra vez para escribir y cambia su tamaño con dos dedos.","📤 Compartir, con el botón a la vista. Tamaño, archivo y nombre están en «Opciones».","🖼️ Todos los formatos se ven a la vez, y las fotos que no caben salen en Plantilla: ponlas o quítalas.","👆 Ayuda la primera vez, y siempre en Ajustes › Cómo se usa."]],["1.3",["✨ Catorce estilos de texto listos para usar: tócalos y se ven al momento en tu collage.","🅰️ Efectos nuevos para hacer el tuyo: mayúsculas, sombra, contorno, letra hueca, letras separadas y fondos redondeados, con marco o con filetes."]],["1.2",["✍️ Alinea los textos con el collage: a la izquierda, al centro o a la derecha, y arriba, en medio, abajo o en la banda. Siguen en su sitio aunque cambies el texto, el borde o el formato.","📏 Al arrastrar un texto salen guías para alinearlo con los bordes, el centro y los demás textos."]],["1.1",["🖼️ «Sin recortar»: la imagen toma la forma de tus fotos. Dos verticales salen una junto a otra, enteras. Está la primera en Plantilla y también en Formato."]],["1.0",["🖼️ Primera versión: elige tus fotos y la app propone la plantilla que menos las recorta.","↔️ Arrastra las separaciones, mueve y amplía cada foto, y divide o quita huecos para hacer tu propia plantilla.","✍️ Textos, bordes, esquinas redondeadas y una banda para el título.","💾 Los collages se guardan: ábrelos otro día y cambia solo una foto."]]];
const AVISO="Esta app es una ayuda para componer fotos y puede contener errores. Las fotos originales no se tocan: el collage usa copias reducidas. Conserva siempre tus originales y usa solo fotos tuyas o con permiso de quien las hizo.";
const M=MOTOR,KEY="collage.v1";
// Tipos de letra: [nombre, familia, grosor, alto de línea, categoría]. Las de cada persona («u:…») se suman al arrancar, con sus medidas y los signos que les faltan
const LETRAS={titulo:["Rotunda","Bricolage",800,1.02,"minimal"],elegante:["Elegante","Playfair",600,1.15,"editorial"],mano:["A mano","Caveat",700,1,"manuscrita"],cartel:["Cartel","BarlowC",800,1,"editorial"],maquina:["Máquina","Elite",400,1.15,"vintage"],
  mont:["Montserrat","Montserrat",500,1.12,"minimal"],montf:["Montserrat fina","Montserrat",300,1.12,"minimal"],montn:["Montserrat negra","Montserrat",800,1.12,"minimal"]};
const DE_FABRICA=Object.values(LETRAS);
const CATS=[["editorial","Editorial"],["minimal","Minimalistas"],["manuscrita","Manuscritas"],["caligrafia","Caligrafía"],["pincel","Pincel"],["firma","Firma"],["vintage","Vintage"]],CAT=Object.fromEntries(CATS);
// Categoría de algunas letras conocidas al añadirlas. Las demás entran en Manuscritas y se cambia en Ajustes
const SABIDAS={amory:"caligrafia","bombshell-pro":"caligrafia","calistra-calligraphy":"caligrafia",christofer:"firma",fashionista:"firma","holiday-party":"pincel","jacques-gilles":"manuscrita","the-notebook-brush":"pincel","vignette-cursive":"manuscrita"};
// Combinaciones de título y subtítulo: [nombre, letras del título, su estilo, letras del subtítulo, su estilo]. De cada lista se usa la primera que haya en este dispositivo
const COMBOS=[["Mediterráneo",["u:amory","mano"],{},["montf"],{may:true,esp:.2}],["Viajes",["u:the-notebook-brush","cartel"],{may:true},["mont"],{may:true,esp:.16}],["Recuerdos",["u:jacques-gilles","mano"],{},["montf"],{}],["Fine Art",["elegante"],{},["mont"],{may:true,esp:.24}],
  ["Boda",["u:bombshell-pro","elegante"],{},["montf"],{may:true,esp:.2}],["De autor",["u:christofer","mano"],{},["cartel"],{may:true,esp:.14}],["Vintage",["maquina"],{},["u:calistra-calligraphy","mano"],{},.5]];
const VACIO={fondo:"",forma:"",may:false,som:false,cont:false,hue:false,esp:0};
// Estilos de texto. Con color «auto», blanco sobre las fotos y, en la banda, el que se lea bien sobre ella (y sin sombra)
const ESTILOS=[["Etiqueta",{fuente:"titulo",color:"#ffffff",fondo:"#000000"}],["Limpio",{fuente:"titulo",color:"auto",som:true}],["Portada",{fuente:"elegante",color:"auto",som:true}],["Cartel",{fuente:"cartel",color:"#ffffff",may:true,cont:true}],
  ["Píldora",{fuente:"titulo",color:"#000000",fondo:"#ffffff",forma:"redonda"}],["Diario",{fuente:"mano",color:"auto",som:true}],["Nota",{fuente:"mano",color:"#1d2b44",fondo:"#f3ede1",som:true}],["Máquina",{fuente:"maquina",color:"#3a3a3c",fondo:"#f3ede1"}],
  ["Invitación",{fuente:"elegante",color:"auto",forma:"filetes",som:true}],["Sello",{fuente:"cartel",color:"auto",forma:"marco",may:true,esp:.12,som:true}],["Hueca",{fuente:"cartel",color:"auto",may:true,hue:true,esp:.03,som:true}],["Cine",{fuente:"cartel",color:"auto",may:true,esp:.3,som:true}],
  ["Teja",{fuente:"cartel",color:"#ffffff",fondo:"#a8452a",may:true,esp:.06}],["Placa",{fuente:"elegante",color:"#f3ede1",fondo:"#1d2b44",forma:"marco"}]];
const EFECTOS=[["may","Mayúsculas"],["som","Sombra"],["cont","Contorno"],["hue","Letra hueca"],["esp","Letras separadas"]],FORMAS=[["","Recto"],["redonda","Redondo"],["marco","Con marco"],["filetes","Filetes"]];
const COLORES=[["#ffffff","Blanco"],["#f3ede1","Hueso"],["#d9c9ae","Arena"],["#9a9a98","Gris"],["#3a3a3c","Carbón"],["#000000","Negro"],["#e8c7c3","Rosa palo"],["#b5c2ae","Salvia"],["#1d2b44","Azul noche"],["#a8452a","Teja"]];
const FMT=[["libre","Sin recortar"],["1:1","Cuadrado"],["4:5","Publicación"],["3:4","Vertical"],["9:16","Historia o estado"],["2:3","Foto en vertical"],["4:3","Apaisado"],["3:2","Foto apaisada"],["16:9","Pantalla"]];

/* ===================== DATOS ===================== */
let guardaOk=true;
const falla=()=>{guardaOk=false;const a=document.getElementById("aviso-guardado");if(a)a.hidden=false};
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}},
  del(k){try{localStorage.removeItem(k)}catch(e){}}};
const PREF0={fs:"m",theme:"auto",fmt:"4:5",calidad:"alta",tipo:"jpg",copiaT:0,ayuda:false,vl:"nombre",fav:[]};
function limpiaPref(o){o=o&&typeof o==="object"?o:{};const p={...PREF0},de=(k,a)=>{if(a.includes(o[k]))p[k]=o[k]};
  de("fs",["s","m","l","xl"]);de("theme",["auto","light","dark"]);de("fmt",["libre",...Object.keys(M.FORMATOS)]);de("calidad",["alta","normal"]);de("tipo",["jpg","png"]);de("vl",["nombre","texto"]);p.copiaT=+o.copiaT||0;p.ayuda=o.ayuda===true;p.fav=Array.isArray(o.fav)?[...new Set(o.fav.filter(k=>typeof k==="string"&&/^[\w:-]{1,60}$/.test(k)))].slice(0,100):[];return p}
let PREF=limpiaPref(store.get(KEY+".pref",null));
const guardaPref=()=>store.set(KEY+".pref",PREF);
// Fotos, collages y las tipografías de cada persona, en IndexedDB. Si el navegador no la deja usar, en memoria y avisando
const MEM={fotos:new Map(),collages:new Map(),letras:new Map()};
const abreDB=new Promise(res=>{let q;const no=()=>{falla();res(null)};try{q=indexedDB.open("collage",2)}catch(e){no();return}
  q.onupgradeneeded=()=>{for(const a of ["fotos","collages","letras"])if(!q.result.objectStoreNames.contains(a))q.result.createObjectStore(a,{keyPath:"id"})};
  q.onsuccess=()=>{q.result.onversionchange=()=>q.result.close();res(q.result)};q.onerror=no});
async function bd(al,modo,fn){const d=await abreDB,m=MEM[al];
  if(!d)return fn({get:k=>m.get(k),getAll:()=>[...m.values()],getAllKeys:()=>[...m.keys()],put:v=>void m.set(v.id,v),delete:k=>void m.delete(k),clear:()=>m.clear()});
  return new Promise((ok,mal)=>{const t=d.transaction(al,modo),r=fn(t.objectStore(al));t.oncomplete=()=>ok(r&&"result" in r?r.result:undefined);t.onerror=t.onabort=()=>mal(t.error)})}
const lee=(al,k)=>bd(al,"readonly",s=>s.get(k)),todo=al=>bd(al,"readonly",s=>s.getAll()),pon=(al,v)=>bd(al,"readwrite",s=>s.put(v)),borraDe=(al,k)=>bd(al,"readwrite",s=>s.delete(k));
const nuevoId=()=>Date.now().toString(36)+(Math.random().toString(36).slice(2)+"000000").slice(0,6);
const canal="BroadcastChannel" in window?new BroadcastChannel("collage"):null;

/* ===================== UTILIDADES ===================== */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const cu=(n,u,v)=>`${n} ${n===1?u:v}`;
const ini=t=>{const d=new Date(t);d.setHours(0,0,0,0);return d},haceDias=t=>Math.round((ini(Date.now())-ini(t))/864e5);
const cuando=t=>{const d=haceDias(t);return d<=0?"hoy":d===1?"ayer":`hace ${d} días`};
const dia=t=>new Date(t).toLocaleDateString("es-ES",{day:"numeric",month:"long",year:new Date(t).getFullYear()===new Date().getFullYear()?undefined:"numeric"});
function verCmp(a,b){const x=String(a).split(".").map(Number),y=String(b).split(".").map(Number);for(let i=0;i<Math.max(x.length,y.length);i++){const d=(x[i]||0)-(y[i]||0);if(d)return d>0?1:-1}return 0}
let toastT;function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(toastT);toastT=setTimeout(quitaToast,M.lim(m.length*70,3000,6000))}
function quitaToast(){clearTimeout(toastT);$("#toast").classList.remove("on")}
const di=t=>{const v=$("#voz");v.textContent="";setTimeout(()=>{v.textContent=t},60)};
const vibra=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};
const mqD=matchMedia("(prefers-color-scheme: dark)");
function aspecto(){const d=PREF.theme==="dark"||PREF.theme!=="light"&&mqD.matches,r=document.documentElement;r.dataset.theme=d?"dark":"light";r.style.setProperty("--fs",{s:.9,m:1,l:1.15,xl:1.3}[PREF.fs]);$$('meta[name="theme-color"]').forEach(m=>m.content=d?"#1a1a1b":"#efefed")}
mqD.addEventListener("change",aspecto);
const ICO={mas:"M12 5v14M5 12h14",atras:"M15 5l-7 7 7 7",ajustes:"M4 7h9M17 7h3M4 17h3M11 17h9M15 4.5v5M9 14.5v5",deshacer:"M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3",rehacer:"M15 14l5-5-5-5M20 9H10a6 6 0 0 0 0 12h3",compartir:"M12 3v12M8 7l4-4 4 4M6 11H5v10h14V11h-1",
  plantilla:"M4 4h16v16H4zM11 4v16M11 12h9",formato:"M7 3h10v18H7zM3 8v8M21 8v8",marco:"M3 3h18v18H3zM7 7h10v10H7z",texto:"M5 7V4h14v3M12 4v16M9 20h6",cambiar:"M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4",cruzar:"M7 4L3 8l4 4M3 8h13M17 12l4 4-4 4M21 16H8",girar:"M20 11a8 8 0 1 0-2 6M20 5v6h-6",espejo:"M12 3v18M9 7L3 17h6zM15 7l6 10h-6z",entera:"M4 4h16v16H4zM4 9h16M4 15h16",
  divc:"M4 4h16v16H4zM12 4v16",divf:"M4 4h16v16H4zM4 12h16",vaciar:"M4 5h16v14H4zM8 9l8 6M16 9l-8 6",quitar:"M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13",encajar:"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5M9 9h6v6H9z",igualar:"M4 4h16v16H4zM12 4v16M4 12h16",izq:"M14 6l-6 6 6 6",dcha:"M10 6l6 6-6 6",arr:"M6 14l6-6 6 6",aba:"M6 10l6 6 6-6",menos:"M5 12h14",puntos:"M5 12h.01M12 12h.01M19 12h.01",editar:"M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"};
const ico=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICO[k]}"/></svg>`;
const espera=t=>{const e=$("#espera");e.hidden=!t;if(t)e.firstElementChild.textContent=t};

/* ===================== FOTOS ===================== */
// Cada foto se guarda dos veces: grande (2400 px, para la imagen final) y chica (1100 px, para trabajar sin agotar la memoria del móvil)
const FO=new Map(); // id → {w,h,img}
const aBlob=(cv,t,q)=>new Promise(r=>cv.toBlob(r,t,q));
async function abreImg(blob){const u=URL.createObjectURL(blob),i=new Image();i.src=u;try{await i.decode()}catch(e){await new Promise((ok,mal)=>{if(i.complete&&i.naturalWidth)ok();else{i.onload=ok;i.onerror=mal}})}finally{setTimeout(()=>URL.revokeObjectURL(u),1000)}if(!i.naturalWidth)throw 0;return i}
function reduce(img,w,h,max){const k=Math.min(1,max/Math.max(w,h)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.imageSmoothingQuality="high";x.drawImage(img,0,0,c.width,c.height);return c}
async function importa(files){const l=[...files],ids=[];let mal=0;importando=true;
  try{for(let i=0;i<l.length;i++){espera(l.length>1?`Preparando ${i+1} de ${l.length}`:"Preparando la foto");
    try{const im=await abreImg(l[i]),g=reduce(im,im.naturalWidth,im.naturalHeight,2400),grande=await aBlob(g,"image/jpeg",.92),p=reduce(g,g.width,g.height,1100),chica=await aBlob(p,"image/jpeg",.86);
      if(!grande||!chica)throw 0;const r={id:nuevoId(),t:Date.now(),w:g.width,h:g.height,grande,chica};g.width=g.height=0;
      try{await pon("fotos",r)}catch(e){espera("");toast("No queda sitio en el dispositivo para más fotos");break}
      FO.set(r.id,{w:r.w,h:r.h,img:p});ids.push(r.id)}catch(e){mal++}}
  }finally{importando=false;espera("")}
  if(mal)toast(mal===1?"Una foto no se ha podido abrir":`${mal} fotos no se han podido abrir`);return ids}
let importando=false,alElegir=null;
function pideFotos(varias,fn){const a=$("#arch");a.multiple=varias;a.value="";alElegir=fn;a.click()}
async function cargaFotos(ids){for(const id of new Set(ids))if(!FO.has(id)){const r=await lee("fotos",id).catch(()=>null);if(!r)continue;try{FO.set(id,{w:r.w,h:r.h,img:await abreImg(r.chica)})}catch(e){}}}
const prop=n=>{const F=FO.get(n.f);return F?n.r%2?F.h/F.w:F.w/F.h:0};
const fotosDe=K=>[...M.hojas(K.arbol),...K.resto].map(n=>n.f).filter(Boolean);
// Quita las fotos que ya no usa ningún collage (con un día de margen, por si otra ventana las acaba de añadir)
async function limpiaFotos(){try{const u=new Set();for(const r of await todo("collages"))for(const f of fotosDe(r.d))u.add(f);if(K)fotosDe(K).forEach(f=>u.add(f));const p=store.get(KEY+".pend",null);const pn=p&&M.normal(p);if(pn)fotosDe(pn).forEach(f=>u.add(f));
  for(const id of await bd("fotos","readonly",s=>s.getAllKeys()))if(!u.has(id)&&parseInt(id.slice(0,-6),36)<Date.now()-864e5)await borraDe("fotos",id)}catch(e){}}

/* ===================== DIBUJO ===================== */
// Las mismas funciones pintan la pantalla, la miniatura y la imagen final
function caja(x,a,b,w,h,r){r=Math.min(r,w/2,h/2);x.beginPath();if(r<=0){x.rect(a,b,w,h);return}if(x.roundRect){x.roundRect(a,b,w,h,r);return}x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
const radioDe=(K,W,H)=>K.radio**1.5*.5*Math.min(W,H);
function pintaFoto(x,q,F,img,r){const e=M.encuadre(q.n,F,q.w,q.h),im=q.n.r%2?[e.b,e.a]:[e.a,e.b];x.save();caja(x,q.x,q.y,q.w,q.h,r);x.clip();
  x.translate(q.x+q.w/2+(.5-e.x)*e.a,q.y+q.h/2+(.5-e.y)*e.b);x.rotate(q.n.r*Math.PI/2);if(q.n.m)x.scale(-1,1);x.drawImage(img,-im[0]/2,-im[1]/2,im[0],im[1]);x.restore()}
const lum=c=>{const v=[1,3,5].map(i=>parseInt(c.substr(i,2),16)/255).map(u=>u<=.04045?u/12.92:((u+.055)/1.055)**2.4);return .2126*v[0]+.7152*v[1]+.0722*v[2]};
const contra=c=>lum(c)>.4?"#000000":"#ffffff";
const mide=document.createElement("canvas").getContext("2d");
// Las letras separadas se miden y se pintan una a una: no todos los navegadores saben separarlas
const anchoT=(x,l,e)=>e?[...l].reduce((a,c)=>a+x.measureText(c).width+e,-e):x.measureText(l).width;
function trazaT(x,l,a,b,e,fn){if(!e){x[fn](l,a,b);return}for(const c of l){x[fn](c,a,b);a+=x.measureText(c).width+e}}
function textoCaja(t,W,H,k=K){const B=Math.min(W,H),L=LETRAS[t.fuente]||LETRAS.titulo,px=t.tam*B*(L[8]||1),x=mide,e=(t.esp||0)*px,caja=!!t.forma,m=caja?px*(t.forma==="filetes"&&!t.fondo?.1:.5):t.fondo?px*.28:0,v=caja?px*(t.forma==="redonda"?.12:.24):0,max=W*.94-2*m;x.font=`${L[2]} ${px}px ${L[1]},sans-serif`;const ls=[];
  for(const li of (t.may?t.txt.toLocaleUpperCase("es"):t.txt).split("\n")){let a="";for(const p of li.split(" ")){const b=a?a+" "+p:p;if(a&&anchoT(x,b,e)>max){ls.push(a);a=p}else a=b}ls.push(a)}
  const an=ls.map(l=>anchoT(x,l,e)),al=px*L[3]*(t.fondo&&!caja?1.28:1.08),w=Math.max(px*.5,...an)+2*m,h=al*ls.length+2*v;
  return {px,ls,an,al,m,v,e,w,h,L,...M.sitioTexto(k,t,W,H,w,h),font:x.font}}
// Suelta un texto alineado sin moverlo de donde está
function desalinea(t){const q=textoCaja(t,W,H);t.x=M.lim((q.x+q.w/2)/W,.02,.98);t.y=M.lim((q.y+q.h/2)/H,.02,.98);t.ah=t.av=""}
function pintaTexto(x,t,W,H,k){const q=textoCaja(t,W,H,k),p=q.px,gr=Math.max(p*.05,.5);x.save();x.font=q.font;x.textBaseline="alphabetic";x.textAlign="left";x.lineJoin="round";
  // Las letras de cada persona se centran por lo que de verdad ocupan sus rasgos: muchas caligráficas declaran una altura que no es la suya
  const m=x.measureText("Hx"),as=q.L[5]?q.L[5]*p:m.fontBoundingBoxAscent||p*.9,de=q.L[5]?q.L[6]*p:m.fontBoundingBoxDescent||p*.25;
  const px=i=>q.x+q.m+(t.al==="left"?0:t.al==="right"?q.w-2*q.m-q.an[i]:(q.w-2*q.m-q.an[i])/2),py=i=>q.y+q.v+i*q.al+(q.al-as-de)/2+as;
  // La sombra se mide en puntos de la imagen, sin contar la escala del lienzo
  const ex=x.getTransform().a,som=si=>{x.shadowColor=si?t.fondo||contra(t.color)==="#000000"?"rgba(0,0,0,.6)":"rgba(255,255,255,.7)":"transparent";x.shadowBlur=si?p*.2*ex:0;x.shadowOffsetY=si?p*.04*ex:0};
  if(t.fondo){x.fillStyle=t.fondo;for(const s of t.som?[true,false]:[false]){som(s);if(t.forma){caja(x,q.x,q.y,q.w,q.h,t.forma==="redonda"?Math.min(q.h/2,p*.62):0);x.fill()}else q.ls.forEach((l,i)=>{if(l)x.fillRect(px(i)-q.m,q.y+i*q.al,q.an[i]+2*q.m,q.al+(i<q.ls.length-1?.5:0))})}}
  som(t.som&&!t.fondo);x.fillStyle=x.strokeStyle=t.color;
  if(t.forma==="marco"){const d=t.fondo?p*.12:gr/2;x.lineWidth=gr;x.strokeRect(q.x+d,q.y+d,q.w-2*d,q.h-2*d)}
  if(t.forma==="filetes")for(const y of [q.y,q.y+q.h-gr])x.fillRect(q.x,y,q.w,gr);
  q.ls.forEach((l,i)=>{const a=px(i),b=py(i);if(t.cont){x.strokeStyle=contra(t.color);x.lineWidth=p*.16;trazaT(x,l,a,b,q.e,"strokeText");som(false)}
    if(t.hue){x.strokeStyle=t.color;x.lineWidth=p*.045;trazaT(x,l,a,b,q.e,"strokeText")}else trazaT(x,l,a,b,q.e,"fillText");som(t.som&&!t.fondo)});x.restore()}
const enBanda=t=>{const b=M.bandaRect(K,W,H),q=b&&textoCaja(t,W,H),y=b&&q.y+q.h/2;return !!b&&y>b.y&&y<b.y+b.h};
// Un estilo cambia la letra, los colores y los efectos; el texto, el tamaño y el sitio se quedan
function estiloPara(e,t){const o={...VACIO,...e};if(o.color==="auto"){const b=enBanda(t);o.color=b?contra(K.color):"#ffffff";if(b)o.som=false}return o}
const llevaEstilo=(e,t)=>Object.entries(estiloPara(e,t)).every(([k,v])=>t[k]===v);
function muestras(){const t=textoSel();if(!t)return;const b=enBanda(t),w=82,h=40;$$("canvas[data-mu]").forEach(c=>{const [n,e]=ESTILOS[+c.dataset.mu],x=c.getContext("2d");c.width=w*3;c.height=h*3;x.scale(3,3);const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,"#75868f");g.addColorStop(1,"#4a5a55");x.fillStyle=b?K.color:g;x.fillRect(0,0,w,h);
  const u={...estiloPara(e,t),txt:n,x:.5,y:.5,tam:.36,al:"center",ah:"center",av:"medio"},k={ext:0,int:0,banda:""},q=textoCaja(u,900,h,k);u.tam*=Math.min(1,(w-10)/q.w);pintaTexto(x,u,w,h,k)})}
function fondoDe(x,K,W,H){x.fillStyle=K.color;x.fillRect(0,0,W,H)}
function pinta(x,K,W,H,huecos){fondoDe(x,K,W,H);const r=radioDe(K,W,H);for(const q of M.medidas(K,W,H).hs){const F=FO.get(q.n.f);if(F)pintaFoto(x,q,F,F.img,r);else if(huecos){caja(x,q.x,q.y,q.w,q.h,r);x.fillStyle=contra(K.color)==="#000000"?"rgba(0,0,0,.1)":"rgba(255,255,255,.16)";x.fill()}}for(const t of K.textos)pintaTexto(x,t,W,H,K)}
// La imagen final: abre las fotos grandes de una en una, para no llenar la memoria
async function exporta(K,lado,tipo){const p=M.propK(K),W=Math.round(p<1?lado:lado*p),H=Math.round(p<1?lado/p:lado),c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");if(!x)throw 0;x.imageSmoothingQuality="high";fondoDe(x,K,W,H);
  await letras;const r=radioDe(K,W,H);for(const q of M.medidas(K,W,H).hs){const F=FO.get(q.n.f);if(!F)continue;const o=await lee("fotos",q.n.f).catch(()=>null);let im=F.img;if(o)try{im=await abreImg(o.grande)}catch(e){}pintaFoto(x,q,F,im,r)}
  for(const t of K.textos)pintaTexto(x,t,W,H,K);const b=await aBlob(c,tipo==="png"?"image/png":"image/jpeg",.93);c.width=c.height=0;if(!b)throw 0;return {b,W,H}}
async function miniatura(K){const p=M.propK(K),W=Math.round(p<1?420*p:420),H=Math.round(p<1?420:420/p),c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");x.imageSmoothingQuality="high";pinta(x,K,W,H,true);return aBlob(c,"image/jpeg",.85)}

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
async function infla(d,tope){const r=new Blob([d]).stream().pipeThrough(new DecompressionStream("deflate-raw")).getReader(),ps=[];let n=0;for(;;){const {done,value}=await r.read();if(done)break;n+=value.length;if(n>tope){r.cancel().catch(()=>{});throw 0}ps.push(value)}return new Blob(ps).arrayBuffer()}
async function abreZip(b){const v=new DataView(b),n=b.byteLength,sal=[];let e=-1;for(let i=n-22;i>=0&&i>=n-66000;i--)if(v.getUint32(i,true)===0x06054b50){e=i;break}if(e<0)throw 0;
  let o=v.getUint32(e+16,true);for(let k=0,t=v.getUint16(e+10,true);k<t&&sal.length<MAX_L;k++){if(v.getUint32(o,true)!==0x02014b50)break;
    const met=v.getUint16(o+10,true),cs=v.getUint32(o+20,true),us=v.getUint32(o+24,true),nl=v.getUint16(o+28,true),lo=v.getUint32(o+42,true),nom=new TextDecoder().decode(new Uint8Array(b,o+46,nl));o+=46+nl+v.getUint16(o+30,true)+v.getUint16(o+32,true);
    if(!/\.(otf|ttf|woff2?)$/i.test(nom)||/(^|\/)(__MACOSX\/|\._)/.test(nom)||us>TOPE_L||met!==0&&met!==8)continue;
    try{const d=new Uint8Array(b,lo+30+v.getUint16(lo+26,true)+v.getUint16(lo+28,true),cs);sal.push({nombre:nom.split("/").pop(),datos:met?await infla(d,TOPE_L):d.slice().buffer})}catch(x){}}return sal}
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
      if(new DataView(b).getUint32(0)===0x504b0304){if(!("DecompressionStream" in window)){av.push("Este navegador no abre .zip: elige los archivos sueltos");continue}try{l.push(...await abreZip(b))}catch(e){mal++}}else l.push({nombre:f.name,datos:b})}
    const hay=new Set((await bd("letras","readonly",s=>s.getAllKeys()))||[]);
    for(const {nombre,datos} of l){if(datos.byteLength>TOPE_L||datos.byteLength<100){mal++;continue}const i=leeSfnt(datos),nom=bonito(i&&i.nombre||deArchivo(nombre)),id="u:"+slug(nom);if(id==="u:"){mal++;continue}
      if(!hay.has(id)&&hay.size>=MAX_L){av.push(`Caben ${MAX_L}: quita alguna antes`);break}
      const v=hay.has(id)?await lee("letras",id).catch(()=>null):null,r={id,nombre:v?v.nombre:nom,cat:v?v.cat:SABIDAS[id.slice(2)]||(/^montserrat/.test(id.slice(2))?"minimal":"manuscrita"),t:Date.now(),faltan:i?i.faltan:"",datos};
      try{await activa(r)}catch(e){mal++;continue}try{await pon("letras",r)}catch(e){av.push("No queda sitio en el dispositivo");break}if(hay.has(id))ya++;else n++;hay.add(id)}
  }finally{anadiendo=false;espera("")}
  toast([n?cu(n,"tipografía añadida","tipografías añadidas"):"",ya?ya===1?"Una ya estaba":`${ya} ya estaban`:"",mal?mal===1?"Un archivo no es una tipografía":`${mal} archivos no son tipografías`:"",...av].filter(Boolean).join(". ")||"No había tipografías");return n+ya}
async function quitaLetra(id){await borraDe("letras",id);const f=FF.get(id);if(f)document.fonts.delete(f);FF.delete(id);delete LETRAS[id];if(PREF.fav.includes(id)){PREF.fav=PREF.fav.filter(k=>k!==id);guardaPref()}}
const letras=Promise.all([document.fonts?Promise.all(DE_FABRICA.map(l=>document.fonts.load(`${l[2]} 40px ${l[1]}`,"Aañ"))).catch(()=>{}):0,cargaLetras()]);

/* ===================== EL COLLAGE ABIERTO ===================== */
let K=null,base="",atrasP=[],alanteP=[],sel=null,selT=null,modo="plantilla",cruce=null,cuantas=0,virgen=false,apT="estilo";
const foto0=()=>{const {t,nombre,...o}=K;return JSON.stringify(o)};
const hj=()=>M.hojas(K.arbol),elegida=()=>sel==null?null:hj()[sel]||null,textoSel=()=>K.textos.find(t=>t.id===selT)||null;
function collageNuevo(){return M.normal({id:nuevoId(),t:Date.now(),nombre:"",fmt:PREF.fmt,aj:PREF.fmt==="libre",arbol:M.hueco(),color:"#ffffff"})}
// Al acabar cada cambio: si algo es distinto, se apunta para «Deshacer» y se guarda
function confirma(){if(!K)return;const a=foto0();if(a===base)return;atrasP.push(base);if(atrasP.length>80)atrasP.shift();alanteP=[];base=a;guarda();botones()}
let guardaTm=null,guardando=Promise.resolve();
// Una plantilla vacía no se guarda hasta que tiene una foto o un texto
function guarda(){if(virgen){if(!fotosDe(K).length&&!K.textos.length)return;virgen=false}K.t=Date.now();store.set(KEY+".pend",K);clearTimeout(guardaTm);guardaTm=setTimeout(yaGuarda,600)}
function yaGuarda(){clearTimeout(guardaTm);if(!guardaTm||!K)return guardando;guardaTm=null;const d=JSON.parse(JSON.stringify(K)),mn=miniatura(K).catch(()=>null);
  return guardando=guardando.then(async()=>{try{await pon("collages",{id:d.id,t:d.t,d,mini:await mn});const p=store.get(KEY+".pend",null);if(p&&p.id===d.id&&p.t<=d.t)store.del(KEY+".pend");if(canal)canal.postMessage({id:d.id,t:d.t})}catch(e){falla()}})}
function vuelveA(de,a){if(!de.length)return;a.push(base);base=de.pop();const n=K.nombre;K={...K,...JSON.parse(base),nombre:n};sel=selT=cruce=null;cuantas=0;guarda();editor()}
async function abre(id){const p=store.get(KEY+".pend",null);let r=await lee("collages",id).catch(()=>null),d=r&&r.d;if(p&&p.id===id&&(!d||p.t>d.t))d=p;d=d&&M.normal(d);if(!d)return false;
  await cargaFotos(fotosDe(d));M.hojas(d.arbol).forEach(n=>{if(n.f&&!FO.has(n.f))n.f=null});d.resto=d.resto.filter(n=>FO.has(n.f));empieza(d);return true}
function empieza(d){K=d;base=foto0();atrasP=[];alanteP=[];sel=selT=cruce=null;modo="plantilla";cuantas=0;virgen=false}
function cierra(){const g=yaGuarda();K=null;FO.clear();return g}
// Pone fotos: primero en el hueco dado, luego en los vacíos y, si no caben, busca una plantilla mayor
function coloca(ids,primero){const nu=ids.map(f=>({...M.hueco(),f}));if(primero&&nu.length)M.pasa(nu.shift(),primero);
  for(const n of hj())if(!n.f&&nu.length)M.pasa(nu.shift(),n);
  if(nu.length){K.resto.push(...nu);const t=Math.min(M.MAXP,fotosDe(K).length);if(t>hj().length)ponPlantilla(t)}
  cuantas=0}
// Las fotos sin sitio van primero a los huecos vacíos
function ponResto(n){if(!K.resto.length)return false;for(const h of n?[n]:hj().filter(x=>!x.f))if(K.resto.length)M.pasa(K.resto.shift(),h);return true}
// Pone una foto sin sitio: en un hueco vacío, en una plantilla mayor o partiendo el hueco más grande
function daSitio(i){const [r]=K.resto.splice(i,1);if(!r)return;K.resto.unshift(r);const v=hj().find(x=>!x.f),n=hj().length;if(v)ponResto(v);else if(n<M.MAXP)ponPlantilla(n+1);
  else{const q=[...MD.hs].sort((a,b)=>b.w*b.h-a.w*a.h)[0];if(!M.divide(K,q.n,q.w>q.h?"c":"f")){toast("No caben más fotos: quita alguna antes");return}K.aj=K.fmt==="libre"}cuantas=0}
const medidaK=()=>{const p=M.propK(K);return p<1?[1000*p,1000]:[1000,1000/p]};
const orden=n=>K.fmt==="libre"?enteras(n):M.ordena(K,n,[...hj().filter(x=>x.f),...K.resto].map(prop),...medidaK());
// Plantillas de n fotos sin recortar, cada una con su forma; primero las menos alargadas y con fotos de tamaño parecido
function enteras(n){const l=[...hj().filter(x=>x.f),...K.resto];return M.PLANTILLAS[n].map((p,i)=>{const a=p();M.hojas(a).forEach((h,j)=>{if(l[j])M.pasa(l[j],h)});const pr=M.sinRecorte(K,a,prop),ar=M.medidas({...K,arbol:a},1000*pr,1000).hs.map(q=>q.w*q.h);return {i,id:n+"."+i,arbol:a,prop:pr,coste:Math.abs(Math.log(pr))*.3+Math.log(Math.max(...ar)/Math.min(...ar))*.2}}).sort((a,b)=>a.coste-b.coste||a.i-b.i)
  // Sin recorte, las que solo cambiaban en el reparto quedan iguales: sale una
  .filter((p,i,t)=>{const f=x=>x.arbol.h?forma(x.arbol):"0",v=t.filter(x=>f(x)===f(p));return p===(v.find(x=>x.id===K.pl)||v[0])})}
const forma=n=>n.h?n.d+"("+n.h.map(forma).join()+")":"0";
// En «Sin recortar», la imagen se rehace al cambiar una foto, el borde o la separación. Al mover una separación a mano (aj) se queda como está
function reajusta(){if(K.fmt!=="libre"||!K.aj)return;hj().forEach(n=>{n.z=1;n.e=false;n.x=n.y=.5});K.prop=M.sinRecorte(K,K.arbol,prop)}
function ponPlantilla(n,id){const l=orden(n),p=l.find(x=>x.id===id)||l[0];M.ponArbol(K,p.arbol);K.pl=p.id;sel=null;if(K.fmt==="libre"){K.aj=true;reajusta()}}
async function nuevo(files){if(!files.length)return;const ids=await importa(files);if(!ids.length)return;const d=collageNuevo();empieza(d);base="";coloca(ids);if(ids.length===1)K.pl="1.0";reajusta();base=foto0();guarda();ir("#c/"+K.id);
  if(K.resto.length)toast(`Las plantillas llegan a ${M.MAXP} fotos. Sin sitio: ${K.resto.length}, abajo en Plantilla`)}

/* ===================== PANTALLAS ===================== */
let vista="inicio",LISTA=[],urls=[];
const cab=(iz,tit,de)=>`<header class="cab">${iz}<h1 tabindex="-1">${tit}</h1>${de}</header>`;
async function ruta(){const h=location.hash,m=h.match(/^#c\/([\w-]+)$/);
  if(m){if(!K||K.id!==m[1]){if(K)await cierra();if(!await abre(m[1])){history.replaceState(null,"","#");await ruta();toast("Ese collage ya no está en este dispositivo");return}}vista="editor";editor(true);return}
  if(vista==="editor")quitaToast();if(K)await cierra();vista=h==="#ajustes"?"ajustes":"inicio";if(vista==="inicio")await inicio();else ajustes();scrollTo(0,0);const t=$("#app h1");if(t&&yaPintado)t.focus({preventScroll:true});yaPintado=true}
let yaPintado=false;
const ir=h=>{history.pushState(null,"",h);return ruta()};
async function recupera(){const p=store.get(KEY+".pend",null),d=p&&M.normal(p);if(!d)return;try{const r=await lee("collages",d.id);if(!r||r.t<d.t){await cargaFotos(fotosDe(d));await pon("collages",{id:d.id,t:d.t,d,mini:await miniatura(d).catch(()=>null)});if(!K)FO.clear()}store.del(KEY+".pend")}catch(e){}}
const nacio=r=>parseInt(r.id.slice(0,-6),36)||r.t;
// Sin nombre, el día; si ese día hay más de uno, también la hora
const titulo=r=>{if(r.d.nombre)return r.d.nombre;const d=dia(nacio(r));return `Collage del ${d}`+(LISTA.some(o=>o.id!==r.id&&!o.d.nombre&&dia(nacio(o))===d)?`, ${new Date(nacio(r)).toLocaleTimeString("es-ES",{hour:"2-digit",minute:"2-digit"})}`:"")};
const cuentaF=d=>{const n=M.hojas(d.arbol).filter(x=>x.f).length;return cu(n,"foto","fotos")+(d.resto.length?` y ${d.resto.length} sin sitio`:"")};
async function inicio(){document.body.classList.remove("editando");await guardando;LISTA=((await todo("collages").catch(()=>[]))||[]).map(r=>({...r,d:M.normal(r.d)})).filter(r=>r.d).sort((a,b)=>b.t-a.t);if(vista!=="inicio")return;
  urls.forEach(u=>URL.revokeObjectURL(u));urls=[];const src=r=>{if(!r.mini)return "";const u=URL.createObjectURL(r.mini);urls.push(u);return u};
  $("#app").innerHTML=cab("","Collage",`<button class="red" data-a="ajustes" aria-label="Ajustes">${ico("ajustes")}</button>`)+installBannerHTML()+
  `<button class="btn pri gr block" data-a="nuevo">${ico("mas")} Elegir fotos</button><button class="btn plano block" data-a="vacio">Empezar con una plantilla vacía</button>`+
  (LISTA.length?`<h2>Mis collages</h2><p class="hint">Se guardan solos en este dispositivo.</p><ul class="rejilla">${LISTA.map(r=>`<li><button class="obra" data-abre="${esc(r.id)}"><span class="lam">${r.mini?`<img src="${src(r)}" alt="">`:""}</span><b>${esc(titulo(r))}</b><span class="sr">, </span><small>${cuentaF(r.d)} · ${cuando(r.t)}</small></button><button class="red mn" data-menu="${esc(r.id)}" aria-label="Opciones de ${esc(titulo(r))}">${ico("puntos")}</button></li>`).join("")}</ul>`
  :`<div class="muestra" aria-hidden="true"><i></i><i></i><i></i><i></i></div><p class="hint centro">Elige de 1 a ${M.MAXP} fotos. La app te propone la plantilla que menos las recorta y luego la cambias a tu gusto.</p>`)}

/* ---------- Editor ---------- */
const TABS=[["plantilla","Plantilla"],["formato","Formato"],["marco","Marco"],["texto","Texto"]];
let cv=null,cx=null,W=0,H=0,dpr=1;
function editor(entra){document.body.classList.add("editando");
  if(entra||!$("#lienzo")){$("#app").innerHTML=`<div class="ed"><header class="cab"><button class="volver" data-a="volver">${ico("atras")}<span>Inicio</span></button><h1 class="sr" tabindex="-1">Editar collage</h1><div class="cab-b"><button class="red" id="b-des" data-a="deshacer" aria-label="Deshacer">${ico("deshacer")}</button><button class="red" id="b-reh" data-a="rehacer" aria-label="Rehacer">${ico("rehacer")}</button><button class="btn pri" data-a="compartir">${ico("compartir")}<span>Compartir</span></button></div></header>
    <div id="mesa"><div id="lienzo"><canvas aria-hidden="true"></canvas><div id="capa"></div><i id="guia" hidden></i><i id="guia-h" hidden></i></div>${PREF.ayuda?"":`<div id="ayuda" hidden><p>Toca una foto para cambiarla o intercambiarla. Arrástrala para encuadrarla. Se guarda solo.</p><button class="red" data-a="ayuda-x" aria-label="Quitar la ayuda">✕</button></div>`}</div><section id="panel" aria-label="Herramientas"></section><nav class="tabs" aria-label="Herramientas del collage"></nav></div>`;
    cv=$("#lienzo canvas");cx=cv.getContext("2d");mesaEventos();ro.disconnect();ro.observe($("#mesa"));if(entra){const h=$("#app h1");h.focus({preventScroll:true})}}
  mideMesa();panel();botones()}
const ro=new ResizeObserver(()=>{if(vista==="editor"&&K&&$("#mesa")&&!G){mideMesa();bordeP()}});
function mideMesa(){const m=$("#mesa"),y=$("#ayuda");if(y)y.hidden=!hj().some(n=>n.f);const a=m.clientWidth-24,b=m.clientHeight-20-(y?y.offsetHeight:0),p=M.propK(K);if(a<=0||b<=0)return;W=Math.min(a,b*p);H=W/p;dpr=Math.min(3,devicePixelRatio||1);const l=$("#lienzo");l.style.width=W+"px";l.style.height=H+"px";cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);monta()}
function quitaAyuda(){if(!PREF.ayuda){PREF.ayuda=true;guardaPref()}const y=$("#ayuda");if(y){y.remove();mideMesa()}}
let raf=0;function repinta(){if(!raf)raf=requestAnimationFrame(()=>{raf=0;if(!K||!cx)return;cx.setTransform(cv.width/W,0,0,cv.height/H,0,0);cx.imageSmoothingQuality="high";pinta(cx,K,W,H,true)})}
let MD={hs:[],ds:[]};
function monta(){MD=M.medidas(K,W,H);const n=MD.hs.length;
  $("#capa").innerHTML=MD.hs.map((q,i)=>`<button class="hue${q.n.f?"":" vac"}${sel===i?" sel":""}${cruce!=null&&cruce!==i?" des":""}" data-h="${i}"${q.n.f||cruce!=null?` aria-pressed="${sel===i}"`:""} aria-label="${cruce!=null&&cruce!==i?"Intercambiar con ":""}${q.n.f?"Foto":"Hueco vacío"} ${i+1} de ${n}${q.n.f||cruce!=null?"":": añadir fotos"}">${q.n.f?"":ico("mas")}</button>`).join("")
   +MD.ds.map((d,i)=>`<button class="div ${d.d}" data-d="${i}" role="separator" aria-orientation="${d.d==="c"?"vertical":"horizontal"}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-label="Separación ${i+1}"><i></i></button>`).join("")
   +K.textos.map(t=>`<button class="txt${selT===t.id?" sel":""}" data-t="${esc(t.id)}" aria-pressed="${selT===t.id}" aria-label="Texto: ${esc(t.txt)}"></button>`).join("");ponCapa()}
const caj=(e,x,y,w,h)=>{e.style.left=x+"px";e.style.top=y+"px";e.style.width=w+"px";e.style.height=h+"px"};
function ponCapa(){MD=M.medidas(K,W,H);const c=$("#capa"),r=radioDe(K,W,H);
  c.querySelectorAll(".hue").forEach((e,i)=>{const q=MD.hs[i];caj(e,q.x,q.y,q.w,q.h);e.style.borderRadius=Math.min(r,q.w/2,q.h/2)+"px"});
  c.querySelectorAll(".div").forEach((e,i)=>{const d=MD.ds[i],v=d.d==="c";caj(e,(v?d.pos:d.x+d.w/2)-22,(v?d.y+d.h/2:d.pos)-22,44,44);const a=d.n.p[d.i],b=d.n.p[d.i+1];e.setAttribute("aria-valuenow",Math.round(a/(a+b)*100))});
  c.querySelectorAll(".txt").forEach((e,i)=>{const q=textoCaja(K.textos[i],W,H),w=Math.max(44,q.w),h=Math.max(44,q.h);caj(e,q.x-(w-q.w)/2,q.y-(h-q.h)/2,w,h)});repinta()}
function botones(){const a=$("#b-des"),b=$("#b-reh");if(a){a.disabled=!atrasP.length;b.disabled=!alanteP.length}}

// Panel de abajo
const bt=(a,ic,t,x="")=>`<button class="hr" data-a="${a}" ${x}>${ico(ic)}<span>${t}</span></button>`;
const desl=(id,t,v,min,max,step,txt)=>`<label class="desl"><span>${t}</span><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${v}"${txt?` aria-valuetext="${txt}"`:""}></label>`;
const colores=(cual,v,nada)=>`<div class="fila-d" data-fila="col-${cual}" role="group" aria-label="${{marco:"Color del marco",letra:"Color de la letra",fondo:"Fondo del texto"}[cual]}">${nada?`<button class="col nada" data-col="${cual}" data-v="" aria-pressed="${!v}"><i></i><span>Sin fondo</span></button>`:""}${COLORES.map(([c,n])=>`<button class="col" data-col="${cual}" data-v="${c}" aria-pressed="${v===c}"><i style="background:${c};color:${contra(c)}"></i><span>${n}</span></button>`).join("")}<label class="col otro"${v&&!COLORES.some(([c])=>c===v)?` data-puesto><i style="background:${v};color:${contra(v)}"></i>`:"><i></i>"}<span>Otro</span><input type="color" data-cole="${cual}" value="${v||"#888888"}" aria-label="Otro color"></label></div>`;
const flechas=q=>`<div class="fle" role="group" aria-label="Mover ${q}">${[["izq",-1,0,"a la izquierda"],["dcha",1,0,"a la derecha"],["arr",0,-1,"hacia arriba"],["aba",0,1,"hacia abajo"]].map(([i,x,y,t])=>`<button class="red" data-mv="${x},${y}" aria-label="Mover ${t}">${ico(i)}</button>`).join("")}</div>`;
function mapa(a,p,cls){const w=p<1?46*p:46,h=p<1?46:46/p,q=M.medidas({arbol:a,ext:0,int:.055,banda:""},w,h).hs;return `<svg class="${cls||"map"}" viewBox="0 0 ${w.toFixed(1)} ${h.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" aria-hidden="true">${q.map(r=>`<rect x="${r.x.toFixed(1)}" y="${r.y.toFixed(1)}" width="${r.w.toFixed(1)}" height="${r.h.toFixed(1)}" rx="1"/>`).join("")}</svg>`}
function pPlantilla(){const n=cuantas||M.lim(hj().length,1,M.MAXP),l=orden(n),nf=fotosDe(K).length,vac=hj().filter(x=>!x.f).length,es=K.fmt==="libre",lib=!es&&n>1&&nf>1?enteras(n)[0]:null;
  return `${K.resto.length?`<p class="hint">Sin sitio: ${K.resto.length}. Toca para poner o ✕ para quitar.</p><div class="fila-d" data-fila="re" role="group" aria-label="Fotos sin sitio">${K.resto.map((q,i)=>`<span class="re"><button data-re="${i}" aria-label="Poner la foto sin sitio ${i+1}"><canvas width="88" height="88" aria-hidden="true"></canvas></button><button data-rx="${i}" aria-label="Quitar la foto sin sitio ${i+1}">✕</button></span>`).join("")}</div>`:""}<div class="fila-d num" data-fila="num" role="group" aria-label="Número de huecos">${Array.from({length:M.MAXP},(_,i)=>`<button data-num="${i+1}" aria-pressed="${n===i+1}"><span class="sr">Plantillas de </span>${i+1}</button>`).join("")}</div>
  <div class="fila-d" data-fila="pl" role="group" aria-label="Plantillas">${lib?`<button class="pla lib" data-lib="${lib.id}">${mapa(lib.arbol,lib.prop)}<span>Sin recortar</span></button>`:""}${l.map((p,i)=>`<button class="pla" data-pl="${p.id}" aria-pressed="${K.pl===p.id}" aria-label="Plantilla ${i+1}${i===0&&nf>1&&!es?", la que menos recorta":""}">${mapa(p.arbol,p.prop||M.propK(K))}</button>`).join("")}</div>
  <div class="fila-d" data-fila="pa">${bt("mas-fotos","mas",vac&&nf?"Llenar huecos":"Añadir fotos")}${nf>1&&!es?bt("encajar","encajar","Recortar menos"):""}${hj().length>1?bt("igualar","igualar","Igualar huecos"):""}</div>${es?`<p class="hint">Sin recortar: la imagen toma la forma de tus fotos. Para una medida fija, elige otro Formato.</p>`:""}`}
function pFormato(){return `<div class="fmts" role="group" aria-label="Formato">${FMT.map(([k,t])=>{const li=k==="libre",p=li?K.fmt==="libre"?K.prop:1.4:M.FORMATOS[k],w=p<1?26*p:26,h=p<1?26:26/p;return `<button class="fmt" data-fmt="${k}" aria-pressed="${K.fmt===k}"><span class="fc"><i${li?` class="li"`:""} style="width:${w}px;height:${h}px"></i></span><b>${li?"Libre":k}</b> <span class="fn">${t}</span></button>`}).join("")}</div>`}
function pMarco(){return desl("r-ext","Borde",K.ext,0,.12,.002,`${Math.round(K.ext/.12*100)} %`)+desl("r-int","Separación",K.int,0,.08,.002,`${Math.round(K.int/.08*100)} %`)+desl("r-radio","Esquinas",K.radio,0,1,.01,`${Math.round(K.radio*100)} %`)+
  `<div class="seg" role="group" aria-label="Banda para el título">${[["","Sin banda"],["arriba","Banda arriba"],["abajo","Banda abajo"]].map(([v,t])=>`<button data-banda="${v}" aria-pressed="${K.banda===v}">${t}</button>`).join("")}</div>`+colores("marco",K.color)}
function pTexto(){return `<div class="fila-d" data-fila="tx">${bt("texto","mas","Añadir texto")}${K.textos.map(t=>`<button class="hr" data-tx="${esc(t.id)}">${ico("texto")}<span>${esc(t.txt.replace(/\s+/g," ").slice(0,14))}${t.txt.length>14?"…":""}</span></button>`).join("")}</div><h2 class="h3" id="h-co">Combinaciones de título y subtítulo</h2><div class="fila-d" data-fila="co" role="group" aria-labelledby="h-co">${COMBOS.map((c,i)=>`<button class="comb" data-comb="${i}" aria-pressed="${llevaComb(i)}"><canvas data-cm="${i}" aria-hidden="true"></canvas><span>${c[0]}</span></button>`).join("")}</div><p class="hint">${K.textos.length?"Toca un texto para cambiarlo y otra vez para escribir. Arrástralo para moverlo; con dos dedos cambia de tamaño.":"Con una banda (en Marco), el título queda fuera de las fotos."}</p>`}
const APS=[["estilo","Estilo"],["letra","Letra"],["color","Color"],["sitio","Sitio"]];
function pUnTexto(t){return `<div class="pc"><h2 class="sr">Texto</h2><button class="pil" data-a="editar">${ico("editar")}<span>Escribir</span></button><button class="pil" data-a="quita-texto">${ico("quitar")}<span>Quitar</span></button><button class="red" data-a="suelta" aria-label="Cerrar las opciones del texto">✕</button></div>
  <div class="aps" role="group" aria-label="Opciones del texto">${APS.map(([k,n])=>`<button data-ap="${k}" aria-pressed="${apT===k}">${n}</button>`).join("")}</div>`+
  {estilo:()=>`${desl("r-tam","Tamaño",t.tam,.025,.3,.0025,`${Math.round(t.tam*100)} %`)}<div class="fila-d dosf" data-fila="es" role="group" aria-label="Estilo del texto">${ESTILOS.map(([n,e],i)=>`<button class="est" data-est="${i}" aria-pressed="${llevaEstilo(e,t)}" aria-label="Estilo ${n}"><canvas data-mu="${i}" aria-hidden="true"></canvas></button>`).join("")}</div>`,
  letra:()=>{const L=LETRAS[t.fuente],f=faltanEn(t);return `<div class="fila-d" data-fila="le" role="group" aria-label="Tipo de letra"><button class="hr" data-a="letras">${ico("puntos")}<span>Ver todas</span></button>${ordenL().map(k=>`<button class="let" data-let="${esc(k)}" aria-pressed="${t.fuente===k}" style="${famCss(LETRAS[k])}">${esc(LETRAS[k][0])}</button>`).join("")}</div>${L?f?`<p class="hint">«${esc(L[0])}» no tiene ${f.length>1?"estos signos":"este signo"}: ${esc(f)}. Saldrá${f.length>1?"n":""} con otra letra.</p>`:"":`<p class="hint">La letra de este texto no está en este dispositivo. Añádela en Ajustes › Mis tipografías o elige otra.</p>`}<h3>Efectos</h3><div class="seg" role="group" aria-label="Efectos">${EFECTOS.map(([k,n])=>`<button data-ef="${k}" aria-pressed="${!!t[k]}">${n}</button>`).join("")}</div>`},
  color:()=>`<h3>Color de la letra</h3>${colores("letra",t.color)}<h3>Color del fondo</h3>${colores("fondo",t.fondo,true)}<h3>Forma del fondo</h3><div class="seg" role="group" aria-label="Forma del fondo">${FORMAS.map(([v,n])=>`<button data-forma="${v}" aria-pressed="${t.forma===v}">${n}</button>`).join("")}</div>`,
  sitio:()=>`<div class="seg" role="group" aria-label="Alinear a lo ancho">${[["left","Izquierda"],["center","Centro"],["right","Derecha"]].map(([v,n])=>`<button data-ah="${v}" aria-pressed="${t.ah===v}">${n}</button>`).join("")}</div><div class="seg" role="group" aria-label="Alinear a lo alto">${[["arriba","Arriba"],["medio","En medio"],["abajo","Abajo"],...(K.banda?[["banda","Banda"]]:[])].map(([v,n])=>`<button data-av="${v}" aria-pressed="${t.av===v}">${n}</button>`).join("")}</div>
  ${textoCaja(t,W,H).ls.length>1?`<h3>Líneas</h3><div class="fila-d" data-fila="li" role="group" aria-label="Líneas del texto">${[["left","A la izquierda"],["center","Centradas"],["right","A la derecha"]].map(([v,n])=>`<button class="hr al ${v}" data-al="${v}" aria-pressed="${t.al===v}"><i></i><span>${n}</span></button>`).join("")}</div>`:""}<h3>Mover</h3>${flechas("el texto")}`}[apT]()}
function pFoto(n){const N=hj().length,F=FO.get(n.f);
  if(cruce!=null)return `<div class="pc"><h2>Intercambiar</h2><button class="red" data-a="suelta" aria-label="Cancelar">✕</button></div><p>Toca el hueco con el que quieres cambiarla.</p>`;
  return `<div class="pc"><h2>${n.f?"Foto":"Hueco"} ${sel+1} de ${N}</h2><button class="red" data-a="suelta" aria-label="Cerrar las opciones de la foto">✕</button></div>
  <div class="fila-d" data-fila="fo">${bt("cambiar","cambiar",n.f?"Cambiar foto":"Poner foto")}${N>1?bt("cruzar","cruzar","Intercambiar"):""}${F?bt("girar","girar","Girar")+bt("espejo","espejo","Espejo")+bt("entera","entera","Foto entera",`aria-pressed="${n.e}"`):""}${N<M.MAXH?bt("divc","divc","Dividir a lo ancho")+bt("divf","divf","Dividir a lo alto"):""}${F?bt("vaciar","vaciar","Quitar foto"):""}${N>1?bt("quitar","quitar","Quitar hueco"):""}</div>
  ${F?desl("r-zoom","Ampliar",n.z,1,6,.02,`${n.z.toFixed(1).replace(".",",")} veces`):""}<div class="dos">${F?`<div><h3>Mover la foto</h3>${flechas("la foto")}</div>`:""}${N>1?`<div><h3>Tamaño del hueco</h3><div class="fle" role="group" aria-label="Tamaño del hueco">${[["c",-1,"menos","Más estrecho","Ancho"],["c",1,"mas","Más ancho",""],["f",-1,"menos","Más bajo","Alto"],["f",1,"mas","Más alto",""]].map(([d,s,i,t,r])=>`${r?`<span>${r}</span>`:""}<button class="red" data-ta="${d},${s}" aria-label="${t}">${ico(i)}</button>`).join("")}</div></div>`:""}</div>`}
let clave="";
function panel(foco){const p=$("#panel");if(!p)return;const t=textoSel(),n=elegida(),cl=t?"t"+selT+apT:n?"f"+sel:modo,y=cl===clave?p.scrollTop:0,xs={};if(cl===clave)p.querySelectorAll("[data-fila]").forEach(e=>xs[e.dataset.fila]=e.scrollLeft);const nueva=cl!==clave;clave=cl;
  p.innerHTML=t?pUnTexto(t):n?pFoto(n):{plantilla:pPlantilla,formato:pFormato,marco:pMarco,texto:pTexto}[modo]();p.scrollTop=y;if(t&&apT==="estilo")muestras();muestrasC();p.querySelectorAll("[data-re] canvas").forEach((c,i)=>{const F=K.resto[i]&&FO.get(K.resto[i].f);if(F)pintaFoto(c.getContext("2d"),{n:{...M.hueco(),r:K.resto[i].r,m:K.resto[i].m},x:0,y:0,w:88,h:88},F,F.img,0)});
  p.querySelectorAll("[data-fila]").forEach(e=>{if(e.dataset.fila in xs)e.scrollLeft=xs[e.dataset.fila];const a=e.querySelector('[aria-pressed="true"]');if(a&&(nueva||e.dataset.fila==="num"||e.dataset.fila==="pl"&&foco==="pl")&&(a.offsetLeft<e.scrollLeft||a.offsetLeft+a.offsetWidth>e.scrollLeft+e.clientWidth))e.scrollLeft=a.offsetLeft-e.clientWidth/2+a.offsetWidth/2;borde(e)});
  $(".tabs").innerHTML=TABS.map(([k,l])=>`<button data-modo="${k}"${!t&&!n&&modo===k?' aria-current="true"':""}>${ico(k)}<span>${l}</span></button>`).join("");
  if(foco&&foco!=="pl"){const e=$(foco);if(e)e.focus({preventScroll:true})}bordeP()}
// Si el panel sigue hacia abajo, se difumina por ahí
function bordeP(){const p=$("#panel");if(p)p.classList.toggle("mas",p.scrollTop+p.clientHeight<p.scrollHeight-6)}
const borde=e=>{e.classList.toggle("mas-izq",e.scrollLeft>4);e.classList.toggle("mas-dcha",e.scrollLeft+e.clientWidth<e.scrollWidth-4)};
document.addEventListener("scroll",e=>{if(e.target.id==="panel")bordeP();if(e.target.dataset&&e.target.dataset.fila)borde(e.target)},true);
// Tras un cambio de una sola vez: se ve, se apunta y el foco sigue en su botón
function hecho(foco){reajusta();confirma();mideMesa();panel(foco)}

/* ---------- Dedos sobre el collage ---------- */
let G=null,noClic=0;const ded=new Map();
function donde(x,y){const r=$("#lienzo").getBoundingClientRect();return [x-r.left,y-r.top]}
const huecoEn=(x,y)=>MD.hs.findIndex(q=>x>=q.x&&x<=q.x+q.w&&y>=q.y&&y<=q.y+q.h);
function divEn(x,y,t){let b=-1,m=t;MD.ds.forEach((d,i)=>{const v=d.d==="c",a=Math.abs((v?x:y)-d.pos),den=v?y>=d.y&&y<=d.y+d.h:x>=d.x&&x<=d.x+d.w;if(den&&a<m){m=a;b=i}});return b}
function empiezaDiv(i){const d=MD.ds[i],p0=d.n.p.slice(),a=p0[d.i],b=p0[d.i+1];d.pos0=d.pos;const im=[d.pos+((b-a)/2)*d.util/d.S];MD.ds.forEach(o=>{if(o!==d&&o.d===d.d&&!(o.n===d.n))im.push(o.pos)});return {tipo:"div",i,d,p0,im,pego:false}}
function mesaEventos(){const m=$("#mesa");
  m.addEventListener("pointerdown",e=>{if(e.button>0||!K)return;ded.set(e.pointerId,[e.clientX,e.clientY]);const [x,y]=donde(e.clientX,e.clientY);
    if(ded.size===2&&G&&G.tipo==="txt"){const [a,b]=[...ded.values()];for(const id of ded.keys())try{m.setPointerCapture(id)}catch(x){}G={tipo:"dosT",o:G.o,d0:Math.max(10,Math.hypot(a[0]-b[0],a[1]-b[1])),t0:G.o.tam,movido:true};$("#guia").hidden=$("#guia-h").hidden=true;return}
    if(ded.size===2&&G&&(G.tipo==="foto"||G.tipo==="nada")){pellizca();return}
    if(ded.size>1)return;const t=e.target.closest("[data-t]"),d=e.target.closest("[data-d]");
    if(t){const o=K.textos.find(q=>q.id===t.dataset.t);const q=textoCaja(o,W,H);G={tipo:"txt",o,x0:(q.x+q.w/2)/W,y0:(q.y+q.h/2)/H}}
    else{const i=d?+d.dataset.d:divEn(x,y,14),h=huecoEn(x,y);G=i>=0&&cruce==null?empiezaDiv(i):h>=0&&MD.hs[h].n.f&&cruce==null?{tipo:"foto",h,x0:MD.hs[h].n.x,y0:MD.hs[h].n.y}:{tipo:"nada",h}}
    G.x=G.ux=e.clientX;G.y=G.uy=e.clientY;G.id=e.pointerId});
  m.addEventListener("pointermove",e=>{if(!ded.has(e.pointerId)||!G)return;ded.set(e.pointerId,[e.clientX,e.clientY]);
    if(G.tipo==="dosT"){const [a,b]=[...ded.values()];if(!b)return;G.o.tam=M.lim(G.t0*Math.hypot(a[0]-b[0],a[1]-b[1])/G.d0,.025,.3);ponCapa();return}
    if(G.tipo==="dos"){const [a,b]=[...ded.values()];if(!b)return;const q=MD.hs[G.h],F=FO.get(q.n.f),dist=Math.hypot(a[0]-b[0],a[1]-b[1]),[mx,my]=donde((a[0]+b[0])/2,(a[1]+b[1])/2);
      M.desplaza(q.n,F,q.w,q.h,mx-G.mx,my-G.my);G.mx=mx;G.my=my;M.amplia(q.n,F,q.w,q.h,G.z0*dist/G.d0,mx-q.x-q.w/2,my-q.y-q.h/2);repinta();return}
    if(e.pointerId!==G.id)return;const dx=e.clientX-G.x,dy=e.clientY-G.y;
    if(!G.movido){if(Math.hypot(dx,dy)<6)return;G.movido=true;try{m.setPointerCapture(e.pointerId)}catch(x){}}
    if(G.tipo==="foto"){const q=MD.hs[G.h];M.desplaza(q.n,FO.get(q.n.f),q.w,q.h,e.clientX-G.ux,e.clientY-G.uy);G.ux=e.clientX;G.uy=e.clientY;repinta()}
    else if(G.tipo==="div"){const pe=M.mueveDiv(G.d,G.p0,G.d.d==="c"?dx:dy,Math.min(36,G.d.util/12),G.im,6);if(pe&&!G.pego)vibra(8);G.pego=pe;$(`[data-d="${G.i}"]`).classList.toggle("iman",pe);ponCapa()}
    else if(G.tipo==="txt"){arrastraTexto(G.o,(G.x0+dx/W)*W,(G.y0+dy/H)*H);ponCapa()}});
  const fin=e=>{if(!ded.delete(e.pointerId)||!G)return;if(G.tipo==="dos"){if(ded.size){const [id,p]=[...ded][0];G={tipo:"foto",h:G.h,x:p[0],y:p[1],ux:p[0],uy:p[1],id,movido:true,dos:true};return}G.movido=true}
    const g=G;if(ded.size)return;G=null;$("#guia").hidden=$("#guia-h").hidden=true;$$(".div.iman").forEach(x=>x.classList.remove("iman"));if(!g.movido)return;noClic=Date.now();
    if(g.tipo==="txt"||g.tipo==="dosT"){confirma();sel=null;selT=g.o.id;monta();panel();return}
    if(g.tipo==="div"){K.aj=false;confirma();return}if(g.tipo==="nada")return;
    // Encuadrar una foto no cambia de panel. Si el dedo pedía otra cosa, se dice cómo se hace
    const q=MD.hs[g.h],n=q.n,a=M.encuadre(n,FO.get(n.f),q.w,q.h),mov=g.dos||g.tipo==="dos"?1e9:Math.hypot((n.x-g.x0)*a.a,(n.y-g.y0)*a.b),d=Math.hypot(e.clientX-g.x,e.clientY-g.y),otro=huecoEn(...donde(e.clientX,e.clientY));
    if(mov>=1)K.aj=false;else{n.x=g.x0;n.y=g.y0}confirma();quitaAyuda();if(sel!=null){sel=g.h;monta();panel()}
    if(e.type==="pointerup"){if(otro>=0&&otro!==g.h&&mov<d/2)toast("Para cambiarla de sitio, toca la foto y pulsa «Intercambiar»");else if(mov<1)toast("Por ese lado ya se ve entera. Amplíala con dos dedos para moverla")}};
  m.addEventListener("pointerup",fin);m.addEventListener("pointercancel",fin);
  m.addEventListener("wheel",e=>{const [x,y]=donde(e.clientX,e.clientY),i=huecoEn(x,y),q=MD.hs[i],F=q&&FO.get(q.n.f);if(!F)return;e.preventDefault();M.amplia(q.n,F,q.w,q.h,(q.n.e?1:q.n.z)*Math.exp(-e.deltaY*(e.ctrlKey?.01:.0015)),x-q.x-q.w/2,y-q.y-q.h/2);repinta();clearTimeout(ruedaT);ruedaT=setTimeout(()=>{if(K){K.aj=false;confirma();panel()}},250)},{passive:false});
  m.addEventListener("click",e=>{if(Date.now()-noClic<350){noClic=0;return}const t=e.target.closest("[data-t]");
    if(t){if(selT===t.dataset.t){hojaTexto(textoSel());return}sel=cruce=null;selT=t.dataset.t;monta();panel();return}
    let h=e.target.closest("[data-h]"),i=h?+h.dataset.h:-1;if(e.target.closest("[data-d]")){if(!e.detail)return;i=huecoEn(...donde(e.clientX,e.clientY))}
    if(e.target.closest("#ayuda"))return;if(i<0){sueltaTodo();return}const q=MD.hs[i],[x,y]=donde(e.clientX,e.clientY);toca(i,!e.detail,!e.detail||Math.hypot(x-q.x-q.w/2,y-q.y-q.h/2)<30)});
  // Los iPhone amplían la página con dos dedos aunque la zona no lo permita
  m.addEventListener("gesturestart",e=>e.preventDefault())}
let ruedaT;
// Un texto que se arrastra se pega a los bordes de las fotos, al centro, a la banda y a los demás textos, y sale una guía
function arrastraTexto(t,x,y){t.ah=t.av="";t.x=M.lim(x/W,.02,.98);t.y=M.lim(y/H,.02,.98);const q=textoCaja(t,W,H),T=6;let gx=null,gy=null;
  const prueba=(k,vs,fn)=>{for(const v of vs){t[k]=v;const p=textoCaja(t,W,H);if(Math.abs(k==="ah"?p.x-q.x:p.y-q.y)<T)return fn(v,p);t[k]=""}};
  prueba("av",[...(K.banda?["banda"]:[]),"arriba","medio","abajo"],(v,p)=>gy=v==="arriba"?p.y:v==="abajo"?p.y+p.h:p.y+p.h/2);
  prueba("ah",["center","left","right"],(v,p)=>gx=v==="left"?p.x:v==="right"?p.x+p.w:W/2);
  for(const o of K.textos){if(o===t)continue;const p=textoCaja(o,W,H);
    if(gx==null)for(const [a,b] of [[q.x,p.x],[q.x+q.w/2,p.x+p.w/2],[q.x+q.w,p.x+p.w]])if(Math.abs(a-b)<T){t.x+=(b-a)/W;gx=b;break}
    if(gy==null){const d=p.y+p.h/2-q.y-q.h/2;if(Math.abs(d)<T){t.y+=d/H;gy=p.y+p.h/2}}}
  const a=$("#guia"),b=$("#guia-h");a.hidden=gx==null;b.hidden=gy==null;if(gx!=null)a.style.left=gx-1+"px";if(gy!=null)b.style.top=gy-1+"px"}
function pellizca(){const [a,b]=[...ded.values()],[mx,my]=donde((a[0]+b[0])/2,(a[1]+b[1])/2),h=G.tipo==="foto"?G.h:huecoEn(mx,my),q=MD.hs[h];if(!q||!FO.has(q.n.f))return;for(const id of ded.keys())try{$("#mesa").setPointerCapture(id)}catch(e){}G={tipo:"dos",h,d0:Math.max(10,Math.hypot(a[0]-b[0],a[1]-b[1])),z0:q.n.e?1:q.n.z,mx,my}}
function sueltaTodo(foco){sel=selT=cruce=null;if(K){monta();panel(foco)}}
// En un hueco vacío, el «+» pone una foto; el resto del hueco solo lo elige, para dividirlo o quitarlo
function toca(i,tecla,mas){const n=hj()[i];if(!n)return;
  if(cruce!=null){const a=hj()[cruce];cruce=null;if(a!==n){const c={...a};M.pasa(n,a);M.pasa(c,n);di("Intercambiadas")}sel=i;hecho(tecla?`[data-h="${i}"]`:null);return}
  const era=sel===i,foco=tecla?`[data-h="${i}"]`:null;selT=null;if(!n.f&&mas&&ponResto(n)){sel=null;hecho(foco);return}
  sel=era&&(n.f||!mas)?null:i;monta();panel(foco);if(n.f)quitaAyuda();else if(mas)llena(n)}
function llena(n){pideFotos(true,async fs=>{const ids=await importa(fs);if(!K||!ids.length)return;const m=hj().includes(n)?n:null;sel=null;coloca(ids,m);hecho(`[data-modo="plantilla"]`)})}
function mueveFoto(dx,dy){const q=MD.hs[sel],F=q&&FO.get(q.n.f);if(!F)return;const x=q.n.x,y=q.n.y;M.desplaza(q.n,F,q.w,q.h,dx,dy);if(x===q.n.x&&y===q.n.y)di("No se puede mover más: amplía la foto");else K.aj=false;repinta();confirma()}

/* ---------- Textos ---------- */
function hojaTexto(t){openSheet(t?"Cambiar el texto":"Añadir texto",`<div class="campo"><label for="tx-t">Texto</label><textarea id="tx-t" maxlength="300" rows="3">${esc(t?t.txt:"")}</textarea></div><button class="btn pri btn-tit" data-a="guarda-texto">${t?"Guardar":"Añadir"}</button>`,"");HT=t;const a=$("#tx-t");a.focus();a.setSelectionRange(a.value.length,a.value.length)}
let HT=null;
async function guardaTexto(){const v=$("#tx-t").value.replace(/\s+$/,"").slice(0,300);if(!v.trim()){$("#tx-t").focus();toast("Escribe algo");return}let t=HT;await closeSheet();if(!K)return;
  if(t&&K.textos.includes(t))t.txt=v;else{const b=M.bandaRect(K,W,H),lleno=b&&K.textos.some(o=>{const q=textoCaja(o,W,H),y=q.y+q.h/2;return y>b.y&&y<b.y+b.h}),en=b&&!lleno;t={...estiloPara(ESTILOS[0][1],{}),id:nuevoId(),txt:v,x:.5,y:en?(b.y+b.h/2)/H:M.lim(.86-K.textos.length*.12,.1,.9),tam:.08,fuente:"titulo",color:en?contra(K.color):"#ffffff",fondo:en?"":"#000000",al:"center",ah:"center",av:en?"banda":""};K.textos.push(t)}
  sel=null;selT=t.id;modo="texto";hecho()}
// Con el teclado abierto, las ventanas quedan encima de él
const VV=window.visualViewport;if(VV){const f=()=>{const h=VV.scale>1.02?0:innerHeight-VV.height-VV.offsetTop;document.documentElement.style.setProperty("--tec",(h>80?Math.round(h):0)+"px")};VV.addEventListener("resize",f);VV.addEventListener("scroll",f)}

/* ---------- Tipos de letra ---------- */
let catL="todas";
const esMia=k=>k.startsWith("u:"),famCss=l=>`font-family:${l[1]},sans-serif;font-weight:${l[2]};--k:${l[8]||1}`;
// Primero las favoritas; después, las de fábrica y las de cada persona
const ordenL=()=>{const f=PREF.fav.filter(k=>LETRAS[k]);return [...f,...Object.keys(LETRAS).filter(k=>!f.includes(k))]};
const faltanEn=t=>{const L=LETRAS[t.fuente],s=L&&L[7];return s?[...new Set(t.may?t.txt.toLocaleUpperCase("es"):t.txt)].filter(c=>s.includes(c)).join(" "):""};
function hojaLetras(foco){const t=textoSel();if(!t)return;const fav=new Set(PREF.fav),cats=CATS.filter(([k])=>Object.values(LETRAS).some(l=>l[4]===k));if(catL!=="todas"&&catL!=="fav"&&!cats.some(([k])=>k===catL))catL="todas";
  const l=ordenL().filter(k=>catL==="todas"||(catL==="fav"?fav.has(k):LETRAS[k][4]===catL)),mi=PREF.vl==="texto",mu=(t.may?t.txt.toLocaleUpperCase("es"):t.txt).split("\n")[0].trim().slice(0,26)||"Texto";
  const ho=$("#sheet .sheet"),y=ho&&$(".letras, [data-cat]")?ho.scrollTop:0,xc=$('#sheet [data-fila="cat"]'),x=xc?xc.scrollLeft:0;
  openSheet("Tipos de letra",`<div class="seg" role="group" aria-label="Qué se ve en la lista">${[["nombre","Nombres"],["texto","Mi texto"]].map(([v,n])=>`<button data-vl="${v}" aria-pressed="${PREF.vl===v}">${n}</button>`).join("")}</div>
    <div class="fila-d chips" data-fila="cat" role="group" aria-label="Categoría">${[["todas","Todas"],["fav","Favoritas"],...cats].map(([k,n])=>`<button data-cat="${k}" aria-pressed="${catL===k}">${k==="fav"?"♥ ":""}${n}</button>`).join("")}</div>
    ${l.length?`<ul class="letras">${l.map(k=>{const L=LETRAS[k];return `<li><button class="ln" data-pon="${esc(k)}" aria-pressed="${t.fuente===k}"><span class="mu" style="${famCss(L)}">${esc(mi?mu:L[0])}</span><small>${mi?esc(L[0])+" · ":""}${CAT[L[4]]}${esMia(k)?" · tuya":""}</small></button><button class="red fav" data-fav="${esc(k)}" aria-pressed="${fav.has(k)}" aria-label="Favorita: ${esc(L[0])}">${fav.has(k)?"♥":"♡"}</button></li>`}).join("")}</ul>`:`<p class="hint">Aún no tienes favoritas. Toca el ♡ de las letras que más uses y saldrán las primeras.</p>`}`,
    `<button class="btn block" data-a="mias">Añadir mis tipografías</button><p class="hint centro">Archivos .otf o .ttf, o un .zip con varios. Se quedan en este dispositivo.</p>`);
  $("#sheet .sheet").scrollTop=y;const c=$('#sheet [data-fila="cat"]');c.scrollLeft=x;const a=c.querySelector('[aria-pressed="true"]');if(a.offsetLeft<c.scrollLeft||a.offsetLeft+a.offsetWidth>c.scrollLeft+c.clientWidth)c.scrollLeft=a.offsetLeft-20;borde(c);if(foco){const e=$(foco);if(e)e.focus({preventScroll:true})}}
// Tras añadir o quitar tipografías, se pone al día lo que haya a la vista
function trasLetras(){if(vista==="ajustes"){if($("#sheet").hidden)ajustes('[data-a="mias"]');return}if(!K||vista!=="editor")return;ponCapa();if($("#sheet .chips"))hojaLetras('[data-a="mias"]');panel()}

/* ---------- Combinaciones de título y subtítulo ---------- */
const letrasComb=i=>[COMBOS[i][1].find(k=>LETRAS[k]),COMBOS[i][3].find(k=>LETRAS[k])];
// El título es el texto más grande
const tituloDe=()=>K.textos.reduce((a,t)=>t.tam>a.tam?t:a,K.textos[0]);
const llevaComb=i=>{if(K.textos.length<2)return false;const [a,b]=letrasComb(i),t=tituloDe();return t.fuente===a&&K.textos.every(o=>o===t||o.fuente===b)};
function muestrasC(){const w=104,h=54,k={ext:0,int:0,banda:""};$$("canvas[data-cm]").forEach(c=>{const i=+c.dataset.cm,[n,,et,,es]=COMBOS[i],[ft,fs]=letrasComb(i),x=c.getContext("2d");c.width=w*3;c.height=h*3;x.scale(3,3);const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,"#75868f");g.addColorStop(1,"#4a5a55");x.fillStyle=g;x.fillRect(0,0,w,h);
  for(const u of [{...VACIO,...et,fuente:ft,txt:n,y:.37,tam:.42},{...VACIO,...es,fuente:fs,txt:"Lugar y fecha",y:.8,tam:COMBOS[i][5]?.22:.15}]){Object.assign(u,{color:"#ffffff",som:true,x:.5,al:"center",ah:"",av:""});const q=textoCaja(u,900,h,k);u.tam*=Math.min(1,(w-14)/q.w);pintaTexto(x,u,w,h,k)}})}
let CB=0;
// Con dos textos o más, la combinación los viste: el más grande es el título. Con menos, se piden
function tocaComb(i){if(K.textos.length>1){ponComb(i);return}CB=i;const a=K.textos[0];
  openSheet("Combinación "+COMBOS[i][0],`${a?`<p class="hint">El título será tu texto: «${esc(a.txt.replace(/\s+/g," ").slice(0,60))}».</p>`:`<div class="campo"><label for="cb-t">Título</label><input id="cb-t" type="text" maxlength="80" autocomplete="off" enterkeyhint="next"></div>`}<div class="campo"><label for="cb-s">Subtítulo o fecha (si quieres)</label><input id="cb-s" type="text" maxlength="80" autocomplete="off" enterkeyhint="done"></div><button class="btn pri btn-tit" data-a="pon-comb">Poner</button>`,"");$(a?"#cb-s":"#cb-t").focus()}
async function ponCombHoja(){const ct=$("#cb-t"),tit=ct?ct.value.trim():null,sub=$("#cb-s").value.trim(),i=CB;if(ct&&!tit){ct.focus();toast("Escribe el título");return}await closeSheet();if(K)ponComb(i,tit,sub)}
function ponComb(i,tit,sub){const [n,,et,,es]=COMBOS[i],[ft,fs]=letrasComb(i),viste=(t,e,f)=>Object.assign(t,estiloPara({...e,fuente:f,color:"auto",som:true},t));
  // Con los textos ya puestos, cada uno sigue en su sitio y con su tamaño; solo el subtítulo que puso otra combinación toma la medida de esta
  if(K.textos.length>1){const t=tituloDe();K.textos.forEach(o=>{if(o===t){viste(o,et,ft);return}if([.3,.5].some(v=>Math.abs(o.tam/t.tam-v)<.02))o.tam=M.lim(t.tam*(COMBOS[i][5]||.3),.025,.3);viste(o,es,fs)})}
  else{const mg=.03*Math.min(W,H),z=M.zona(K,W,H),bn=M.bandaRect(K,W,H);let a=K.textos[0];const habia=!!a;
    if(!a){a={...VACIO,id:nuevoId(),txt:tit,x:.5,y:.5,tam:.11,fuente:ft,color:"#ffffff",al:"center",ah:"",av:""};K.textos.push(a)}Object.assign(a,VACIO,et,{fuente:ft});
    // Un título nuevo no pasa de cuatro quintos del ancho: los rasgos de las caligráficas se salen de su medida
    if(!habia){const q=textoCaja(a,W,H);if(q.w>W*.8)a.tam=M.lim(a.tam*W*.8/q.w,.05,.3)}
    const b=sub?{...VACIO,...es,id:nuevoId(),txt:sub,x:.5,y:.5,tam:M.lim(a.tam*(COMBOS[i][5]||.3),.025,.3),fuente:fs,color:"#ffffff",al:"center",ah:"",av:""}:null;if(b)K.textos.push(b);
    let qa=textoCaja(a,W,H);const qb=b&&textoCaja(b,W,H),hu=b?qb.h*.25:0,alto=qa.h+(b?hu+qb.h:0);
    // Un título nuevo va a la banda si cabe con su subtítulo; si no, abajo, sobre las fotos
    if(!habia){const cy=bn&&alto<=bn.h?bn.y+bn.h/2:M.lim(z.y+z.h-mg-alto/2,alto/2,H-alto/2);a.y=(cy-alto/2+qa.h/2)/H;qa=textoCaja(a,W,H)}
    if(b){const cx=qa.x+qa.w/2,bajo=qa.y+qa.h+hu+qb.h<=H-mg/2;b.x=M.lim(cx/W,.02,.98);b.y=M.lim((bajo?qa.y+qa.h+hu+qb.h/2:qa.y-hu-qb.h/2)/H,.02,.98)}
    viste(a,et,ft);if(b)viste(b,es,fs)}
  sel=selT=null;modo="texto";hecho(`[data-comb="${i}"]`);di("Combinación "+n)}

/* ---------- Compartir ---------- */
let SAL=null;
async function hojaCompartir(){const vac=hj().filter(n=>!n.f).length;sel=selT=cruce=null;monta();panel();
  const re=K.resto.length,av=[vac?(vac===1?"Hay un hueco vacío: saldrá":`Hay ${vac} huecos vacíos: saldrán`)+" del color del marco.":"",re?(re===1?"Una foto sin sitio no saldrá":`${re} fotos sin sitio no saldrán`)+" en la imagen.":""].filter(Boolean).join(" ");
  openSheet("Compartir",`<div class="prev" id="prev"><p role="status">Preparando la imagen…</p></div>${av?`<p class="hintbox">${av}</p>`:""}`,`<button class="btn pri block" data-a="envia" id="b-env" disabled>${ico("compartir")} Compartir o guardar</button>${IS_IOS?`<p class="hint" id="h-env">Para tenerla en Fotos, elige «Guardar imagen».</p>`:""}<button class="btn block" data-a="baja" id="b-baja" disabled>Descargar</button>
    <button class="fila" id="b-op" data-a="opciones" aria-expanded="false" aria-controls="ops"><span><b>Opciones</b> <small></small></span><i aria-hidden="true">›</i></button><div id="ops" hidden><div class="campo"><label for="nom-c">Nombre</label><input id="nom-c" type="text" maxlength="60" value="${esc(K.nombre)}" placeholder="Sin nombre" autocomplete="off"></div>${segP("calidad","Tamaño",[["alta","Grande"],["normal","Normal"]])}${segP("tipo","Archivo",[["jpg","JPG"],["png","PNG"]])}</div>`);prepara()}
const nomArch=()=>(K.nombre.normalize("NFD").replace(/[^\w ]/g,"").trim().replace(/ +/g,"-").toLowerCase()||"collage")+"."+PREF.tipo;
const segP=(k,t,l)=>`<p class="et">${t}</p><div class="seg" role="group" aria-label="${t}">${l.map(([v,n])=>`<button data-pref="${k}" data-v="${v}" aria-pressed="${PREF[k]===v}">${n}</button>`).join("")}</div>`;
let turno=0;
async function prepara(){const mi=++turno,p=$("#prev");if(!p||!K)return;SAL=null;$("#b-op small").textContent=`Tamaño ${PREF.calidad==="alta"?"grande":"normal"}, ${PREF.tipo.toUpperCase()}`;["#b-env","#b-baja"].forEach(s=>$(s).disabled=true);p.innerHTML='<p role="status">Preparando la imagen…</p>';
  let r=null,menos=false;const copia=JSON.parse(JSON.stringify(K)),l=PREF.calidad==="alta"?2160:1080;
  try{r=await exporta(copia,l,PREF.tipo)}catch(e){if(l>1080)try{r=await exporta(copia,1080,PREF.tipo);menos=true}catch(e){}}
  if(mi!==turno||!$("#prev"))return;if(!r){p.innerHTML='<p role="status">No se ha podido crear la imagen. Prueba con el tamaño Normal, en Opciones.</p>';return}
  SAL=new File([r.b],nomArch(),{type:r.b.type});
  const u=URL.createObjectURL(r.b);p.innerHTML=`<img src="${u}" alt="Vista previa del collage"><p class="hint" role="status">${r.W} × ${r.H} px · ${(r.b.size/1048576).toFixed(1).replace(".",",")} MB${menos?" · En este móvil no cabe el tamaño Grande":""}</p>`;p.querySelector("img").onload=()=>URL.revokeObjectURL(u);
  const sh=puedeCompartir(SAL);$("#b-env").hidden=!sh;$("#b-env").disabled=false;const b=$("#b-baja");b.disabled=false;b.classList.toggle("pri",!sh);b.hidden=sh&&(IS_IOS||IS_ANDROID);const he=$("#h-env");if(he)he.hidden=!sh}
const puedeCompartir=f=>{try{return !!(navigator.canShare&&navigator.canShare({files:[f]}))}catch(e){return false}};
function baja(b,n){const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)}
async function envia(){if(!SAL)return;const f=SAL;try{await navigator.share({files:[f]})}catch(e){if(e.name==="AbortError")return;baja(f,f.name)}if(SAL===f)await closeSheet();toast("Hecho")}
async function descarga(){if(!SAL)return;baja(SAL,SAL.name);await closeSheet();toast("Imagen descargada")}

function hojaAyuda(){openSheet("Cómo se usa",`<ul><li><b>Cambiar una foto:</b> tócala. Abajo salen girar, espejo, dividir su hueco y lo demás.</li><li><b>Encuadrarla:</b> arrástrala. Con dos dedos se amplía.</li><li><b>Cambiar dos fotos de sitio:</b> toca una, pulsa «Intercambiar» y toca la otra.</li><li><b>Cambiar el tamaño de los huecos:</b> arrastra las separaciones.</li><li><b>Textos:</b> toca uno para cambiarlo y otra vez para escribir. Arrástralo para moverlo; con dos dedos cambia de tamaño.</li><li><b>Letras:</b> en un texto, «Letra» y «Ver todas». Se ven por categorías, con su nombre o con tu texto, y el ♡ guarda tus favoritas. Las tuyas se añaden en Ajustes › Mis tipografías.</li><li><b>Combinaciones:</b> en Texto, un título y un subtítulo que casan.</li><li><b>Guardar:</b> no hace falta. Cada cambio se guarda solo en Mis collages.</li></ul>`)}

/* ---------- Mis collages ---------- */
function hojaMenu(id){const r=LISTA.find(x=>x.id===id);if(!r)return;ME=r;openSheet(esc(titulo(r)),`<div class="campo"><label for="nom">Nombre</label><input id="nom" type="text" maxlength="60" value="${esc(r.d.nombre)}" placeholder="${esc(titulo(r))}" autocomplete="off"></div>`,`<button class="btn pri block" data-a="pon-nombre">Guardar el nombre</button><button class="btn block" data-a="duplica">Duplicar</button><button class="btn danger block" data-a="borra">Borrar</button>`)}
let ME=null;
async function trasMenu(fn){const r=ME;await closeSheet();try{await fn(r)}catch(e){toast("No se ha podido guardar")}await inicio()}

/* ===================== AJUSTES ===================== */
const fila=(a,t,s,c="")=>`<button class="fila ${c}" data-a="${a}"><span><b>${t}</b>${s?` <small>${s}</small>`:""}</span><i aria-hidden="true">›</i></button>`;
function ajustes(foco){document.body.classList.remove("editando");$("#app").innerHTML=cab(`<button class="volver" data-a="volver">${ico("atras")}<span>Inicio</span></button>`,"Ajustes","")+
  `<h2>Apariencia</h2><section class="card">${segP("fs","Tamaño de letra",[["s","Pequeña"],["m","Normal"],["l","Grande"],["xl","Muy grande"]])}${segP("theme","Aspecto",[["auto","Automático"],["light","Claro"],["dark","Oscuro"]])}</section>
  <h2>Ayuda</h2><section class="card filas">${fila("ayuda","Cómo se usa","Lo que se hace con el dedo")}</section>
  <h2>Instalar en el móvil</h2><section class="card filas">${isStandalone()?`<p class="hint">✓ Ya la estás usando como app instalada.</p>`:fila("instalar","Cómo añadirla a la pantalla de inicio","Sin tienda y sin registrarse")}</section>
  <h2>Tus collages</h2><section class="card filas">${fila("copia","Guardar copia",PREF.copiaT?"Última copia: "+cuando(PREF.copiaT):"Los collages y sus fotos, en un archivo")}${fila("restaurar","Restaurar copia","Añade los que falten, sin borrar nada")}${fila("borrar-todo","Borrar todo","Los collages y sus fotos","danger")}</section>
  <h2>Mis tipografías</h2><section class="card filas"><p class="hint">Añade tus archivos .otf o .ttf, o un .zip con varios. Se quedan solo en este dispositivo: la app no las trae ni las envía. Añade solo las que tengas derecho a usar. No van en la copia de los collages.</p>${fila("mias","Añadir tipografías",mias().length?cu(mias().length,"añadida","añadidas"):"Para los textos de tus collages")}${mias().map(k=>`<button class="fila" data-mia="${esc(k)}"><span><b class="mu" style="${famCss(LETRAS[k])}">${esc(LETRAS[k][0])}</b><small>${CAT[LETRAS[k][4]]}</small></span><i aria-hidden="true">›</i></button>`).join("")}</section>
  <h2>Acerca de</h2><section class="card"><div class="about"><img src="icon-192.png" alt="" width="56" height="56"><div><b>Collage</b><br><span class="hint">Creada por Carlos Moreno Otto</span></div></div><p class="hint">© 2026 Carlos Moreno Otto. Todos los derechos reservados. Uso personal gratuito.</p><div class="fila-b"><a class="btn" href="${REPO}/issues" target="_blank" rel="noopener">Contacto y sugerencias</a><button class="btn" data-a="privacidad">Privacidad</button></div></section>
  <h2>Fuentes</h2><section class="card"><p class="hint">Tipos de letra de la app: Bricolage Grotesque, Playfair Display, Caveat, Barlow Condensed y Montserrat (SIL Open Font License 1.1) y Special Elite (Apache License 2.0). Las que añadas tú son de sus autores y no forman parte de la app.</p></section>
  <h2>Aviso</h2><section class="card"><p>${AVISO}</p></section>
  <h2>Versión</h2><section class="card filas">${fila("buscar","Buscar actualizaciones",`<span id="upd" role="status">Versión ${VERSION}. Se actualiza sola.</span>`)}${fila("novedades","Ver novedades","")}</section>`;if(foco){const e=$(foco);if(e)e.focus({preventScroll:true})}}
const mias=()=>Object.keys(LETRAS).filter(esMia).sort((a,b)=>LETRAS[a][0].localeCompare(LETRAS[b][0],"es"));
let LM=null;
function hojaMia(id){const L=LETRAS[id];if(!L)return;LM=id;openSheet("Tipografía",`<p class="mu-g" style="${famCss(L)}">${esc(L[0])}</p>${L[7]?`<p class="hintbox">No tiene ${L[7].length>1?"estos signos":"este signo"}: ${esc([...L[7]].join(" "))}</p>`:""}<div class="campo"><label for="lm-n">Nombre</label><input id="lm-n" type="text" maxlength="40" value="${esc(L[0])}" autocomplete="off"></div><p class="et">Categoría</p><div class="seg" role="group" aria-label="Categoría">${CATS.map(([k,n])=>`<button data-lcat="${k}" aria-pressed="${L[4]===k}">${n}</button>`).join("")}</div>`,`<button class="btn pri block" data-a="guarda-mia">Guardar</button><button class="btn danger block" data-a="quita-mia">Quitar de este dispositivo</button>`)}
async function guardaMia(){const id=LM,L=LETRAS[id],c=$('[data-lcat][aria-pressed="true"]'),n=bonito($("#lm-n").value);if(!L)return;if(!n){$("#lm-n").focus();toast("Escribe un nombre");return}await closeSheet();
  try{const r=await lee("letras",id);r.nombre=L[0]=n;r.cat=L[4]=c?c.dataset.lcat:L[4];await pon("letras",r)}catch(e){toast("No se ha podido guardar")}ajustes(`[data-mia="${id}"]`)}
const a64=b=>new Promise((ok,mal)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=mal;r.readAsDataURL(b)});
const de64=s=>{const m=/^data:(image\/(?:jpeg|png));base64,(.*)$/.exec(s);if(!m)throw 0;const b=atob(m[2]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new Blob([u],{type:m[1]})};
// La copia se arma foto a foto, sin juntar todo en memoria como texto
async function hacerCopia(){const l=((await todo("collages"))||[]).map(r=>M.normal(r.d)).filter(Boolean);if(!l.length){toast("Aún no hay collages que guardar");return}
  espera("Preparando la copia");try{const p=[`{"app":"collage","version":1,"t":${Date.now()},"collages":${JSON.stringify(l)},"fotos":[`];let c="";for(const id of new Set(l.flatMap(fotosDe))){const f=await lee("fotos",id);if(!f)continue;p.push(new Blob([c+JSON.stringify({id,t:f.t,w:f.w,h:f.h,grande:await a64(f.grande)})]));c=","}p.push("]}");
    const f=new File([new Blob(p,{type:"application/json"})],`copia-collage-${new Date().toISOString().slice(0,10)}.json`,{type:"application/json"});espera("");
    openSheet("Copia lista",`<p>${cu(l.length,"collage","collages")} · ${(f.size/1048576).toFixed(1).replace(".",",")} MB. Guárdala en Archivos o en la nube.</p>`,`<button class="btn pri block" data-a="envia-copia">Guardar el archivo</button>`);COPIA=f}catch(e){espera("");toast("No se ha podido hacer la copia")}}
let COPIA=null;
async function enviaCopia(){const f=COPIA;if(!f)return;if((IS_IOS||IS_ANDROID)&&puedeCompartir(f))try{await navigator.share({files:[f]})}catch(e){if(e.name==="AbortError")return;baja(f,f.name)}else baja(f,f.name);PREF.copiaT=Date.now();guardaPref();await closeSheet();if(vista==="ajustes")ajustes('[data-a="copia"]')}
async function leeCopia(f){let o=null;try{o=JSON.parse(await f.text())}catch(e){}if(!o||o.app!=="collage"||!Array.isArray(o.collages)||!Array.isArray(o.fotos)){toast("Ese archivo no es una copia de Collage");return}
  espera("Restaurando la copia");let n=0,ya=0;try{const hay=new Map(((await todo("collages"))||[]).map(r=>[r.id,r])),fs=new Map(o.fotos.filter(x=>x&&typeof x.id==="string").map(x=>[x.id,x]));
    for(const q of o.collages){const d=M.normal(q);if(!d||!/^[\w-]{8,40}$/.test(d.id))continue;const e=hay.get(d.id);if(e&&e.t===d.t){ya++;continue}if(e){d.id=nuevoId();d.nombre=(d.nombre||"Collage")+" (copia)"}
      for(const id of new Set(fotosDe(d))){if(await lee("fotos",id))continue;const x=fs.get(id);if(!x)continue;const g=de64(x.grande),im=await abreImg(g),c=reduce(im,im.naturalWidth,im.naturalHeight,1100);await pon("fotos",{id,t:Date.now(),w:im.naturalWidth,h:im.naturalHeight,grande:g,chica:await aBlob(c,"image/jpeg",.86)})}
      await cargaFotos(fotosDe(d));await pon("collages",{id:d.id,t:d.t,d,mini:await miniatura(d)});FO.clear();n++}
    espera("");toast(n?`${cu(n,"collage restaurado","collages restaurados")}`:ya?"Ya tenías todo lo de la copia":"La copia no tenía collages")}catch(e){espera("");toast(n?`Solo se han podido restaurar ${n}`:"No se ha podido restaurar la copia")}}

/* ===================== HOJAS Y «ATRÁS» ===================== */
let hojaEnHist=false,cerrando=null,vuelve=null,PQ=null,hojaT=0;
addEventListener("popstate",()=>{if(cerrando){const r=cerrando;cerrando=null;r();return}if(!$("#sheet").hidden){hojaEnHist=false;quitaHoja();return}ruta()});
function openSheet(tit,cuerpo,pie){if(cerrando){const r=cerrando;cerrando=()=>{r();openSheet(tit,cuerpo,pie)};return}const s=$("#sheet");if(s.hidden)vuelve=document.activeElement;if(!hojaEnHist){history.pushState({hoja:1},"",location.hash||"#");hojaEnHist=true}
  s.innerHTML=`<div class="sheet-bg" data-cierra><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sh-t"><button class="red xbtn" data-cierra aria-label="Cerrar">✕</button><h2 id="sh-t">${tit}</h2>${cuerpo}<div class="pila">${pie??`<button class="btn pri block" data-cierra>Entendido</button>`}</div></div></div>`;
  s.hidden=false;hojaT=Date.now();document.body.classList.add("con-hoja");$("#app").inert=true;s.querySelector(".xbtn").focus()}
function quitaHoja(){const s=$("#sheet");s.hidden=true;s.innerHTML="";PQ=HT=SAL=null;turno++;document.body.classList.remove("con-hoja");$("#app").inert=false;if(vuelve&&document.contains(vuelve))vuelve.focus({preventScroll:true})}
function closeSheet(){if($("#sheet").hidden)return Promise.resolve();quitaHoja();if(!hojaEnHist)return Promise.resolve();hojaEnHist=false;return new Promise(r=>{cerrando=r;history.back()})}
function pregunta(tit,txt,si,fn){openSheet(tit,`<p>${txt}</p>`,`<button class="btn danger block" data-a="si">${si}</button><button class="btn block" data-cierra>Cancelar</button>`);PQ=fn}

/* ===================== INSTALAR EN LA PANTALLA DE INICIO ===================== */
const UA=navigator.userAgent;
const IS_IOS=/iPhone|iPad|iPod/.test(UA)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const IS_ANDROID=/Android/.test(UA);
const IN_APP=/FBAN|FBAV|Instagram|Line\/|; wv\)|GSA\//.test(UA);
const IOS_OTHER=IS_IOS&&/CriOS|FxiOS|EdgiOS/.test(UA);
const IS_IPAD=/iPad/.test(UA)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
let deferredPrompt=null;
function iosVersion(){const sv=UA.match(/Version\/(\d+)(?:\.(\d+))?.*Safari/);if(sv&&!IOS_OTHER)return [+sv[1],+(sv[2]||0)];const os=UA.match(/OS (\d+)_(\d+)/);return os?[+os[1],+os[2]]:[0,0]}
function isStandalone(){return matchMedia("(display-mode: standalone)").matches||navigator.standalone===true}
addEventListener("beforeinstallprompt",ev=>{ev.preventDefault();deferredPrompt=ev;if(vista==="inicio"&&$("#sheet").hidden)inicio()});
addEventListener("appinstalled",()=>{deferredPrompt=null;store.set("collage-install-hide",1);closeSheet();if(vista==="inicio")inicio();else if(vista==="ajustes")ajustes()});
function installBannerHTML(){
  if(isStandalone()||store.get("collage-install-hide",0))return "";
  if(!IS_IOS&&!IS_ANDROID&&!deferredPrompt)return "";
  return `<div class="install-banner"><img src="icon-192.png" alt=""><div><b>Instálala en tu móvil</b>${IS_IOS?"Así el iPhone no borra tus collages.":"A pantalla completa y sin conexión."}</div>
    <button class="red" id="ib-x" aria-label="No mostrar más el aviso de instalar">×</button><button class="btn pri" id="ib-how">${deferredPrompt?"Instalar":"Ver cómo"}</button></div>`;
}
async function installNow(){if(!deferredPrompt)return;deferredPrompt.prompt();try{await deferredPrompt.userChoice}catch(e){}deferredPrompt=null}
const SV=p=>`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const SHARE_SVG=SV('<path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/>');
const DOTS_SVG=SV('<circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>');
const MENU3_SVG=SV('<path d="M5 7h14M5 12h14M5 17h10"/>');
const HDOTS_SVG=SV('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>');
const PLUS_SVG=SV('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/>');
function openInstall(){
  if(deferredPrompt&&!IS_IOS){installNow();return}
  let body;
  if(IN_APP){
    body=`<p>Has abierto el enlace dentro de otra app. Para instalarla, ábrela primero en el navegador:</p>
      <ol class="steps-list"><li><span>Toca el menú ${DOTS_SVG} o el botón ${SHARE_SVG} de esta pantalla.</span></li>
      <li><span>Elige <b>«Abrir en ${IS_IOS?"Safari":"Chrome"}»</b> (o «Abrir en el navegador»).</span></li>
      <li><span>Allí, ve a <b>Ajustes → Cómo añadirla a la pantalla de inicio</b>.</span></li></ol>`;
  }else if(IS_IOS){
    const [maj,min]=iosVersion(),dev=IS_IPAD?"iPad":"iPhone";
    const ver=maj?`<p class="hintbox">Tu ${dev} tiene <b>iOS ${maj}${min?"."+min:""}</b>. Estos son los pasos para esa versión.</p>`:"";
    const end=`<li><span>Si aparece <b>«Abrir como app web»</b>, déjalo activado y pulsa <span class="kbd">Añadir</span> (arriba a la derecha).</span></li>
      <li><span>Listo: el icono <b>Collage</b> aparecerá en tu pantalla de inicio. Ábrela siempre desde ahí.</span></li>`;
    if(maj&&(maj<16||(maj===16&&min<4))&&IOS_OTHER){
      body=ver+`<p>En esta versión de iOS solo se puede instalar desde <b>Safari</b>:</p>
        <ol class="steps-list"><li><span>Copia el enlace y ábrelo en <b>Safari</b>. <button class="btn" id="inst-copy" style="margin-top:6px">Copiar enlace</button></span></li>
        <li><span>Toca el botón <b>Compartir</b> ${SHARE_SVG} de la barra de abajo.</span></li>
        <li><span>Elige <b>«Añadir a pantalla de inicio»</b> ${PLUS_SVG}.</span></li>${end}</ol>`;
    }else if(IOS_OTHER){
      body=ver+`<p>Desde este navegador (o desde Safari):</p>
        <ol class="steps-list"><li><span>Toca el botón <b>Compartir</b> ${SHARE_SVG}, en la barra de direcciones o en el menú del navegador.</span></li>
        <li><span>Elige <b>«Añadir a pantalla de inicio»</b> ${PLUS_SVG}. Si no está, toca <b>«Más»</b> o baja en la lista.</span></li>${end}</ol>`;
    }else if(maj>=26){
      body=ver+`<ol class="steps-list">
        <li><span>${maj>=27&&!IS_IPAD?`Toca el botón ${MENU3_SVG} de tres rayas que está a la izquierda, dentro de la barra de la dirección (abajo).`:`Toca el botón ${HDOTS_SVG} que está a la derecha de la barra de la dirección${IS_IPAD?" (arriba)":" (abajo)"}.`}</span></li>
        <li><span>Toca <b>«Compartir»</b> ${SHARE_SVG}.</span></li>
        <li><span>Toca <b>«Ver más»</b> si hace falta, baja en la lista y elige <b>«Añadir a pantalla de inicio»</b> ${PLUS_SVG}.</span></li>${end}</ol>`;
    }else{
      body=ver+`<ol class="steps-list">
        <li><span>Toca el botón <b>Compartir</b> ${SHARE_SVG}${IS_IPAD?", arriba a la derecha.":", en el centro de la barra de abajo. Si no ves la barra, desliza un poco la página hacia arriba."}</span></li>
        <li><span>Baja en la lista y elige <b>«Añadir a pantalla de inicio»</b> ${PLUS_SVG}.</span></li>${end}</ol>`;
    }
  }else if(IS_ANDROID){
    body=`<p>En el móvil Android, con Chrome:</p><ol class="steps-list">
      <li><span>Toca el menú ${DOTS_SVG} (arriba a la derecha).</span></li>
      <li><span>Elige <b>«Añadir a pantalla de inicio»</b> o <b>«Instalar aplicación»</b>.</span></li>
      <li><span>Pulsa <span class="kbd">Instalar</span>. El icono aparecerá en tu pantalla de inicio.</span></li></ol>`;
  }else{
    body=`<p>Está pensada para el móvil: abre este mismo enlace en el teléfono y sigue los pasos que salen allí.</p>
      <ol class="steps-list"><li><span>En el ordenador también se puede instalar con Chrome o Edge: busca el icono de instalar ${PLUS_SVG} a la derecha de la barra de direcciones.</span></li></ol>`;
  }
  openSheet("Instalar la app",`<div class="about"><img src="icon-192.png" alt="" width="56" height="56"><span class="hint" style="margin:0">Gratis, sin tienda y sin registrarse</span></div>${IS_IOS&&!IN_APP&&LISTA.length?`<div class="hintbox"><b>Haz antes una copia.</b> En el ${IS_IPAD?"iPad":"iPhone"}, la app instalada empieza vacía: no ve lo guardado en Safari. Guarda la copia aquí y, ya en la app, ve a <b>Ajustes → Restaurar copia</b>.<button class="btn block" id="inst-exp" style="margin-top:8px">${"Guardar copia"}</button></div>`:""}${body}
    <p class="hint">Una vez instalada se abre a pantalla completa, funciona sin conexión y se actualiza sola.</p>`,
    deferredPrompt?`<button class="btn pri block" id="inst-now">Instalar ahora</button>`:null);
}

/* ===================== EVENTOS ===================== */
const conFoto=fn=>{const n=elegida();if(n){fn(n)}};
const ACC={nuevo:()=>pideFotos(true,nuevo),vacio:()=>{const d=collageNuevo();empieza(d);virgen=true;ponPlantilla(4,"4.0");base=foto0();ir("#c/"+K.id)},
  ajustes:()=>ir("#ajustes"),volver:()=>ir("#"),deshacer:()=>{vuelveA(atrasP,alanteP);di("Deshecho")},rehacer:()=>{vuelveA(alanteP,atrasP);di("Rehecho")},compartir:hojaCompartir,envia,baja:descarga,opciones:()=>{const o=$("#ops"),b=$("#b-op");o.hidden=!o.hidden;b.setAttribute("aria-expanded",String(!o.hidden));if(!o.hidden)o.scrollIntoView({block:"nearest"})},"ayuda-x":quitaAyuda,ayuda:hojaAyuda,
  suelta:()=>sueltaTodo(`[data-modo="${modo}"]`),"mas-fotos":()=>K.resto.length&&hj().some(n=>!n.f)?(ponResto(),hecho('[data-a="mas-fotos"]')):pideFotos(true,async fs=>{const ids=await importa(fs);if(!K||!ids.length)return;coloca(ids);hecho('[data-a="mas-fotos"]');if(K.resto.length)toast(`Fotos sin sitio: ${K.resto.length}`)}),
  encajar:()=>{const [a,b]=medidaK(),n=M.reparte(K,a,b,prop);hecho('[data-a="encajar"]');toast(n?"Fotos recolocadas para recortar menos":"Ya están como menos se recortan")},
  igualar:()=>{M.iguala(K.arbol);K.aj=false;K.pl=null;hecho('[data-a="igualar"]')},
  cambiar:()=>conFoto(n=>pideFotos(false,async fs=>{const ids=await importa(fs);if(!K||!ids.length||!hj().includes(n))return;M.pasa({...M.hueco(),f:ids[0]},n);hecho('[data-a="cambiar"]')})),
  cruzar:()=>{cruce=sel;monta();panel();const h=$(".hue.des");if(h)h.focus({preventScroll:true});di("Elige el hueco con el que cambiarla")},
  girar:()=>conFoto(n=>{M.gira(n);hecho('[data-a="girar"]')}),espejo:()=>conFoto(n=>{M.espejo(n);hecho('[data-a="espejo"]')}),
  entera:()=>conFoto(n=>{K.aj=false;n.e=!n.e;n.z=1;n.x=n.y=.5;hecho('[data-a="entera"]')}),
  divc:()=>conFoto(n=>{M.divide(K,n,"c");sel=hj().indexOf(n);hecho('[data-a="divc"]')}),divf:()=>conFoto(n=>{M.divide(K,n,"f");sel=hj().indexOf(n);hecho('[data-a="divf"]')}),
  vaciar:()=>conFoto(n=>{M.pasa(M.hueco(),n);hecho('[data-a="cambiar"]')}),quitar:()=>conFoto(n=>{if(M.quita(K,n)){sel=null;hecho('[data-modo="plantilla"]')}}),
  letras:()=>hojaLetras(),mias:()=>{const a=$("#arch-letras");if(IS_IOS)a.removeAttribute("accept");a.value="";a.click()},"pon-comb":ponCombHoja,"guarda-mia":guardaMia,"quita-mia":async()=>{const id=LM;await closeSheet();try{await quitaLetra(id)}catch(e){}ajustes('[data-a="mias"]');toast("Quitada de este dispositivo")},
  texto:()=>hojaTexto(null),editar:()=>hojaTexto(textoSel()),"guarda-texto":guardaTexto,"quita-texto":()=>{K.textos=K.textos.filter(t=>t.id!==selT);selT=null;modo="texto";hecho('[data-a="texto"]')},
  "pon-nombre":()=>{const v=$("#nom").value.trim().slice(0,60);trasMenu(async r=>{const x=await lee("collages",r.id);x.d.nombre=v;await pon("collages",x)})},
  duplica:()=>trasMenu(async r=>{const x=await lee("collages",r.id),id=nuevoId(),t=Date.now();await pon("collages",{...x,id,t,d:{...x.d,id,t,nombre:(titulo(r)+" (copia)").slice(0,60)}});toast("Duplicado")}),
  borra:()=>{const r=ME;pregunta("¿Borrar este collage?","Se borra de este dispositivo. Las fotos originales no se tocan.","Borrar",async()=>{await borraDe("collages",r.id);const p=store.get(KEY+".pend",null);if(p&&p.id===r.id)store.del(KEY+".pend");await inicio();limpiaFotos();toast("Borrado")})},
  si:async()=>{const f=PQ;await closeSheet();if(f)f()},instalar:openInstall,copia:hacerCopia,"envia-copia":enviaCopia,restaurar:()=>$("#arch-copia").click(),
  "borrar-todo":()=>pregunta("¿Borrar todo?","Se borran todos los collages de este dispositivo. No se puede deshacer. Las fotos originales no se tocan.","Borrar todo",async()=>{store.del(KEY+".pend");await bd("collages","readwrite",s=>s.clear());await bd("fotos","readwrite",s=>s.clear());LISTA=[];toast("Borrado")}),
  privacidad:()=>openSheet("Privacidad",`<p>Collage no recoge ningún dato. No hay cuentas, analítica ni publicidad.</p><p>Tus fotos y las tipografías que añadas <b>no salen de este dispositivo</b>: solo sale la imagen que tú compartas. Si borras los datos del navegador o quitas la app, los collages se pierden: guarda una copia desde Ajustes.</p><p>«Contacto y sugerencias» abre GitHub, que tiene sus propias normas.</p>`),
  novedades:()=>verNovedades(null),
  buscar:async()=>{$("#upd").textContent="Buscando…";const v=await buscarVersion(true),m=$("#upd");if(m)m.textContent=!v?"No se ha podido comprobar. Prueba con conexión.":verCmp(v,VERSION)>0?`Hay una versión nueva (${v}). Se instalará en un momento.`:`Tienes la última versión (${VERSION}).`}};
function ponColor(c,v){if(c==="marco")K.color=v;else{const t=textoSel();if(!t)return;t[c==="letra"?"color":"fondo"]=v}}
document.addEventListener("click",e=>{const b=e.target.closest("button,[data-cierra]");if(!b)return;const d=b.dataset;
  if("cierra" in d){if(b.tagName==="BUTTON"||e.target===b&&Date.now()-hojaT>450)closeSheet();return}
  if(d.abre){ir("#c/"+d.abre);return}if(d.menu){hojaMenu(d.menu);return}
  if(d.pref){PREF[d.pref]=d.v;guardaPref();aspecto();if(!$("#sheet").hidden){b.parentElement.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));prepara()}else ajustes(`[data-pref="${d.pref}"][data-v="${d.v}"]`);return}
  if(b.id==="ib-how"||b.id==="inst-now"){b.id==="inst-now"?installNow():openInstall();return}
  if(b.id==="ib-x"){store.set("collage-install-hide",1);inicio();return}
  if(b.id==="inst-exp"){hacerCopia();return}
  if(b.id==="inst-copy"){const u=location.origin+location.pathname;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>{b.textContent="✓ Enlace copiado"}).catch(()=>{b.textContent=u});return}
  if(d.a){if(ACC[d.a]&&!b.disabled)ACC[d.a](d);return}
  if(d.mia){hojaMia(d.mia);return}if(d.lcat){b.parentElement.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));return}
  if(!K||vista!=="editor")return;
  if(d.vl){PREF.vl=d.vl;guardaPref();hojaLetras(`[data-vl="${d.vl}"]`);return}if(d.cat){catL=d.cat;hojaLetras(`[data-cat="${d.cat}"]`);$("#sheet .sheet").scrollTop=0;return}
  if(d.fav){PREF.fav=PREF.fav.includes(d.fav)?PREF.fav.filter(k=>k!==d.fav):[...PREF.fav,d.fav];guardaPref();hojaLetras(`[data-fav="${d.fav}"]`);di(PREF.fav.includes(d.fav)?"Favorita":"Ya no es favorita");return}
  if(d.pon){const t=textoSel(),k=d.pon;closeSheet().then(()=>{if(!K||!t||!LETRAS[k])return;t.fuente=k;hecho(`[data-let="${k}"]`)});return}
  if(d.comb){tocaComb(+d.comb);return}
  if(d.ap){apT=d.ap;panel(`[data-ap="${d.ap}"]`)}
  else if(d.re){daSitio(+d.re);hecho('[data-a="mas-fotos"]')}
  else if(d.rx){K.resto.splice(+d.rx,1);hecho('[data-a="mas-fotos"]')}
  else if(d.modo){modo=d.modo;sel=selT=cruce=null;cuantas=0;monta();panel(`[data-modo="${modo}"]`);$("#panel").scrollTop=0}
  else if(d.num){cuantas=+d.num;const v=K.pl&&K.pl.split(".")[0]===d.num;if(!v)ponPlantilla(cuantas);hecho(`[data-num="${d.num}"]`)}
  else if(d.lib){K.fmt="libre";ponPlantilla(+d.lib.split(".")[0],d.lib);cuantas=0;hecho(`[data-pl="${d.lib}"]`);di("Sin recortar: la imagen toma la forma de tus fotos")}
  else if(d.pl){ponPlantilla(+d.pl.split(".")[0],d.pl);hecho(`[data-pl="${d.pl}"]`)}
  else if(d.fmt){K.fmt=d.fmt;K.aj=d.fmt==="libre";PREF.fmt=d.fmt;guardaPref();hecho(`[data-fmt="${d.fmt}"]`)}
  else if("banda" in d){const a=M.bandaRect(K,W,H),en=a?K.textos.filter(t=>!t.av&&t.y*H>a.y&&t.y*H<a.y+a.h):[];K.banda=d.banda;const n=M.bandaRect(K,W,H);if(n)en.forEach(t=>t.y=(n.y+n.h/2)/H);hecho(`[data-banda="${d.banda}"]`)}
  else if(d.col){ponColor(d.col,d.v);hecho(`[data-col="${d.col}"][data-v="${d.v}"]`)}
  else if(d.tx){selT=d.tx;sel=null;monta();panel('[data-a="editar"]')}
  else if(d.let){textoSel().fuente=d.let;hecho(`[data-let="${d.let}"]`)}
  else if(d.ah){const t=textoSel();t.ah=t.al=d.ah;hecho(`[data-ah="${d.ah}"]`)}
  else if(d.av){textoSel().av=d.av;hecho(`[data-av="${d.av}"]`)}
  else if(d.est){const t=textoSel(),[n,e]=ESTILOS[+d.est];Object.assign(t,estiloPara(e,t));hecho(`[data-est="${d.est}"]`);di("Estilo "+n)}
  else if("forma" in d){textoSel().forma=d.forma;hecho(`[data-forma="${d.forma}"]`)}
  else if(d.ef){const t=textoSel();t[d.ef]=d.ef==="esp"?t.esp?0:.12:!t[d.ef];if(d.ef==="cont"&&t.cont)t.hue=false;if(d.ef==="hue"&&t.hue)t.cont=false;hecho(`[data-ef="${d.ef}"]`)}
  else if(d.al){textoSel().al=d.al;hecho(`[data-al="${d.al}"]`)}
  else if(d.mv){const [x,y]=d.mv.split(",").map(Number),t=textoSel();if(t){desalinea(t);$$("[data-ah],[data-av]").forEach(e=>e.setAttribute("aria-pressed","false"));t.x=M.lim(t.x+x*.02,.02,.98);t.y=M.lim(t.y+y*.02,.02,.98);ponCapa();confirma()}else mueveFoto(x*W*.03,y*H*.03)}
  else if(d.ta){const [q,s]=d.ta.split(",");if(M.talla(K,elegida(),q,s*.04)){K.aj=false;ponCapa();confirma()}else di("No se puede más")}});
const RANGO={"r-ext":v=>K.ext=v,"r-int":v=>K.int=v,"r-radio":v=>K.radio=v,"r-tam":v=>{const t=textoSel();if(t)t.tam=v},"r-zoom":v=>{const q=MD.hs[sel],F=q&&FO.get(q.n.f);if(F){K.aj=false;M.amplia(q.n,F,q.w,q.h,v,0,0);const b=$('[data-a="entera"]');if(b)b.setAttribute("aria-pressed","false")}}};
document.addEventListener("input",e=>{const t=e.target;if(!K)return;if(t.id==="nom-c"){K.nombre=t.value.trim().slice(0,60);guarda();if(SAL)SAL=new File([SAL],nomArch(),{type:SAL.type});return}if(RANGO[t.id]){RANGO[t.id](+t.value);t.setAttribute("aria-valuetext",t.id==="r-zoom"?`${(+t.value).toFixed(1).replace(".",",")} veces`:t.id==="r-tam"?`${Math.round(t.value*100)} %`:`${Math.round(t.value/t.max*100)} %`);if(K.fmt==="libre"&&K.aj&&/r-(ext|int)/.test(t.id)){reajusta();mideMesa()}else ponCapa()}
  else if(t.dataset.cole){ponColor(t.dataset.cole,t.value);ponCapa()}});
document.addEventListener("change",async e=>{const t=e.target;if(t.id==="arch"){const f=[...t.files],fn=alElegir;alElegir=null;if(f.length&&fn)fn(f);return}
  if(t.id==="arch-copia"){const f=t.files[0];t.value="";if(f)leeCopia(f);return}
  if(t.id==="arch-letras"){const f=[...t.files];t.value="";if(f.length&&!anadiendo){await importaLetras(f);trasLetras()}return}
  if(!K)return;if(RANGO[t.id])confirma();else if(t.dataset.cole){confirma();panel()}});
document.addEventListener("keydown",e=>{const s=$("#sheet");
  if(!s.hidden){if(e.key==="Escape"){closeSheet();return}if(e.key==="Enter"&&e.target.id==="nom"){e.preventDefault();ACC["pon-nombre"]();return}if(e.key==="Enter"&&e.target.id==="lm-n"){e.preventDefault();guardaMia();return}
    if(e.key==="Enter"&&/^cb-[ts]$/.test(e.target.id)){e.preventDefault();if(e.target.id==="cb-t")$("#cb-s").focus();else ponCombHoja();return}
    if(e.key==="Tab"){const f=[...s.querySelectorAll("button:not(:disabled),a,input,textarea")].filter(x=>x.offsetParent);if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&document.activeElement===f[f.length-1]){e.preventDefault();f[0].focus()}}return}
  if(!K||vista!=="editor")return;const k=e.key.toLowerCase();
  if((e.ctrlKey||e.metaKey)&&(k==="z"||k==="y")){e.preventDefault();ACC[k==="y"||e.shiftKey?"rehacer":"deshacer"]();return}
  if(e.key==="Escape"){sueltaTodo();return}
  const F={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key],t=e.target;if(!F||t.tagName==="INPUT")return;
  if(t.dataset.d){e.preventDefault();const i=+t.dataset.d,o=empiezaDiv(i);M.mueveDiv(o.d,o.p0,(F[0]+F[1])*(e.shiftKey?20:5),Math.min(36,o.d.util/12));K.aj=false;ponCapa();confirma()}
  else if(t.dataset.t){e.preventDefault();const o=K.textos.find(q=>q.id===t.dataset.t);desalinea(o);o.x=M.lim(o.x+F[0]*.01,.02,.98);o.y=M.lim(o.y+F[1]*.01,.02,.98);ponCapa();confirma()}
  else if(t.dataset.h&&+t.dataset.h===sel){e.preventDefault();mueveFoto(F[0]*8,F[1]*8)}});
// En el ordenador: soltar fotos sobre la página
addEventListener("dragover",e=>{if([...e.dataTransfer.types].includes("Files"))e.preventDefault()});
addEventListener("drop",async e=>{const f=[...e.dataTransfer.files].filter(x=>x.type.startsWith("image/"));e.preventDefault();if(!f.length||!$("#sheet").hidden||importando)return;
  if(vista==="editor"&&K){const i=huecoEn(...donde(e.clientX,e.clientY)),n=hj()[i],ids=await importa(f);if(!K||!ids.length)return;coloca(ids,hj().includes(n)?n:null);hecho()}else nuevo(f)});
addEventListener("storage",e=>{if(e.key===KEY+".pref"){PREF=limpiaPref(store.get(KEY+".pref",null));aspecto()}});
// Otra ventana ha guardado: la lista se pone al día, y el collage abierto también si aquí no hay nada a medias
if(canal)canal.onmessage=async e=>{if(!$("#sheet").hidden||importando||G)return;if(vista==="inicio")inicio();else if(K&&e.data.id===K.id&&e.data.t>K.t&&!guardaTm){const id=K.id;if(await abre(id)&&vista==="editor")editor()}};

/* ===================== ACTUALIZACIÓN AUTOMÁTICA ===================== */
function verNovedades(desde){const l=NOVEDADES.filter(([v])=>!desde||verCmp(v,desde)>0).slice(0,desde?1:4);if(!l.length)return;openSheet(desde?"¡La app se ha actualizado!":"Novedades",l.map(([v,i])=>`<h3>Versión ${v}</h3><ul>${i.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`).join(""))}
const EN_WEB=location.protocol==="https:"||location.hostname==="localhost"||location.hostname==="127.0.0.1";
let pendiente=false,ultB=0;
// Nunca se recarga con un collage abierto, una ventana abierta ni fotos entrando
const seguro=()=>vista!=="editor"&&$("#sheet").hidden&&!importando&&$("#espera").hidden;
function actualizar(){if(!seguro()){pendiente=true;return}pendiente=false;$("#barra-act").hidden=false;setTimeout(()=>{if(!seguro()){$("#barra-act").hidden=true;pendiente=true;return}location.replace(location.pathname+"?u="+Date.now()+location.hash)},900)}
async function buscarVersion(f){if(!EN_WEB||f!==true&&Date.now()-ultB<4000)return null;ultB=Date.now();
  try{const j=await (await fetch("version.json?v="+Date.now(),{cache:"no-store"})).json(),v=String(j.version||"");if(!/^\d+(\.\d+)*$/.test(v))return null;if(verCmp(v,VERSION)>0)actualizar();return v}catch(e){return null}}
setInterval(()=>{if(pendiente)actualizar()},3000);setInterval(buscarVersion,90000);
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")buscarVersion();else if(K)yaGuarda()});addEventListener("pageshow",()=>buscarVersion());addEventListener("pagehide",()=>{if(K)yaGuarda()});

aspecto();
if(/[?&]u=/.test(location.search))history.replaceState(null,"",location.pathname+location.hash);
const pideInst=/[?&]instalar\b/.test(location.search);if(pideInst)history.replaceState(null,"",location.pathname);
(async()=>{await recupera();await ruta();if(!guardaOk)falla();if(pideInst&&!isStandalone())openInstall();limpiaFotos();letras.then(()=>{if(vista==="ajustes"&&$("#sheet").hidden&&mias().length)ajustes();else if(K&&cv&&vista==="editor"){ponCapa();if($("#sheet").hidden&&!G)panel()}});
  try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
  const v=store.get("collage-version",null);store.set("collage-version",VERSION);if(v&&verCmp(VERSION,v)>0&&$("#sheet").hidden)verNovedades(v)})();
if(EN_WEB&&"serviceWorker" in navigator)addEventListener("load",()=>navigator.serviceWorker.register("sw.js").then(r=>r.update()).catch(()=>{}));
