/* Collage · el collage abierto, el panel y los gestos. © 2026 Carlos Moreno Otto. Todos los derechos reservados. */
"use strict";
/* ===================== EL COLLAGE ABIERTO ===================== */
let K=null,base="",atrasP=[],alanteP=[],sel=null,selT=null,modo="plantilla",cruce=null,cuantas=0,virgen=false,apT="estilo",apF="foto",barajadas=[],juntasF=false,colF=false;
const foto0=()=>{const {t,nombre,...o}=K;return JSON.stringify(o)};
const hj=()=>M.hojas(K.arbol),elegida=()=>sel==null?null:hj()[sel]||null,textoSel=()=>K.textos.find(t=>t.id===selT)||null;
function collageNuevo(){return M.normal({id:nuevoId(),t:Date.now(),nombre:"",fmt:PREF.fmt,aj:PREF.fmt==="libre",arbol:M.hueco(),...MARCO0,...PREF.marco})}
// El marco que se usa se recuerda para el siguiente collage, como el formato (la banda no: depende del título)
function guardaMarco(){const {ext,int,radio,color}=K,m={ext,int,radio,color};PREF.marco=Object.keys(MARCO0).every(k=>m[k]===MARCO0[k])?null:m;guardaPref()}
// Al acabar cada cambio: si algo es distinto, se apunta para «Deshacer» y se guarda
function confirma(){if(!K)return;const a=foto0();if(a===base)return;atrasP.push(base);if(atrasP.length>80)atrasP.shift();alanteP=[];base=a;guarda();botones()}
let guardaTm=null,guardando=Promise.resolve();
// Una plantilla vacía no se guarda hasta que tiene una foto o un texto
function guarda(){if(virgen){if(!fotosDe(K).length&&!K.textos.length)return;virgen=false}K.t=Date.now();store.set(KEY+".pend",K);clearTimeout(guardaTm);guardaTm=setTimeout(yaGuarda,600)}
function yaGuarda(){clearTimeout(guardaTm);if(!guardaTm||!K)return guardando;guardaTm=null;const d=JSON.parse(JSON.stringify(K)),mn=miniatura(K).catch(()=>null),fe=fechaDe(fotosDe(K));
  return guardando=guardando.then(async()=>{try{await pon("collages",{id:d.id,t:d.t,d,fe,mini:await mn});const p=store.get(KEY+".pend",null);if(p&&p.id===d.id&&p.t<=d.t)store.del(KEY+".pend");if(canal)canal.postMessage({id:d.id,t:d.t})}catch(e){falla()}})}
function vuelveA(de,a){if(!de.length)return;a.push(base);base=de.pop();const n=K.nombre;K={...K,...JSON.parse(base),nombre:n};sel=selT=cruce=null;cuantas=0;guarda();editor()}
async function abre(id){const p=store.get(KEY+".pend",null);let r=await lee("collages",id).catch(()=>null),d=r&&r.d;if(p&&p.id===id&&(!d||p.t>d.t))d=p;d=d&&M.normal(d);if(!d)return false;
  await cargaFotos(fotosDe(d));M.hojas(d.arbol).forEach(n=>{if(n.f&&!FO.has(n.f))n.f=null});d.resto=d.resto.filter(n=>FO.has(n.f));empieza(d);return true}
function empieza(d){K=d;base=foto0();atrasP=[];alanteP=[];sel=selT=cruce=null;modo="plantilla";cuantas=0;virgen=false;apF="foto";barajadas=[];juntos=juntasF=antes=colF=false}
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
let raf=0;function repinta(){if(!raf)raf=requestAnimationFrame(()=>{raf=0;if(!K||!cx)return;cx.setTransform(cv.width/W,0,0,cv.height/H,0,0);cx.imageSmoothingQuality="high";sinTonos=antes;try{pinta(cx,K,W,H,true)}finally{sinTonos=false}})}
let MD={hs:[],ds:[]};
function monta(){MD=M.medidas(K,W,H);const n=MD.hs.length;
  $("#capa").innerHTML=MD.hs.map((q,i)=>`<button class="hue${q.n.f?"":" vac"}${sel===i?" sel":""}${cruce!=null&&cruce!==i?" des":""}" data-h="${i}"${q.n.f||cruce!=null?` aria-pressed="${sel===i}"`:""} aria-label="${cruce!=null&&cruce!==i?"Intercambiar con ":""}${q.n.f?"Foto":"Hueco vacío"} ${i+1} de ${n}${q.n.f||cruce!=null?"":": añadir fotos"}">${q.n.f?"":ico("mas")}</button>`).join("")
   +MD.ds.map((d,i)=>`<button class="div ${d.d}" data-d="${i}" role="separator" aria-orientation="${d.d==="c"?"vertical":"horizontal"}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-label="Separación ${i+1}"><i></i></button>`).join("")
   +K.textos.map(t=>`<button class="txt${K.fijos?" fijo":""}${selT===t.id?" sel":selT&&vanJuntos()?" junto":""}" data-t="${esc(t.id)}" aria-pressed="${selT===t.id}" aria-label="Texto: ${esc(t.txt)}"></button>`).join("");ponCapa()}
const caj=(e,x,y,w,h)=>{e.style.left=x+"px";e.style.top=y+"px";e.style.width=w+"px";e.style.height=h+"px"};
function ponCapa(){MD=M.medidas(K,W,H);const c=$("#capa"),r=radioDe(K,W,H);
  c.querySelectorAll(".hue").forEach((e,i)=>{const q=MD.hs[i];caj(e,q.x,q.y,q.w,q.h);e.style.borderRadius=Math.min(r,q.w/2,q.h/2)+"px"});
  c.querySelectorAll(".div").forEach((e,i)=>{const d=MD.ds[i],v=d.d==="c";caj(e,(v?d.pos:d.x+d.w/2)-22,(v?d.y+d.h/2:d.pos)-22,44,44);const a=d.n.p[d.i],b=d.n.p[d.i+1];e.setAttribute("aria-valuenow",Math.round(a/(a+b)*100))});
  c.querySelectorAll(".txt").forEach((e,i)=>{const q=textoCaja(K.textos[i],W,H),w=Math.max(44,q.w),h=Math.max(44,q.h);caj(e,q.x-(w-q.w)/2,q.y-(h-q.h)/2,w,h);e.style.transform=q.g?`rotate(${K.textos[i].gi}deg)`:""});repinta()}
function botones(){const a=$("#b-des"),b=$("#b-reh");if(a){a.disabled=!atrasP.length;b.disabled=!alanteP.length}}

// Panel de abajo
const bt=(a,ic,t,x="")=>`<button class="hr" data-a="${a}" ${x}>${ico(ic)}<span>${t}</span></button>`;
const desl=(id,t,v,min,max,step,txt)=>`<label class="desl"><span>${t}</span><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${v}"${txt?` aria-valuetext="${txt}"`:""}></label>`;
// Fila de colores: los últimos elegidos y los básicos, o los de las fotos del collage. «Otro», siempre al final
function colores(cual,v,nada){const bo=([c,n])=>`<button class="col" data-col="${cual}" data-v="${c}" aria-pressed="${v===c}"><i style="background:${c};color:${contra(c)}"></i><span>${n}</span></button>`,fo=coloresFotos(),ff=colF&&fo.length,l=ff?fo:[...conNombre(PREF.rec),...COLORES],esta=l.some(([c])=>c===v);
  return `<div class="fila-d" data-fila="col-${cual}${ff?"f":""}" role="group" aria-label="${{marco:"Color del marco",letra:"Color de la letra",fondo:"Fondo del texto"}[cual]}">${nada?`<button class="col nada" data-col="${cual}" data-v="" aria-pressed="${!v}"><i></i><span>Sin fondo</span></button>`:""}${fo.length?`<button class="col fuen" data-colf="${ff?"":"1"}" data-cu="${cual}"><i>${ico(ff?"atras":"cambiar")}</i><span>${ff?"Básicos":"De tus fotos"}</span></button>`:""}${l.map(bo).join("")}<label class="col otro"${v&&!esta?` data-puesto><i style="background:${v};color:${contra(v)}"></i>`:"><i></i>"}<span>Otro</span><input type="color" data-cole="${cual}" value="${v||"#888888"}" aria-label="Otro color"></label></div>`}
function apuntaColor(c){if(!c||COLORES.some(([k])=>k===c))return;PREF.rec=[c,...PREF.rec.filter(k=>k!==c)].slice(0,5);guardaPref()}
const pct=v=>`${v>0?"+":""}${Math.round(v*100)} %`;
const flechas=q=>`<div class="fle" role="group" aria-label="Mover ${q}">${[["izq",-1,0,"a la izquierda"],["dcha",1,0,"a la derecha"],["arr",0,-1,"hacia arriba"],["aba",0,1,"hacia abajo"]].map(([i,x,y,t])=>`<button class="red" data-mv="${x},${y}" aria-label="Mover ${t}">${ico(i)}</button>`).join("")}</div>`;
function mapa(a,p,cls){const w=p<1?46*p:46,h=p<1?46:46/p,q=M.medidas({arbol:a,ext:0,int:.055,banda:""},w,h).hs;return `<svg class="${cls||"map"}" viewBox="0 0 ${w.toFixed(1)} ${h.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" aria-hidden="true">${q.map(r=>`<rect x="${r.x.toFixed(1)}" y="${r.y.toFixed(1)}" width="${r.w.toFixed(1)}" height="${r.h.toFixed(1)}" rx="1"/>`).join("")}</svg>`}
function pPlantilla(){const n=cuantas||M.lim(hj().length,1,M.MAXP),l=orden(n),nf=fotosDe(K).length,vac=hj().filter(x=>!x.f).length,es=K.fmt==="libre",lib=!es&&n>1&&nf>1?enteras(n)[0]:null;
  return `${K.resto.length?`<p class="hint">Sin sitio: ${K.resto.length}. Toca para poner o ✕ para quitar.</p><div class="fila-d" data-fila="re" role="group" aria-label="Fotos sin sitio">${K.resto.map((q,i)=>`<span class="re"><button data-re="${i}" aria-label="Poner la foto sin sitio ${i+1}"><canvas width="88" height="88" aria-hidden="true"></canvas></button><button data-rx="${i}" aria-label="Quitar la foto sin sitio ${i+1}">✕</button></span>`).join("")}</div>`:""}<div class="fila-d num" data-fila="num" role="group" aria-label="Número de huecos">${Array.from({length:M.MAXP},(_,i)=>`<button data-num="${i+1}" aria-pressed="${n===i+1}"><span class="sr">Plantillas de </span>${i+1}</button>`).join("")}</div>
  <div class="fila-d" data-fila="pl" role="group" aria-label="Plantillas">${lib?`<button class="pla lib" data-lib="${lib.id}">${mapa(lib.arbol,lib.prop)}<span>Sin recortar</span></button>`:""}${l.map((p,i)=>`<button class="pla" data-pl="${p.id}" aria-pressed="${K.pl===p.id}" aria-label="Plantilla ${i+1}${i===0&&nf>1&&!es?", la que menos recorta":""}">${mapa(p.arbol,p.prop||M.propK(K))}</button>`).join("")}</div>
  <div class="fila-d" data-fila="pa">${bt("mas-fotos","mas",vac&&nf?"Llenar huecos":"Añadir fotos")}${nf>1?bt("barajar","barajar","Barajar"):""}${nf>1&&!es?bt("encajar","encajar","Recortar menos"):""}${nf||K.textos.length?bt("variante","duplicar","Probar variante"):""}${nf>1&&!es?bt("todas-e","entera","Todas enteras",`aria-pressed="${hj().every(x=>!x.f||x.e)}"`):""}${!es&&hj().some(x=>x.f&&x.z>1)?bt("sin-zoom","nada","Quitar ampliación"):""}${hj().length>1?bt("igualar","igualar","Igualar huecos"):""}</div>${es?`<p class="hint">Sin recortar: la imagen toma la forma de tus fotos. Para una medida fija, elige otro Formato.</p>`:""}`}
function pFormato(){return `<div class="fmts" role="group" aria-label="Formato">${FMT.map(([k,t])=>{const li=k==="libre",p=li?K.fmt==="libre"?K.prop:1.4:M.FORMATOS[k],w=p<1?26*p:26,h=p<1?26:26/p;return `<button class="fmt" data-fmt="${k}" aria-pressed="${K.fmt===k}"><span class="fc"><i${li?` class="li"`:""} style="width:${w}px;height:${h}px"></i></span><b>${li?"Libre":k}</b> <span class="fn">${t}</span></button>`}).join("")}</div>`}
function pMarco(){return desl("r-ext","Borde",K.ext,0,.12,.002,`${Math.round(K.ext/.12*100)} %`)+desl("r-int","Separación",K.int,0,.08,.002,`${Math.round(K.int/.08*100)} %`)+desl("r-radio","Esquinas",K.radio,0,1,.01,`${Math.round(K.radio*100)} %`)+
  `<div class="seg" role="group" aria-label="Banda para el título">${[["","Sin banda"],["arriba","Banda arriba"],["abajo","Banda abajo"]].map(([v,t])=>`<button data-banda="${v}" aria-pressed="${K.banda===v}">${t}</button>`).join("")}</div>`+colores("marco",K.color)+(PREF.marco?`<button class="hr" data-a="marco0">${ico("deshacer")}<span>Marco de origen</span></button>`:"")}
function pTexto(){return `<div class="fila-d" data-fila="tx">${bt("texto","mas","Añadir texto")}${K.textos.length?bt("fijar","candado","Fijar textos",`aria-pressed="${K.fijos}"`):""}${K.textos.map(t=>`<button class="hr" data-tx="${esc(t.id)}">${ico("texto")}<span>${esc(t.txt.replace(/\s+/g," ").slice(0,14))}${t.txt.length>14?"…":""}</span></button>`).join("")}</div><h2 class="h3" id="h-co">Combinaciones de título y subtítulo</h2><div class="fila-d" data-fila="co" role="group" aria-labelledby="h-co">${K.textos.length>1||misParejas().length?`<button class="hr" data-a="mis-parejas">${ico("estrella")}<span>Mis parejas</span></button>`:""}${[...misParejas().map(e=>e.id),...COMBOS.keys()].map(i=>`<button class="comb" data-comb="${i}" aria-pressed="${i===marcadaComb()}"><canvas data-cm="${i}" aria-hidden="true"></canvas><span>${esc(comb(i)[0])}</span></button>`).join("")}</div><p class="hint">${K.fijos&&K.textos.length?"Textos fijados: el dedo mueve las fotos de debajo. Para cambiar uno, tócalo aquí arriba.":K.textos.length?"Toca un texto para cambiarlo y otra vez para escribir. Arrástralo para moverlo; con dos dedos cambia de tamaño y se gira.":"Con una banda (en Marco), el título queda fuera de las fotos."}</p>`}
const APS=[["estilo","Estilo"],["letra","Letra"],["color","Color"],["sitio","Sitio"]];
function pUnTexto(t){return `<div class="pc"><h2 class="sr">Texto</h2><button class="pil" data-a="editar">${ico("editar")}<span>Escribir</span></button><button class="pil" data-a="duplica-texto">${ico("duplicar")}<span>Duplicar</span></button><button class="pil" data-a="quita-texto">${ico("quitar")}<span>Quitar</span></button><button class="red" data-a="suelta" aria-label="Cerrar las opciones del texto">✕</button></div>
  <div class="aps" role="group" aria-label="Opciones del texto">${APS.map(([k,n])=>`<button data-ap="${k}" aria-pressed="${apT===k}">${n}</button>`).join("")}</div>${K.textos.length<2?"":apT==="sitio"?juntos?`<p class="hint">«Mover» los lleva a todos juntos. Alinear y girar, texto a texto.</p>`:"":`<div class="seg cual" role="group" aria-label="Qué textos cambian">${[["","Solo este"],["1","Todos los textos"]].map(([v,n])=>`<button data-juntos="${v}" aria-pressed="${juntos===!!v}">${n}</button>`).join("")}</div>`}`+
  {estilo:()=>`${desl("r-tam","Tamaño",t.tam,.025,.3,.0025,`${Math.round(t.tam*100)} %`)}<div class="fila-d dosf" data-fila="es" role="group" aria-label="Estilo del texto"><button class="est mios" data-a="mis-estilos">${ico("estrella")}<span>Mis estilos</span></button>${[...misEstilos().map(e=>e.id),...ESTILOS.keys()].map(i=>[i,...estiloDe(i)]).map(([i,n,e])=>`<button class="est" data-est="${i}" aria-pressed="${llevaEstilo(e,t)}" aria-label="Estilo ${esc(n)}"><canvas data-mu="${i}" aria-hidden="true"></canvas></button>`).join("")}</div>`,
  letra:()=>{const L=LETRAS[t.fuente],f=faltanEn(t);return `<div class="fila-d" data-fila="le" role="group" aria-label="Tipo de letra"><button class="hr" data-a="letras">${ico("puntos")}<span>Ver todas</span></button>${ordenL().map(k=>`<button class="let" data-let="${esc(k)}" aria-pressed="${t.fuente===k}" style="${famCss(LETRAS[k])}">${esc(LETRAS[k][0])}</button>`).join("")}</div>${L?f?`<p class="hint">«${esc(L[0])}» no tiene ${f.length>1?"estos signos":"este signo"}: ${esc(f)}. Saldrá${f.length>1?"n":""} con otra letra.</p>`:"":`<p class="hint">La letra de este texto no está en este dispositivo. Añádela en Ajustes › Mis tipografías o elige otra.</p>`}<h3>Efectos</h3><div class="seg" role="group" aria-label="Efectos">${EFECTOS.map(([k,n])=>`<button data-ef="${k}" aria-pressed="${!!t[k]}">${n}</button>`).join("")}</div>`},
  color:()=>`<h3>Color de la letra</h3>${colores("letra",t.color)}<h3>Color del fondo</h3>${colores("fondo",t.fondo,true)}<h3>Forma del fondo</h3><div class="seg" role="group" aria-label="Forma del fondo">${FORMAS.map(([v,n])=>`<button data-forma="${v}" aria-pressed="${t.forma===v}">${n}</button>`).join("")}</div>`,
  sitio:()=>`<div class="seg" role="group" aria-label="Alinear a lo ancho">${[["left","Izquierda"],["center","Centro"],["right","Derecha"]].map(([v,n])=>`<button data-ah="${v}" aria-pressed="${t.ah===v}">${n}</button>`).join("")}</div><div class="seg" role="group" aria-label="Alinear a lo alto">${[["arriba","Arriba"],["medio","En medio"],["abajo","Abajo"],...(K.banda?[["banda","Banda"]]:[])].map(([v,n])=>`<button data-av="${v}" aria-pressed="${t.av===v}">${n}</button>`).join("")}</div>
  ${textoCaja(t,W,H).ls.length>1?`<h3>Líneas</h3><div class="fila-d" data-fila="li" role="group" aria-label="Líneas del texto">${[["left","A la izquierda"],["center","Centradas"],["right","A la derecha"]].map(([v,n])=>`<button class="hr al ${v}" data-al="${v}" aria-pressed="${t.al===v}"><i></i><span>${n}</span></button>`).join("")}</div>`:""}${desl("r-gira","Girar",t.gi,-180,180,1,`${Math.round(t.gi)} grados`)}<div class="desl"><span>Mover</span>${flechas("el texto")}</div><button class="hr" data-a="recto"${t.gi?"":" disabled"}>${ico("recto")}<span>Poner recto</span></button>`}[apT]()}
// En Luz, «Solo esta» o «Todas» (también las que esperan sitio)
const destinosF=n=>juntasF?[...hj(),...K.resto].filter(o=>o.f):[n];
function pFoto(n){const N=hj().length,F=FO.get(n.f);
  if(cruce!=null)return `<div class="pc"><h2>Intercambiar</h2><button class="red" data-a="suelta" aria-label="Cancelar">✕</button></div><p>Toca el hueco con el que quieres cambiarla.</p>`;
  const va=F&&apF==="luz"&&fotosDe(K).length>1,cab=`<div class="pc"><h2${va?` class="sr"`:""}>${n.f?"Foto":"Hueco"} ${sel+1} de ${N}</h2>${va?`<div class="seg cual" role="group" aria-label="Qué fotos cambian">${[["","Solo esta"],["1","Todas"]].map(([v,t])=>`<button data-juntasf="${v}" aria-pressed="${juntasF===!!v}">${t}</button>`).join("")}</div>`:""}<button class="red" data-a="suelta" aria-label="Cerrar las opciones de la foto">✕</button></div>`,
   cambia=bt("cambiar","cambiar",n.f?"Cambiar foto":"Poner foto")+(N>1?bt("cruzar","cruzar","Intercambiar"):""),
   parte=(N<M.MAXH?bt("divc","divc","Dividir a lo ancho")+bt("divf","divf","Dividir a lo alto"):"")+(N>1?bt("quitar","quitar","Quitar hueco"):""),
   talla=N>1?`<h3>Tamaño del hueco</h3><div class="fle" role="group" aria-label="Tamaño del hueco">${[["c",-1,"menos","Más estrecho","Ancho"],["c",1,"mas","Más ancho",""],["f",-1,"menos","Más bajo","Alto"],["f",1,"mas","Más alto",""]].map(([d,s,i,t,r])=>`${r?`<span>${r}</span>`:""}<button class="red" data-ta="${d},${s}" aria-label="${t}">${ico(i)}</button>`).join("")}</div>`:"",
   fila=x=>`<div class="fila-d" data-fila="fo">${x}</div>`;
  if(!F)return cab+fila(cambia+parte)+talla;
  return cab+`<div class="aps tres" role="group" aria-label="Opciones de la foto">${[["foto","Foto"],["luz","Luz"],["hueco","Hueco"]].map(([k,t])=>`<button data-apf="${k}" aria-pressed="${apF===k}">${t}</button>`).join("")}</div>`+
  {foto:()=>fila(cambia+bt("girar","girar","Girar")+bt("espejo","espejo","Espejo")+bt("entera","entera","Foto entera",`aria-pressed="${n.e}"`)+bt("vaciar","vaciar","Quitar foto"))+desl("r-zoom","Ampliar",n.z,1,6,.02,`${n.z.toFixed(1).replace(".",",")} veces`)+`<div class="desl"><span>Mover</span>${flechas("la foto")}</div>`,
   luz:()=>desl("r-luz","Luz",n.l,-1,1,.05,pct(n.l))+desl("r-con","Contraste",n.c,-1,1,.05,pct(n.c))+fila(bt("bn","bn","Blanco y negro",`aria-pressed="${n.g}"`)+bt("antes","ojo","Ver antes",`aria-pressed="${antes}"`)+(va&&!juntasF?bt("todas","todas","Igual en todas"):"")+bt("sin-tono","nada","Quitar ajustes",destinosF(n).some(hayTono)?"":"disabled")),
   hueco:()=>fila(parte)+talla}[apF]()}
let clave="";
function panel(foco){const p=$("#panel");if(!p)return;const t=textoSel(),n=elegida(),cl=t?"t"+selT+apT:n?"f"+sel+(n.f?apF:""):modo,y=cl===clave?p.scrollTop:0,xs={};if(cl===clave)p.querySelectorAll("[data-fila]").forEach(e=>xs[e.dataset.fila]=e.scrollLeft);const nueva=cl!==clave;clave=cl;if(antes&&!(n&&apF==="luz")){antes=false;repinta()}
  p.innerHTML=t?pUnTexto(t):n?pFoto(n):{plantilla:pPlantilla,formato:pFormato,marco:pMarco,texto:pTexto}[modo]();p.scrollTop=y;if(t&&apT==="estilo")muestras();muestrasC();p.querySelectorAll("[data-re] canvas").forEach((c,i)=>{const F=K.resto[i]&&FO.get(K.resto[i].f);if(F)pintaFoto(c.getContext("2d"),{n:{...M.hueco(),...K.resto[i],x:.5,y:.5,z:1,e:false},x:0,y:0,w:88,h:88},F,F.img,0)});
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
    if(ded.size===2&&G&&G.tipo==="txt"){const [a,b]=[...ded.values()];for(const id of ded.keys())try{m.setPointerCapture(id)}catch(x){}G={tipo:"dosT",o:G.o,d0:Math.max(10,Math.hypot(a[0]-b[0],a[1]-b[1])),t0:G.o.tam,a0:Math.atan2(b[1]-a[1],b[0]-a[0]),g0:G.o.gi||0,movido:true};$("#guia").hidden=$("#guia-h").hidden=true;return}
    if(ded.size===2&&G&&(G.tipo==="foto"||G.tipo==="nada")){pellizca();return}
    if(ded.size>1)return;const t=e.target.closest("[data-t]"),d=e.target.closest("[data-d]");
    if(t){const o=K.textos.find(q=>q.id===t.dataset.t);const q=textoCaja(o,W,H);G={tipo:"txt",o,x0:(q.x+q.w/2)/W,y0:(q.y+q.h/2)/H}}
    else{const i=d?+d.dataset.d:divEn(x,y,14),h=huecoEn(x,y);G=i>=0&&cruce==null?empiezaDiv(i):h>=0&&MD.hs[h].n.f&&cruce==null?{tipo:"foto",h,x0:MD.hs[h].n.x,y0:MD.hs[h].n.y}:{tipo:"nada",h}}
    G.x=G.ux=e.clientX;G.y=G.uy=e.clientY;G.id=e.pointerId});
  m.addEventListener("pointermove",e=>{if(!ded.has(e.pointerId)||!G)return;ded.set(e.pointerId,[e.clientX,e.clientY]);
    if(G.tipo==="dosT"){const [a,b]=[...ded.values()];if(!b)return;ponTam(G.o,G.t0*Math.hypot(a[0]-b[0],a[1]-b[1])/G.d0);giraDedos(Math.atan2(b[1]-a[1],b[0]-a[0]));ponCapa();return}
    if(G.tipo==="dos"){const [a,b]=[...ded.values()];if(!b)return;const q=MD.hs[G.h],F=FO.get(q.n.f),dist=Math.hypot(a[0]-b[0],a[1]-b[1]),[mx,my]=donde((a[0]+b[0])/2,(a[1]+b[1])/2);
      M.desplaza(q.n,F,q.w,q.h,mx-G.mx,my-G.my);G.mx=mx;G.my=my;M.amplia(q.n,F,q.w,q.h,G.z0*dist/G.d0,mx-q.x-q.w/2,my-q.y-q.h/2);repinta();return}
    if(e.pointerId!==G.id)return;const dx=e.clientX-G.x,dy=e.clientY-G.y;
    if(!G.movido){if(Math.hypot(dx,dy)<6)return;G.movido=true;try{m.setPointerCapture(e.pointerId)}catch(x){}}
    if(G.tipo==="foto"){const q=MD.hs[G.h];M.desplaza(q.n,FO.get(q.n.f),q.w,q.h,e.clientX-G.ux,e.clientY-G.uy);G.ux=e.clientX;G.uy=e.clientY;repinta()}
    else if(G.tipo==="div"){const pe=M.mueveDiv(G.d,G.p0,G.d.d==="c"?dx:dy,Math.min(36,G.d.util/12),G.im,6);if(pe&&!G.pego)vibra(8);G.pego=pe;$(`[data-d="${G.i}"]`).classList.toggle("iman",pe);ponCapa()}
    else if(G.tipo==="txt"){if(!G.otros&&vanJuntos()){G.otros=K.textos.filter(o=>o!==G.o);G.otros.forEach(desalinea);G.p0=G.otros.map(o=>[o.x,o.y])}arrastraTexto(G.o,(G.x0+dx/W)*W,(G.y0+dy/H)*H);if(G.otros)siguen();ponCapa()}});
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
// Girar un texto con dos dedos: no empieza hasta los 8 grados, para que al agrandarlo no se tuerza, y se pega al recto y a los cuartos de vuelta
const vuelta=g=>((g+180)%360+360)%360-180;
function giraDedos(a){const d=vuelta((a-G.a0)*180/Math.PI);if(!G.gira){if(Math.abs(d)<8)return;G.gira=Math.sign(d)*8}
  let g=vuelta(G.g0+d-G.gira);const r=Math.round(g/90)*90,pe=Math.abs(g-r)<4;if(pe)g=vuelta(r);if(pe&&!G.pego)vibra(8);G.pego=pe;G.o.gi=Math.round(g)}
// Un texto que se arrastra se pega a los bordes de las fotos, al centro, a la banda y a los demás textos, y sale una guía
function arrastraTexto(t,x,y){t.ah=t.av="";t.x=M.lim(x/W,.02,.98);t.y=M.lim(y/H,.02,.98);const q=textoCaja(t,W,H),T=6;let gx=null,gy=null;
  const prueba=(k,vs,fn)=>{for(const v of vs){t[k]=v;const p=textoCaja(t,W,H);if(Math.abs(k==="ah"?p.x-q.x:p.y-q.y)<T)return fn(v,p);t[k]=""}};
  prueba("av",[...(K.banda?["banda"]:[]),"arriba","medio","abajo"],(v,p)=>gy=v==="arriba"?p.by:v==="abajo"?p.by+p.bh:p.y+p.h/2);
  prueba("ah",["center","left","right"],(v,p)=>gx=v==="left"?p.bx:v==="right"?p.bx+p.bw:W/2);
  for(const o of K.textos){if(o===t||G&&G.otros)continue;const p=textoCaja(o,W,H);
    if(gx==null)for(const [a,b] of [[q.bx,p.bx],[q.x+q.w/2,p.x+p.w/2],[q.bx+q.bw,p.bx+p.bw]])if(Math.abs(a-b)<T){t.x+=(b-a)/W;gx=b;break}
    if(gy==null){const d=p.y+p.h/2-q.y-q.h/2;if(Math.abs(d)<T){t.y+=d/H;gy=p.y+p.h/2}}}
  const a=$("#guia"),b=$("#guia-h");a.hidden=gx==null;b.hidden=gy==null;if(gx!=null)a.style.left=gx-1+"px";if(gy!=null)b.style.top=gy-1+"px"}
function pellizca(){const [a,b]=[...ded.values()],[mx,my]=donde((a[0]+b[0])/2,(a[1]+b[1])/2),h=G.tipo==="foto"?G.h:huecoEn(mx,my),q=MD.hs[h];if(!q||!FO.has(q.n.f))return;for(const id of ded.keys())try{$("#mesa").setPointerCapture(id)}catch(e){}G={tipo:"dos",h,d0:Math.max(10,Math.hypot(a[0]-b[0],a[1]-b[1])),z0:q.n.e?1:q.n.z,mx,my}}
// Reparte las fotos de otra manera; recuerda los últimos repartos para no repetirlos en seguida
function barajar(){const [a,b]=medidaK();if(!barajadas.length)barajadas.push(hj().filter(n=>n.f).map(n=>n.f).join());const k=M.baraja(K,a,b,prop,barajadas);if(!k){toast("Con estas fotos no hay otra forma de repartirlas");return}
  barajadas.push(k);if(barajadas.length>12)barajadas.shift();hecho('[data-a="barajar"]');di("Fotos repartidas de otra manera")}
// Con «Todos los textos», los demás siguen al que se arrastra y guardan la distancia. Si uno llega al borde, se paran todos
const cabe=(d,l)=>M.lim(d,Math.max(...l.map(v=>.02-v)),Math.min(...l.map(v=>.98-v)));
function siguen(){const t=G.o,q=textoCaja(t,W,H),a=(q.x+q.w/2)/W-G.x0,b=(q.y+q.h/2)/H-G.y0,x=cabe(a,G.p0.map(p=>p[0])),y=cabe(b,G.p0.map(p=>p[1]));if(Math.abs(x-a)>1e-6||Math.abs(y-b)>1e-6){t.ah=t.av="";t.x=G.x0+x;t.y=G.y0+y;$("#guia").hidden=$("#guia-h").hidden=true}G.otros.forEach((o,i)=>{o.x=G.p0[i][0]+x;o.y=G.p0[i][1]+y})}
function mueveTextos(t,dx,dy){const l=destinos(t);l.forEach(desalinea);const x=cabe(dx,l.map(o=>o.x)),y=cabe(dy,l.map(o=>o.y));for(const o of l){o.x+=x;o.y+=y}ponCapa();confirma()}
// Una copia para probar, sin salir: el de antes queda como estaba en Mis collages
async function variante(){await yaGuarda();if(!K)return;const d=M.normal(JSON.parse(JSON.stringify(K)));d.id=nuevoId();d.t=Date.now();if(d.nombre)d.nombre=(d.nombre.slice(0,48)+" (variante)");empieza(d);guarda();history.replaceState(history.state,"","#c/"+d.id);editor();$("#panel").scrollTop=0;toast("Estás en una copia. El de antes sigue en Mis collages")}
function sueltaTodo(foco){sel=selT=cruce=null;if(K){monta();panel(foco)}}
// En un hueco vacío, el «+» pone una foto; el resto del hueco solo lo elige, para dividirlo o quitarlo
function toca(i,tecla,mas){const n=hj()[i];if(!n)return;
  if(cruce!=null){const a=hj()[cruce];cruce=null;if(a!==n){const c={...a};M.pasa(n,a);M.pasa(c,n);di("Intercambiadas")}sel=i;hecho(tecla?`[data-h="${i}"]`:null);return}
  const era=sel===i,foco=tecla?`[data-h="${i}"]`:null;selT=null;if(!n.f&&mas&&ponResto(n)){sel=null;hecho(foco);return}
  sel=era&&(n.f||!mas)?null:i;monta();panel(foco);if(n.f)quitaAyuda();else if(mas)llena(n)}
function llena(n){pideFotos(true,async fs=>{const ids=await importa(fs);if(!K||!ids.length)return;const m=hj().includes(n)?n:null;sel=null;coloca(ids,m);hecho(`[data-modo="plantilla"]`)})}
function mueveFoto(dx,dy){const q=MD.hs[sel],F=q&&FO.get(q.n.f);if(!F)return;const x=q.n.x,y=q.n.y;M.desplaza(q.n,F,q.w,q.h,dx,dy);if(x===q.n.x&&y===q.n.y)di("No se puede mover más: amplía la foto");else K.aj=false;repinta();confirma()}
