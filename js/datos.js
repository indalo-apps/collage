/* Collage · datos, utilidades y fotos. © 2026 Carlos Moreno Otto. Todos los derechos reservados. */
"use strict";
const VERSION=document.querySelector('meta[name="app-version"]').content;
const REPO="https://github.com/indalo-apps/collage";
const NOVEDADES=[["2.2",["✍️ Con «Todos los textos», al arrastrar uno se mueven juntos. Y «Fijar textos», para que no se muevan al encuadrar las fotos.","⭐ «Mis estilos»: guarda con un nombre el estilo de un texto o tu pareja de título y subtítulo.","☀️ En Luz, «Solo esta» o «Todas», y «Ver antes» para comparar.","🎨 Colores sacados de tus fotos, con su nombre, y los últimos que has elegido, siempre a mano.","🖼️ Un collage nuevo empieza con tu último marco. En Plantilla, «Probar variante» y «Todas enteras».","☑️ En Mis collages, «Elegir» para compartir o borrar varios a la vez."]],["2.1",["✍️ Con dos textos o más, elige si los cambios son de «Solo este» o de «Todos los textos». El sitio de cada uno no se mueve."]],["2.0",["☀️ Luz, contraste y blanco y negro: toca una foto y ve a «Luz». «Igual en todas» lo pone en todo el collage.","🔀 «Barajar», en Plantilla, reparte las fotos de otra manera.","🔄 Gira un texto con dos dedos o en «Sitio», y duplícalo para otra línea con la misma letra.","✍️ Seis letras nuevas de pluma, firma y pincel: cada combinación tiene ya la suya en cualquier móvil.","📤 En Mis collages, los tres puntos: compartir sin entrar, y «Usar de modelo» para repetir un diseño con otras fotos.","📅 La fecha de tus fotos se propone sola como subtítulo y como nombre.","💾 La copia es un .zip con tus fotos en JPG y tus tipografías, y en Ajustes › Espacio se ve lo que ocupa cada collage."]],["1.5",["🔤 Tipos de letra por categorías: en un texto, Letra › Ver todas. Cada nombre con su letra o con tu propio texto, y ♡ para tus favoritas.","🗂️ Mis tipografías: añade tus archivos .otf o .ttf, o un .zip con varios, en Ajustes. Se quedan en tu dispositivo.","✍️ Combinaciones de título y subtítulo, en Texto: Mediterráneo, Viajes, Recuerdos, Fine Art, Boda, De autor y Vintage.","🅰️ Letra nueva: Montserrat, en tres grosores."]],["1.4",["🧰 Las opciones de un texto van en cuatro apartados: Estilo, Letra, Color y Sitio. Tócalo otra vez para escribir y cambia su tamaño con dos dedos.","📤 Compartir, con el botón a la vista. Tamaño, archivo y nombre están en «Opciones».","🖼️ Todos los formatos se ven a la vez, y las fotos que no caben salen en Plantilla: ponlas o quítalas.","👆 Ayuda la primera vez, y siempre en Ajustes › Cómo se usa."]],["1.3",["✨ Catorce estilos de texto listos para usar: tócalos y se ven al momento en tu collage.","🅰️ Efectos nuevos para hacer el tuyo: mayúsculas, sombra, contorno, letra hueca, letras separadas y fondos redondeados, con marco o con filetes."]],["1.2",["✍️ Alinea los textos con el collage: a la izquierda, al centro o a la derecha, y arriba, en medio, abajo o en la banda. Siguen en su sitio aunque cambies el texto, el borde o el formato.","📏 Al arrastrar un texto salen guías para alinearlo con los bordes, el centro y los demás textos."]],["1.1",["🖼️ «Sin recortar»: la imagen toma la forma de tus fotos. Dos verticales salen una junto a otra, enteras. Está la primera en Plantilla y también en Formato."]],["1.0",["🖼️ Primera versión: elige tus fotos y la app propone la plantilla que menos las recorta.","↔️ Arrastra las separaciones, mueve y amplía cada foto, y divide o quita huecos para hacer tu propia plantilla.","✍️ Textos, bordes, esquinas redondeadas y una banda para el título.","💾 Los collages se guardan: ábrelos otro día y cambia solo una foto."]]];
const AVISO="Esta app es una ayuda para componer fotos y puede contener errores. Las fotos originales no se tocan: el collage usa copias reducidas. Conserva siempre tus originales y usa solo fotos tuyas o con permiso de quien las hizo.";
const M=MOTOR,KEY="collage.v1";
// Tipos de letra: [nombre, familia, grosor, alto de línea, categoría]. Las de cada persona («u:…») se suman al arrancar, con sus medidas y los signos que les faltan
const LETRAS={titulo:["Rotunda","Bricolage",800,1.02,"minimal"],elegante:["Elegante","Playfair",600,1.15,"editorial"],mano:["A mano","Caveat",700,1,"manuscrita"],cartel:["Cartel","BarlowC",800,1,"editorial"],maquina:["Máquina","Elite",400,1.15,"vintage"],
  mont:["Montserrat","Montserrat",500,1.12,"minimal"],montf:["Montserrat fina","Montserrat",300,1.12,"minimal"],montn:["Montserrat negra","Montserrat",800,1.12,"minimal"],
  // Caligráficas libres (OFL), con lo que ocupan sus rasgos y lo que hay que agrandarlas, como las de cada persona
  alex:["Pluma","AlexBrush",400,1.12,"caligrafia",.79,.25,"",1],vibes:["Gala","GreatVibes",400,1.47,"caligrafia",.96,.48,"",1.17],sacra:["Trazo","Sacramento",400,1.44,"manuscrita",.88,.53,"",1.35],
  delaf:["Firma","Delafield",400,1.31,"firma",.83,.45,"",1.45],brocha:["Brocha","CaveatBrush",400,1.14,"pincel",.87,.25,"",1],dafoe:["Rótulo","MrDafoe",400,1.32,"pincel",.87,.42,"",1.2]};
const DE_FABRICA=Object.values(LETRAS);
const CATS=[["editorial","Editorial"],["minimal","Minimalistas"],["manuscrita","Manuscritas"],["caligrafia","Caligrafía"],["pincel","Pincel"],["firma","Firma"],["vintage","Vintage"]],CAT=Object.fromEntries(CATS);
// Categoría de algunas letras conocidas al añadirlas. Las demás entran en Manuscritas y se cambia en Ajustes
const SABIDAS={amory:"caligrafia","bombshell-pro":"caligrafia","calistra-calligraphy":"caligrafia",christofer:"firma",fashionista:"firma","holiday-party":"pincel","jacques-gilles":"manuscrita","the-notebook-brush":"pincel","vignette-cursive":"manuscrita"};
// Combinaciones de título y subtítulo: [nombre, letras del título, su estilo, letras del subtítulo, su estilo]. De cada lista se usa la primera que haya en este dispositivo
const COMBOS=[["Mediterráneo",["u:amory","alex"],{},["montf"],{may:true,esp:.2}],["Viajes",["u:the-notebook-brush","brocha"],{may:true},["mont"],{may:true,esp:.16}],["Recuerdos",["u:jacques-gilles","sacra"],{},["montf"],{}],["Fine Art",["elegante"],{},["mont"],{may:true,esp:.24}],
  ["Boda",["u:bombshell-pro","vibes"],{},["montf"],{may:true,esp:.2}],["De autor",["u:christofer","delaf"],{},["cartel"],{may:true,esp:.14}],["Vintage",["maquina"],{},["u:calistra-calligraphy","mano"],{},.5]];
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
const PREF0={fs:"m",theme:"auto",fmt:"4:5",calidad:"alta",tipo:"jpg",copiaT:0,ayuda:false,vl:"nombre",fav:[],rec:[],marco:null,estilos:[]};
// Marco de fábrica, y lo que se guarda en «Mis estilos»: un texto (a) o una pareja de título (a) y subtítulo (b), con lo que mide el segundo respecto al primero (k)
const MARCO0={ext:.03,int:.02,radio:0,color:"#ffffff"},DE_ESTILO=["fuente","color","fondo","forma","may","som","cont","hue","esp"],MAX_E=24;
const soloEstilo=t=>Object.fromEntries(DE_ESTILO.map(k=>[k,t[k]]));
function limpiaEstilo(o){try{if(!o||!/^[a-z0-9]{8,30}$/.test(o.id))return null;const n=String(o.n||"").trim().slice(0,30),l=x=>{const t=M.normal({id:"x",arbol:{},textos:[x]}).textos[0];if(!/^[\w:-]{1,60}$/.test(t.fuente))throw 0;return soloEstilo(t)};if(!n)return null;const e={id:o.id,n,a:l(o.a)};if(o.b){e.b=l(o.b);e.k=M.lim(+o.k||.3,.1,1)}return e}catch(e){return null}}
function limpiaPref(o){o=o&&typeof o==="object"?o:{};const p={...PREF0},de=(k,a)=>{if(a.includes(o[k]))p[k]=o[k]};
  de("fs",["s","m","l","xl"]);de("theme",["auto","light","dark"]);de("fmt",["libre",...Object.keys(M.FORMATOS)]);de("calidad",["alta","normal"]);de("tipo",["jpg","png"]);de("vl",["nombre","texto"]);p.copiaT=+o.copiaT||0;p.ayuda=o.ayuda===true;p.fav=Array.isArray(o.fav)?[...new Set(o.fav.filter(k=>typeof k==="string"&&/^[\w:-]{1,60}$/.test(k)))].slice(0,100):[];
  p.rec=Array.isArray(o.rec)?[...new Set(o.rec.filter(c=>/^#[0-9a-f]{6}$/.test(c)))].slice(0,5):[];p.estilos=Array.isArray(o.estilos)?o.estilos.map(limpiaEstilo).filter(Boolean).slice(0,MAX_E):[];
  if(o.marco&&typeof o.marco==="object"){const k=M.normal({...MARCO0,...o.marco,id:"x",arbol:{}});p.marco={ext:k.ext,int:k.int,radio:k.radio,color:k.color}}return p}
let PREF=limpiaPref(store.get(KEY+".pref",null));
const guardaPref=()=>store.set(KEY+".pref",PREF);
// Fotos, collages, las tipografías de cada persona y las huellas de los archivos ya guardados, en IndexedDB. Si el navegador no la deja usar, en memoria y avisando
const MEM={fotos:new Map(),collages:new Map(),letras:new Map(),huellas:new Map()};
const abreDB=new Promise(res=>{let q;const no=()=>{falla();res(null)};try{q=indexedDB.open("collage",3)}catch(e){no();return}
  q.onupgradeneeded=()=>{for(const a of ["fotos","collages","letras","huellas"])if(!q.result.objectStoreNames.contains(a))q.result.createObjectStore(a,{keyPath:"id"})};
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
const ICO={candado:"M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3",estrella:"M12 4l2.5 5 5.5.8-4 3.9 1 5.5-5-2.6-5 2.6 1-5.5-4-3.9 5.5-.8z",ojo:"M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12zM12 9a3 3 0 1 0 0 6a3 3 0 0 0 0-6",mas:"M12 5v14M5 12h14",atras:"M15 5l-7 7 7 7",ajustes:"M4 7h9M17 7h3M4 17h3M11 17h9M15 4.5v5M9 14.5v5",deshacer:"M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3",rehacer:"M15 14l5-5-5-5M20 9H10a6 6 0 0 0 0 12h3",compartir:"M12 3v12M8 7l4-4 4 4M6 11H5v10h14V11h-1",
  plantilla:"M4 4h16v16H4zM11 4v16M11 12h9",formato:"M7 3h10v18H7zM3 8v8M21 8v8",marco:"M3 3h18v18H3zM7 7h10v10H7z",texto:"M5 7V4h14v3M12 4v16M9 20h6",cambiar:"M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4",cruzar:"M7 4L3 8l4 4M3 8h13M17 12l4 4-4 4M21 16H8",girar:"M20 11a8 8 0 1 0-2 6M20 5v6h-6",espejo:"M12 3v18M9 7L3 17h6zM15 7l6 10h-6z",entera:"M4 4h16v16H4zM4 9h16M4 15h16",barajar:"M3 7h4l10 10h4M18 14l3 3-3 3M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3",bn:"M12 3a9 9 0 1 0 0 18zM12 3a9 9 0 0 1 0 18M12 8h4M12 12h5M12 16h4",todas:"M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM14 17l2 2 5-5",nada:"M5 5l14 14M19 5L5 19",duplicar:"M8 8h12v12H8zM16 8V4H4v12h4",recto:"M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4",
  divc:"M4 4h16v16H4zM12 4v16",divf:"M4 4h16v16H4zM4 12h16",vaciar:"M4 5h16v14H4zM8 9l8 6M16 9l-8 6",quitar:"M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13",encajar:"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5M9 9h6v6H9z",igualar:"M4 4h16v16H4zM12 4v16M4 12h16",izq:"M14 6l-6 6 6 6",dcha:"M10 6l6 6-6 6",arr:"M6 14l6-6 6 6",aba:"M6 10l6 6 6-6",menos:"M5 12h14",puntos:"M5 12h.01M12 12h.01M19 12h.01",editar:"M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"};
const ico=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICO[k]}"/></svg>`;
const espera=t=>{const e=$("#espera");e.hidden=!t;if(t)e.firstElementChild.textContent=t};

/* ===================== FOTOS ===================== */
// Cada foto se guarda dos veces: grande (2400 px, para la imagen final) y chica (1100 px, para trabajar sin agotar la memoria del móvil)
const FO=new Map(); // id → {w,h,img,fe}: fe, el mes en que se hizo («2026-08»), si el archivo lo dice
const aBlob=(cv,t,q)=>new Promise(r=>cv.toBlob(r,t,q));
async function abreImg(blob){const u=URL.createObjectURL(blob),i=new Image();i.src=u;try{await i.decode()}catch(e){await new Promise((ok,mal)=>{if(i.complete&&i.naturalWidth)ok();else{i.onload=ok;i.onerror=mal}})}finally{setTimeout(()=>URL.revokeObjectURL(u),1000)}if(!i.naturalWidth)throw 0;return i}
function reduce(img,w,h,max){const k=Math.min(1,max/Math.max(w,h)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.imageSmoothingQuality="high";x.drawImage(img,0,0,c.width,c.height);return c}
// La fecha en que se hizo la foto, de los datos que deja la cámara (Exif). Con cualquier cosa rara, nada
function fechaFoto(buf){try{const b=new Uint8Array(buf);let o=-1;for(let i=0,n=Math.min(b.length,4e5)-20;i<n;i++)if(b[i]===69&&b[i+1]===120&&b[i+2]===105&&b[i+3]===102&&!b[i+4]&&!b[i+5]&&(b[i+6]===73&&b[i+7]===73||b[i+6]===77&&b[i+7]===77)){o=i+6;break}if(o<0)return "";
  const v=new DataView(buf,o),le=b[o]===73,busca=(d,id)=>{for(let i=0,n=v.getUint16(d,le);i<n;i++){const p=d+2+i*12;if(v.getUint16(p,le)===id)return p}return 0},texto=p=>{if(!p)return "";const q=v.getUint32(p+8,le);let s="";for(let i=0;i<10;i++)s+=String.fromCharCode(v.getUint8(q+i));return s};
  const d0=v.getUint32(4,le),ex=busca(d0,0x8769),m=/^((?:19|20)\d\d):(0[1-9]|1[0-2]):/.exec(ex&&texto(busca(v.getUint32(ex+8,le),0x9003))||texto(busca(d0,0x0132)));return m?m[1]+"-"+m[2]:""}catch(e){return ""}}
const MESES=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],mayus=s=>s.charAt(0).toUpperCase()+s.slice(1);
// «Agosto de 2026», «Julio y agosto de 2026», «2026» o «2024–2026». Hace falta la fecha de la mitad de las fotos por lo menos
function fechaDe(ids){const u=[...new Set(ids)],l=[...new Set(u.map(i=>FO.get(i)&&FO.get(i).fe).filter(Boolean))].sort();if(!l.length||u.filter(i=>FO.get(i)&&FO.get(i).fe).length*2<u.length)return "";
  const a=l[0].split("-").map(Number),b=l[l.length-1].split("-").map(Number);if(a[0]!==b[0])return a[0]+"–"+b[0];return l.length===1?mayus(MESES[a[1]-1])+" de "+a[0]:l.length===2&&b[1]-a[1]===1?mayus(MESES[a[1]-1])+" y "+MESES[b[1]-1]+" de "+a[0]:String(a[0])}
// Huella de un archivo: la misma foto elegida otra vez usa la que ya está guardada
async function huella(buf){try{return [...new Uint8Array(await crypto.subtle.digest("SHA-256",buf))].map(x=>x.toString(16).padStart(2,"0")).join("")}catch(e){return ""}}
async function yaGuardada(h){if(!h)return null;try{const x=await lee("huellas",h),r=x&&await lee("fotos",x.f);if(!r)return null;if(!FO.has(r.id))FO.set(r.id,{w:r.w,h:r.h,img:await abreImg(r.chica),fe:r.fe||""});return r.id}catch(e){return null}}
async function importa(files){const l=[...files],ids=[];let mal=0;importando=true;
  try{for(let i=0;i<l.length;i++){espera(l.length>1?`Preparando ${i+1} de ${l.length}`:"Preparando la foto");
    try{const bu=await l[i].arrayBuffer(),hu=await huella(bu),ya=await yaGuardada(hu);if(ya){ids.push(ya);continue}const fe=fechaFoto(bu),im=await abreImg(l[i]),g=reduce(im,im.naturalWidth,im.naturalHeight,2400),grande=await aBlob(g,"image/jpeg",.92),p=reduce(g,g.width,g.height,1100),chica=await aBlob(p,"image/jpeg",.86);
      if(!grande||!chica)throw 0;const r={id:nuevoId(),t:Date.now(),w:g.width,h:g.height,fe,grande,chica};g.width=g.height=0;
      try{await pon("fotos",r);if(hu)await pon("huellas",{id:hu,f:r.id})}catch(e){espera("");toast("No queda sitio en el dispositivo para más fotos");break}
      FO.set(r.id,{w:r.w,h:r.h,img:p,fe});ids.push(r.id)}catch(e){mal++}}
  }finally{importando=false;espera("")}
  if(mal)toast(mal===1?"Una foto no se ha podido abrir":`${mal} fotos no se han podido abrir`);else avisaSitio();return ids}
let importando=false,alElegir=null;
function pideFotos(varias,fn){const a=$("#arch");a.multiple=varias;a.value="";alElegir=fn;a.click()}
async function cargaFotos(ids){for(const id of new Set(ids))if(!FO.has(id)){const r=await lee("fotos",id).catch(()=>null);if(!r)continue;try{FO.set(id,{w:r.w,h:r.h,img:await abreImg(r.chica),fe:r.fe||""})}catch(e){}}}
const prop=n=>{const F=FO.get(n.f);return F?n.r%2?F.h/F.w:F.w/F.h:0};
const fotosDe=K=>[...M.hojas(K.arbol),...K.resto].map(n=>n.f).filter(Boolean);
// Quita las fotos que ya no usa ningún collage (con un día de margen, por si otra ventana las acaba de añadir)
async function limpiaFotos(){try{const u=new Set();for(const r of await todo("collages"))for(const f of fotosDe(r.d))u.add(f);if(K)fotosDe(K).forEach(f=>u.add(f));const p=store.get(KEY+".pend",null);const pn=p&&M.normal(p);if(pn)fotosDe(pn).forEach(f=>u.add(f));
  for(const id of await bd("fotos","readonly",s=>s.getAllKeys()))if(!u.has(id)&&parseInt(id.slice(0,-6),36)<Date.now()-864e5)await borraDe("fotos",id);
  const hay=new Set(await bd("fotos","readonly",s=>s.getAllKeys()));for(const x of await todo("huellas"))if(!hay.has(x.f))await borraDe("huellas",x.id)}catch(e){}}
// Lo que ocupan unas fotos en el dispositivo, en bytes
const PESO=new Map();
async function pesoDe(ids){let n=0;for(const id of new Set(ids)){if(!PESO.has(id)){const r=await lee("fotos",id).catch(()=>null);PESO.set(id,r?(r.grande.size||0)+(r.chica.size||0):0)}n+=PESO.get(id)}return n}
const mb=n=>n<104858?"menos de 0,1 MB":n<1073741824?(n/1048576).toFixed(n<10485760?1:0).replace(".",",")+" MB":(n/1073741824).toFixed(1).replace(".",",")+" GB";
// Sitio que le queda a la app, si el navegador lo dice
async function libre(){try{const e=await navigator.storage.estimate();return e.quota?e.quota-e.usage:null}catch(e){return null}}
const POCO=1048576*80;
async function avisaSitio(){const l=await libre();if(l!=null&&l<POCO)toast(`Queda poco sitio para más fotos: ${mb(Math.max(0,l))}. Mira Ajustes › Espacio`)}
