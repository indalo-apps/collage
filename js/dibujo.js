/* Collage · pintar el collage y la imagen final. © 2026 Carlos Moreno Otto. Todos los derechos reservados. */
"use strict";
/* ===================== DIBUJO ===================== */
// Las mismas funciones pintan la pantalla, la miniatura y la imagen final
function caja(x,a,b,w,h,r){r=Math.min(r,w/2,h/2);x.beginPath();if(r<=0){x.rect(a,b,w,h);return}if(x.roundRect){x.roundRect(a,b,w,h,r);return}x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
const radioDe=(K,W,H)=>K.radio**1.5*.5*Math.min(W,H);
// Luz, contraste y blanco y negro, punto a punto: Safari no aplica los filtros del lienzo, y así sale igual en todos los móviles.
// La luz no quema ni cierra (el blanco y el negro se quedan donde están); el contraste es una curva suave
const hayTono=n=>!!(n.l||n.c||n.g),TV=new Uint8ClampedArray(256);
function curva(l,c){const s=v=>v*v*(3-2*v);for(let i=0;i<256;i++){let v=(i/255)**(2**(-l*1.1));v=c>0?v+(s(s(v))-v)*c*.8:.5+(v-.5)*(1+c*.6);TV[i]=v*255}return TV}
function conTono(n,img){const w=img.naturalWidth||img.width,h=img.naturalHeight||img.height,c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d",{willReadFrequently:true});x.drawImage(img,0,0);const I=x.getImageData(0,0,w,h),d=I.data,t=curva(n.l||0,n.c||0);
  if(n.g)for(let i=0;i<d.length;i+=4)d[i]=d[i+1]=d[i+2]=t[d[i]*.299+d[i+1]*.587+d[i+2]*.114+.5|0];else for(let i=0;i<d.length;i+=4){d[i]=t[d[i]];d[i+1]=t[d[i+1]];d[i+2]=t[d[i+2]]}
  x.putImageData(I,0,0);return c}
// Para la pantalla se guardan los dos últimos de cada foto (puede estar en dos huecos)
// «Ver antes» enseña las fotos sin ajustes, solo en la pantalla: nunca en la miniatura ni en la imagen final
let antes=false,sinTonos=false;
function tono(F,n,img){if(sinTonos||!hayTono(n))return img;if(img!==F.img)return conTono(n,img);const k=[n.l,n.c,n.g].join();F.tonos=F.tonos||[];let t=F.tonos.find(t=>t.k===k);if(!t){t={k,c:conTono(n,img)};F.tonos.unshift(t);for(const v of F.tonos.splice(2))v.c.width=v.c.height=0}return t.c}
function pintaFoto(x,q,F,img,r){img=tono(F,q.n,img);const e=M.encuadre(q.n,F,q.w,q.h),im=q.n.r%2?[e.b,e.a]:[e.a,e.b];x.save();caja(x,q.x,q.y,q.w,q.h,r);x.clip();
  x.translate(q.x+q.w/2+(.5-e.x)*e.a,q.y+q.h/2+(.5-e.y)*e.b);x.rotate(q.n.r*Math.PI/2);if(q.n.m)x.scale(-1,1);x.drawImage(img,-im[0]/2,-im[1]/2,im[0],im[1]);x.restore()}
const lum=c=>{const v=[1,3,5].map(i=>parseInt(c.substr(i,2),16)/255).map(u=>u<=.04045?u/12.92:((u+.055)/1.055)**2.4);return .2126*v[0]+.7152*v[1]+.0722*v[2]};
const contra=c=>lum(c)>.4?"#000000":"#ffffff";
const mide=document.createElement("canvas").getContext("2d");
// Las letras separadas se miden y se pintan una a una: no todos los navegadores saben separarlas.
// Una bandera o una familia son varios signos que se ven como uno, y no se separan
const PARTE=window.Intl&&Intl.Segmenter?new Intl.Segmenter("es",{granularity:"grapheme"}):null,signos=l=>PARTE?Array.from(PARTE.segment(l),s=>s.segment):[...l];
const anchoT=(x,l,e)=>e?signos(l).reduce((a,c)=>a+x.measureText(c).width+e,-e):x.measureText(l).width;
function trazaT(x,l,a,b,e,fn){if(!e){x[fn](l,a,b);return}for(const c of signos(l)){x[fn](c,a,b);a+=x.measureText(c).width+e}}
function textoCaja(t,W,H,k=K){const B=Math.min(W,H),L=LETRAS[t.fuente]||LETRAS.titulo,px=t.tam*B*(L[8]||1),x=mide,e=(t.esp||0)*px,caja=!!t.forma,m=caja?px*(t.forma==="filetes"&&!t.fondo?.1:.5):t.fondo?px*.28:0,v=caja?px*(t.forma==="redonda"?.12:.24):0,max=W*.94-2*m;x.font=`${L[2]} ${px}px ${L[1]},sans-serif`;const ls=[];
  for(const li of (t.may?t.txt.toLocaleUpperCase("es"):t.txt).split("\n")){let a="";for(const p of li.split(" ")){const b=a?a+" "+p:p;if(a&&anchoT(x,b,e)>max){ls.push(a);a=p}else a=b}ls.push(a)}
  const an=ls.map(l=>anchoT(x,l,e)),al=px*L[3]*(t.fondo&&!caja?1.28:1.08),w=Math.max(px*.5,...an)+2*m,h=al*ls.length+2*v;
  // Un texto girado se alinea por lo que ocupa ya girado (bx, by, bw, bh); x e y son los de su caja antes de girarla sobre su centro
  const g=(t.gi||0)*Math.PI/180,co=Math.abs(Math.cos(g)),se=Math.abs(Math.sin(g)),bw=g?w*co+h*se:w,bh=g?w*se+h*co:h,p=M.sitioTexto(k,t,W,H,bw,bh);
  return {px,ls,an,al,m,v,e,w,h,L,g,bw,bh,bx:p.x,by:p.y,x:p.x+(bw-w)/2,y:p.y+(bh-h)/2,font:x.font}}
// Suelta un texto alineado sin moverlo de donde está
function desalinea(t){const q=textoCaja(t,W,H);t.x=M.lim((q.x+q.w/2)/W,.02,.98);t.y=M.lim((q.y+q.h/2)/H,.02,.98);t.ah=t.av=""}
function pintaTexto(x,t,W,H,k){const q=textoCaja(t,W,H,k),p=q.px,gr=Math.max(p*.05,.5);x.save();if(q.g){x.translate(q.x+q.w/2,q.y+q.h/2);x.rotate(q.g);x.translate(-q.x-q.w/2,-q.y-q.h/2)}x.font=q.font;x.textBaseline="alphabetic";x.textAlign="left";x.lineJoin="round";
  // Las letras de cada persona se centran por lo que de verdad ocupan sus rasgos: muchas caligráficas declaran una altura que no es la suya
  const m=x.measureText("Hx"),as=q.L[5]?q.L[5]*p:m.fontBoundingBoxAscent||p*.9,de=q.L[5]?q.L[6]*p:m.fontBoundingBoxDescent||p*.25;
  const px=i=>q.x+q.m+(t.al==="left"?0:t.al==="right"?q.w-2*q.m-q.an[i]:(q.w-2*q.m-q.an[i])/2),py=i=>q.y+q.v+i*q.al+(q.al-as-de)/2+as;
  // La sombra se mide en puntos de la imagen, sin contar la escala del lienzo
  const mt=x.getTransform(),ex=Math.hypot(mt.a,mt.b),som=si=>{x.shadowColor=si?t.fondo||contra(t.color)==="#000000"?"rgba(0,0,0,.6)":"rgba(255,255,255,.7)":"transparent";x.shadowBlur=si?p*.2*ex:0;x.shadowOffsetY=si?p*.04*ex:0};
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
function muestras(){const t=textoSel();if(!t)return;const b=enBanda(t),w=82,h=40;$$("canvas[data-mu]").forEach(c=>{const [n,e]=estiloDe(c.dataset.mu),x=c.getContext("2d");c.width=w*3;c.height=h*3;x.scale(3,3);const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,"#75868f");g.addColorStop(1,"#4a5a55");x.fillStyle=b?K.color:g;x.fillRect(0,0,w,h);
  const u={...estiloPara(e,t),gi:0,txt:n,x:.5,y:.5,tam:.36,al:"center",ah:"center",av:"medio"},k={ext:0,int:0,banda:""},q=textoCaja(u,900,h,k);u.tam*=Math.min(1,(w-10)/q.w);pintaTexto(x,u,w,h,k)})}
/* ---------- Colores de las fotos ---------- */
const deHex=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)),aHex=v=>"#"+v.map(x=>Math.round(x).toString(16).padStart(2,"0")).join("");
// Cada color lleva su nombre, para no depender de distinguirlos a la vista
function nombreColor(c){const [r,g,b]=deHex(c).map(v=>v/255),a=Math.max(r,g,b),z=Math.min(r,g,b),d=a-z,l=(a+z)/2,s=d?d/(1-Math.abs(2*l-1)):0;if(l<.1)return "Casi negro";if(l>.93)return "Casi blanco";if(s<.12||d<.06)return l>.68?"Gris claro":l<.33?"Gris oscuro":"Gris medio";
  let h=60*(a===r?((g-b)/d+6)%6:a===g?(b-r)/d+2:(r-g)/d+4);const t=l>.68?" claro":l<.32?" oscuro":"";
  if(h>=15&&h<50){if(l>.72)return "Beige";if(l<.45||s<.4)return "Marrón"+t}if(h>=45&&h<75&&l<.4)return "Oliva";if((h>=290||h<15)&&l>.7)return "Rosa claro";if((h>=320||h<15)&&l<.28)return "Granate";
  return (h<15||h>=345?"Rojo":h<45?"Naranja":h<70?"Amarillo":h<165?"Verde":h<195?"Turquesa":h<255?"Azul":h<290?"Violeta":"Rosa")+t}
const conNombre=l=>{const v={};return l.map(c=>{const n=nombreColor(c);v[n]=(v[n]||0)+1;return [c,v[n]>1?`${n} ${v[n]}`:n]})};
let PAL={k:"",l:[]};
function coloresFotos(){const hs=hj().filter(n=>FO.has(n.f)),k=hs.map(n=>[n.f,n.l,n.c,n.g].join()).join("|");if(k===PAL.k)return PAL.l;const B=new Map(),c=document.createElement("canvas");c.width=c.height=32;const x=c.getContext("2d",{willReadFrequently:true});
  for(const n of hs){const F=FO.get(n.f);x.drawImage(tono(F,n,F.img),0,0,32,32);const d=x.getImageData(0,0,32,32).data;for(let i=0;i<d.length;i+=4){const q=d[i]>>5<<6|d[i+1]>>5<<3|d[i+2]>>5,b=B.get(q)||[0,0,0,0];b[0]+=d[i];b[1]+=d[i+1];b[2]+=d[i+2];b[3]++;B.set(q,b)}}
  // Pesan más los colores vivos, y no salen dos casi iguales
  const l=[...B.values()].map(b=>{const v=b.slice(0,3).map(q=>q/b[3]);return {v,p:b[3]*(1+(Math.max(...v)-Math.min(...v))/90)}}).sort((a,b)=>b.p-a.p),s=[];for(const q of l){if(s.length>=8)break;if(s.every(o=>Math.hypot(...o.map((w,i)=>w-q.v[i]))>48))s.push(q.v)}
  PAL={k,l:conNombre(s.map(aHex))};return PAL.l}
function fondoDe(x,K,W,H){x.fillStyle=K.color;x.fillRect(0,0,W,H)}
function pinta(x,K,W,H,huecos){fondoDe(x,K,W,H);const r=radioDe(K,W,H);for(const q of M.medidas(K,W,H).hs){const F=FO.get(q.n.f);if(F)pintaFoto(x,q,F,F.img,r);else if(huecos){caja(x,q.x,q.y,q.w,q.h,r);x.fillStyle=contra(K.color)==="#000000"?"rgba(0,0,0,.1)":"rgba(255,255,255,.16)";x.fill()}}for(const t of K.textos)pintaTexto(x,t,W,H,K)}
// La imagen final: abre las fotos grandes de una en una, para no llenar la memoria
async function exporta(K,lado,tipo){const p=M.propK(K),W=Math.round(p<1?lado:lado*p),H=Math.round(p<1?lado/p:lado),c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");if(!x)throw 0;x.imageSmoothingQuality="high";fondoDe(x,K,W,H);
  await letras;const r=radioDe(K,W,H);for(const q of M.medidas(K,W,H).hs){const F=FO.get(q.n.f);if(!F)continue;const o=await lee("fotos",q.n.f).catch(()=>null);let im=F.img;if(o)try{im=await abreImg(o.grande)}catch(e){}pintaFoto(x,q,F,im,r)}
  for(const t of K.textos)pintaTexto(x,t,W,H,K);const b=await aBlob(c,tipo==="png"?"image/png":"image/jpeg",.93);c.width=c.height=0;if(!b)throw 0;return {b,W,H}}
async function miniatura(K){const p=M.propK(K),W=Math.round(p<1?420*p:420),H=Math.round(p<1?420:420/p),c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");x.imageSmoothingQuality="high";pinta(x,K,W,H,true);return aBlob(c,"image/jpeg",.85)}
