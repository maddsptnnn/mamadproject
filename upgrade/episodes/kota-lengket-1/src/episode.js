// Semua Benda di Kota Ini Lengket! 😱🍯 (Bagian 1) — arc Kota yang Semua Bendanya Lengket, pipeline upgrade.
// Narasi deadpan tanpa lip-sync, tertawa wajah saja, caption kata-per-kata.
import * as THREE from '../../../vendor/three.module.js';
import {Character,walkPose,idlePose,sitPose,pickUpPose,surprisePose,laughPose,
  jumpPose,blendPose} from '../../../lib/character.js';
import {buildGangWarung,applyLighting} from '../../../lib/environment.js';
import {CameraDirector,runQC} from '../../../lib/director.js';
import {mat,texMat,TEX,box,cyl,sph,clamp,lerp,smooth,stats as matStats} from '../../../lib/materials.js';
import {mergeStatic} from '../../../lib/merge.js';

const CFG={"light": "pagi", "motorBeat": 11, "meowBeat": 14, "beats": [{"expr": "shocked", "pose": "pull", "from": [0.2, 13], "to": [0.2, 13], "yaw": 2.9, "cam": [-3.1, -8], "chalk": 1, "sign": 0, "crowd": "normal", "ojek": "parked", "seller": "wave", "goo": 1, "truck": 0, "spray": 0, "anchor": null}, {"expr": "panic", "pose": "pull", "from": [0.2, 12.6], "to": [0.2, 12.6], "yaw": 2.9, "cam": [3.1, -8], "chalk": 1, "sign": 0, "crowd": "normal", "ojek": "parked", "seller": "wave", "goo": 1, "truck": 0, "spray": 0, "anchor": null}, {"expr": "confused", "pose": "stuckwalk", "from": [0.2, 12], "to": [-0.4, 7.5], "yaw": null, "cam": [-3.1, -9], "chalk": 1, "sign": 0, "crowd": "normal", "ojek": "parked", "seller": "wave", "goo": 1, "truck": 0, "spray": 0, "anchor": null}, {"expr": "shocked", "pose": "pull", "from": [-2.9, 6.5], "to": [-2.9, 6.5], "yaw": -1.57, "cam": [2.8, -7], "chalk": 1, "sign": 0, "crowd": "normal", "ojek": "parked", "seller": "idle", "goo": 1, "truck": 0, "spray": 0, "anchor": [-3.9, 3.2, 6.5]}, {"expr": "panic", "pose": "pull", "from": [-2.7, 6.5], "to": [-2.7, 6.5], "yaw": -1.57, "cam": [2.8, -6], "chalk": 1, "sign": 0, "crowd": "normal", "ojek": "parked", "seller": "idle", "goo": 1, "truck": 0, "spray": 0, "anchor": [-3.9, 3.2, 6.5]}, {"expr": "confused", "pose": "stuckwalk", "from": [-0.4, 5.5], "to": [0.0, 1.5], "yaw": null, "cam": [-3.1, -9], "chalk": 1, "sign": 0, "crowd": "stuck", "ojek": "parked", "seller": "idle", "goo": 1, "truck": 0, "spray": 0, "anchor": null}, {"expr": "thinking", "pose": "idle", "from": [0.0, 1.5], "to": [0.0, 1.5], "yaw": 2.7, "cam": [3.1, -7], "chalk": 1, "sign": 0, "crowd": "stuck", "ojek": "parked", "seller": "idle", "goo": 1, "truck": 0, "spray": 0, "anchor": null}, {"expr": "normal", "pose": "walk", "from": [0.0, 1.5], "to": [0.6, 5.3], "yaw": null, "cam": [-3.1, -8], "chalk": 1, "sign": 0, "crowd": "stuck", "ojek": "parked", "seller": "stuck", "goo": 1, "truck": 0, "spray": 0, "anchor": null}, {"expr": "confused", "pose": "point", "from": [0.9, 5.3], "to": [0.9, 5.3], "yaw": 1.57, "cam": [-3.1, -7], "chalk": 1, "sign": 0, "crowd": "stuck", "ojek": "parked", "seller": "stuck", "goo": 1, "truck": 0, "spray": 0, "anchor": null}, {"expr": "panic", "pose": "pull", "from": [0.9, 5.3], "to": [0.9, 5.3], "yaw": -2.6, "cam": [-3.1, -7], "chalk": 1, "sign": 0, "crowd": "stuck", "ojek": "parked", "seller": "stuck", "goo": 1, "truck": 0, "spray": 0, "anchor": [5.2, 3.4, 5.3]}, {"expr": "shocked", "pose": "shake", "from": [0.9, 5.3], "to": [0.9, 5.3], "yaw": -2.6, "cam": [-3.1, -6], "chalk": 1, "sign": 0, "crowd": "stuck", "ojek": "parked", "seller": "stuck", "goo": 1, "truck": 0, "spray": 0, "anchor": [5.2, 3.4, 5.3]}, {"expr": "confused", "pose": "idle", "from": [-0.6, -2], "to": [-0.6, -2], "yaw": 2.6, "cam": [3.1, -8], "chalk": 1, "sign": 0, "crowd": "stuck", "ojek": "parked", "seller": "idle", "goo": 1, "truck": 0, "spray": 0, "anchor": null}, {"expr": "thinking", "pose": "point", "from": [-0.6, -2], "to": [-0.6, -2], "yaw": 2.9, "cam": [3.1, -7], "chalk": 1, "sign": 0, "crowd": "stuck", "ojek": "sad", "seller": "idle", "goo": 1, "truck": 0, "spray": 0, "anchor": null}, {"expr": "normal", "pose": "walk", "from": [-0.6, -2], "to": [-0.8, -6], "yaw": null, "cam": [-3.1, -8], "chalk": 1, "sign": 0, "crowd": "stuck", "ojek": "sad", "seller": "idle", "goo": 1, "truck": 0, "spray": 0, "anchor": null}, {"expr": "confused", "pose": "idle", "from": [-0.8, -6], "to": [-0.8, -6], "yaw": 2.7, "cam": [-3.1, -7], "chalk": 1, "sign": 0, "crowd": "stuck", "ojek": "sad", "seller": "idle", "goo": 1, "truck": 0, "spray": 0, "anchor": null}, {"expr": "panic", "pose": "shake", "from": [-0.8, -6], "to": [-0.8, -6], "yaw": 2.9, "cam": [3.1, -7], "chalk": 1, "sign": 0, "crowd": "stuck", "ojek": "sad", "seller": "stuck", "goo": 1, "truck": 0, "spray": 0, "anchor": null}, {"expr": "suspicious", "pose": "crouch", "from": [-0.5, -8], "to": [-0.5, -8], "yaw": 2.9, "cam": [-3.1, -6], "chalk": 1, "sign": 0, "crowd": "stuck", "ojek": "sad", "seller": "idle", "goo": 1, "truck": 0, "spray": 0, "anchor": null}, {"expr": "shocked", "pose": "surprise", "from": [-0.5, -8], "to": [-0.5, -8], "yaw": 3.14, "cam": [-3.1, -7], "chalk": 1, "sign": 0, "crowd": "stuck", "ojek": "sad", "seller": "idle", "goo": 1, "truck": 0, "spray": 0, "anchor": null}]};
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
const lights=applyLighting(scene,CFG.light);
const env=buildGangWarung(11);scene.add(env.group);

// ---------- props: papan arah + tembok kapur ----------
function signTexture(){
  const c=document.createElement('canvas');c.width=640;c.height=220;
  const g=c.getContext('2d');g.fillStyle='#f7e8b0';g.fillRect(0,0,640,220);
  g.strokeStyle='#8a5a2a';g.lineWidth=18;g.strokeRect(9,9,622,202);
  g.fillStyle='#5e3a14';g.textAlign='center';g.font='900 74px Arial';
  g.fillText('AWAS LENGKET',320,92);g.font='900 96px Arial';g.fillText('———►',320,196);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;
}
const signPost=new THREE.Group();signPost.position.set(2.9,0,-10.2);scene.add(signPost);
cyl(signPost,.11,.13,6.7,mat('#6d6a62'),0,3.35,0,{seg:9,cast:true});
const signBoard=new THREE.Group();signBoard.position.y=6.35;signPost.add(signBoard);
const boardMesh=new THREE.Mesh(new THREE.BoxGeometry(2.6,.92,.09),
  new THREE.MeshLambertMaterial({map:signTexture()}));
boardMesh.position.x=0;boardMesh.castShadow=true;signBoard.add(boardMesh);
env.clearance.push({min:new THREE.Vector3(1.5,5.86,-10.75),max:new THREE.Vector3(4.3,6.86,-9.65),label:'papan arah'});

function chalkTexture(n){
  const c=document.createElement('canvas');c.width=512;c.height=352;
  const g=c.getContext('2d');g.fillStyle='#6b4a2e';g.fillRect(0,0,512,352);
  g.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<40;i++)g.fillRect((i*97)%512,(i*61)%352,60,8);
  g.strokeStyle='#c97a24';g.lineWidth=24;g.lineCap='round';
  for(let i=0;i<n;i++){const x=296+(i-(n-1)/2)*72,y=118;
    g.beginPath();g.moveTo(x-30,y-64);g.lineTo(x+30,y+64);
    g.moveTo(x+30,y-64);g.lineTo(x-30,y+64);g.stroke();}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;
}
const chalkMats=[0,1,2,3,4,5,6].map(n=>new THREE.MeshLambertMaterial({map:chalkTexture(n)}));
const chalkWall=new THREE.Mesh(new THREE.PlaneGeometry(3.4,2.34),chalkMats[0]);
chalkWall.position.set(-3.96,3.35,0.5);chalkWall.rotation.y=Math.PI/2;scene.add(chalkWall);
const chalkStick=box(scene,.09,.09,.42,mat('#ffffff'),0,-5,0,{cast:true});
const gorengan=sph(scene,.3,mat('#c98a3a'),0,-5,0,{cast:true});

box(scene,.9,.18,6.4,mat('#7a5a3a'),3.55,.78,5.3,{cast:true});
for(const bz of[2.6,5.3,8.0])box(scene,.8,.72,.18,mat('#5c4630'),3.55,.36,bz);

// ---------- props lengket: genangan sirup, untaian, truk tangki, semprotan ----------
const gooMat=new THREE.MeshLambertMaterial({color:'#b45a12',transparent:true,opacity:.72});
const puddles=[];
for(let i=0;i<26;i++){
  const px=Math.sin(i*12.9898)*2.9, pz=14-i*1.25+Math.cos(i*7.3)*.5;
  const p=sph(scene,1,gooMat,px,.05,pz); p.scale.set(1.1+(i%4)*.35,.07,.8+(i%3)*.3); puddles.push(p);
}
const strandMat=new THREE.MeshLambertMaterial({color:'#d97c1e',transparent:true,opacity:.9});
function makeStrand(){const m=new THREE.Mesh(new THREE.CylinderGeometry(.05,.09,1,7),strandMat);m.visible=false;scene.add(m);return m}
const strandHand=makeStrand(),strandFootL=makeStrand(),strandFootR=makeStrand();
function setStrand(m,a,b){
  m.visible=true; const mid=a.clone().add(b).multiplyScalar(.5); m.position.copy(mid);
  const d=b.clone().sub(a); m.scale.set(1,Math.max(.1,d.length()),1);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());
}
// toples kerupuk di tangan ibu warung
const jar=new THREE.Group(); scene.add(jar);
cyl(jar,.52,.52,1.15,new THREE.MeshLambertMaterial({color:'#cfeaf2',transparent:true,opacity:.45}),0,0,0,{seg:14});
cyl(jar,.55,.55,.16,mat('#c23a30'),0,.65,0,{seg:14});
for(let i=0;i<5;i++)sph(jar,.24,mat('#e8c98a'),Math.sin(i*2.4)*.25,-.3+(i%3)*.3,Math.cos(i*2.4)*.25);
// truk tangki sirup di ujung gang
const truck=new THREE.Group(); truck.position.set(0,0,-20.5); scene.add(truck);
{
  const tank=cyl(truck,1.55,1.55,6.4,mat('#d8dde3'),0,2.6,-1.2,{rx:Math.PI/2,seg:20,cast:true});
  cyl(truck,1.57,1.57,.5,mat('#e2574c'),0,2.6,-3.4,{rx:Math.PI/2,seg:20});
  cyl(truck,1.57,1.57,.5,mat('#e2574c'),0,2.6,1.0,{rx:Math.PI/2,seg:20});
  box(truck,2.5,1.9,1.9,mat('#2f6fd0'),0,1.85,3.1,{cast:true});
  box(truck,2.3,.95,.12,mat('#bfe3f2'),0,2.45,4.08);
  box(truck,2.6,.5,8.6,mat('#3a3f47'),0,.95,-.2,{cast:true});
  for(const wz of[-3.2,-1.6,3.1])for(const wx of[-1.25,1.25])
    cyl(truck,.62,.62,.3,mat('#22242a'),wx,.62,wz,{rz:Math.PI/2,cast:true});
  cyl(truck,.16,.16,.9,mat('#8a8f96'),0,1.15,2.0,{seg:9}); // katup
  const drip=sph(truck,.17,gooMat,0,.62,2.0); drip.name='drip';
  const tc=document.createElement('canvas');tc.width=512;tc.height=160;
  const tg=tc.getContext('2d');tg.fillStyle='#f7e8b0';tg.fillRect(0,0,512,160);
  tg.fillStyle='#8a4a10';tg.textAlign='center';tg.font='900 58px Arial';
  tg.fillText('SIRUP GULA',256,70);tg.font='900 44px Arial';tg.fillText('PABRIK PERMEN',256,128);
  const tt=new THREE.CanvasTexture(tc);tt.colorSpace=THREE.SRGBColorSpace;
  const label=new THREE.Mesh(new THREE.PlaneGeometry(3.4,1.05),new THREE.MeshLambertMaterial({map:tt}));
  label.position.set(-1.58,2.6,-1.2);label.rotation.y=-Math.PI/2;truck.add(label);
  const label2=label.clone();label2.position.x=1.58;label2.rotation.y=Math.PI/2;truck.add(label2);
}
// semprotan air (kerucut translusen) dari arah warung/ember
const spray=new THREE.Mesh(new THREE.ConeGeometry(1.5,6,14,1,true),
  new THREE.MeshLambertMaterial({color:'#7ec8f2',transparent:true,opacity:.4,side:THREE.DoubleSide}));
spray.visible=false; scene.add(spray);
// kursi warung yang ikut terangkat (punchline B3)
const benchSeat=box(scene,.9,.18,1.6,mat('#7a5a3a'),0,-5,0,{cast:true});

window.__mergeStats=mergeStatic(env.group,[...env.animated.map(a=>a.o),env.movingMotor,signPost,chalkWall,truck,jar,spray,benchSeat,strandHand,strandFootL,strandFootR,...puddles]);

// ---------- cast ----------
function accessory(c,kind,color='#c23a30'){
  if(kind==='cap'){const cap=new THREE.Group();cap.position.y=.62;c.head.add(cap);
    cyl(cap,.72,.76,.34,mat(color),0,.12,0,{seg:14,cast:true});box(cap,.85,.07,.75,mat(color),0,.02,.82)}
  if(kind==='peci')cyl(c.head,.66,.72,.44,mat('#16161c'),0,.78,0,{seg:14,cast:true});
  if(kind==='bag'){box(c.chest,.75,.9,.34,mat(color),0,.25,-.72,{cast:true});
    box(c.arm.L.hand,.55,.7,.3,mat('#f2e3c2'),0,-.65,.1,{cast:true})}
  if(kind==='apron'){box(c.chest,1.45,1.55,.09,mat('#14532d'),0,-.12,.58);
    box(c.chest,.8,.5,.06,mat('#ffffff'),0,-.5,.64)}
}
const mamad=new Character({name:'mamad',skin:'#c98d5f',top:'#f06423',pants:'#2b3a55',
  shoes:'#f2f2f2',hair:'#1d1a1c',scale:.95,seed:11,detail:1});
scene.add(mamad.root);
const seller=new Character({name:'seller',skin:'#e0aa7e',top:'#1f8a70',pants:'#54423a',
  shoes:'#f2f2f2',hair:'#241c16',scale:.93,seed:26,detail:1});
accessory(seller,'apron');scene.add(seller.root);
const ojek=new Character({name:'ojek',skin:'#a9744a',top:'#1f9e6a',pants:'#3a3f47',
  shoes:'#f2f2f2',hair:'#241c16',scale:.95,seed:41,detail:1});
accessory(ojek,'cap','#14532d');scene.add(ojek.root);
const rider=new Character({name:'rider',skin:'#8a5a38',top:'#2f6fd0',pants:'#3a3f47',
  shoes:'#f2f2f2',hair:'#241c16',scale:.95,seed:29,detail:1});
accessory(rider,'cap','#173f7a');scene.add(rider.root);

// motor ojek (parkir / boncengan)
const ojekMotor=new THREE.Group();scene.add(ojekMotor);
{
  const wheels=[];
  for(const wz of[-.78,.78]){const w=cyl(ojekMotor,.4,.4,.17,mat('#22242a'),0,.4,wz,{rz:Math.PI/2,cast:true});wheels.push(w);
    cyl(ojekMotor,.17,.17,.19,mat('#c9ccd2'),0,.4,wz,{rz:Math.PI/2})}
  box(ojekMotor,.52,.5,1.7,mat('#1f9e6a'),0,.78,0,{cast:true});
  box(ojekMotor,.58,.34,.85,mat('#2b2e35'),0,1.08,-.38,{cast:true});
  box(ojekMotor,.5,.62,.16,mat('#1f9e6a'),0,1.05,.82,{rx:-.32,cast:true});
  cyl(ojekMotor,.05,.05,.95,mat('#3c4148'),0,1.52,.72,{rz:Math.PI/2,seg:7});
  sph(ojekMotor,.13,mat('#fff2c8',{emissive:'#ffca6a',emissiveIntensity:.65}),0,1.28,.94);
  box(ojekMotor,.44,.4,.55,mat('#14532d'),0,.98,-1.02,{cast:true});
  ojekMotor.userData.wheels=wheels;
}

// crowd warga bervariasi
const SKINS=['#c98d5f','#a9744a','#e0aa7e','#8a5a38','#d69a68'];
const CROWD_CFG=[
 {name:'ibu1',top:'#e87fb0',pants:'#54423a',skin:SKINS[0],seed:31,detail:1,acc:'bag',lane:-1.9,dir:-1,speed:1.55,off:4},
 {name:'ibu2',top:'#f2b233',pants:'#6b4a2e',skin:SKINS[2],seed:32,detail:1,acc:'bag',lane:2.0,dir:1,speed:1.35,off:14},
 {name:'satpam',top:'#2b4a7a',pants:'#22242c',skin:SKINS[3],seed:33,detail:1,acc:'cap',lane:-2.5,dir:1,speed:1.7,off:22},
 {name:'penjual',top:'#f4f4f4',pants:'#3a3f47',skin:SKINS[1],seed:34,detail:1,acc:'peci',lane:1.6,dir:-1,speed:1.25,off:9},
 {name:'anak',top:'#1f9e6a',pants:'#2b3a55',skin:SKINS[4],seed:35,scale:.68,detail:1,lane:-1.4,dir:1,speed:2.0,off:27},
 {name:'bapak',top:'#7a4fd0',pants:'#274435',skin:SKINS[0],seed:36,acc:'peci',lane:2.5,dir:-1,speed:1.45,off:18},
 {name:'nenek',top:'#8fc7a8',pants:'#54423a',skin:SKINS[4],seed:39,scale:.9,lane:-2.2,dir:-1,speed:1.1,off:31},
];
const crowd=CROWD_CFG.map(cfg=>{
  const c=new Character({name:cfg.name,skin:cfg.skin,top:cfg.top,pants:cfg.pants,
    shoes:'#f2f2f2',hair:'#241c16',scale:cfg.scale??.95,seed:cfg.seed,detail:cfg.detail??0});
  if(cfg.acc)accessory(c,cfg.acc,cfg.name==='satpam'?'#173f7a':'#c23a30');
  scene.add(c.root);return{c,cfg};
});
const whistle=box(scene,.16,.14,.34,mat('#c9ccd2'),0,-5,0,{cast:true});
// gerobak penjual bakso mengikuti penjual
const cart=new THREE.Group();scene.add(cart);
box(cart,1.9,1.0,1.15,texMat(TEX.wood('#7a5230',11,[2,1])),0,1.25,0,{cast:true});
box(cart,1.35,.8,.95,new THREE.MeshLambertMaterial({color:'#cfeaf2',transparent:true,opacity:.38}),0,2.15,0);
box(cart,2.2,.08,1.5,texMat(TEX.awning('#e2574c','#f4ead2',[2,1])),0,3.05,0,{cast:true});
for(const sx of[-1,1]){cyl(cart,.04,.04,1.3,mat('#6d6a62'),sx*.95,2.45,.62,{seg:7});
  cyl(cart,.42,.42,.12,mat('#26282e'),sx*.8,.42,.6,{rx:Math.PI/2,cast:true})}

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

// ---------- beat staging ----------
const beats=CFG.beats;
let distAcc=0;
beats.forEach((b,i)=>{
  b.start=timing.beats[i].start;b.end=timing.beats[i].end;b.dur=b.end-b.start;
  b.len=Math.hypot(b.to[0]-b.from[0],b.to[1]-b.from[1]);b.dist0=distAcc;distAcc+=b.len;
});
function beatAt(t){let i=0;beats.forEach((b,j)=>{if(t>=b.start)i=j});return i}
function mamadPose(t){
  const i=beatAt(t),b=beats[i],u=clamp((t-b.start)/b.dur);
  const pos=new THREE.Vector3(lerp(b.from[0],b.to[0],u),0,lerp(b.from[1],b.to[1],u));
  const dx=b.to[0]-b.from[0],dz=b.to[1]-b.from[1];
  let yaw=b.yaw!=null?b.yaw:(Math.hypot(dx,dz)>.05?Math.atan2(dx,dz):0);
  const dist=b.dist0+b.len*u,expr=b.expr;let p;
  switch(b.pose){
    case 'run': p=walkPose(pos,yaw,t,dist,{speed:4.6,expr,armAmp:1.55});p.spinePitch=.16;break;
    case 'backward': p=walkPose(pos,yaw,t,dist,{speed:2.2,expr,armAmp:.7,lookYaw:.2});break;
    case 'chalk': p=idlePose(pos,yaw,t,{expr,seed:11});
      p.handR=[-.25,3.55+Math.sin(t*7)*.34,.95];p.handL=[1.25,2.1,.1];p.headYaw=-.25;p.chestYaw=-.2;break;
    case 'point': p=idlePose(pos,yaw,t,{expr,seed:11});
      p.handR=[-.45,3.75,.95];p.handL=[1.25,2.1,.1];p.headPitch=-.08;break;
    case 'surprise': p=surprisePose(pos,yaw,t,{expr,k:smooth(u*2.2)});break;
    case 'jump': p=jumpPose(pos,yaw,t,{expr,k:u});break;
    case 'crouch': p=pickUpPose(pos,yaw,t,{expr,k:.82,target:[.75,.55,.8]});
      p.headYaw=.45;p.handL=[1.15,1.5,.55];break;
    case 'turnsign': p=idlePose(pos,yaw,t,{expr,seed:11});
      p.handR=[-.5,4.15,.85];p.handL=[1.25,2.1,.1];p.headPitch=-.28;break;
    case 'eat': p=idlePose(pos,yaw,t,{expr,seed:11});
      {const bite=smooth((u-.35)/.25)*(1-smooth((u-.72)/.25));
       p.handR=[lerp(-.8,-.28,bite),lerp(2.3,4.0,bite),lerp(.65,.5,bite)];
       p.handL=[.8,2.3,.65];p.headPitch=lerp(.05,.28,bite);}break;
    case 'laugh': p=laughPose(pos,yaw,t);break;
    case 'ride': p=sitPose(pos.clone().add(new THREE.Vector3(0,.78,.95)),Math.PI,t,{expr,seatH:1.3});
      p.footL=[.62,.42,.55];p.footR=[-.62,.42,.55];
      p.handL=[.55,2.6,1.05];p.handR=[-.55,2.6,1.05];p.spinePitch=.18;break;
    case 'pull': p=idlePose(pos,yaw,t,{expr,seed:11});
      {const k=Math.sin(u*Math.PI*3)*.5+.5;
       p.handR=[-.55,3.3,.95];p.handL=[1.25,2.1,.1];p.spinePitch=-.14-k*.12;p.headPitch=.12;}break;
    case 'stuckwalk': p=walkPose(pos,yaw,t,dist,{speed:1.5,expr,armAmp:1.3,lookYaw:Math.sin(t*1.2)*.25});
      p.spinePitch=.1;break;
    case 'shake': p=idlePose(pos,yaw,t,{expr,seed:11});
      p.handR=[-1.3,4.3+Math.sin(t*11)*.35,.5];p.handL=[1.3,4.3+Math.cos(t*11)*.35,.5];
      p.headYaw=Math.sin(t*9)*.18;break;
    case 'chain': p=idlePose(pos,yaw,t,{expr,seed:11});
      p.handR=[-1.85,3.1,.15];p.handL=[1.85,3.1,.15];p.spinePitch=Math.sin(t*2)*.05;break;
    case 'sitstuck': p=sitPose(pos,yaw,t,{expr,seatH:.87});
      p.handR=[-.7,2.5,.7];p.handL=[.7,2.5,.7];break;
    case 'sitlift': p=sitPose(pos,yaw,t,{expr,seatH:.87});
      p.handR=[-.7,2.5,.7];p.handL=[.7,2.5,.7];
      if(u>.45){p.pos=pos.clone();p.pos.y=Math.sin((u-.45)/.55*Math.PI)*.55;p.spinePitch=-.12}
      p.stance={L:false,R:false};break;
    case 'idle': p=idlePose(pos,yaw,t,{expr,seed:11});break;
    default: p=walkPose(pos,yaw,t,dist,{speed:2.6,expr,lookYaw:Math.sin(t*.8)*.18});
  }
  if(t-b.start<.16||b.pose==='backward'||b.pose==='jump'||b.pose==='ride')p.stance={L:false,R:false}; // cut antar beat / gag jalan mundur
  return p;
}
function crowdPose(member,t,mode,beatU){
  const{cfg}=member;
  if(mode==='sit'){
    const spots=[[3.55,2.9],[3.55,3.9],[3.55,4.9],[3.55,5.9],[3.55,6.9],[3.55,7.9],[2.6,8.6]];
    const idx=CROWD_CFG.indexOf(cfg),s=spots[idx%spots.length];
    const p=sitPose(new THREE.Vector3(s[0],0,s[1]),-Math.PI/2,t,{expr:idx%3?'happy':'normal',seatH:.87});
    p.handR=[-.5,2.5+Math.max(0,Math.sin(t*2.8+idx))*.6,.7];p.headPitch=.18;
    if(cfg.name==='satpam'){p.handR=[-.3,4.35,.62]}
    return p;
  }
  if(mode==='stuck'||mode==='chain'){
    const idx=CROWD_CFG.indexOf(cfg);
    const spots=mode==='chain'
      ?[[-2.6,2.5],[-1.3,2.5],[1.3,2.5],[2.6,2.5],[-2.6,-3.5],[1.3,-3.5],[2.6,-3.5]]
      :[[-1.8,9.5],[-.9,9.5],[1.9,-0.5],[2.7,-0.5],[-2.2,-4.5],[-1.3,-4.5],[2.2,-7.5]];
    const s=spots[idx%spots.length];
    const sway=Math.sin(t*2.4+idx*1.7)*.16;
    const p=idlePose(new THREE.Vector3(s[0],0,s[1]),idx%2?2.6:-2.6,t,{expr:idx%3?'confused':'panic',seed:cfg.seed});
    p.handR=[-1.55,3.15+sway,.3];p.handL=[1.55,3.15-sway,.3];
    p.spinePitch=sway*.7;p.headYaw=Math.sin(t*1.8+idx)*.3;
    if(cfg.name==='satpam'){p.handR=[-.3,4.35,.62]}
    return p;
  }
  const dir=mode==='loop'||mode==='exit'?-1:cfg.dir;
  const speed=mode==='exit'?cfg.speed*1.25:cfg.speed;
  const span=36;
  let z=((cfg.off+dir*speed*t)%span+span)%span-19;
  if(mode==='exit')z=14-((cfg.off+speed*t)%38);
  const pos=new THREE.Vector3(cfg.lane,0,z),yaw=dir>0?0:Math.PI;
  const expr=mode==='loop'?'confused':(cfg.seed%3?'normal':'happy');
  const p=walkPose(pos,yaw,t,Math.abs(cfg.off+dir*speed*t),{speed,expr,armAmp:.85});
  if(cfg.name==='penjual'){p.handL=[.75,2.5,.95];p.handR=[-.75,2.5,.95]}
  if(cfg.name==='satpam'&&mode!=='normal'){p.handR=[-.3,4.35,.62];p.headPitch=.1}
  return p;
}
function ojekPose(t,mode,mamadPos){
  let pos,yaw=Math.PI,expr='normal',p;
  const motorAt=(x,z,ry)=>{ojekMotor.position.set(x,0,z);ojekMotor.rotation.y=ry;
    for(const w of ojekMotor.userData.wheels)w.rotation.x=(z+20)/.4};
  if(mode==='ride'){
    motorAt(mamadPos.x,mamadPos.z,Math.PI);
    pos=new THREE.Vector3(mamadPos.x,0,mamadPos.z-.55);
    p=sitPose(pos.clone().add(new THREE.Vector3(0,.62,-.25)),Math.PI,t,{expr:'normal',seatH:1.15});
    p.footL=[.62,.42,.55];p.footR=[-.62,.42,.55];
    p.handL=[.48,2.35,1.02];p.handR=[-.48,2.35,1.02];p.spinePitch=.16;
    return p;
  }
  if(mode==='sit'){
    motorAt(2.9,11.8,Math.PI);
    p=sitPose(new THREE.Vector3(3.55,0,4.4),-Math.PI/2,t,{expr:'laughing',seatH:.87});
    p.handR=[-.5,2.5+Math.max(0,Math.sin(t*3))*.6,.7];p.headPitch=.15;
    return p;
  }
  if(mode==='peek'||mode==='rotate'||mode==='caught'){
    motorAt(2.9,-13.8,Math.PI);
    pos=new THREE.Vector3(2.6,0,-11.35);yaw=-2.2;
    if(mode==='peek'){p=pickUpPose(pos,yaw,t,{expr:'suspicious',k:.55,target:[.7,.8,.8]});
      p.headYaw=.7+Math.sin(t*1.4)*.25}
    else if(mode==='rotate'){p=idlePose(pos,yaw,t,{expr:'suspicious',seed:41});
      p.handR=[-.4,4.3,.9];p.headPitch=-.3;p.headYaw=Math.sin(t*2)*.3}
    else{p=surprisePose(pos,yaw,t,{expr:'shocked',k:1})}
    return p;
  }
  // parked / sad: di motor dekat warung, atau dekat papan bila Mamad jauh
  const nearSign=mamadPos.z<-4&&mode==='sad';
  const mx=2.9,mz=nearSign?-13.8:11.8;
  motorAt(mx,mz,Math.PI);
  pos=new THREE.Vector3(mx,0,mz);
  p=sitPose(pos.clone().add(new THREE.Vector3(0,.62,-.25)),Math.PI,t,
    {expr:mode==='sad'?'sad':'normal',seatH:1.15});
  p.footL=[.62,.42,.55];p.footR=[-.62,.42,.55];
  p.handL=[.48,2.35,1.02];p.handR=[-.48,2.35,1.02];
  if(mode==='sad'){p.headPitch=.42;p.spinePitch=.22}
  return p;
}

// ---------- kamera: tracking per beat, cut di jeda ----------
const director=new CameraDirector(camera,env.obstacles);
director.followHero=false;
beats.forEach(b=>{
  const off=b.cam;
  director.key(b.start,[b.from[0]+off[0],5.6,b.from[1]+off[1]],[b.from[0],2.9,b.from[1]],55);
  director.key(Math.max(b.start+.01,b.end-.02),
    [b.to[0]+off[0]*.92,5.45,b.to[1]+off[1]*.92],[b.to[0],2.9,b.to[1]],54);
});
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
  for(const m of crowd)m.c.applyPose(crowdPose(m,t,b.crowd,u),t);
  // seller
  let sp;
  if(b.seller==='laugh'){sp=laughPose(new THREE.Vector3(6.6,0,5.3),-Math.PI/2,t);sp.handR=[-1.35,3.6,.75]}
  else if(b.seller==='wave'){sp=idlePose(new THREE.Vector3(6.6,0,5.3),-Math.PI/2,t,{expr:'happy',seed:26});
    sp.handR=[-1.5,4.5+Math.sin(t*6)*.25,.3]}
  else if(b.seller==='stuck'){sp=idlePose(new THREE.Vector3(6.6,0,5.3),-Math.PI/2,t,{expr:'confused',seed:26});
    sp.handR=[-1.15,3.7+Math.sin(t*3)*.18,.55];sp.handL=[1.1,2.2,.2];sp.spinePitch=-.08}
  else sp=idlePose(new THREE.Vector3(6.6,0,5.3),-Math.PI/2,t,{expr:b.seller==='happy'?'happy':'normal',seed:26,gesture:.7});
  seller.applyPose(sp,t);
  ojek.applyPose(ojekPose(t,b.ojek,mp.pos),t);
  // motor lewat (beat klakson) / parkir jauh
  const motorBeat=CFG.motorBeat;
  let motorP;
  if(motorBeat!=null&&i===motorBeat)motorP=new THREE.Vector3(2.55,0,-16+u*30);
  else motorP=new THREE.Vector3(2.55,0,-21);
  env.movingMotor.position.copy(motorP);
  for(const w of env.movingMotor.userData.wheels)w.rotation.x=(motorP.z+21)/.4;
  const rp=sitPose(motorP.clone().add(new THREE.Vector3(0,.62,-.25)),0,t,{expr:'normal',seatH:1.15});
  rp.footL=[.62,.42,.55];rp.footR=[-.62,.42,.55];
  rp.handL=[.48,2.35,1.02];rp.handR=[-.48,2.35,1.02];rp.spinePitch=.16;
  if(motorBeat!=null&&i===motorBeat)rp.handR=[-.9,3.9,.5]; // menunjuk warung
  rider.applyPose(rp,t);
  // papan arah berputar ke target beat
  const prevSign=i>0?beats[i-1].sign:b.sign;
  const signDeg=lerp(prevSign,b.sign,smooth(u/.45));
  signBoard.rotation.y=signDeg*Math.PI/180+Math.sin(t*1.3)*.02;
  chalkWall.material=chalkMats[clamp(b.chalk,0,6)];
  chalkStick.visible=b.pose==='chalk'||b.pose==='point';
  if(chalkStick.visible){chalkStick.position.copy(mamad.handWorld.R);chalkStick.position.y-=.25}
  gorengan.visible=b.pose==='eat';
  if(gorengan.visible){gorengan.position.copy(mamad.handWorld.R);gorengan.position.y-=.35}
  // gerobak + peluit mengikuti pemilik
  const penjual=crowd[3].c,satpam=crowd[2].c;
  const pf=new THREE.Vector3(Math.sin(penjual.pose.yaw),0,Math.cos(penjual.pose.yaw));
  cart.position.copy(penjual.root.position).add(pf.multiplyScalar(2.05));
  cart.rotation.y=penjual.pose.yaw;
  cart.visible=b.crowd!=='sit';
  const satHead=new THREE.Vector3();satpam.head.getWorldPosition(satHead);
  const sf=new THREE.Vector3(Math.sin(satpam.pose.yaw),0,Math.cos(satpam.pose.yaw));
  whistle.position.copy(satHead).add(sf.multiplyScalar(.72));whistle.position.y-=.28;
  whistle.visible=b.crowd==='loop'||b.crowd==='exit'||b.crowd==='sit';
  // kucing: dekat Mamad, meong pada beat-nya
  const catPos=new THREE.Vector3(clamp(mp.pos.x+(b.cam[0]<0?2.4:-2.4),-3.3,3.3),0,mp.pos.z+.6);cat.scale.setScalar(.82);
  cat.position.copy(catPos);cat.rotation.y=Math.atan2(mp.pos.x-catPos.x,mp.pos.z-catPos.z);
  catBody.position.y=Math.sin(t*2.2)*.02;
  catTail.rotation.z=Math.sin(t*2.6)*.3;
  catHead.rotation.y=Math.sin(t*.9)*.18;
  catMouth.scale.y=(CFG.meowBeat!=null&&i===CFG.meowBeat&&u>.35&&u<.7)?3.2:1;
  // props lengket per beat
  const prevGoo=i>0?beats[i-1].goo:b.goo;
  const gooNow=lerp(prevGoo,b.goo,smooth(u/.6));
  gooMat.opacity=.08+.64*gooNow;
  for(const p of puddles)p.visible=gooNow>.04;
  truck.visible=!!b.truck;
  const drip=truck.getObjectByName('drip');
  if(drip){const du=(t*.7)%1;drip.position.y=.95-du*.75;drip.scale.setScalar(.7+du*.6)}
  jar.position.set(5.35,3.75+((b.seller==='stuck')?Math.sin(t*3)*.18:0),5.3);
  jar.visible=b.seller==='stuck'||b.seller==='laugh'||b.seller==='happy';
  spray.visible=!!b.spray;
  if(spray.visible){
    spray.position.set(mp.pos.x+1.6,2.6,mp.pos.z+2.6);
    spray.rotation.set(1.15,0,.5+Math.sin(t*5)*.12);
  }
  if(b.anchor)setStrand(strandHand,mamad.handWorld.R,new THREE.Vector3(...b.anchor));
  else strandHand.visible=false;
  const feetGoo=b.goo>.3&&(b.pose==='pull'||b.pose==='stuckwalk'||b.pose==='shake'||b.pose==='jump');
  if(feetGoo){
    const fl=mamad.footWorld?mamad.footWorld.L:null,fr=mamad.footWorld?mamad.footWorld.R:null;
    if(fl)setStrand(strandFootL,fl,new THREE.Vector3(fl.x,.05,fl.z));else strandFootL.visible=false;
    if(fr)setStrand(strandFootR,fr,new THREE.Vector3(fr.x,.05,fr.z));else strandFootR.visible=false;
  }else{strandFootL.visible=false;strandFootR.visible=false}
  benchSeat.visible=b.pose==='sitstuck'||b.pose==='sitlift'||b.pose==='eat'||b.pose==='laugh';
  if(benchSeat.visible)benchSeat.position.set(3.55,.78+Math.max(0,mp.pos.y||0),5.3);
  chalkStick.visible=false;
  { // kamera tracking per beat, cut keras di awal beat (loop gag)
    const off=[clamp(b.cam[0],-3.15,3.15),Math.sign(b.cam[1])*Math.max(Math.abs(b.cam[1])*1.22,7.6)];
    const cx=clamp(lerp(b.from[0],b.to[0],u)+off[0]*(1-.08*u),-3.15,3.15);
    const cz=lerp(b.from[1],b.to[1],u)+off[1]*(1-.08*u);
    camera.position.set(cx+Math.sin(t*1.7)*.035,(b.pose==='ride'?5.0:5.6)-u*.15+Math.sin(t*2.3+1)*.03,cz);
    camera.fov=55-u;camera.updateProjectionMatrix();
    camera.lookAt(mp.pos.x,b.pose==='ride'?2.35:2.9,mp.pos.z);
  }
  for(const a of env.animated)a.f(t);
  // jangan biarkan figuran menutupi kamera
  const occludes=(pos)=>{
    const a=camera.position,b=new THREE.Vector3(mp.pos.x,2.9,mp.pos.z);
    const ab=b.clone().sub(a),ap=pos.clone().add(new THREE.Vector3(0,2.9,0)).sub(a);
    const u=ap.dot(ab)/ab.lengthSq();
    if(u<.12||u>.88)return Math.hypot(pos.x-a.x,pos.z-a.z)<5.5;
    const closest=a.clone().add(ab.multiplyScalar(u));
    return pos.clone().add(new THREE.Vector3(0,2.9,0)).distanceTo(closest)<1.9;
  };
  for(const m of crowd)m.c.root.visible=!occludes(m.c.root.position);
  cart.visible=cart.visible&&!occludes(cart.position);
  cat.visible=!occludes(cat.position);
  if(b.ojek!=='ride'&&b.ojek!=='caught'&&b.ojek!=='rotate')ojek.root.visible=!occludes(ojek.root.position);else ojek.root.visible=true;
  rider.root.visible=!(CFG.motorBeat!=null&&i===CFG.motorBeat)||!occludes(rider.root.position);
  setCaption(t);
}
function renderFrame(t){
  const t0=performance.now();
  updateSceneAtTime(t);
  renderer.render(scene,camera);
  return{ms:performance.now()-t0,drawCalls:renderer.info.render.calls,
    triangles:renderer.info.render.triangles,...matStats()};
}
window.__render=renderFrame;
window.__update=updateSceneAtTime;
window.__duration=DURATION;
window.__qc=()=>{
  const crowdQ={members:[...crowd.map(m=>({c:m.c})),{c:seller},{c:ojek}]};
  const qc=runQC({sample:t=>updateSceneAtTime(t),hero:mamad,camera,
    obstacles:env.obstacles,clearance:env.clearance,crowd:crowdQ,duration:DURATION,step:1/15});
  qc.metrics.beats=timing.beats.length;qc.metrics.words=timing.wordCount;
  qc.metrics.duration=+DURATION.toFixed(3);
  return qc;
};
window.__ready=true;
renderFrame(0);
