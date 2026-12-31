/* Collage · toques, teclado, actualización y arranque. © 2026 Carlos Moreno Otto. Todos los derechos reservados. */
"use strict";
/* ===================== EVENTOS ===================== */
const conFoto=fn=>{const n=elegida();if(n){fn(n)}};
const ACC={nuevo:()=>pideFotos(true,nuevo),vacio:()=>{const d=collageNuevo();empieza(d);virgen=true;ponPlantilla(4,"4.0");base=foto0();ir("#c/"+K.id)},
  ajustes:()=>ir("#ajustes"),volver:()=>ir("#"),deshacer:()=>{vuelveA(atrasP,alanteP);di("Deshecho")},rehacer:()=>{vuelveA(alanteP,atrasP);di("Rehecho")},compartir:hojaCompartir,envia,baja:descarga,opciones:()=>{const o=$("#ops"),b=$("#b-op");o.hidden=!o.hidden;b.setAttribute("aria-expanded",String(!o.hidden));if(!o.hidden)o.scrollIntoView({block:"nearest"})},"ayuda-x":quitaAyuda,ayuda:hojaAyuda,
  suelta:()=>sueltaTodo(`[data-modo="${modo}"]`),"mas-fotos":()=>K.resto.length&&hj().some(n=>!n.f)?(ponResto(),hecho('[data-a="mas-fotos"]')):pideFotos(true,async fs=>{const ids=await importa(fs);if(!K||!ids.length)return;coloca(ids);hecho('[data-a="mas-fotos"]');if(K.resto.length)toast(`Fotos sin sitio: ${K.resto.length}`)}),
  barajar,variante,fijar:()=>{K.fijos=!K.fijos;hecho('[data-a="fijar"]');di(K.fijos?"Textos fijados":"Los textos se mueven otra vez")},
  "mis-estilos":()=>hojaMios(false),"mis-parejas":()=>hojaMios(true),"guarda-mio":guardaMio,marco0:()=>{Object.assign(K,MARCO0);PREF.marco=null;guardaPref();hecho('[data-modo="marco"]')},
  "todas-e":()=>{const l=hj().filter(n=>n.f),e=!l.every(n=>n.e);for(const n of l)Object.assign(n,{e,z:1,x:.5,y:.5});hecho('[data-a="todas-e"]')},"sin-zoom":()=>{for(const n of hj())if(n.f)Object.assign(n,{z:1,x:.5,y:.5});hecho('[data-modo="plantilla"]');toast("Fotos sin ampliar")},
  antes:()=>{},elegir:()=>{ELE=ELE?null:new Set();inicio().then(()=>{const b=$('[data-a="elegir"]');if(b)b.focus({preventScroll:true})})},"comparte-varios":()=>hojaVarios(ELE),"envia-varios":enviaVarios,
  "borra-varios":()=>{const l=[...ELE];pregunta(l.length===1?"¿Borrar este collage?":`¿Borrar ${l.length} collages?`,"Se borran de este dispositivo. No se puede deshacer. Las fotos originales no se tocan.","Borrar",async()=>{const p=store.get(KEY+".pend",null);if(p&&l.includes(p.id))store.del(KEY+".pend");for(const id of l)await borraDe("collages",id);ELE=null;await inicio();limpiaFotos();toast(l.length===1?"Borrado":"Borrados")})},
  espacio:hojaEspacio,"comparte-ini":comparteIni,modelo:usaModelo,"duplica-texto":duplicaTexto,recto:()=>{textoSel().gi=0;hecho('[data-ap="sitio"]')},
  bn:()=>conFoto(n=>{const g=!n.g;quitaAntes();for(const o of destinosF(n))o.g=g;hecho('[data-a="bn"]')}),"sin-tono":()=>conFoto(n=>{for(const o of destinosF(n))Object.assign(o,{l:0,c:0,g:false});hecho('[data-a="bn"]')}),
  todas:()=>conFoto(n=>{for(const o of [...hj(),...K.resto])if(o.f)Object.assign(o,{l:n.l,c:n.c,g:n.g});hecho('[data-a="todas"]');toast(hayTono(n)?"Todas las fotos llevan estos ajustes":"Todas las fotos, sin ajustes")}),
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
  "borrar-todo":()=>pregunta("¿Borrar todo?","Se borran todos los collages de este dispositivo. No se puede deshacer. Las fotos originales no se tocan.","Borrar todo",async()=>{store.del(KEY+".pend");await bd("collages","readwrite",s=>s.clear());await bd("fotos","readwrite",s=>s.clear());await bd("huellas","readwrite",s=>s.clear());PESO.clear();LISTA=[];if(vista==="ajustes")ajustes('[data-a="borrar-todo"]');toast("Borrado")}),
  privacidad:()=>openSheet("Privacidad",`<p>Collage no recoge ningún dato. No hay cuentas, analítica ni publicidad.</p><p>Tus fotos y las tipografías que añadas <b>no salen de este dispositivo</b>: solo sale la imagen que tú compartas. Si borras los datos del navegador o quitas la app, los collages se pierden: guarda una copia desde Ajustes.</p><p>«Contacto y sugerencias» abre GitHub, que tiene sus propias normas.</p>`),
  novedades:()=>verNovedades(null),
  buscar:async()=>{$("#upd").textContent="Buscando…";const v=await buscarVersion(true),m=$("#upd");if(m)m.textContent=!v?"No se ha podido comprobar. Prueba con conexión.":verCmp(v,VERSION)>0?`Hay una versión nueva (${v}). Se instalará en un momento.`:`Tienes la última versión (${VERSION}).`}};
function ponColor(c,v){if(c==="marco")K.color=v;else for(const t of destinos(textoSel()))t[c==="letra"?"color":"fondo"]=v}
document.addEventListener("click",e=>{const b=e.target.closest("button,[data-cierra]");if(!b)return;const d=b.dataset;
  if("cierra" in d){if(b.tagName==="BUTTON"||e.target===b&&Date.now()-hojaT>450)closeSheet();return}
  if(d.a==="antes"){if(!e.detail)ponAntes(!antes);return}
  if(d.abre&&ELE){ELE.has(d.abre)?ELE.delete(d.abre):ELE.add(d.abre);const y=scrollY;inicio().then(()=>{scrollTo(0,y);const x=$(`[data-abre="${d.abre}"]`);if(x)x.focus({preventScroll:true})});return}
  if(d.qmio){quitaMio(d.qmio);return}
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
  if(d.pon){const t=textoSel(),k=d.pon;closeSheet().then(()=>{if(!K||!t||!LETRAS[k])return;for(const o of destinos(t))o.fuente=k;hecho(`[data-let="${k}"]`)});return}
  if(d.comb){tocaComb(d.comb);return}
  if(d.apf){apF=d.apf;panel(`[data-apf="${d.apf}"]`)}
  else if(d.ap){apT=d.ap;panel(`[data-ap="${d.ap}"]`)}
  else if(d.re){daSitio(+d.re);hecho('[data-a="mas-fotos"]')}
  else if(d.rx){K.resto.splice(+d.rx,1);hecho('[data-a="mas-fotos"]')}
  else if(d.modo){modo=d.modo;sel=selT=cruce=null;cuantas=0;monta();panel(`[data-modo="${modo}"]`);$("#panel").scrollTop=0}
  else if(d.num){cuantas=+d.num;const v=K.pl&&K.pl.split(".")[0]===d.num;if(!v)ponPlantilla(cuantas);hecho(`[data-num="${d.num}"]`)}
  else if(d.lib){K.fmt="libre";ponPlantilla(+d.lib.split(".")[0],d.lib);cuantas=0;hecho(`[data-pl="${d.lib}"]`);di("Sin recortar: la imagen toma la forma de tus fotos")}
  else if(d.pl){ponPlantilla(+d.pl.split(".")[0],d.pl);hecho(`[data-pl="${d.pl}"]`)}
  else if(d.fmt){K.fmt=d.fmt;K.aj=d.fmt==="libre";PREF.fmt=d.fmt;guardaPref();hecho(`[data-fmt="${d.fmt}"]`)}
  else if("banda" in d){const a=M.bandaRect(K,W,H),en=a?K.textos.filter(t=>!t.av&&t.y*H>a.y&&t.y*H<a.y+a.h):[];K.banda=d.banda;const n=M.bandaRect(K,W,H);if(n)en.forEach(t=>t.y=(n.y+n.h/2)/H);hecho(`[data-banda="${d.banda}"]`)}
  else if(d.col){ponColor(d.col,d.v);if(d.col==="marco")guardaMarco();if(colF)apuntaColor(d.v);hecho(`[data-col="${d.col}"][data-v="${d.v}"]`)}
  else if(d.tx){selT=d.tx;sel=null;monta();panel('[data-a="editar"]')}
  else if("juntasf" in d){juntasF=!!d.juntasf;panel(`[data-juntasf="${d.juntasf}"]`);di(juntasF?"Los ajustes llegan a todas las fotos":"Los ajustes son solo de esta foto")}
  else if("colf" in d){colF=!!d.colf;panel(`[data-colf][data-cu="${d.cu}"]`);const r=$(`[data-colf][data-cu="${d.cu}"]`);if(r)r.parentElement.scrollLeft=0}
  else if("juntos" in d){juntos=!!d.juntos;monta();panel(`[data-juntos="${d.juntos}"]`);di(juntos?"Los cambios llegan a todos los textos":"Los cambios son solo de este texto")}
  else if(d.let){for(const t of destinos(textoSel()))t.fuente=d.let;hecho(`[data-let="${d.let}"]`)}
  else if(d.ah){const t=textoSel();t.ah=t.al=d.ah;hecho(`[data-ah="${d.ah}"]`)}
  else if(d.av){textoSel().av=d.av;hecho(`[data-av="${d.av}"]`)}
  else if(d.est){const t=textoSel(),[n,e]=estiloDe(d.est);for(const o of destinos(t))Object.assign(o,estiloPara(e,o));hecho(`[data-est="${d.est}"]`);di("Estilo "+n)}
  else if("forma" in d){for(const t of destinos(textoSel()))t.forma=d.forma;hecho(`[data-forma="${d.forma}"]`)}
  else if(d.ef){const t=textoSel();t[d.ef]=d.ef==="esp"?t.esp?0:.12:!t[d.ef];if(d.ef==="cont"&&t.cont)t.hue=false;if(d.ef==="hue"&&t.hue)t.cont=false;for(const o of destinos(t)){o[d.ef]=t[d.ef];if(d.ef==="cont"||d.ef==="hue"){o.cont=t[d.ef]?t.cont:o.cont;o.hue=t[d.ef]?t.hue:o.hue}}hecho(`[data-ef="${d.ef}"]`)}
  else if(d.al){textoSel().al=d.al;hecho(`[data-al="${d.al}"]`)}
  else if(d.mv){const [x,y]=d.mv.split(",").map(Number),t=textoSel();if(t){$$("[data-ah],[data-av]").forEach(e=>e.setAttribute("aria-pressed","false"));mueveTextos(t,x*.02,y*.02)}else mueveFoto(x*W*.03,y*H*.03)}
  else if(d.ta){const [q,s]=d.ta.split(",");if(M.talla(K,elegida(),q,s*.04)){K.aj=false;ponCapa();confirma()}else di("No se puede más")}});
// Cerca del centro, el mando se queda en el centro
function ponTono(k,v){const n=elegida();if(!n)return;quitaAntes();for(const o of destinosF(n))o[k]=Math.abs(v)<.06?0:v;const b=$('[data-a="sin-tono"]');if(b)b.disabled=!destinosF(n).some(hayTono)}
// «Ver antes»: con el dedo puesto, mientras se pulsa; con un toque (o el teclado), se queda hasta otro toque
function ponAntes(v){antes=v;const b=$('[data-a="antes"]');if(b)b.setAttribute("aria-pressed",String(v));repinta()}
const quitaAntes=()=>{if(antes)ponAntes(false)};
let AN=null;
document.addEventListener("pointerdown",e=>{const b=e.target.closest&&e.target.closest('[data-a="antes"]');if(!b||e.button>0)return;AN={t:Date.now(),era:antes};ponAntes(true)});
for(const v of ["pointerup","pointercancel"])document.addEventListener(v,()=>{if(!AN)return;const a=AN;AN=null;if(v==="pointercancel"||Date.now()-a.t>350||a.era)ponAntes(false)});
const RANGO={"r-ext":v=>K.ext=v,"r-int":v=>K.int=v,"r-radio":v=>K.radio=v,"r-tam":v=>{const t=textoSel();if(t)ponTam(t,v)},"r-gira":v=>{const t=textoSel();if(t){t.gi=Math.abs(v)<3?0:v;const b=$('[data-a="recto"]');if(b)b.disabled=!t.gi}},"r-luz":v=>ponTono("l",v),"r-con":v=>ponTono("c",v),"r-zoom":v=>{const q=MD.hs[sel],F=q&&FO.get(q.n.f);if(F){K.aj=false;M.amplia(q.n,F,q.w,q.h,v,0,0);const b=$('[data-a="entera"]');if(b)b.setAttribute("aria-pressed","false")}}};
document.addEventListener("input",e=>{const t=e.target;if(!K)return;if(t.id==="nom-c"){K.nombre=t.value.trim().slice(0,60);guarda();LISTA.forEach(r=>{if(r.id===K.id)r.d.nombre=K.nombre});if(SAL)SAL=new File([SAL],nomArch(),{type:SAL.type});return}if(RANGO[t.id]){RANGO[t.id](+t.value);t.setAttribute("aria-valuetext",t.id==="r-zoom"?`${(+t.value).toFixed(1).replace(".",",")} veces`:t.id==="r-gira"?`${t.value} grados`:/^r-(luz|con)$/.test(t.id)?pct(+t.value):t.id==="r-tam"?`${Math.round(t.value*100)} %`:`${Math.round(t.value/t.max*100)} %`);if(K.fmt==="libre"&&K.aj&&/r-(ext|int)/.test(t.id)){reajusta();mideMesa()}else ponCapa()}
  else if(t.dataset.cole){ponColor(t.dataset.cole,t.value);ponCapa()}});
document.addEventListener("change",async e=>{const t=e.target;if(t.id==="arch"){const f=[...t.files],fn=alElegir;alElegir=null;if(f.length&&fn)fn(f);return}
  if(t.id==="arch-copia"){const f=t.files[0];t.value="";if(f)leeCopia(f);return}
  if(t.id==="arch-letras"){const f=[...t.files];t.value="";if(f.length&&!anadiendo){await importaLetras(f);trasLetras()}return}
  if(!K)return;if(RANGO[t.id]){confirma();if(/^r-(ext|int|radio)$/.test(t.id))guardaMarco()}else if(t.dataset.cole){confirma();apuntaColor(t.value);if(t.dataset.cole==="marco")guardaMarco();colF=false;panel()}});
document.addEventListener("keydown",e=>{const s=$("#sheet");
  if(!s.hidden){if(e.key==="Escape"){closeSheet();return}if(e.key==="Enter"&&e.target.id==="nom"){e.preventDefault();ACC["pon-nombre"]();return}if(e.key==="Enter"&&e.target.id==="me-n"){e.preventDefault();guardaMio();return}if(e.key==="Enter"&&e.target.id==="lm-n"){e.preventDefault();guardaMia();return}
    if(e.key==="Enter"&&/^cb-[ts]$/.test(e.target.id)){e.preventDefault();if(e.target.id==="cb-t")$("#cb-s").focus();else ponCombHoja();return}
    if(e.key==="Tab"){const f=[...s.querySelectorAll("button:not(:disabled),a,input,textarea")].filter(x=>x.offsetParent);if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&document.activeElement===f[f.length-1]){e.preventDefault();f[0].focus()}}return}
  if(!K||vista!=="editor")return;const k=e.key.toLowerCase();
  if((e.ctrlKey||e.metaKey)&&(k==="z"||k==="y")){e.preventDefault();ACC[k==="y"||e.shiftKey?"rehacer":"deshacer"]();return}
  if(e.key==="Escape"){sueltaTodo();return}
  const F={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key],t=e.target;if(!F||t.tagName==="INPUT")return;
  if(t.dataset.d){e.preventDefault();const i=+t.dataset.d,o=empiezaDiv(i);M.mueveDiv(o.d,o.p0,(F[0]+F[1])*(e.shiftKey?20:5),Math.min(36,o.d.util/12));K.aj=false;ponCapa();confirma()}
  else if(t.dataset.t){e.preventDefault();const o=K.textos.find(q=>q.id===t.dataset.t);mueveTextos(o,F[0]*.01,F[1]*.01)}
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
