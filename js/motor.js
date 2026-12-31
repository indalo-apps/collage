/* Collage · motor: plantillas, medidas y encuadre, sin tocar la página. © 2026 Carlos Moreno Otto. Todos los derechos reservados. */
// Un collage es un árbol: {d:"c"|"f", p:[pesos], h:[hijos]} reparte en columnas («c») o en filas («f»), y las hojas son los huecos:
// {f:id de la foto o null, x, y: punto de la foto (0 a 1) que cae en el centro del hueco, z: ampliación (1 = llena justo), r: cuartos de vuelta, m: espejo, e: foto entera, l: luz y c: contraste (de -1 a 1), g: en blanco y negro}
(function(raiz,fab){if(typeof module==="object"&&module.exports)module.exports=fab();else raiz.MOTOR=fab()})(this,function(){
"use strict";
const hueco=()=>({f:null,x:.5,y:.5,z:1,r:0,m:false,e:false,l:0,c:0,g:false});
const nodo=d=>(...a)=>{const p=Array.isArray(a[0])?a.shift():a.map(()=>1);return {d,p,h:a.map(x=>x===0?hueco():x)}};
const c=nodo("c"),f=nodo("f"),C=n=>c(...Array(n).fill(0)),F=n=>f(...Array(n).fill(0));
// Plantillas por número de fotos
const PLANTILLAS={
 1:[()=>hueco()],
 2:[()=>C(2),()=>F(2),()=>c([2,1],0,0),()=>f([2,1],0,0),()=>c([1,2],0,0),()=>f([1,2],0,0)],
 3:[()=>c(0,F(2)),()=>f(0,C(2)),()=>C(3),()=>F(3),()=>c(F(2),0),()=>f(C(2),0),()=>c([2,1],0,F(2)),()=>f([2,1],0,C(2)),()=>c([1,2,1],0,0,0),()=>f([1,2,1],0,0,0)],
 4:[()=>f(C(2),C(2)),()=>f([2,1],0,C(3)),()=>c([2,1],0,F(3)),()=>f([1,2],C(3),0),()=>c([1,2],F(3),0),()=>f(c([2,1],0,0),c([1,2],0,0)),()=>c(f([2,1],0,0),f([1,2],0,0)),()=>f(0,C(2),0),()=>c(0,F(2),0),()=>C(4),()=>F(4)],
 5:[()=>f(C(2),C(3)),()=>f(C(3),C(2)),()=>c(F(2),F(3)),()=>c(F(3),F(2)),()=>c(0,f(C(2),C(2))),()=>f(0,f(C(2),C(2))),()=>c(F(2),0,F(2)),()=>f(C(2),0,C(2)),()=>f([3,1],0,C(4)),()=>c([3,1],0,F(4))],
 6:[()=>f(C(3),C(3)),()=>f(C(2),C(2),C(2)),()=>f([2,1],c([2,1],0,F(2)),C(3)),()=>f([1,2],C(3),c([1,2],F(2),0)),()=>f(c([1,2],0,0),c([2,1],0,0),c([1,2],0,0)),()=>c(f([1,2],0,0),f([2,1],0,0),f([1,2],0,0)),()=>f([2,1],C(2),C(4)),()=>c([2,1],F(2),F(4))],
 7:[()=>f(C(2),C(3),C(2)),()=>c(F(2),F(3),F(2)),()=>f(C(3),0,C(3)),()=>c(F(3),0,F(3)),()=>f([4,3],C(3),C(4)),()=>f([2,1],0,f(C(3),C(3)))],
 8:[()=>f(C(2),C(2),C(2),C(2)),()=>f(C(4),C(4)),()=>f(C(3),C(2),C(3)),()=>c(F(3),F(2),F(3)),()=>f([1,2,1],C(3),C(2),C(3)),()=>f([3,1,1],C(2),C(3),C(3))],
 9:[()=>f(C(3),C(3),C(3)),()=>f(C(4),0,C(4)),()=>c(F(4),0,F(4)),()=>f([4,3,2],C(2),C(3),C(4)),()=>f([1,2,1],C(4),0,C(4))],
 10:[()=>f(C(3),C(4),C(3)),()=>c(F(3),F(4),F(3)),()=>f(C(2),C(3),C(2),C(3)),()=>f(C(5),C(5)),()=>f(C(2),C(2),C(2),C(2),C(2))],
 11:[()=>f(C(4),C(3),C(4)),()=>c(F(4),F(3),F(4)),()=>f(C(3),C(2),C(3),C(3)),()=>f([2,1,1],C(3),C(4),C(4))],
 12:[()=>f(C(3),C(3),C(3),C(3)),()=>f(C(4),C(4),C(4)),()=>f([2,1,1],C(2),C(5),C(5)),()=>f(C(6),C(6))]};
const MAXP=12,MAXH=16;
const FORMATOS={"1:1":1,"4:5":4/5,"3:4":3/4,"9:16":9/16,"2:3":2/3,"4:3":4/3,"3:2":3/2,"16:9":16/9};
const hojas=n=>n.h?n.h.flatMap(hojas):[n];
const esq=n=>n.h?n.d+"["+n.p.map(x=>+x.toFixed(4)).join()+"]("+n.h.map(esq).join()+")":"0";
const lim=(v,a,b)=>Math.min(b,Math.max(a,v));
// Zona de las fotos: la hoja menos el borde y la banda para el texto
function zona(K,W,H){const b=Math.min(W,H),o=K.ext*b,v=K.banda?.16*b:0;return {x:o,y:o+(K.banda==="arriba"?v:0),w:W-2*o,h:H-2*o-v}}
function bandaRect(K,W,H){if(!K.banda)return null;const z=zona(K,W,H);return K.banda==="arriba"?{x:0,y:0,w:W,h:z.y}:{x:0,y:z.y+z.h,w:W,h:H-z.y-z.h}}
// Rectángulo de cada hueco y de cada divisor
function medidas(K,W,H){const g=K.int*Math.min(W,H),hs=[],ds=[];
 (function va(n,x,y,w,h){if(!n.h){hs.push({n,x,y,w,h});return}
  const e=n.d==="c",L=e?w:h,util=Math.max(1,L-g*(n.h.length-1)),S=n.p.reduce((a,b)=>a+b,0);let q=e?x:y;
  n.h.forEach((k,i)=>{const t=util*n.p[i]/S;e?va(k,q,y,t,h):va(k,x,q,w,t);q+=t;
   if(i<n.h.length-1){ds.push({n,i,d:n.d,pos:q+g/2,x:e?q:x,y:e?y:q,w:e?g:w,h:e?h:g,util,S});q+=g}})
 })(K.arbol,...(z=>[z.x,z.y,z.w,z.h])(zona(K,W,H)));
 return {hs,ds}}
// Mueve un divisor «dt» píxeles sin dejar ningún hueco por debajo del mínimo; si queda cerca de un imán, se pega a él
function mueveDiv(dv,p0,dt,min,imanes,tol){const n=dv.n,i=dv.i,k=dv.S/dv.util,a=p0[i],b=p0[i+1],m=Math.min(min*k,a/2+b/2);let q=dt;
 if(imanes)for(const t of imanes)if(Math.abs(dv.pos0+dt-t)<tol){q=t-dv.pos0;break}
 const na=lim(a+q*k,m,a+b-m);n.p[i]=na;n.p[i+1]=a+b-na;return Math.abs(q-dt)>1e-9||q!==dt}
// Proporción de la imagen: la del formato o, en «Sin recortar» («libre»), la que piden las fotos
const propK=K=>K.fmt==="libre"?K.prop:FORMATOS[K.fmt];
// Dónde cae un texto de w × h: si está alineado (ah, av), se calcula con las fotos o la banda, y así sigue en su sitio aunque cambien el texto, el borde o el formato
function sitioTexto(K,t,W,H,w,h){const B=Math.min(W,H),z=zona(K,W,H),b=bandaRect(K,W,H),av=t.av==="banda"&&!b?"abajo":t.av,mg=.03*B,l=Math.max(z.x+(av==="banda"?0:mg),mg),r=W-l;
 const x=t.ah==="left"?l:t.ah==="right"?r-w:t.ah?W/2-w/2:t.x*W-w/2,y=av==="arriba"?z.y+mg:av==="abajo"?z.y+z.h-mg-h:av==="medio"?z.y+z.h/2-h/2:av?b.y+b.h/2-h/2:t.y*H-h/2;return {x,y,l,r}}
// «Sin recortar»: reparte el árbol y da la proporción de la imagen para que cada foto quepa entera, a la misma altura (columnas) o al mismo ancho (filas).
// En cada rama, ancho = A·alto + B. El borde y la separación dependen del lado menor, así que se afina en varias vueltas
function sinRecorte(K,arbol,prop){const l=hojas(arbol).map(prop),hay=l.filter(Boolean),media=hay.length?Math.exp(hay.reduce((a,b)=>a+Math.log(b),0)/hay.length):1;let W=1000,H=1000;
 const ley=(n,g)=>{if(!n.h)return n.q=[prop(n)||media,0];const q=n.h.map(k=>ley(k,g)),G=g*(n.h.length-1);
  if(n.d==="c")return n.q=[q.reduce((a,b)=>a+b[0],0),q.reduce((a,b)=>a+b[1],G)];const S=q.reduce((a,b)=>a+1/b[0],0);return n.q=[1/S,(q.reduce((a,b)=>a+b[1]/b[0],0)-G)/S]};
 const pon=(n,w,h)=>{if(!n.h)return;n.p=n.h.map(k=>Math.max(1,n.d==="c"?k.q[0]*h+k.q[1]:(w-k.q[1])/k.q[0]));n.h.forEach((k,i)=>n.d==="c"?pon(k,n.p[i],h):pon(k,w,n.p[i]))};
 for(let i=0;i<60;i++){const b=Math.min(W,H),o=2*K.ext*b,v=K.banda?.16*b:0,[A,B]=ley(arbol,K.int*b),h=H-o-v;W=lim(A*h+B+o,H/3,H*3)}
 const z=zona(K,W,H);pon(arbol,z.w,z.h);const limpia=n=>{delete n.q;if(n.h)n.h.forEach(limpia)};limpia(arbol);return W/H}
// Lado de la foto ya girada
const lados=(n,F)=>n.r%2?[F.h,F.w]:[F.w,F.h];
function encuadre(n,F,w,h){const [pw,ph]=lados(n,F),llena=Math.max(w/pw,h/ph),s=n.e?Math.min(w/pw,h/ph):llena*n.z,a=pw*s,b=ph*s;
 const eje=(v,t,L)=>L>=t-1e-9?.5:lim(v,L/2/t,1-L/2/t);return {s,a,b,x:eje(n.x,a,w),y:eje(n.y,b,h)}}
function ajusta(n,F,w,h){const e=encuadre(n,F,w,h);n.x=e.x;n.y=e.y}
function desplaza(n,F,w,h,dx,dy){const e=encuadre(n,F,w,h);n.x=e.x-dx/e.a;n.y=e.y-dy/e.b;ajusta(n,F,w,h)}
// Amplía dejando quieto el punto (px,py), medido desde el centro del hueco
function amplia(n,F,w,h,z,px,py){const e=encuadre(n,F,w,h),fx=e.x+(px||0)/e.a,fy=e.y+(py||0)/e.b;n.e=false;n.z=lim(z,1,6);const g=encuadre(n,F,w,h);n.x=fx-(px||0)/g.a;n.y=fy-(py||0)/g.b;ajusta(n,F,w,h)}
function gira(n){n.r=(n.r+1)%4;[n.x,n.y]=[1-n.y,n.x]}
function espejo(n){n.r=(4-n.r)%4;n.m=!n.m;n.x=1-n.x}
// Parte de la foto que se pierde al llenar un hueco (0 = nada)
const pierde=(ap,ah)=>1-Math.min(ap/ah,ah/ap);
const pasa=(a,b)=>{const {f,x,y,z,r,m,e,l=0,c=0,g=false}=a;Object.assign(b,{f,x,y,z,r,m,e,l,c,g})};
function costes(K,arbol,W,H){return medidas({...K,arbol},W,H).hs.map(q=>q.w/q.h)}
// Plantillas de n fotos, de menos a más recorte, con las fotos en su orden. props: proporción de cada foto
function ordena(K,n,props,W,H){return PLANTILLAS[n].map((p,i)=>{const a=p(),q=costes(K,a,W,H);let s=0,k=0,peor=0;q.forEach((r,j)=>{if(props[j]){const t=pierde(props[j],r);s+=t;peor=Math.max(peor,t);k++}});return {i,arbol:a,id:n+"."+i,coste:k?s/k+peor*.15:0}}).sort((a,b)=>a.coste-b.coste||a.i-b.i)}
// Reparte las fotos entre los huecos para recortar lo menos posible (intercambios de dos en dos hasta que no mejora)
function reparte(K,W,H,prop){const q=medidas(K,W,H).hs,o=q.map(x=>({...x.n})),ar=q.map(x=>x.w/x.h);let hay=true,v=0;
 const p=(k,j)=>o[k].f&&prop(o[k])?pierde(prop(o[k]),ar[j]):0;
 while(hay&&v++<50){hay=false;for(let i=0;i<o.length;i++)for(let j=i+1;j<o.length;j++)if(p(j,i)+p(i,j)<p(i,i)+p(j,j)-1e-6){[o[i],o[j]]=[o[j],o[i]];hay=true}}
 let n=0;q.forEach((x,i)=>{if(x.n.f!==o[i].f)n++;pasa(o[i],x.n)});return n}
// Baraja las fotos entre los huecos que tienen foto. De varios repartos al azar se queda con el que menos recorta de los que no se han visto aún («vistos»)
function baraja(K,W,H,prop,vistos=[],azar=Math.random){const q=medidas(K,W,H).hs.filter(x=>x.n.f),o=q.map(x=>({...x.n})),ar=q.map(x=>x.w/x.h),clave=l=>l.map(n=>n.f).join(),ya=clave(o);let mejor=null;
 for(let v=0;v<24;v++){const l=o.slice();for(let i=l.length-1;i>0;i--){const j=Math.floor(azar()*(i+1));[l[i],l[j]]=[l[j],l[i]]}const k=clave(l);if(k===ya)continue;
  const c=l.reduce((a,n,i)=>a+(prop(n)?pierde(prop(n),ar[i]):0),0)+(vistos.includes(k)?1e3:0);if(!mejor||c<mejor.c)mejor={l,c,k}}
 if(!mejor)return null;q.forEach((x,i)=>pasa(mejor.l[i],x.n));return mejor.k}
// Cambia de plantilla: las fotos pasan en orden; las que no caben esperan en «resto»
function ponArbol(K,arbol){const l=[...hojas(K.arbol).filter(n=>n.f),...(K.resto||[])].map(n=>({...n})),q=hojas(arbol);q.forEach((n,i)=>{if(l[i])pasa(l[i],n)});K.arbol=arbol;K.resto=l.slice(q.length)}
function padre(a,n){if(!a.h)return null;const i=a.h.indexOf(n);if(i>=0)return {n:a,i};for(const k of a.h){const r=padre(k,n);if(r)return r}return null}
function divide(K,n,d){if(hojas(K.arbol).length>=MAXH)return null;const nu=hueco(),p=padre(K.arbol,n);
 if(p&&p.n.d===d){const t=p.n.p[p.i]/2;p.n.p.splice(p.i,1,t,t);p.n.h.splice(p.i+1,0,nu)}
 else{const x={d,p:[1,1],h:[n,nu]};if(p)p.n.h[p.i]=x;else K.arbol=x}
 K.pl=null;const r=(K.resto||[]).shift();if(r)pasa(r,nu);return nu}
function quita(K,n){const p=padre(K.arbol,n);if(!p)return false;p.n.h.splice(p.i,1);p.n.p.splice(p.i,1);
 if(p.n.h.length===1){const u=p.n.h[0],a=padre(K.arbol,p.n);if(!a)K.arbol=u;else if(u.h&&u.d===a.n.d){const S=u.p.reduce((x,y)=>x+y,0),w=a.n.p[a.i];a.n.h.splice(a.i,1,...u.h);a.n.p.splice(a.i,1,...u.p.map(x=>x*w/S))}else a.n.h[a.i]=u}
 K.pl=null;return true}
function iguala(n){if(n.h){n.p=n.p.map(()=>1);n.h.forEach(iguala)}}
// Agranda o encoge un hueco a lo ancho («c») o a lo alto («f»): cambia el reparto más cercano en ese sentido
function talla(K,n,d,k){let x=n,p;while((p=padre(K.arbol,x))&&p.n.d!==d)x=p.n;if(!p)return false;
 const S=p.n.p.reduce((a,b)=>a+b,0),v=p.n.p[p.i],m=S*.08,nv=lim(v+S*k,m,S-m*(p.n.p.length-1)),o=S-v;if(Math.abs(nv-v)<1e-6)return false;
 const nu=p.n.p.map((q,i)=>i===p.i?nv:q*(S-nv)/o);if(nu.some(q=>q<m*.99))return false;p.n.p=nu;return true}
// Deja un collage guardado en condiciones, o devuelve null
function normal(o){try{let n=0;const N=(v,a,b,d)=>{v=Number(v);return Number.isFinite(v)?lim(v,a,b):d},col=(v,d)=>/^#[0-9a-f]{6}$/i.test(v)?v:d;
 const H=a=>({f:typeof a.f==="string"?a.f:null,x:N(a.x,0,1,.5),y:N(a.y,0,1,.5),z:N(a.z,1,6,1),r:Math.round(N(a.r,0,3,0)),m:a.m===true,e:a.e===true,l:N(a.l,-1,1,0),c:N(a.c,-1,1,0),g:a.g===true});
 const A=(a,k)=>{if(k>20||!a||typeof a!=="object")throw 0;if(!Array.isArray(a.h)){if(++n>MAXH)throw 0;return H(a)}
  if(a.h.length<2||!Array.isArray(a.p)||a.p.length!==a.h.length||!["c","f"].includes(a.d)||a.p.some(p=>!(p>0&&p<1e6)))throw 0;return {d:a.d,p:a.p.slice(),h:a.h.map(x=>A(x,k+1))}};
 return {id:String(o.id),t:N(o.t,0,9e15,0),nombre:String(o.nombre||"").slice(0,60),fmt:FORMATOS[o.fmt]||o.fmt==="libre"?o.fmt:"1:1",prop:N(o.prop,1/3,3,1),aj:o.aj===true,fijos:o.fijos===true,arbol:A(o.arbol,0),pl:typeof o.pl==="string"?o.pl:null,
  resto:(Array.isArray(o.resto)?o.resto:[]).filter(a=>a&&typeof a.f==="string").slice(0,40).map(H),ext:N(o.ext,0,.15,.03),int:N(o.int,0,.1,.02),radio:N(o.radio,0,1,0),color:col(o.color,"#ffffff"),banda:["arriba","abajo"].includes(o.banda)?o.banda:"",
  textos:(Array.isArray(o.textos)?o.textos:[]).slice(0,20).map(t=>({id:String(t.id),txt:String(t.txt||"").slice(0,300),x:N(t.x,0,1,.5),y:N(t.y,0,1,.5),tam:N(t.tam,.02,.4,.08),fuente:String(t.fuente||"titulo"),color:col(t.color,"#ffffff"),fondo:col(t.fondo,""),al:["left","center","right"].includes(t.al)?t.al:"center",ah:["left","center","right"].includes(t.ah)?t.ah:"",av:["arriba","medio","abajo","banda"].includes(t.av)?t.av:"",forma:["redonda","marco","filetes"].includes(t.forma)?t.forma:"",may:t.may===true,som:t.som===true,cont:t.cont===true,hue:t.hue===true,esp:N(t.esp,0,.3,0),gi:N(t.gi,-180,180,0)}))}}catch(e){return null}}
return {sitioTexto,propK,sinRecorte,hueco,PLANTILLAS,FORMATOS,MAXP,MAXH,hojas,esq,lim,zona,bandaRect,medidas,mueveDiv,encuadre,ajusta,desplaza,amplia,gira,espejo,pierde,ordena,reparte,baraja,ponArbol,padre,divide,quita,iguala,talla,normal,pasa}});
