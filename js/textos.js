/* Collage · textos, lista de letras y combinaciones. © 2026 Carlos Moreno Otto. Todos los derechos reservados. */
"use strict";
/* ---------- Textos ---------- */
function hojaTexto(t){openSheet(t?"Cambiar el texto":"Añadir texto",`<div class="campo"><label for="tx-t">Texto</label><textarea id="tx-t" maxlength="300" rows="3">${esc(t?t.txt:"")}</textarea></div><button class="btn pri btn-tit" data-a="guarda-texto">${t?"Guardar":"Añadir"}</button>`,"");HT=t;const a=$("#tx-t");a.focus();a.setSelectionRange(a.value.length,a.value.length)}
let HT=null;
async function guardaTexto(){const v=$("#tx-t").value.replace(/\s+$/,"").slice(0,300);if(!v.trim()){$("#tx-t").focus();toast("Escribe algo");return}let t=HT;await closeSheet();if(!K)return;
  if(t&&K.textos.includes(t))t.txt=v;else{const b=M.bandaRect(K,W,H),lleno=b&&K.textos.some(o=>{const q=textoCaja(o,W,H),y=q.y+q.h/2;return y>b.y&&y<b.y+b.h}),en=b&&!lleno;t={...estiloPara(ESTILOS[0][1],{}),id:nuevoId(),txt:v,x:.5,y:en?(b.y+b.h/2)/H:M.lim(.86-K.textos.length*.12,.1,.9),tam:.08,fuente:"titulo",color:en?contra(K.color):"#ffffff",fondo:en?"":"#000000",al:"center",ah:"center",av:en?"banda":"",gi:0};K.textos.push(t)}
  sel=null;selT=t.id;modo="texto";hecho()}
// «Solo este» o «Todos»: a qué textos llegan los cambios de estilo, letra y color. El sitio, el giro y lo escrito son siempre de cada uno
let juntos=false;
const vanJuntos=()=>juntos&&!!textoSel()&&K.textos.length>1,destinos=t=>vanJuntos()?K.textos:t?[t]:[];
// Con «Todos», el tamaño cambia en la misma proporción: el título sigue siendo más grande que el subtítulo. Se parte de lo último guardado, para que ir y volver con el mando no lo descuadre
function ponTam(t,v){v=M.lim(v,.025,.3);if(vanJuntos()){const a=new Map(JSON.parse(base).textos.map(o=>[o.id,o.tam])),k=v/(a.get(t.id)||t.tam);for(const o of K.textos)if(o!==t)o.tam=M.lim((a.get(o.id)||o.tam)*k,.025,.3)}t.tam=v}
const MAX_T=20;
// Otra línea con la misma letra: la copia sale justo debajo (o encima, si no cabe) y queda elegida para escribir en ella
function duplicaTexto(){const t=textoSel();if(!t)return;if(K.textos.length>=MAX_T){toast(`Caben ${MAX_T} textos`);return}const q=textoCaja(t,W,H),d=q.h*1.1,g=q.g,cx=q.x+q.w/2,cy=q.y+q.h/2,s=cy+Math.cos(g)*d+q.bh/2>H?-1:1;
  const n={...t,id:nuevoId(),ah:"",av:"",x:M.lim((cx-Math.sin(g)*d*s)/W,.02,.98),y:M.lim((cy+Math.cos(g)*d*s)/H,.02,.98)};K.textos.push(n);selT=n.id;hecho('[data-a="editar"]');toast("Duplicado. Pulsa «Escribir» para cambiarlo")}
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
// Las de cada persona llevan su identificador; las de fábrica, su número
const misEstilos=()=>PREF.estilos.filter(e=>!e.b),misParejas=()=>PREF.estilos.filter(e=>e.b);
const estiloDe=i=>{const e=PREF.estilos.find(e=>e.id===i);return e?[e.n,e.a]:ESTILOS[i]};
const comb=i=>{const e=PREF.estilos.find(e=>e.id===i);return e?[e.n,[e.a.fuente,"titulo"],e.a,[e.b.fuente,"titulo"],e.b,e.k]:COMBOS[i]};
const letrasComb=i=>[comb(i)[1].find(k=>LETRAS[k]),comb(i)[3].find(k=>LETRAS[k])];
// El título es el texto más grande
const tituloDe=()=>K.textos.reduce((a,t)=>t.tam>a.tam?t:a,K.textos[0]);
const llevaComb=i=>{if(K.textos.length<2)return false;const [a,b]=letrasComb(i),t=tituloDe();const lleva=(o,k,e)=>o.fuente===k&&o.may===!!e.may&&Math.abs(o.esp-(e.esp||0))<.001&&(!e.fuente||DE_ESTILO.every(p=>p==="fuente"||o[p]===e[p]));return lleva(t,a,comb(i)[2])&&K.textos.every(o=>o===t||lleva(o,b,comb(i)[4]))};
// Solo una marcada: si la pareja propia coincide, manda ella
const marcadaComb=()=>[...misParejas().map(e=>e.id),...COMBOS.keys()].find(llevaComb);
function muestrasC(){const w=104,h=54,k={ext:0,int:0,banda:""};$$("canvas[data-cm]").forEach(c=>{const i=c.dataset.cm,[n,,et,,es]=comb(i),[ft,fs]=letrasComb(i),x=c.getContext("2d");c.width=w*3;c.height=h*3;x.scale(3,3);const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,"#75868f");g.addColorStop(1,"#4a5a55");x.fillStyle=g;x.fillRect(0,0,w,h);
  for(const u of [{...VACIO,color:"#ffffff",som:true,...et,fuente:ft,txt:n,y:.37,tam:.42},{...VACIO,color:"#ffffff",som:true,...es,fuente:fs,txt:"Lugar y fecha",y:.8,tam:M.lim((comb(i)[5]||.3)*.45,.15,.24)}]){Object.assign(u,{x:.5,al:"center",ah:"",av:""});const q=textoCaja(u,900,h,k);u.tam*=Math.min(1,(w-14)/q.w);pintaTexto(x,u,w,h,k)}})}
let CB=0;
// Con dos textos o más, la combinación los viste: el más grande es el título. Con menos, se piden
function tocaComb(i){if(K.textos.length>1){ponComb(i);return}CB=i;const a=K.textos[0],fe=fechaDe(fotosDe(K));
  openSheet("Combinación "+esc(comb(i)[0]),`${a?`<p class="hint">El título será tu texto: «${esc(a.txt.replace(/\s+/g," ").slice(0,60))}».</p>`:`<div class="campo"><label for="cb-t">Título</label><input id="cb-t" type="text" maxlength="80" autocomplete="off" enterkeyhint="next"></div>`}<div class="campo"><label for="cb-s">Subtítulo o fecha (si quieres)</label><input id="cb-s" type="text" maxlength="80" autocomplete="off" enterkeyhint="done" value="${esc(fe)}">${fe?`<p class="hint">Es la fecha de tus fotos. Cámbiala o bórrala si no la quieres.</p>`:""}</div><button class="btn pri btn-tit" data-a="pon-comb">Poner</button>`,"");$(a?"#cb-s":"#cb-t").focus()}
async function ponCombHoja(){const ct=$("#cb-t"),tit=ct?ct.value.trim():null,sub=$("#cb-s").value.trim(),i=CB;if(ct&&!tit){ct.focus();toast("Escribe el título");return}await closeSheet();if(K)ponComb(i,tit,sub)}
function ponComb(i,tit,sub){const [n,,et,,es]=comb(i),[ft,fs]=letrasComb(i),viste=(t,e,f)=>Object.assign(t,estiloPara({color:"auto",som:true,...e,fuente:f},t));
  // Con los textos ya puestos, cada uno sigue en su sitio y con su tamaño; solo el subtítulo que puso otra combinación toma la medida de esta
  if(K.textos.length>1){const t=tituloDe();K.textos.forEach(o=>{if(o===t){viste(o,et,ft);return}if([.3,.5].some(v=>Math.abs(o.tam/t.tam-v)<.02))o.tam=M.lim(t.tam*(comb(i)[5]||.3),.025,.3);viste(o,es,fs)})}
  else{const mg=.03*Math.min(W,H),z=M.zona(K,W,H),bn=M.bandaRect(K,W,H);let a=K.textos[0];const habia=!!a;
    if(!a){a={...VACIO,id:nuevoId(),txt:tit,x:.5,y:.5,tam:.11,fuente:ft,color:"#ffffff",al:"center",ah:"",av:"",gi:0};K.textos.push(a)}Object.assign(a,VACIO,et,{fuente:ft});
    // Un título nuevo no pasa de cuatro quintos del ancho: los rasgos de las caligráficas se salen de su medida
    if(!habia){const q=textoCaja(a,W,H);if(q.w>W*.8)a.tam=M.lim(a.tam*W*.8/q.w,.05,.3)}
    const b=sub?{...VACIO,...es,id:nuevoId(),txt:sub,x:.5,y:.5,tam:M.lim(a.tam*(comb(i)[5]||.3),.025,.3),fuente:fs,color:"#ffffff",al:"center",ah:"",av:"",gi:0}:null;if(b)K.textos.push(b);
    let qa=textoCaja(a,W,H);const qb=b&&textoCaja(b,W,H),hu=b?qb.h*.25:0,alto=qa.h+(b?hu+qb.h:0);
    // Un título nuevo va a la banda si cabe con su subtítulo; si no, abajo, sobre las fotos
    if(!habia){const cy=bn&&alto<=bn.h?bn.y+bn.h/2:M.lim(z.y+z.h-mg-alto/2,alto/2,H-alto/2);a.y=(cy-alto/2+qa.h/2)/H;qa=textoCaja(a,W,H)}
    if(b&&a.gi){const d=qa.h/2+hu+qb.h/2;b.gi=a.gi;b.x=M.lim((qa.x+qa.w/2-Math.sin(qa.g)*d)/W,.02,.98);b.y=M.lim((qa.y+qa.h/2+Math.cos(qa.g)*d)/H,.02,.98)}
    else if(b){const cx=qa.x+qa.w/2,bajo=qa.y+qa.h+hu+qb.h<=H-mg/2;b.x=M.lim(cx/W,.02,.98);b.y=M.lim((bajo?qa.y+qa.h+hu+qb.h/2:qa.y-hu-qb.h/2)/H,.02,.98)}
    viste(a,et,ft);if(b)viste(b,es,fs)}
  sel=selT=null;modo="texto";hecho(`[data-comb="${i}"]`);di("Combinación "+n)}

/* ---------- Mis estilos y mis parejas ---------- */
let MEP=false;
function hojaMios(par,foco){MEP=par;const l=par?misParejas():misEstilos(),t=par?K.textos.length>1&&tituloDe():textoSel(),N=par?"pareja":"estilo";
  openSheet(par?"Mis parejas":"Mis estilos",`${t?`<div class="campo"><label for="me-n">${par?"Nombre para la pareja de título y subtítulo que tienes puesta":"Nombre para el estilo de este texto"}</label><input id="me-n" type="text" maxlength="30" autocomplete="off" enterkeyhint="done"></div><button class="btn pri block" data-a="guarda-mio">Guardar ${par?"esta":"este"} ${N}</button>`:`<p class="hint">Para guardar otra, pon antes un título y un subtítulo.</p>`}
    ${l.length?`<h3 class="et mas-a">Guardad${par?"as":"os"}</h3><ul class="pesos">${l.map(e=>`<li><span>${esc(e.n)}<small>${esc([e.a,e.b].filter(Boolean).map(x=>LETRAS[x.fuente]?LETRAS[x.fuente][0]:"Una letra que no está aquí").join(" y "))}</small></span><button class="red" data-qmio="${e.id}" aria-label="Quitar ${esc(e.n)}">${ico("quitar")}</button></li>`).join("")}</ul>`:`<p class="hint mas-a">Lo que guardes saldrá al principio de la fila, en todos tus collages.</p>`}`);if(foco){const e=$(foco);if(e)e.focus()}}
async function guardaMio(){const i=$("#me-n"),n=i.value.trim().slice(0,30);if(!n){i.focus();toast("Escribe un nombre");return}if(PREF.estilos.length>=MAX_E){toast(`Caben ${MAX_E}: quita alguno antes`);return}
  const t=MEP?tituloDe():textoSel(),b=MEP&&K.textos.filter(o=>o!==t).sort((x,y)=>y.tam-x.tam)[0],e=limpiaEstilo({id:nuevoId(),n,a:soloEstilo(t),...(b?{b:soloEstilo(b),k:b.tam/t.tam}:{})});if(!e)return;PREF.estilos=[e,...PREF.estilos];guardaPref();await closeSheet();if(!K)return;panel(MEP?`[data-comb="${e.id}"]`:`[data-est="${e.id}"]`);const f=$(MEP?'[data-fila="co"]':'[data-fila="es"]');if(f)f.scrollLeft=0;toast("Guardado")}
function quitaMio(id){PREF.estilos=PREF.estilos.filter(e=>e.id!==id);guardaPref();panel();hojaMios(MEP,".xbtn");di("Quitado")}
