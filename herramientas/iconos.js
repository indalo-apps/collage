// © 2026 Carlos Moreno Otto. Dibuja los iconos y og.png: node herramientas/iconos.js (necesita playwright)
const {chromium}=require("playwright"),fs=require("fs"),path=require("path");const R=path.join(__dirname,"..");
// Un cuadro partido en cuatro huecos de distinto tamaño y claridad; el claro se sale un poco, como una foto recién colocada
const dib=(x,y,s)=>{const u=s/100,r=(a,b,w,h,c,g="")=>`<rect x="${x+a*u}" y="${y+b*u}" width="${w*u}" height="${h*u}" rx="${3*u}" fill="${c}" ${g}/>`;return r(0,0,58,62,"#e4553a")+r(64,0,36,36,"#f4f1ea")+r(0,68,36,32,"#8d8d8a")+r(42,68,58,32,"#f4f1ea")+r(64,42,36,20,"#565654")};
const icono=k=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" style="display:block;width:100vw;height:100vh"><rect width="100" height="100" fill="#1a1a1b"/>${dib(50-33*k,50-33*k,66*k)}</svg>`;
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{}),p=await b.newPage();
  const foto=async(f,w,h,html)=>{await p.setViewportSize({width:w,height:h});await p.setContent(`<body style="margin:0">${html}`);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:path.join(R,f)})};
  for(const [f,s] of [["icon-1024.png",1024],["icon-512.png",512],["icon-192.png",192],["icon-167.png",167],["icon-152.png",152],["apple-touch-icon.png",180],["favicon-32.png",32]])await foto(f,s,s,icono(1));
  await foto("icon-maskable-512.png",512,512,icono(.8));
  const t=fs.readFileSync(path.join(R,"fuentes/bricolage-800.woff2")).toString("base64");
  await foto("og.png",1200,630,`<style>@font-face{font-family:B;src:url(data:font/woff2;base64,${t})}</style><div style="width:1200px;height:630px;background:#1a1a1b;color:#f4f1ea;display:flex;align-items:center;gap:80px;padding:0 90px;box-sizing:border-box;font-family:B"><svg viewBox="0 0 100 100" width="400">${dib(0,0,100)}</svg><div><div style="font-size:140px;line-height:1;letter-spacing:-4px">Collage</div><div style="font-size:48px;margin-top:18px;line-height:1.15">Tus fotos en<br>una sola imagen</div></div></div>`);
  await b.close()})();
