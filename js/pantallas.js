/* Collage · portada, ajustes, ventanas e instalar. © 2026 Carlos Moreno Otto. Todos los derechos reservados. */
"use strict";
/* ===================== PANTALLAS ===================== */
let vista="inicio",LISTA=[],urls=[];
const cab=(iz,tit,de)=>`<header class="cab">${iz}<h1 tabindex="-1">${tit}</h1>${de}</header>`;
// Los collages elegidos en la portada, o nada si no se está eligiendo
let ELE=null;
async function ruta(){ELE=null;const h=location.hash,m=h.match(/^#c\/([\w-]+)$/);
  if(m){if(!K||K.id!==m[1]){if(K)await cierra();if(!await abre(m[1])){history.replaceState(null,"","#");await ruta();toast("Ese collage ya no está en este dispositivo");return}}vista="editor";editor(true);return}
  if(vista==="editor")quitaToast();if(K)await cierra();vista=h==="#ajustes"?"ajustes":"inicio";if(vista==="inicio")await inicio();else ajustes();scrollTo(0,0);const t=$("#app h1");if(t&&yaPintado)t.focus({preventScroll:true});yaPintado=true}
let yaPintado=false;
const ir=h=>{history.pushState(null,"",h);return ruta()};
async function recupera(){const p=store.get(KEY+".pend",null),d=p&&M.normal(p);if(!d)return;try{const r=await lee("collages",d.id);if(!r||r.t<d.t){await cargaFotos(fotosDe(d));await pon("collages",await registro(d));if(!K)FO.clear()}store.del(KEY+".pend")}catch(e){}}
const nacio=r=>parseInt(r.id.slice(0,-6),36)||r.t;
// El registro que se guarda: el collage, la fecha de sus fotos y la miniatura
const registro=async d=>({id:d.id,t:d.t,d,fe:fechaDe(fotosDe(d)),mini:await miniatura(d).catch(()=>null)});
// Sin nombre, la fecha de las fotos (numerada si hay varios); si no se sabe, el día en que se hizo el collage; si ese día hay más de uno, también la hora
const titulo=r=>{if(r.d.nombre)return r.d.nombre;if(r.fe){const n=LISTA.filter(o=>!o.d.nombre&&o.fe===r.fe&&(nacio(o)<nacio(r)||nacio(o)===nacio(r)&&o.id<=r.id)).length;return r.fe+(n>1?` (${n})`:"")}const d=dia(nacio(r));return `Collage del ${d}`+(LISTA.some(o=>o.id!==r.id&&!o.d.nombre&&!o.fe&&dia(nacio(o))===d)?`, ${new Date(nacio(r)).toLocaleTimeString("es-ES",{hour:"2-digit",minute:"2-digit"})}`:"")};
const cuentaF=d=>{const n=M.hojas(d.arbol).filter(x=>x.f).length;return cu(n,"foto","fotos")+(d.resto.length?` y ${d.resto.length} sin sitio`:"")};
async function inicio(){document.body.classList.remove("editando");await guardando;LISTA=((await todo("collages").catch(()=>[]))||[]).map(r=>({...r,d:M.normal(r.d)})).filter(r=>r.d).sort((a,b)=>b.t-a.t);if(vista!=="inicio")return;if(ELE){ELE=new Set(LISTA.filter(r=>ELE.has(r.id)).map(r=>r.id));if(!LISTA.length)ELE=null}
  urls.forEach(u=>URL.revokeObjectURL(u));urls=[];const src=r=>{if(!r.mini)return "";const u=URL.createObjectURL(r.mini);urls.push(u);return u};
  $("#app").innerHTML=cab("","Collage",`<button class="red" data-a="ajustes" aria-label="Ajustes">${ico("ajustes")}</button>`)+installBannerHTML()+
  `<button class="btn pri gr block" data-a="nuevo">${ico("mas")} Elegir fotos</button><button class="btn plano block" data-a="vacio">Empezar con una plantilla vacía</button>`+
  (LISTA.length?`<div class="tit-l"><h2>Mis collages</h2>${LISTA.length>1?`<button class="btn" data-a="elegir">${ELE?"Cancelar":"Elegir"}</button>`:""}</div><p class="hint">Se guardan solos en este dispositivo.</p><ul class="rejilla${ELE?" eli":""}">${LISTA.map(r=>`<li><button class="obra" data-abre="${esc(r.id)}"${ELE?` aria-pressed="${ELE.has(r.id)}"`:""}><span class="lam">${r.mini?`<img src="${src(r)}" alt="">`:""}</span><b>${esc(titulo(r))}</b><span class="sr">, </span><small>${cuentaF(r.d)} · ${cuando(r.t)}</small></button><button class="red mn"${ELE?" hidden":""} data-menu="${esc(r.id)}" aria-label="Opciones de ${esc(titulo(r))}">${ico("puntos")}</button></li>`).join("")}</ul>${ELE?`<div class="barra-e" role="group" aria-label="Collages elegidos"><b role="status">${ELE.size?cu(ELE.size,"elegido","elegidos"):"Toca los que quieras"}</b><button class="btn pri" data-a="comparte-varios"${ELE.size?"":" disabled"}>Compartir</button><button class="btn danger" data-a="borra-varios"${ELE.size?"":" disabled"}>Borrar</button></div>`:""}`
  :`<div class="muestra" aria-hidden="true"><i></i><i></i><i></i><i></i></div><p class="hint centro">Elige de 1 a ${M.MAXP} fotos. La app te propone la plantilla que menos las recorta y luego la cambias a tu gusto.</p>`)}

/* ---------- Mis collages ---------- */
function hojaMenu(id){const r=LISTA.find(x=>x.id===id);if(!r)return;ME=r;openSheet(esc(titulo(r)),`<div class="campo"><label for="nom">Nombre</label><input id="nom" type="text" maxlength="60" value="${esc(r.d.nombre)}" placeholder="${esc(titulo(r))}" autocomplete="off"></div><p class="hint" id="m-peso">${cuentaF(r.d)}</p>`,`<button class="btn block" data-a="pon-nombre">Guardar el nombre</button><button class="btn pri block" data-a="comparte-ini">${ico("compartir")} Compartir</button><button class="btn block" data-a="modelo">Usar de modelo</button><p class="hint" id="h-mod">Un collage nuevo con esta plantilla, este marco y estos textos, sin las fotos.</p><button class="btn block" data-a="duplica">Duplicar</button><button class="btn danger block" data-a="borra">Borrar</button>`);pesoDe(fotosDe(r.d)).then(n=>{const e=$("#m-peso");if(e&&ME===r&&n)e.textContent=`${cuentaF(r.d)} · ${mb(n)}`})}
let ME=null;
// Compartir desde la portada: se abre el collage sin entrar en el editor y, al cerrar la ventana, se vuelve a la lista
async function comparteIni(){const r=ME;await closeSheet();espera("Abriendo");let ok=false;try{ok=await abre(r.id)}catch(e){}espera("");if(!ok){toast("No se ha podido abrir");return}if(vista!=="inicio"){return}deIni=r.id;hojaCompartir()}
let deIni=null;
async function finIni(){const id=deIni;deIni=null;await cierra();if(vista!=="inicio")return;await inicio();const b=$(`[data-menu="${id}"]`);if(b&&$("#sheet").hidden)b.focus({preventScroll:true})}
// Usar de modelo: la misma plantilla, el mismo marco y los mismos textos, con los huecos vacíos. No se guarda hasta tocar algo
async function usaModelo(){const r=ME;await closeSheet();const x=await lee("collages",r.id).catch(()=>null),d=x&&M.normal(x.d);if(!d){toast("No se ha podido abrir");return}
  d.id=nuevoId();d.t=Date.now();d.nombre="";d.resto=[];M.hojas(d.arbol).forEach(n=>M.pasa(M.hueco(),n));empieza(d);virgen=true;await ir("#c/"+d.id);toast("Toca «Añadir fotos» o el + de cada hueco")}
async function trasMenu(fn){const r=ME;await closeSheet();try{await fn(r)}catch(e){toast("No se ha podido guardar")}await inicio()}

/* ===================== AJUSTES ===================== */
const fila=(a,t,s,c="")=>`<button class="fila ${c}" data-a="${a}"><span><b>${t}</b>${s?` <small>${s}</small>`:""}</span><i aria-hidden="true">›</i></button>`;
function ajustes(foco){document.body.classList.remove("editando");$("#app").innerHTML=cab(`<button class="volver" data-a="volver">${ico("atras")}<span>Inicio</span></button>`,"Ajustes","")+
  `<h2>Apariencia</h2><section class="card">${segP("fs","Tamaño de letra",[["s","Pequeña"],["m","Normal"],["l","Grande"],["xl","Muy grande"]])}${segP("theme","Aspecto",[["auto","Automático"],["light","Claro"],["dark","Oscuro"]])}</section>
  <h2>Ayuda</h2><section class="card filas">${fila("ayuda","Cómo se usa","Lo que se hace con el dedo")}</section>
  <h2>Instalar en el móvil</h2><section class="card filas">${isStandalone()?`<p class="hint">✓ Ya la estás usando como app instalada.</p>`:fila("instalar","Cómo añadirla a la pantalla de inicio","Sin tienda y sin registrarse")}</section>
  <h2>Tus collages</h2><section class="card filas">${fila("copia","Guardar copia",PREF.copiaT?"Última copia: "+cuando(PREF.copiaT):"Los collages, sus fotos y tus tipografías, en un .zip")}${fila("restaurar","Restaurar copia","Añade los que falten, sin borrar nada")}${fila("espacio","Espacio",`<span id="esp">Lo que ocupan</span>`)}${fila("borrar-todo","Borrar todo","Los collages y sus fotos","danger")}</section>
  <h2>Mis tipografías</h2><section class="card filas"><p class="hint">Añade tus archivos .otf o .ttf, o un .zip con varios. Se quedan solo en este dispositivo: la app no las trae ni las envía. Añade solo las que tengas derecho a usar. Van dentro de «Guardar copia».</p>${fila("mias","Añadir tipografías",mias().length?cu(mias().length,"añadida","añadidas"):"Para los textos de tus collages")}${mias().map(k=>`<button class="fila" data-mia="${esc(k)}"><span><b class="mu" style="${famCss(LETRAS[k])}">${esc(LETRAS[k][0])}</b><small>${CAT[LETRAS[k][4]]}</small></span><i aria-hidden="true">›</i></button>`).join("")}</section>
  <h2>Acerca de</h2><section class="card"><div class="about"><img src="icon-192.png" alt="" width="56" height="56"><div><b>Collage</b><br><span class="hint">Creada por Carlos Moreno Otto</span></div></div><p class="hint">© 2026 Carlos Moreno Otto. Todos los derechos reservados. Uso personal gratuito.</p><div class="fila-b"><a class="btn" href="${REPO}/issues" target="_blank" rel="noopener">Contacto y sugerencias</a><button class="btn" data-a="privacidad">Privacidad</button></div></section>
  <h2>Fuentes</h2><section class="card"><p class="hint">Tipos de letra de la app: Bricolage Grotesque, Playfair Display, Caveat, Barlow Condensed, Montserrat, Alex Brush (Pluma), Great Vibes (Gala), Sacramento (Trazo), Mrs Saint Delafield (Firma), Caveat Brush (Brocha) y Mr Dafoe (Rótulo) (SIL Open Font License 1.1) y Special Elite (Apache License 2.0). Las que añadas tú son de sus autores y no forman parte de la app.</p></section>
  <h2>Aviso</h2><section class="card"><p>${AVISO}</p></section>
  <h2>Versión</h2><section class="card filas">${fila("buscar","Buscar actualizaciones",`<span id="upd" role="status">Versión ${VERSION}. Se actualiza sola.</span>`)}${fila("novedades","Ver novedades","")}</section>`;if(foco){const e=$(foco);if(e)e.focus({preventScroll:true})}
  espacio().then(s=>{const e=$("#esp");if(e)e.textContent=s.l.length?`${mb(s.total)} en ${cu(s.l.length,"collage","collages")}`:"Aún no hay collages"}).catch(()=>{})}
const mias=()=>Object.keys(LETRAS).filter(esMia).sort((a,b)=>LETRAS[a][0].localeCompare(LETRAS[b][0],"es"));
let LM=null;
function hojaMia(id){const L=LETRAS[id];if(!L)return;LM=id;openSheet("Tipografía",`<p class="mu-g" style="${famCss(L)}">${esc(L[0])}</p>${L[7]?`<p class="hintbox">No tiene ${L[7].length>1?"estos signos":"este signo"}: ${esc([...L[7]].join(" "))}</p>`:""}<div class="campo"><label for="lm-n">Nombre</label><input id="lm-n" type="text" maxlength="40" value="${esc(L[0])}" autocomplete="off"></div><p class="et">Categoría</p><div class="seg" role="group" aria-label="Categoría">${CATS.map(([k,n])=>`<button data-lcat="${k}" aria-pressed="${L[4]===k}">${n}</button>`).join("")}</div>`,`<button class="btn pri block" data-a="guarda-mia">Guardar</button><button class="btn danger block" data-a="quita-mia">Quitar de este dispositivo</button>`)}
async function guardaMia(){const id=LM,L=LETRAS[id],c=$('[data-lcat][aria-pressed="true"]'),n=bonito($("#lm-n").value);if(!L)return;if(!n){$("#lm-n").focus();toast("Escribe un nombre");return}await closeSheet();
  try{const r=await lee("letras",id);r.nombre=L[0]=n;r.cat=L[4]=c?c.dataset.lcat:L[4];await pon("letras",r)}catch(e){toast("No se ha podido guardar")}ajustes(`[data-mia="${id}"]`)}
/* ---------- Espacio ---------- */
// Una foto que está en varios collages cuenta en cada uno, pero una sola vez en el total
async function espacio(){const l=((await todo("collages"))||[]).map(r=>({...r,d:M.normal(r.d)})).filter(r=>r.d),ids=[];LISTA=l.slice().sort((a,b)=>b.t-a.t);for(const r of l){r.n=await pesoDe(fotosDe(r.d));ids.push(...fotosDe(r.d))}
  let le=0;for(const r of (await todo("letras"))||[])le+=r.datos.byteLength||0;return {l:l.sort((a,b)=>b.n-a.n),total:await pesoDe(ids),letras:le}}
async function hojaEspacio(){espera("Midiendo");let s,li=null;try{s=await espacio();li=await libre()}catch(e){toast("No se ha podido medir");return}finally{espera("")}
  openSheet("Espacio",`<p>Tus collages ocupan <b>${mb(s.total)}</b>${s.letras?` y tus tipografías, <b>${mb(s.letras)}</b>`:""}.</p>${li!=null&&li<POCO?`<p class="hintbox"><b>Queda poco sitio:</b> ${mb(Math.max(0,li))}. Borra los collages que ya no uses.</p>`:""}
    ${s.l.length?`<ul class="pesos">${s.l.map(r=>`<li><span>${esc(titulo(r))}<small>${cuentaF(r.d)} · ${cuando(r.t)}</small></span><b>${mb(r.n)}</b></li>`).join("")}</ul><p class="hint">Para borrar uno, ve a Mis collages y toca sus tres puntos. Las fotos repetidas se guardan una sola vez.</p>`:""}`)}

/* ---------- Copia ---------- */
const de64=s=>{const m=/^data:(image\/(?:jpeg|png));base64,(.*)$/.exec(s);if(!m)throw 0;const b=atob(m[2]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new Blob([u],{type:m[1]})};
const extL=b=>{const n=b.byteLength>4?new DataView(b).getUint32(0):0;return n===0x4f54544f?"otf":n===0x774f4632?"woff2":n===0x774f4646?"woff":"ttf"};
// La copia es un .zip: la lista de collages, las fotos en JPG y las tipografías. Se arma foto a foto, sin juntarlas en memoria
async function hacerCopia(){const l=((await todo("collages"))||[]).map(r=>M.normal(r.d)).filter(Boolean),le=(await todo("letras").catch(()=>[]))||[];if(!l.length&&!le.length){toast("Aún no hay collages que guardar");return}
  espera("Preparando la copia");try{const z=hazZip(),fotos=[],letras=[],ids=[...new Set(l.flatMap(fotosDe))];let i=0;
    for(const id of ids){espera(`Copiando la foto ${++i} de ${ids.length}`);const f=await lee("fotos",id);if(!f)continue;await z.pon(`fotos/${id}.jpg`,f.grande);fotos.push({id,t:f.t,w:f.w,h:f.h,fe:f.fe||""})}
    for(const r of le){const archivo=`letras/${r.id.slice(2)}.${extL(r.datos)}`;await z.pon(archivo,new Blob([r.datos]));letras.push({id:r.id,nombre:r.nombre,cat:r.cat,faltan:r.faltan||"",archivo})}
    await z.pon("collages.json",new Blob([JSON.stringify({app:"collage",version:2,t:Date.now(),collages:l,fotos,letras,estilos:PREF.estilos})]));
    const f=new File([z.cierra()],`copia-collage-${new Date().toISOString().slice(0,10)}.zip`,{type:"application/zip"});espera("");
    openSheet("Copia lista",`<p>${[l.length?cu(l.length,"collage","collages"):"",letras.length?cu(letras.length,"tipografía","tipografías"):""].filter(Boolean).join(" y ")} · ${mb(f.size)}. Guárdala en Archivos o en la nube.</p><p class="hint">Es un .zip: si lo abres en el ordenador, dentro están tus fotos en JPG.</p>`,`<button class="btn pri block" data-a="envia-copia">Guardar el archivo</button>`);COPIA=f}catch(e){espera("");toast("No se ha podido hacer la copia")}}
let COPIA=null;
async function enviaCopia(){const f=COPIA;if(!f)return;if((IS_IOS||IS_ANDROID)&&puedeCompartir(f))try{await navigator.share({files:[f]})}catch(e){if(e.name==="AbortError")return;baja(f,f.name)}else baja(f,f.name);PREF.copiaT=Date.now();guardaPref();await closeSheet();if(vista==="ajustes")ajustes('[data-a="copia"]')}
// Restaurar: del .zip se lee cada foto por separado. Las copias .json de antes de la 2.0 siguen valiendo
async function leeCopia(f){let o=null,foto=null,letra=null;
  try{const c=new DataView(await f.slice(0,4).arrayBuffer());if(c.byteLength===4&&c.getUint32(0)===0x504b0304){const l=await indiceZip(f),j=l.find(x=>/(^|\/)collages\.json$/.test(x.nombre)),pre=j.nombre.slice(0,-13),de=new Map(l.map(x=>[x.nombre,x]));o=JSON.parse(new TextDecoder().decode(await j.abre(5e7)));
      foto=async id=>{const x=de.get(`${pre}fotos/${id}.jpg`);return x?new Blob([await x.abre(4e7)],{type:"image/jpeg"}):null};letra=async n=>{const x=de.get(pre+n);return x?x.abre(TOPE_L):null}}
    else{o=JSON.parse(await f.text());const fs=new Map(o.fotos.filter(x=>x&&typeof x.id==="string").map(x=>[x.id,x]));foto=async id=>fs.has(id)?de64(fs.get(id).grande):null}}catch(e){o=null}
  if(!o||o.app!=="collage"||!Array.isArray(o.collages)||!Array.isArray(o.fotos)){toast("Ese archivo no es una copia de Collage");return}
  espera("Restaurando la copia");let n=0,ya=0,nl=0,faltan=0;const buena=s=>typeof s==="string"&&/^[\w-]{8,40}$/.test(s);
  try{const hay=new Map(((await todo("collages"))||[]).map(r=>[r.id,r])),da=new Map(o.fotos.filter(x=>x&&buena(x.id)).map(x=>[x.id,x]));
    for(const q of o.collages){const d=M.normal(q);if(!d||!buena(d.id))continue;const e=hay.get(d.id);if(e&&e.t===d.t){ya++;continue}if(e){d.id=nuevoId();d.nombre=(d.nombre||"Collage")+" (copia)"}
      espera(`Restaurando ${n+1} de ${o.collages.length}`);
      for(const id of new Set(fotosDe(d))){if(await lee("fotos",id))continue;let g=null,im;try{g=da.has(id)&&await foto(id);im=g&&await abreImg(g)}catch(e){g=null}if(!g){faltan++;continue}const c=reduce(im,im.naturalWidth,im.naturalHeight,1100),fe=da.get(id).fe;
        await pon("fotos",{id,t:Date.now(),w:im.naturalWidth,h:im.naturalHeight,fe:/^\d{4}-(0[1-9]|1[0-2])$/.test(fe)?fe:"",grande:g,chica:await aBlob(c,"image/jpeg",.86)});PESO.delete(id)}
      await cargaFotos(fotosDe(d));await pon("collages",await registro(d));FO.clear();n++}
    if(letra&&Array.isArray(o.letras)){const hl=new Set((await bd("letras","readonly",s=>s.getAllKeys()))||[]);for(const x of o.letras){if(!x||!/^u:[a-z0-9-]{1,40}$/.test(x.id)||hl.has(x.id)||hl.size>=MAX_L)continue;
      try{const datos=await letra(String(x.archivo));if(!datos)continue;const r={id:x.id,nombre:String(x.nombre||"").slice(0,40)||"Tipografía",cat:CAT[x.cat]?x.cat:"manuscrita",t:Date.now(),faltan:String(x.faltan||"").slice(0,200),datos};await activa(r);await pon("letras",r);hl.add(x.id);nl++}catch(e){}}}
    if(Array.isArray(o.estilos)){const v=new Set(PREF.estilos.map(e=>e.id));PREF.estilos=[...PREF.estilos,...o.estilos.map(limpiaEstilo).filter(e=>e&&!v.has(e.id))].slice(0,MAX_E);guardaPref()}
    espera("");toast([n?cu(n,"collage restaurado","collages restaurados"):"",nl?cu(nl,"tipografía restaurada","tipografías restauradas"):"",faltan?faltan===1?"Una foto no venía en la copia":`${faltan} fotos no venían en la copia`:""].filter(Boolean).join(". ")||(ya?"Ya tenías todo lo de la copia":"La copia no tenía collages"));if(vista==="ajustes"&&$("#sheet").hidden)ajustes()}
  catch(e){espera("");FO.clear();toast(n?`Solo se han podido restaurar ${n}`:"No se ha podido restaurar la copia")}}

/* ===================== HOJAS Y «ATRÁS» ===================== */
let hojaEnHist=false,cerrando=null,vuelve=null,PQ=null,hojaT=0;
addEventListener("popstate",()=>{if(cerrando){const r=cerrando;cerrando=null;r();return}if(!$("#sheet").hidden){hojaEnHist=false;quitaHoja();return}ruta()});
function openSheet(tit,cuerpo,pie){if(cerrando){const r=cerrando;cerrando=()=>{r();openSheet(tit,cuerpo,pie)};return}const s=$("#sheet");if(s.hidden)vuelve=document.activeElement;if(!hojaEnHist){history.pushState({hoja:1},"",location.hash||"#");hojaEnHist=true}
  s.innerHTML=`<div class="sheet-bg" data-cierra><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sh-t"><button class="red xbtn" data-cierra aria-label="Cerrar">✕</button><h2 id="sh-t">${tit}</h2>${cuerpo}<div class="pila">${pie??`<button class="btn pri block" data-cierra>Entendido</button>`}</div></div></div>`;
  s.hidden=false;hojaT=Date.now();document.body.classList.add("con-hoja");$("#app").inert=true;s.querySelector(".xbtn").focus()}
function quitaHoja(){const s=$("#sheet");s.hidden=true;s.innerHTML="";PQ=HT=SAL=null;turno++;document.body.classList.remove("con-hoja");$("#app").inert=false;if(vuelve&&document.contains(vuelve))vuelve.focus({preventScroll:true});if(deIni)finIni()}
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
