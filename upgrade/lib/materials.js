// Procedural material/texture library. Deterministic (seeded), cached, CPU-light:
// MeshLambertMaterial + canvas textures (no PBR cost on SwiftShader), roughness
// variation is faked with texture contrast + vertex-ish tint variation per prop.
import * as THREE from '../vendor/three.module.js';

export const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
export const lerp=(a,b,t)=>a+(b-a)*t;
export const smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
export const easeOut=t=>1-Math.pow(1-clamp(t),3);
export const easeInOut=t=>{t=clamp(t);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
// seeded rng (mulberry32) — same seed, same world, every render shard
export function rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

const texCache=new Map(), matCache=new Map(), geoCache=new Map();
function canvasTex(key,size,draw,rep=[1,1]){
  const k=key+rep.join('x'); if(texCache.has(k))return texCache.get(k);
  const c=document.createElement('canvas');c.width=c.height=size;const g=c.getContext('2d');draw(g,size);
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(...rep);
  t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;texCache.set(k,t);return t;
}
function noiseOver(g,s,r,alpha,n=2600){for(let i=0;i<n;i++){const v=r();g.fillStyle=v>.5?`rgba(255,255,255,${alpha*r()})`:`rgba(0,0,0,${alpha*r()})`;g.fillRect(r()*s,r()*s,1+r()*3,1+r()*3)}}

export const TEX={
  plaster:(base,seed=3,rep)=>canvasTex('plaster'+base+seed,256,(g,s)=>{const r=rng(seed);g.fillStyle=base;g.fillRect(0,0,s,s);
    for(let i=0;i<26;i++){g.fillStyle=`rgba(${90+r()*60|0},${70+r()*40|0},50,${.04+r()*.07})`;g.beginPath();g.ellipse(r()*s,r()*s,20+r()*70,14+r()*50,r()*3,0,7);g.fill()}
    noiseOver(g,s,r,.10); // grime streaks
    for(let i=0;i<14;i++){const x=r()*s;const gr=g.createLinearGradient(0,0,0,s);gr.addColorStop(0,'rgba(60,50,40,0)');gr.addColorStop(1,`rgba(60,50,40,${.10+r()*.12})`);g.fillStyle=gr;g.fillRect(x,r()*s*.4,2+r()*5,s)}},rep),
  brick:(base='#a8543c',seed=5,rep)=>canvasTex('brick'+base+seed,256,(g,s)=>{const r=rng(seed);g.fillStyle='#cbb9a4';g.fillRect(0,0,s,s);
    const bh=s/8,bw=s/3.2;for(let row=0;row<8;row++)for(let col=-1;col<4;col++){const x=col*bw+(row%2)*bw/2,y=row*bh;
      const v=.82+r()*.36;g.fillStyle=shade(base,v);g.fillRect(x+3,y+3,bw-6,bh-6);
      g.fillStyle='rgba(255,255,255,.10)';g.fillRect(x+3,y+3,bw-6,4);g.fillStyle='rgba(0,0,0,.16)';g.fillRect(x+3,y+bh-8,bw-6,5)}
    noiseOver(g,s,r,.12)},rep),
  asphalt:(seed=7,rep)=>canvasTex('asphalt'+seed,256,(g,s)=>{const r=rng(seed);g.fillStyle='#4a4c52';g.fillRect(0,0,s,s);
    noiseOver(g,s,r,.22,5200);
    for(let i=0;i<9;i++){g.fillStyle=`rgba(28,28,32,${.25+r()*.3})`;g.beginPath();g.ellipse(r()*s,r()*s,18+r()*55,10+r()*30,r()*3,0,7);g.fill()} // patches
    g.strokeStyle='rgba(20,20,24,.5)';for(let i=0;i<7;i++){g.lineWidth=1+r()*2;g.beginPath();let x=r()*s,y=r()*s;g.moveTo(x,y);for(let k=0;k<5;k++){x+=(r()-.5)*70;y+=(r()-.5)*70;g.lineTo(x,y)}g.stroke()}},rep),
  paving:(seed=9,rep)=>canvasTex('paving'+seed,256,(g,s)=>{const r=rng(seed);g.fillStyle='#8f8a80';g.fillRect(0,0,s,s);
    const n=4,c=s/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){g.fillStyle=shade('#9a958a',.88+r()*.24);g.fillRect(i*c+3,j*c+3,c-6,c-6);
      g.fillStyle='rgba(255,255,255,.08)';g.fillRect(i*c+3,j*c+3,c-6,4)}
    noiseOver(g,s,r,.14)},rep),
  wood:(base='#8a5a34',seed=11,rep)=>canvasTex('wood'+base+seed,256,(g,s)=>{const r=rng(seed);g.fillStyle=base;g.fillRect(0,0,s,s);
    const rows=5;for(let i=0;i<rows;i++){const y=i*s/rows;g.fillStyle=shade(base,.88+r()*.24);g.fillRect(0,y,s,s/rows-3);
      g.strokeStyle='rgba(60,35,15,.35)';for(let k=0;k<7;k++){g.lineWidth=1;g.beginPath();const yy=y+4+r()*(s/rows-10);g.moveTo(0,yy);g.bezierCurveTo(s*.3,yy+(r()-.5)*6,s*.7,yy+(r()-.5)*6,s,yy);g.stroke()}
      g.fillStyle='rgba(40,22,8,.55)';g.fillRect(0,y+s/rows-3,s,3)}
    noiseOver(g,s,r,.08)},rep),
  tiles:(base='#cfd8d2',seed=13,rep)=>canvasTex('tiles'+base+seed,256,(g,s)=>{const r=rng(seed);g.fillStyle='#7e8a84';g.fillRect(0,0,s,s);
    const n=4,c=s/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){g.fillStyle=shade(base,.94+r()*.1);g.fillRect(i*c+2,j*c+2,c-4,c-4);
      g.fillStyle='rgba(255,255,255,.16)';g.beginPath();g.moveTo(i*c+2,j*c+c-2);g.lineTo(i*c+c*.55,j*c+2);g.lineTo(i*c+c-2,j*c+2);g.lineTo(i*c+c*.45,j*c+c-2);g.fill()}
    noiseOver(g,s,r,.05,900)},rep),
  corrugated:(base='#7d8894',seed=15,rep)=>canvasTex('corr'+base+seed,256,(g,s)=>{const r=rng(seed);
    for(let x=0;x<s;x++){const v=.72+.38*Math.abs(Math.sin(x/s*Math.PI*10));g.fillStyle=shade(base,v);g.fillRect(x,0,1,s)}
    for(let i=0;i<12;i++){g.fillStyle=`rgba(140,80,40,${.08+r()*.16})`;g.fillRect(r()*s,r()*s*.6,3+r()*8,30+r()*90)} // rust
    noiseOver(g,s,r,.08)},rep),
  awning:(a='#1f8a70',b='#f4ead2',rep)=>canvasTex('awn'+a+b,256,(g,s)=>{for(let i=0;i<8;i++){g.fillStyle=i%2?a:b;g.fillRect(i*s/8,0,s/8,s)}
    const gr=g.createLinearGradient(0,0,0,s);gr.addColorStop(0,'rgba(255,255,255,.14)');gr.addColorStop(1,'rgba(0,0,0,.20)');g.fillStyle=gr;g.fillRect(0,0,s,s)},rep),
  fabric:(base,seed=17,rep)=>canvasTex('fab'+base+seed,128,(g,s)=>{const r=rng(seed);g.fillStyle=base;g.fillRect(0,0,s,s);
    for(let i=0;i<s;i+=3){g.fillStyle=i%6?'rgba(255,255,255,.045)':'rgba(0,0,0,.06)';g.fillRect(i,0,1,s);g.fillRect(0,i,s,1)}
    noiseOver(g,s,r,.06,700)},rep),
  sign:(text,bg='#173f35',fg='#ffd94a',sub='')=>canvasTex('sign'+text+bg,512,(g,s)=>{g.fillStyle=bg;g.fillRect(0,0,s,s*.62);
    g.strokeStyle=fg;g.lineWidth=10;g.strokeRect(14,14,s-28,s*.62-28);
    g.fillStyle=fg;g.textAlign='center';let fs=88;g.font=`900 ${fs}px Arial`;while(g.measureText(text).width>s-70&&fs>30){fs-=6;g.font=`900 ${fs}px Arial`}g.fillText(text,s/2,s*.34);
    if(sub){g.fillStyle='#fff';g.font='700 40px Arial';g.fillText(sub,s/2,s*.5)}}),
  poster:(seed=19)=>canvasTex('poster'+seed,256,(g,s)=>{const r=rng(seed);const cols=['#e2574c','#f2b233','#2f9e8f','#3a6fd8','#e87fb0'];
    g.fillStyle='#f2ecd8';g.fillRect(0,0,s,s);g.fillStyle=cols[seed%5];g.fillRect(0,0,s,s*.3);
    g.fillStyle='#fff';g.font='900 44px Arial';g.textAlign='center';g.fillText(['PROMO!','DISKON','BARU','LARIS','MURAH'][seed%5],s/2,s*.2);
    g.fillStyle='#333';for(let i=0;i<5;i++)g.fillRect(s*.14,s*(.42+i*.11),s*(.5+r()*.25),9)},[1,1]),
};
export function shade(hex,v){const n=parseInt(hex.slice(1),16);const r=Math.min(255,(n>>16&255)*v),g=Math.min(255,(n>>8&255)*v),b=Math.min(255,(n&255)*v);
  return `rgb(${r|0},${g|0},${b|0})`}

export function mat(color,opts={}){
  const k=color+JSON.stringify(opts);if(matCache.has(k))return matCache.get(k);
  const m=new THREE.MeshLambertMaterial({color,map:opts.map||null,emissive:opts.emissive||0x000000,
    emissiveIntensity:opts.emissiveIntensity??1,transparent:!!opts.transparent,opacity:opts.opacity??1,side:opts.side||THREE.FrontSide});
  matCache.set(k,m);return m;
}
export function texMat(tex,opts={}){return mat(opts.tint||'#ffffff',{...opts,map:tex})}
function geo(w,h,d){const k=`b${w},${h},${d}`;if(!geoCache.has(k))geoCache.set(k,new THREE.BoxGeometry(w,h,d));return geoCache.get(k)}
export function box(parent,w,h,d,material,x=0,y=0,z=0,o={}){
  const m=new THREE.Mesh(geo(w,h,d),material);m.position.set(x,y,z);
  if(o.rx)m.rotation.x=o.rx;if(o.ry)m.rotation.y=o.ry;if(o.rz)m.rotation.z=o.rz;
  m.castShadow=o.cast??false;m.receiveShadow=o.receive??true;if(o.name)m.name=o.name;
  parent.add(m);return m;
}
export function cyl(parent,rt,rb,h,material,x=0,y=0,z=0,o={}){
  const k=`c${rt},${rb},${h},${o.seg||14}`;if(!geoCache.has(k))geoCache.set(k,new THREE.CylinderGeometry(rt,rb,h,o.seg||14));
  const m=new THREE.Mesh(geoCache.get(k),material);m.position.set(x,y,z);
  if(o.rx)m.rotation.x=o.rx;if(o.ry)m.rotation.y=o.ry;if(o.rz)m.rotation.z=o.rz;
  m.castShadow=o.cast??false;m.receiveShadow=o.receive??true;parent.add(m);return m;
}
export function sph(parent,r,material,x=0,y=0,z=0,o={}){
  const k=`s${r}`;if(!geoCache.has(k))geoCache.set(k,new THREE.SphereGeometry(r,14,10));
  const m=new THREE.Mesh(geoCache.get(k),material);m.position.set(x,y,z);
  if(o.sx||o.sy||o.sz)m.scale.set(o.sx||1,o.sy||1,o.sz||1);
  m.castShadow=o.cast??false;m.receiveShadow=true;parent.add(m);return m;
}
// soft blob contact shadow (cheap, always grounds the character even if shadow map is coarse)
const blobTex=()=>canvasTex('blob',128,(g,s)=>{const gr=g.createRadialGradient(s/2,s/2,4,s/2,s/2,s/2);
  gr.addColorStop(0,'rgba(20,14,6,.55)');gr.addColorStop(.65,'rgba(20,14,6,.30)');gr.addColorStop(1,'rgba(20,14,6,0)');
  g.fillStyle=gr;g.fillRect(0,0,s,s)});
export function blobShadow(parent,r=1.15){
  const m=new THREE.Mesh(new THREE.PlaneGeometry(r*2,r*1.5),
    new THREE.MeshBasicMaterial({map:blobTex(),transparent:true,opacity:.62,depthWrite:false}));
  m.rotation.x=-Math.PI/2;m.position.y=.021;m.renderOrder=2;parent.add(m);return m;
}
export const stats=()=>({textures:texCache.size,materials:matCache.size,geometries:geoCache.size});
