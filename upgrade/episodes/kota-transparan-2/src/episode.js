// Cerita Kota Mamad pipeline upgrade — arc Kota yang Semua Bendanya Jadi Transparan (kota-transparan-2).
// Deterministik updateSceneAtTime(t). Narasi deadpan tanpa lip-sync; tertawa wajah saja.
// Visual transparansi: cangkang benda semi-transparan cyan + isi opak terang + garis tepi,
// tetap terbaca. Reveal B3: kacamata rontgen mainan di wajah Mamad dilepas -> cangkang buram lagi.
import * as THREE from '../../../vendor/three.module.js';
import {Character,walkPose,idlePose,sitPose,pickUpPose,surprisePose,laughPose,jumpPose,blendPose} from '../../../lib/character.js';
import {buildGangWarung,applyLighting} from '../../../lib/environment.js';
import {CameraDirector,runQC} from '../../../lib/director.js';
import {mat,texMat,TEX,box,cyl,sph,clamp,lerp,smooth,stats as matStats} from '../../../lib/materials.js';
import {mergeStatic} from '../../../lib/merge.js';

const CFG={"seed": 24, "light": "siang", "xrayUntil": 99, "motorBeat": null, "meowBeats": [2], "beats": [{"expr": "shocked", "pose": "crouch", "prop": "kardus", "crowd": "walk", "seller": "idle", "cat": "box", "glasses": "mamad", "close": 0, "bubble": null, "from": [-1.15, 11.0], "to": [-0.9, 10.65], "yaw": 2.762, "cam": [1.15, -10.6]}, {"expr": "confused", "pose": "idle", "prop": "kardus", "crowd": "walk", "seller": "idle", "cat": "box", "glasses": "mamad", "close": 0, "bubble": null, "from": [1.15, 10.25], "to": [1.05, 9.9], "yaw": 3.522, "cam": [-1.15, -10.6]}, {"expr": "panic", "pose": "idle", "prop": "board", "crowd": "queue", "seller": "idle", "cat": "near", "glasses": "mamad", "close": 0, "bubble": null, "from": [-1.15, 9.5], "to": [-1.25, 9.15], "yaw": 2.762, "cam": [1.15, -10.6]}, {"expr": "thinking", "pose": "point", "prop": "dapur", "crowd": "queue", "seller": "wave", "cat": "near", "glasses": "mamad", "close": 0, "bubble": null, "from": [1.15, 8.75], "to": [1.4, 8.4], "yaw": 3.522, "cam": [-1.15, -10.6]}, {"expr": "normal", "pose": "point", "prop": "dapur", "crowd": "queue", "seller": "shock", "cat": "near", "glasses": "mamad", "close": 0, "bubble": null, "from": [-1.15, 8.0], "to": [-1.25, 7.65], "yaw": 2.762, "cam": [1.15, -10.6]}, {"expr": "thinking", "pose": "point", "prop": "gorengan", "crowd": "watch", "seller": "idle", "cat": "near", "glasses": "mamad", "close": 0, "bubble": null, "from": [1.15, 7.25], "to": [1.05, 6.9], "yaw": 3.522, "cam": [-1.15, -10.6]}, {"expr": "shocked", "pose": "surprise", "prop": "gorengan", "crowd": "watch", "seller": "idle", "cat": "near", "glasses": "mamad", "close": 0, "bubble": null, "from": [-1.15, 6.5], "to": [-0.9, 6.15], "yaw": 2.762, "cam": [1.15, -10.6]}, {"expr": "confused", "pose": "idle", "prop": "gorengan", "crowd": "watch", "seller": "idle", "cat": "near", "glasses": "mamad", "close": 0, "bubble": null, "from": [1.15, 5.75], "to": [1.05, 5.4], "yaw": 3.522, "cam": [-1.15, -10.6]}, {"expr": "happy", "pose": "laugh", "prop": "gorengan", "crowd": "laugh", "seller": "idle", "cat": "near", "glasses": "mamad", "close": 0, "bubble": null, "from": [-1.15, 5.0], "to": [-1.25, 4.65], "yaw": 2.762, "cam": [1.15, -10.6]}, {"expr": "thinking", "pose": "point", "prop": "laci", "crowd": "queue", "seller": "idle", "cat": "near", "glasses": "mamad", "close": 0, "bubble": null, "from": [1.15, 4.25], "to": [1.4, 3.9], "yaw": 3.522, "cam": [-1.15, -10.6]}, {"expr": "normal", "pose": "point", "prop": "laci", "crowd": "queue", "seller": "idle", "cat": "near", "glasses": "mamad", "close": 0, "bubble": null, "from": [-1.15, 3.5], "to": [-1.25, 3.15], "yaw": 2.762, "cam": [1.15, -10.6]}, {"expr": "confused", "pose": "idle", "prop": null, "crowd": "watch", "seller": "idle", "cat": "near", "glasses": "mamad", "close": 0, "bubble": null, "from": [1.15, 2.75], "to": [1.05, 2.4], "yaw": 3.522, "cam": [-1.15, -10.6]}, {"expr": "panic", "pose": "shake", "prop": "dompet", "crowd": "watch", "seller": "idle", "cat": "near", "glasses": "mamad", "close": 0, "bubble": null, "from": [-1.15, 2.0], "to": [-0.9, 1.65], "yaw": 2.762, "cam": [1.15, -10.6]}, {"expr": "normal", "pose": "point", "prop": "board", "crowd": "queue", "seller": "idle", "cat": "near", "glasses": "mamad", "close": 0, "bubble": null, "from": [1.15, 8.5], "to": [1.05, 8.15], "yaw": 3.522, "cam": [-1.15, -10.6]}, {"expr": "shocked", "pose": "surprise", "prop": null, "crowd": "watch", "seller": "idle", "cat": "near", "glasses": "mamad", "close": 0, "bubble": null, "from": [-1.15, 7.75], "to": [-1.25, 7.4], "yaw": 2.762, "cam": [1.15, -10.6]}, {"expr": "thinking", "pose": "walk", "prop": "lemari", "crowd": "watch", "seller": "idle", "cat": "near", "glasses": "mamad", "close": 0, "bubble": null, "from": [1.15, 7.0], "to": [-0.69, 4.6], "yaw": 3.522, "cam": [-1.15, -10.6]}, {"expr": "shocked", "pose": "surprise", "prop": null, "crowd": "watch", "seller": "idle", "cat": "near", "glasses": "mamad", "close": 1, "bubble": "KAK, ITU DI MUKA KAKAK!", "from": [-1.15, 4.6], "to": [-1.25, 4.25], "yaw": 2.762, "cam": [1.15, -10.6]}]};
const timing=await (await fetch('./timing.json')).json();
const DURATION=timing.totalDuration;
const params=new URLSearchParams(location.search);
const W=+(params.get('w')||720),H=+(params.get('h')||1280);
const renderer=new THREE.WebGLRenderer({antialias:params.get('aa')!=='0',preserveDrawingBuffer:true});
renderer.setSize(W,H);renderer.setPixelRatio(1);
renderer.shadowMap.enabled=params.get('shadow')!=='0';renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
renderer.outputColorSpace=THREE.SRGBColorSpace;
document.getElementById('app').appendChild(renderer.domElement);
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(55,W/H,.1,160);
const lights=applyLighting(scene,CFG.light||'pagi');
const env=buildGangWarung(CFG.seed||17);scene.add(env.group);

// ---------- material x-ray ----------
const xrayMats=[],edgeMats=[];
function shell(color,op=.30){
  const m=new THREE.MeshLambertMaterial({color,transparent:true,opacity:op,depthWrite:false,
    emissive:'#1d5a6e',emissiveIntensity:.35,side:THREE.DoubleSide});
  xrayMats.push({m,normal:new THREE.Color(color),xray:new THREE.Color('#8fe3f2'),op});
  return m;
}
function edge(parent,w,h,d,x,y,z){
  const e=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w,h,d)),
    new THREE.LineBasicMaterial({color:'#19b8d6',transparent:true,opacity:.95}));
  e.position.set(x,y,z);parent.add(e);edgeMats.push(e.material);return e;
}
function shellBox(parent,w,h,d,color,x,y,z){
  const m=box(parent,w,h,d,shell(color),x,y,z);m.renderOrder=4;edge(parent,w,h,d,x,y,z);return m;
}
function labelPlane(text,bg,fg,w=1.6,h=.8,sub=''){
  const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d');
  g.fillStyle=bg;g.fillRect(0,0,512,256);g.strokeStyle=fg;g.lineWidth=14;g.strokeRect(10,10,492,236);
  g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';
  g.font='900 74px Arial';g.fillText(text,256,sub?96:128);
  if(sub){g.font='900 52px Arial';g.fillText(sub,256,182)}
  const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
  return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:tex,side:THREE.DoubleSide}));
}
function table(g,w=2.6,d=1.6,h=1.55,col='#7a5230'){
  box(g,w,.16,d,texMat(TEX.wood(col,11,[2,1])),0,h,0,{cast:true});
  for(const sx of[-1,1])for(const sz of[-1,1])box(g,.15,h,.15,mat('#5c4630'),sx*(w/2-.18),h/2,sz*(d/2-.18),{cast:true});
}
// backdrop interior cutaway (dinding transparan + lantai + jendela + lampu)
function interior(g,wallCol='#e8dcc0'){
  const rug=box(g,4.6,.07,3.4,texMat(TEX.fabric('#b8543c',21,[2,2])),0,.04,.2);rug.receiveShadow=true;
  shellBox(g,4.8,6.4,.18,wallCol,0,3.2,1.85);
  box(g,4.9,.28,.3,mat('#8a7a66'),0,6.5,1.85,{cast:true});
  for(const sx of[-1,1])box(g,.24,6.4,.24,mat('#8a7a66'),sx*2.38,3.2,1.85,{cast:true});
  // jendela + tirai di dinding transparan
  box(g,1.5,1.9,.1,mat('#f4efe2'),-1.45,4.6,1.72);
  box(g,1.3,1.7,.06,new THREE.MeshLambertMaterial({color:'#bfe3f2',emissive:'#5a86a8',emissiveIntensity:.4}),-1.45,4.6,1.68);
  box(g,.5,1.7,.05,texMat(TEX.fabric('#e88ca0',21,[1,2])),-1.85,4.6,1.63);
  // foto keluarga + jam dinding (detail interior terbaca)
  box(g,1.15,.9,.07,mat('#5c4630'),1.35,4.85,1.7);
  box(g,.95,.72,.04,mat('#f2e3c2'),1.35,4.85,1.65);
  sph(g,.17,mat('#c98d5f'),1.15,4.95,1.6);sph(g,.15,mat('#e0aa7e'),1.55,4.9,1.6);
  cyl(g,.42,.42,.08,mat('#f4f4f4'),1.5,3.55,1.68,{rx:Math.PI/2,seg:20});
  box(g,.06,.34,.04,mat('#22242c'),1.5,3.66,1.62);box(g,.26,.06,.04,mat('#22242c'),1.6,3.55,1.62);
  // lampu gantung di atas kepala (clearance aman, di belakang tokoh)
  cyl(g,.04,.04,1.0,mat('#3c4148'),0,6.9,1.2,{seg:6});
  cyl(g,.34,.55,.42,mat('#2e7a55'),0,6.25,1.2,{seg:14,cast:true});
  sph(g,.2,mat('#fff2c8',{emissive:'#ffca6a',emissiveIntensity:.9}),0,6.02,1.2);
}

// ---------- props transparan ----------
const props={};
function addProp(name,g){g.visible=false;scene.add(g);props[name]=g;return g}
{ // celengan ayam + koin
  const g=new THREE.Group();interior(g,'#f0dcc8');table(g,2.4,1.5);
  const body=sph(g,.95,shell('#e87fb0'),0,2.45,0);body.scale.set(1.15,.95,1);body.renderOrder=4;
  const head=sph(g,.48,shell('#e87fb0'),.95,3.15,.1);head.renderOrder=4;
  box(g,.34,.2,.3,mat('#f2a233'),1.42,3.05,.1,{cast:true});
  for(let i=-1;i<=1;i++)box(g,.14,.34,.24,mat('#c23a30'),.9+i*.17,3.62,.1,{cast:true});
  for(const sx of[-1,1])box(g,.1,.1,.05,mat('#22242c'),1.18,3.3,sx*.3+.1);
  for(let i=0;i<14;i++){const a=i*2.4;
    cyl(g,.21,.21,.07,mat('#f2c233'),Math.cos(a)*.55,2.05+(i%4)*.24,Math.sin(a)*.42,{rx:.5,rz:a,seg:14,cast:true})}
  box(g,.6,.08,.16,mat('#8a2a4a'),0,3.36,0);
  addProp('celengan',g);
}
function cabinet(g,fill){
  interior(g,'#dfe8d8');
  for(const sx of[-1,1])box(g,.18,4.6,1.15,mat('#6b4a2e'),sx*1.35,2.3,0,{cast:true});
  box(g,2.9,.2,1.2,mat('#6b4a2e'),0,4.68,0,{cast:true});
  box(g,2.9,.24,1.2,mat('#6b4a2e'),0,.12,0,{cast:true});
  for(const sy of[1.55,3.05])box(g,2.7,.13,1.1,mat('#8a6238'),0,sy,0,{cast:true});
  shellBox(g,2.62,4.45,.1,'#9a7248',0,2.38,-.58); // pintu lemari transparan (depan kamera -z)
  fill(g);
}
{ // lemari kue warung
  const g=new THREE.Group();
  cabinet(g,(g)=>{
    const cols=['#e87fb0','#f7f3e2','#8a4a26','#f2b233','#7fd68a','#e2574c'];
    [0.85,2.35,3.85].forEach((y,row)=>{
      for(let i=0;i<3;i++){const x=-.85+i*.85;
        cyl(g,.34,.36,.42,mat(cols[(row*3+i)%6]),x,y,0,{seg:14,cast:true});
        cyl(g,.36,.36,.1,mat('#ffffff'),x,y+.26,0,{seg:14});
        sph(g,.11,mat('#c23a30'),x,y+.4,0,{cast:true});}
    });
  });
  const s=labelPlane('KUE','#8a2a3a','#ffffff',1.5,.62,'RAHASIA');s.position.set(0,5.35,-.2);s.rotation.y=Math.PI;g.add(s);
  addProp('lemari',g);
}
{ // lemari dapur gula + toples sambal
  const g=new THREE.Group();
  cabinet(g,(g)=>{
    for(let i=0;i<3;i++){const x=-.85+i*.85;
      cyl(g,.3,.3,.85,new THREE.MeshLambertMaterial({color:'#cfeaf2',transparent:true,opacity:.45}),x,3.55,0,{seg:12});
      cyl(g,.26,.26,.6,mat(['#c23a30','#e2574c','#f2a233'][i]),x,3.45,0,{seg:12,cast:true});
      cyl(g,.33,.33,.12,mat('#8a2a1e'),x,4.03,0,{seg:12});}
    box(g,1.05,1.25,.7,mat('#f7f3e2'),.55,1.05,0,{cast:true});
    const s=labelPlane('GULA','#ffffff','#c23a30',.95,.5);s.position.set(.55,1.1,-.37);s.rotation.y=Math.PI;g.add(s);
    for(let i=0;i<3;i++)sph(g,.3,mat('#e8c98a'),-.85,0.75+i*.42,0,{cast:true}).scale.y=.7;
    cyl(g,.42,.36,.8,mat('#2f6fd0'),-.1,2.5,0,{seg:14,cast:true});
  });
  addProp('dapur',g);
}
{ // sofa + kunci di bantalan
  const g=new THREE.Group();interior(g,'#cfdde8');
  shellBox(g,3.6,1.05,1.6,'#2e7a8a',0,.85,0);
  shellBox(g,3.6,2.0,.55,'#2e7a8a',0,2.1,.62);
  for(const sx of[-1,1])shellBox(g,.62,1.7,1.6,'#256a7a',sx*1.75,1.45,0);
  for(const sx of[-1,1]){const c=shellBox(g,1.55,.42,1.35,'#3aa0b5',sx*.82,1.55,-.05);c.rotation.x=-.06}
  // kunci emas besar di dalam bantalan kanan
  const key=new THREE.Group();key.position.set(.82,1.62,-.35);key.rotation.set(.4,.3,.7);g.add(key);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.34,.09,10,22),mat('#f2c233'));ring.castShadow=true;key.add(ring);
  cyl(key,.09,.09,1.05,mat('#f2c233'),0,-.78,0,{seg:10,cast:true});
  box(key,.34,.16,.12,mat('#f2c233'),.2,-1.12,0,{cast:true});
  box(key,.28,.16,.12,mat('#f2c233'),.17,-.82,0,{cast:true});
  box(g,1.1,.16,.8,mat('#e87fb0'),-1.15,1.95,.45,{cast:true}); // bantal hias
  addProp('sofa',g);
}
{ // tas satpam + senter + bekal
  const g=new THREE.Group();interior(g,'#e8dcc0');table(g,2.5,1.6);
  shellBox(g,1.7,2.2,1.0,'#2b4a7a',0,2.75,0);
  shellBox(g,1.5,.85,.35,'#1f3a63',0,2.15,-.62);
  box(g,1.74,.3,1.04,mat('#16283f'),0,3.95,0,{cast:true});
  for(const sx of[-1,1])box(g,.22,1.7,.12,mat('#16283f'),sx*.55,2.8,.58,{cast:true});
  const torch=new THREE.Group();torch.position.set(-.38,2.6,-.15);torch.rotation.z=.5;g.add(torch);
  cyl(torch,.17,.2,1.05,mat('#f2b233'),0,0,0,{seg:12,cast:true});
  cyl(torch,.27,.2,.3,mat('#8d939e'),0,.66,0,{seg:12,cast:true});
  sph(torch,.16,mat('#fff2c8',{emissive:'#ffca6a',emissiveIntensity:1}),0,.84,0);
  box(g,.85,.55,.6,mat('#e2574c'),.42,2.15,.05,{cast:true}); // kotak bekal
  box(g,.9,.14,.65,mat('#f7f3e2'),.42,2.48,.05,{cast:true});
  cyl(g,.16,.16,.75,mat('#2f6fd0'),.45,3.35,0,{seg:10,cast:true}); // botol minum
  addProp('tas',g);
}
{ // kardus tersegel (kucing di dalam diatur terpisah)
  const g=new THREE.Group();
  shellBox(g,2.5,2.1,2.1,'#c9a06a',0,1.35,0);
  box(g,2.56,.16,.55,mat('#a8845a'),0,2.46,0,{cast:true}); // lakban segel
  box(g,.55,.16,2.16,mat('#a8845a'),0,2.46,0,{cast:true});
  for(const sx of[-1,1]){const f=box(g,1.2,.09,2.05,mat('#b8905c'),sx*.68,2.5,0,{cast:true});f.rotation.z=sx*.1}
  const s=labelPlane('PAKET','#f7e8b0','#8a4a10',1.35,.62,'JANGAN DIBUKA');s.position.set(0,.72,-1.08);s.rotation.y=Math.PI;g.add(s);
  box(g,3.2,.12,2.8,mat('#8a7a66'),0,.06,0);
  addProp('kardus',g);
}
{ // lemari gorengan cadangan Pak RT
  const g=new THREE.Group();
  cabinet(g,(g)=>{
    [0.75,2.25,3.75].forEach((y,row)=>{
      cyl(g,1.05,1.15,.14,mat('#d8dde2'),0,y-.32,0,{seg:18,cast:true});
      for(let i=0;i<11;i++){const a=i*2.5,r=.25+(i%3)*.3;
        const f=sph(g,.27,mat(i%2?'#c98a3a':'#e0a44a'),Math.cos(a)*r,y+(i>7?.34:0),Math.sin(a)*r*.6,{cast:true});
        f.scale.set(1.25,.62,1);f.rotation.y=a;}
    });
  });
  const s=labelPlane('STOK','#8a4a10','#ffe9a8',1.5,.62,'DARURAT');s.position.set(0,5.35,-.2);s.rotation.y=Math.PI;g.add(s);
  addProp('gorengan',g);
}
{ // laci pos ronda + peluit
  const g=new THREE.Group();interior(g,'#d8e4d0');
  box(g,2.9,3.4,1.2,mat('#5e7a4a'),0,1.95,.25,{cast:true});
  shellBox(g,2.5,1.05,1.15,'#7a9a5e',0,2.75,-.25);
  box(g,.7,.14,.14,mat('#3c4148'),0,2.75,-.88,{cast:true});
  const wh=new THREE.Group();wh.position.set(0,2.72,-.3);wh.rotation.y=.5;g.add(wh);
  box(wh,.95,.34,.42,mat('#f2c233'),0,0,0,{cast:true});
  cyl(wh,.3,.3,.4,mat('#e0a81e'),-.55,-.05,0,{rz:Math.PI/2,seg:14,cast:true});
  box(wh,.4,.2,.3,mat('#8a6a10'),.62,.08,0,{cast:true});
  box(g,1.7,.1,1.0,mat('#fff8e2'),0,3.78,.1); // buku jaga
  cyl(g,.14,.14,.8,mat('#c23a30'),.9,4.05,.1,{seg:10,cast:true});
  addProp('laci',g);
}
{ // dompet transparan (ditolak Mamad)
  const g=new THREE.Group();interior(g,'#e6cfc0');table(g,2.4,1.5);
  const w=shellBox(g,1.9,1.25,.42,'#6b4423',0,2.35,0);w.rotation.z=.12;
  box(g,1.5,.85,.08,mat('#7fd68a'),-.1,2.5,-.1,{cast:true});
  box(g,1.3,.7,.08,mat('#f2b233'),.12,2.28,-.16,{cast:true});
  for(let i=0;i<5;i++)cyl(g,.17,.17,.06,mat('#f2c233'),-.6+i*.3,1.95,-.2,{rx:Math.PI/2,seg:12});
  addProp('dompet',g);
}
{ // dinding rumah transparan besar + isi siluet
  const g=new THREE.Group();interior(g,'#f2e3c2');
  shellBox(g,4.4,5.6,.16,'#e8d9b8',0,3.1,-.4);
  box(g,1.7,3.6,.14,mat('#6b4a2e'),-1.25,1.95,-.52,{cast:true}); // pintu tertutup rapat
  sph(g,.1,mat('#c9a227'),-.62,1.95,-.62);
  // isi rumah terlihat: rak, TV, sofa mini
  box(g,1.7,2.2,.5,mat('#8a6238'),1.25,1.35,.75,{cast:true});
  for(let r=0;r<3;r++)for(let i=0;i<3;i++)box(g,.3,.5,.34,mat(['#c23a30','#2f6fd0','#1f9e6a'][(r+i)%3]),.75+i*.5,.75+r*.65,.42,{cast:true});
  box(g,1.9,1.15,.14,mat('#22242c'),.9,3.9,.9,{cast:true});
  box(g,1.7,.95,.05,new THREE.MeshLambertMaterial({color:'#7ec8f2',emissive:'#3a7a9a',emissiveIntensity:.7}),.9,3.9,.82);
  addProp('dinding',g);
}
{ // papan antre barang hilang
  const g=new THREE.Group();
  for(const sx of[-1,1])box(g,.16,3.9,.16,mat('#5c4630'),sx*1.35,1.95,0,{cast:true});
  const s=labelPlane('BARANG','#173f7a','#ffffff',3.3,1.65,'HILANG? ANTRE SINI');s.position.set(0,4.15,-.06);s.rotation.y=Math.PI;g.add(s);
  box(g,3.45,1.8,.1,mat('#5c4630'),0,4.15,.09,{cast:true});
  addProp('board',g);
}

// ---------- cast ----------
function accessory(c,kind,color='#c23a30'){
  if(kind==='cap'){const cap=new THREE.Group();cap.position.y=.62;c.head.add(cap);
    cyl(cap,.72,.76,.34,mat(color),0,.12,0,{seg:14,cast:true});box(cap,.85,.07,.75,mat(color),0,.02,.82)}
  if(kind==='peci')cyl(c.head,.66,.72,.44,mat('#16161c'),0,.78,0,{seg:14,cast:true});
  if(kind==='bag'){box(c.chest,.75,.9,.34,mat(color),0,.25,-.72,{cast:true});
    box(c.arm.L.hand,.55,.7,.3,mat('#f2e3c2'),0,-.65,.1,{cast:true})}
  if(kind==='apron'){box(c.chest,1.45,1.55,.09,mat('#14532d'),0,-.12,.58);
    box(c.chest,.8,.5,.06,mat('#ffffff'),0,-.5,.64)}
  if(kind==='hijab'){box(c.head,1.5,1.15,1.42,mat('#e8eef2'),0,.28,-.08,{cast:true});
    box(c.chest,1.95,.7,1.1,mat('#e8eef2'),0,.72,0)}
}
const mamad=new Character({name:'mamad',skin:'#c98d5f',top:'#f06423',pants:'#2b3a55',
  shoes:'#f2f2f2',hair:'#1d1a1c',scale:.95,seed:11,detail:1});
scene.add(mamad.root);
const seller=new Character({name:'seller',skin:'#e0aa7e',top:'#1f8a70',pants:'#54423a',
  shoes:'#f2f2f2',hair:'#241c16',scale:.93,seed:26,detail:1});
accessory(seller,'apron');scene.add(seller.root);
const SKINS=['#c98d5f','#a9744a','#e0aa7e','#8a5a38','#d69a68'];
const CROWD_CFG=[
 {name:'ibuSari',top:'#e87fb0',pants:'#54423a',skin:SKINS[0],seed:31,acc:'bag',lane:-1.9,dir:-1,speed:1.5,off:4},
 {name:'pakRT',top:'#7a4fd0',pants:'#274435',skin:SKINS[1],seed:36,acc:'peci',lane:2.2,dir:-1,speed:1.35,off:15},
 {name:'satpam',top:'#2b4a7a',pants:'#22242c',skin:SKINS[3],seed:33,acc:'cap',lane:-2.5,dir:1,speed:1.6,off:23},
 {name:'anak',top:'#1f9e6a',pants:'#2b3a55',skin:SKINS[4],seed:35,scale:.68,lane:-1.3,dir:1,speed:1.9,off:28},
 {name:'ibu2',top:'#f2b233',pants:'#6b4a2e',skin:SKINS[2],seed:32,acc:'hijab',lane:2.0,dir:1,speed:1.3,off:9},
 {name:'bapak',top:'#2f6fd0',pants:'#3a3f47',skin:SKINS[0],seed:38,acc:'cap',lane:2.6,dir:-1,speed:1.45,off:19},
 {name:'nenek',top:'#8fc7a8',pants:'#54423a',skin:SKINS[4],seed:39,scale:.9,lane:-2.2,dir:-1,speed:1.05,off:32},
];
const crowd=CROWD_CFG.map(cfg=>{
  const c=new Character({name:cfg.name,skin:cfg.skin,top:cfg.top,pants:cfg.pants,
    shoes:'#f2f2f2',hair:'#241c16',scale:cfg.scale??.95,seed:cfg.seed,detail:1});
  if(cfg.acc)accessory(c,cfg.acc,cfg.name==='satpam'?'#173f7a':'#c23a30');
  scene.add(c.root);return{c,cfg};
});
const anakM=crowd[3];

// kacamata rontgen mainan (rim cyan + lensa gelap) — bisa di wajah Mamad/anak/kucing/tangan
function makeGlasses(scale=1){
  const g=new THREE.Group();
  for(const sx of[-1,1]){
    box(g,.5,.42,.07,mat('#14202c'),sx*.3,0,0,{cast:true});
    const lens=box(g,.42,.34,.03,new THREE.MeshLambertMaterial({color:'#35c8e8',transparent:true,opacity:.55,emissive:'#1899b8',emissiveIntensity:.8}),sx*.3,0,.045);
    box(g,.54,.07,.08,mat('#19b8d6'),sx*.3,.24,0);
    box(g,.07,.07,.75,mat('#14202c'),sx*.58,.16,-.36);
  }
  box(g,.2,.08,.08,mat('#19b8d6'),0,.14,0);
  g.scale.setScalar(scale);scene.add(g);return g;
}
const glasses=makeGlasses(1);

// kucing oranye
const cat=new THREE.Group();scene.add(cat);
const catBody=new THREE.Group();cat.add(catBody);
box(catBody,.95,.72,1.45,mat('#e88a2e'),0,.78,0,{cast:true});
box(catBody,.8,.5,.2,mat('#f7e3c2'),0,.68,.68);
const catHead=new THREE.Group();catHead.position.set(0,1.32,.82);catBody.add(catHead);
box(catHead,.86,.78,.8,mat('#e88a2e'),0,0,0,{cast:true});
for(const sx of[-1,1]){const ear=box(catHead,.26,.42,.12,mat('#e88a2e'),sx*.28,.55,0,{cast:true});
  ear.rotation.z=sx*-.25;box(catHead,.13,.13,.05,mat('#22242c'),sx*.2,.08,.42)}
box(catHead,.2,.13,.06,mat('#e87fb0'),0,-.14,.42);
const catMouth=box(catHead,.3,.07,.05,mat('#5e2418'),0,-.3,.42);
const catLegs=[];
for(const[lx,lz]of[[-.32,.5],[.32,.5],[-.32,-.5],[.32,-.5]]){
  const leg=new THREE.Group();leg.position.set(lx,.48,lz);catBody.add(leg);
  box(leg,.26,.55,.3,mat('#e88a2e'),0,-.24,0,{cast:true});catLegs.push(leg)}
const catTail=new THREE.Group();catTail.position.set(0,1.0,-.72);catBody.add(catTail);
box(catTail,.2,.95,.2,mat('#e88a2e'),0,.42,-.18,{cast:true}).rotation.x=.5;
box(catTail,.22,.3,.22,mat('#f7e3c2'),0,.88,-.42);
cat.scale.setScalar(.9);

// gelembung dialog kutipan
function bubbleTexture(lines){
  const c=document.createElement('canvas');c.width=640;c.height=300;const g=c.getContext('2d');
  g.fillStyle='rgba(255,252,240,.97)';g.beginPath();g.roundRect(8,8,624,258,42);g.fill();
  g.beginPath();g.moveTo(290,264);g.lineTo(330,264);g.lineTo(305,298);g.closePath();g.fill();
  g.strokeStyle='#26324a';g.lineWidth=9;g.beginPath();g.roundRect(8,8,624,258,42);g.stroke();
  g.fillStyle='#1d2739';g.textAlign='center';g.textBaseline='middle';
  let fs=52;g.font=`900 ${fs}px Arial`;
  while(lines.some(l=>g.measureText(l).width>560)&&fs>26){fs-=3;g.font=`900 ${fs}px Arial`}
  lines.forEach((ln,i)=>g.fillText(ln,320,137+(i-(lines.length-1)/2)*(fs+12)));
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;
}
const bubbles=CFG.beats.map((b,i)=>b.bubble?{beat:i,mesh:(()=>{
  const m=new THREE.Mesh(new THREE.PlaneGeometry(3.4,1.6),
    new THREE.MeshBasicMaterial({map:bubbleTexture(b.bubble.split('|')),transparent:true,depthWrite:false,depthTest:false}));
  m.renderOrder=6;m.visible=false;scene.add(m);return m})()}:null).filter(Boolean);

window.__mergeStats=mergeStatic(env.group,[...env.animated.map(a=>a.o),env.movingMotor]);

// ---------- staging per beat ----------
const beats=CFG.beats;let distAcc=0;
beats.forEach((b,i)=>{
  b.start=timing.beats[i].start;b.end=timing.beats[i].end;b.dur=b.end-b.start;
  b.len=Math.hypot(b.to[0]-b.from[0],b.to[1]-b.from[1]);b.dist0=distAcc;distAcc+=b.len;
});
function beatAt(t){let i=0;beats.forEach((b,j)=>{if(t>=b.start)i=j});return i}
function mamadPose(t){
  const i=beatAt(t),b=beats[i],u=clamp((t-b.start)/b.dur);
  const pos=new THREE.Vector3(lerp(b.from[0],b.to[0],u),0,lerp(b.from[1],b.to[1],u));
  const dx=b.to[0]-b.from[0],dz=b.to[1]-b.from[1];
  let yaw=b.yaw!=null?b.yaw:(Math.hypot(dx,dz)>.4?Math.atan2(dx,dz):Math.PI);
  if(b.pose==='walk'&&Math.hypot(dx,dz)>.4)yaw=Math.atan2(dx,dz);
  const dist=b.dist0+b.len*u,expr=b.expr;let p;
  switch(b.pose){
    case 'surprise': p=surprisePose(pos,yaw,t,{expr,k:smooth(u*2.4)});break;
    case 'point': p=idlePose(pos,yaw,t,{expr,seed:11});
      p.handR=[-.5,3.8,.95];p.handL=[1.2,2.2,.15];p.headPitch=-.06;p.headYaw=-.3;break;
    case 'laugh': p=laughPose(pos,yaw,t);break;
    case 'crouch': p=pickUpPose(pos,yaw,t,{expr,k:.8,target:[.7,.6,.85]});p.headYaw=.3;break;
    case 'shake': p=idlePose(pos,yaw,t,{expr,seed:11});
      p.handL=[1.15,3.9,.7];p.handR=[-1.15,3.9,.7];p.headYaw=Math.sin(t*7)*.22;break;
    case 'face': p=idlePose(pos,yaw,t,{expr,seed:11});
      p.handR=[-.45,4.72,.55];p.handL=[1.1,2.3,.2];p.headPitch=.1;break;
    case 'faceoff': p=idlePose(pos,yaw,t,{expr,seed:11});
      {const k=smooth(u*1.6);p.handR=[lerp(-.45,-1.05,k),lerp(4.72,3.6,k),.75];p.handL=[1.1,2.3,.2];p.headPitch=lerp(.12,-.08,k)}break;
    case 'give': p=idlePose(pos,yaw,t,{expr,seed:11});
      p.handR=[-.85,3.35,.95];p.handL=[.9,2.5,.6];p.headYaw=-.35;break;
    case 'walk': p=walkPose(pos,yaw,t,dist,{speed:2.7,expr,lookYaw:Math.sin(t*.8)*.18});break;
    default: p=idlePose(pos,yaw,t,{expr,seed:11,gesture:.65});
  }
  if(t-b.start<.16)p.stance={L:false,R:false};
  return p;
}
function crowdPose(member,t,mode,mp){
  const{cfg}=member,idx=CROWD_CFG.indexOf(cfg);
  if(mode==='queue'||mode==='watch'||mode==='laugh'){
    // antre/watch: barisan melengkung di belakang-samping Mamad, semua menghadap Mamad/prop
    const spots=mode==='queue'
      ?[[-3.15,1.0],[3.15,1.0],[-2.9,4.9],[2.9,4.9],[-1.6,5.9],[1.6,5.9],[0,6.6]]
      :[[-3.15,.8],[3.15,.8],[-2.9,4.7],[2.9,4.7],[-1.7,5.8],[1.7,5.8],[0,6.5]];
    const s=spots[idx%spots.length];
    const pos=new THREE.Vector3(clamp(mp.x+s[0],-3.3,3.3),0,mp.z+s[1]);
    const yaw=Math.atan2(mp.x-pos.x,mp.z-pos.z);
    const expr=mode==='laugh'?'laughing':(idx%3===0?'shocked':idx%3===1?'confused':'happy');
    let p;
    if(mode==='laugh'&&idx%2===0)p=laughPose(pos,yaw,t);
    else{p=idlePose(pos,yaw,t,{expr,seed:cfg.seed,gesture:.8});
      if(idx%3===0){p.handR=[-.9,4.2,.55];p.handL=[.9,4.2,.55]} // tangan di pipi kaget
      if(cfg.name==='satpam')p.handR=[-.3,4.35,.62];
      if(cfg.name==='anak')p.handR=[-1.0,3.9,.6];}
    return p;
  }
  const span=36,z=((cfg.off+cfg.dir*cfg.speed*t)%span+span)%span-19;
  const pos=new THREE.Vector3(cfg.lane,0,z),yaw=cfg.dir>0?0:Math.PI;
  const p=walkPose(pos,yaw,t,Math.abs(cfg.off+cfg.dir*cfg.speed*t),
    {speed:cfg.speed,expr:cfg.seed%3?'normal':'happy',armAmp:.85});
  if(cfg.name==='satpam')p.handR=[-.3,4.35,.62];
  return p;
}
const director=new CameraDirector(camera,env.obstacles);
director.followHero=false;
beats.forEach(b=>{director.key(b.start,[b.from[0]+b.cam[0],5.6,b.from[1]+b.cam[1]],[b.from[0],2.9,b.from[1]],55)});
const capEl=document.getElementById('caption');
function setCaption(t){
  let word='';
  for(const b of timing.beats)for(const w of b.words)
    if(t>=w.start&&t<w.end)word=w.word.replace(/[.,!?]/g,'').toUpperCase();
  if(capEl.textContent!==word)capEl.textContent=word;
}
export function updateSceneAtTime(t){
  const i=beatAt(t),b=beats[i],u=clamp((t-b.start)/b.dur);
  const mp=mamadPose(t);mamad.applyPose(mp,t);
  for(const m of crowd)m.c.applyPose(crowdPose(m,t,b.crowd,mp.pos),t);
  let sp;
  if(b.seller==='wave'){sp=idlePose(new THREE.Vector3(6.6,0,5.3),-Math.PI/2,t,{expr:'happy',seed:26});
    sp.handR=[-1.5,4.5+Math.sin(t*6)*.25,.3]}
  else if(b.seller==='shock'){sp=surprisePose(new THREE.Vector3(6.6,0,5.3),-Math.PI/2,t,{expr:'shocked',k:.8})}
  else sp=idlePose(new THREE.Vector3(6.6,0,5.3),-Math.PI/2,t,{expr:'happy',seed:26,gesture:.7});
  seller.applyPose(sp,t);
  // motor lewat sekali di tengah + parkir jauh selain itu
  const motorBeat=CFG.motorBeat;
  const motorP=(motorBeat!=null&&i===motorBeat)?new THREE.Vector3(2.55,0,-14+u*28):new THREE.Vector3(2.55,0,-21);
  env.movingMotor.position.copy(motorP);
  for(const w of env.movingMotor.userData.wheels)w.rotation.x=(motorP.z+21)/.4;
  // faktor x-ray: penuh sampai beat xrayUntil, memudar selama beat itu (B3 beat5)
  let fx=1;
  if(CFG.xrayUntil<90){fx=i<CFG.xrayUntil-1?1:(i===CFG.xrayUntil-1?1-smooth(u):0)}
  for(const{x,m,normal,xray,op}of xrayMats.map(o=>({x:0,...o}))){
    m.opacity=lerp(.97,op,fx);m.color.copy(normal).lerp(xray,fx*.75);
    m.depthWrite=fx<.5;m.emissiveIntensity=.35*fx;
  }
  for(const m of edgeMats)m.opacity=.95*fx;
  // prop aktif di samping Mamad (sisi berlawanan kamera), interior menghadap kamera
  for(const[name,g]of Object.entries(props)){
    g.visible=(b.prop===name);
    if(g.visible){
      const side=Math.sign(b.cam[0])||1;
      g.position.set(side*1.62,0,mp.pos.z+1.0);
      g.rotation.y=-side*.14;g.scale.setScalar(1.12);
    }
  }
  // kucing
  const side=Math.sign(b.cam[0])||1;
  if(b.cat==='box'&&props.kardus.visible){
    cat.position.copy(props.kardus.position);cat.position.y=(b.glasses==='cat'?2.62:.55);
    cat.rotation.y=Math.PI+Math.sin(t*.7)*.15; // menghadap kamera dari dalam kardus
    catBody.position.y=Math.sin(t*2.0)*.03;catBody.rotation.x=.12;
    catLegs.forEach(l=>l.rotation.x=.5);
  }else{
    const cp=new THREE.Vector3(clamp(mp.pos.x-side*2.2,-3.2,3.2),0,mp.pos.z+1.4);
    cat.position.copy(cp);cat.rotation.y=Math.atan2(mp.pos.x-cp.x,mp.pos.z-cp.z);
    catBody.position.y=Math.sin(t*2.2)*.02;catBody.rotation.x=0;
    catLegs.forEach(l=>l.rotation.x=0);
  }
  catTail.rotation.z=Math.sin(t*2.6)*.35;
  catHead.rotation.y=Math.sin(t*.9)*.18;
  const meow=(CFG.meowBeats||[]).includes(i+1);
  catMouth.scale.y=(meow&&u>.3&&u<.75)?3.2:1;
  // kacamata: wajah Mamad / tangan / anak / kucing
  const headW=new THREE.Vector3();
  if(b.glasses==='mamad'){
    mamad.head.getWorldPosition(headW);
    const gy=mp.yaw+(mamad.pose.headYaw||0);
    const f=new THREE.Vector3(Math.sin(gy),0,Math.cos(gy));
    glasses.position.copy(headW).add(f.multiplyScalar(.74));glasses.position.y+=.02;
    glasses.rotation.set(0,gy,0);glasses.scale.setScalar(1);
  }else if(b.glasses==='hand'){
    glasses.position.copy(mamad.handWorld.R);glasses.position.y-=.15;
    glasses.rotation.set(.4,mp.yaw,.2);glasses.scale.setScalar(1);
  }else if(b.glasses==='anak'){
    anakM.c.head.getWorldPosition(headW);
    const f=new THREE.Vector3(Math.sin(anakM.c.pose.yaw),0,Math.cos(anakM.c.pose.yaw));
    glasses.position.copy(headW).add(f.multiplyScalar(.55));glasses.position.y+=.1;
    glasses.rotation.set(0,anakM.c.pose.yaw,0);glasses.scale.setScalar(.85);
  }else if(b.glasses==='cat'){
    glasses.position.copy(cat.position);glasses.position.y+=1.78;
    const f=new THREE.Vector3(Math.sin(cat.rotation.y),0,Math.cos(cat.rotation.y));
    glasses.position.add(f.multiplyScalar(.88));
    glasses.rotation.set(-.12,cat.rotation.y,0);glasses.scale.setScalar(1.0);
  }
  glasses.visible=true;
  for(const a of env.animated)a.f(t);
  // kamera tracking per beat (cut di awal beat), close-up punchline
  const dist=b.close?8.2:10.6;
  const cx=clamp(lerp(b.from[0],b.to[0],u)+b.cam[0],-3.15,3.15);
  const cz=lerp(b.from[1],b.to[1],u)-dist*(1-.06*u);
  camera.position.set(cx+Math.sin(t*1.7)*.035,(b.close?5.4:6.2)-u*.15+Math.sin(t*2.3+1)*.03,cz);
  camera.fov=(b.close?52:57)-u;camera.updateProjectionMatrix();
  camera.lookAt(b.prop?side*.35:mp.pos.x*.6,b.close?3.1:2.75,mp.pos.z+.4);
  // jangan biarkan figuran menutupi kamera/Mamad
  const occludes=(pos)=>{
    const a=camera.position,bb=new THREE.Vector3(mp.pos.x,2.9,mp.pos.z);
    const ab=bb.clone().sub(a),ap=pos.clone().add(new THREE.Vector3(0,2.9,0)).sub(a);
    const uu=ap.dot(ab)/ab.lengthSq();
    if(uu<.12||uu>.88)return Math.hypot(pos.x-a.x,pos.z-a.z)<7.0;
    const closest=a.clone().add(ab.multiplyScalar(uu));
    return pos.clone().add(new THREE.Vector3(0,2.9,0)).distanceTo(closest)<2.25;
  };
  for(const m of crowd){const p=m.c.root.position;
    const nearHero=Math.hypot(p.x-mp.pos.x,p.z-mp.pos.z)<3.4;
    const nearCam=Math.hypot(p.x-camera.position.x,p.z-camera.position.z)<9.5;
    let inProp=false;
    if(b.prop&&props[b.prop].visible){const pp=props[b.prop].position;
      inProp=Math.abs(p.x-pp.x)<2.0&&Math.abs(p.z-pp.z)<1.9;}
    m.c.root.visible=!occludes(p)&&!inProp&&!(b.crowd==='walk'&&(nearHero||nearCam));}
  cat.visible=true;
  for(const bub of bubbles){
    bub.mesh.visible=(bub.beat===i);
    if(bub.mesh.visible){
      anakM.c.root.visible=true;
      anakM.c.root.position.set(mp.pos.x-2.35,0,mp.pos.z+.7);
      anakM.c.root.rotation.y=Math.atan2(mp.pos.x-(mp.pos.x-2.35),mp.pos.z-(mp.pos.z+.7));
      const p=anakM.c.root.position;
      bub.mesh.position.set(clamp(p.x,-.25,.25),6.15,p.z);bub.mesh.scale.setScalar(.88);
      bub.mesh.lookAt(camera.position);
    }
  }
  setCaption(t);
}
function renderFrame(t){
  const t0=performance.now();updateSceneAtTime(t);renderer.render(scene,camera);
  return{ms:performance.now()-t0,drawCalls:renderer.info.render.calls,
    triangles:renderer.info.render.triangles,...matStats()};
}
window.__render=renderFrame;window.__update=updateSceneAtTime;window.__duration=DURATION;
window.__qc=()=>{
  const crowdQ={members:[...crowd.map(m=>({c:m.c})),{c:seller}]};
  const qc=runQC({sample:t=>updateSceneAtTime(t),hero:mamad,camera,
    obstacles:env.obstacles,clearance:env.clearance,crowd:crowdQ,duration:DURATION,step:1/15});
  qc.metrics.beats=timing.beats.length;qc.metrics.words=timing.wordCount;
  qc.metrics.duration=+DURATION.toFixed(3);
  return qc;
};
window.__ready=true;
renderFrame(0);
