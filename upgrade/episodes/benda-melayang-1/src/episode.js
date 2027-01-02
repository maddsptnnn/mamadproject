// Gang yang Ujungnya Balik ke Awal — pipeline upgrade, deterministik.
// Narasi deadpan tanpa lip-sync, tertawa wajah saja, caption kata-per-kata.
import * as THREE from '../../../vendor/three.module.js';
import {Character,walkPose,idlePose,sitPose,pickUpPose,surprisePose,laughPose,
  jumpPose,blendPose} from '../../../lib/character.js';
import {buildGangWarung,applyLighting} from '../../../lib/environment.js';
import {CameraDirector,runQC} from '../../../lib/director.js';
import {mat,texMat,TEX,box,cyl,sph,clamp,lerp,smooth,stats as matStats} from '../../../lib/materials.js';
import {mergeStatic} from '../../../lib/merge.js';

const CFG={"light": "pagi", "stage": 1, "motorBeat": null, "meowBeat": null, "beats": [{"expr": "shocked", "pose": "surprise", "from": [0.2, 13], "to": [0.2, 13], "yaw": 2.9, "cam": [-3.1, -7], "crowd": "normal", "ojek": "parked", "seller": "wave", "chalk": 0, "sign": 0, "float": 1.1, "grate": 0, "remote": 0}, {"expr": "confused", "pose": "idle", "from": [0.0, 10.5], "to": [0.0, 10.5], "yaw": 2.7, "cam": [-3.1, -6], "crowd": "normal", "ojek": "parked", "seller": "wave", "chalk": 0, "sign": 0, "float": 1.1, "grate": 0, "remote": 0}, {"expr": "confused", "pose": "walk", "from": [0.0, 8.5], "to": [-0.4, 3.0], "yaw": null, "cam": [3.1, -9], "crowd": "normal", "ojek": "parked", "seller": "idle", "chalk": 0, "sign": 0, "float": 1.15, "grate": 0, "remote": 0}, {"expr": "normal", "pose": "walk", "from": [-0.4, 3.0], "to": [-0.6, -2.0], "yaw": null, "cam": [-3.1, -9], "crowd": "normal", "ojek": "parked", "seller": "wave", "chalk": 0, "sign": 0, "float": 1.15, "grate": 0, "remote": 0}, {"expr": "confused", "pose": "idle", "from": [-0.6, -2.0], "to": [-0.6, -2.0], "yaw": 2.6, "cam": [3.1, -7], "crowd": "normal", "ojek": "parked", "seller": "idle", "chalk": 0, "sign": 0, "float": 1.2, "grate": 0, "remote": 0}, {"expr": "normal", "pose": "idle", "from": [-0.6, -2.0], "to": [-0.6, -2.0], "yaw": 2.6, "cam": [-3.1, -6], "crowd": "normal", "ojek": "parked", "seller": "idle", "chalk": 0, "sign": 0, "float": 1.2, "grate": 0, "remote": 0}, {"expr": "shocked", "pose": "walk", "from": [-0.4, 1.0], "to": [-0.2, 6.0], "yaw": null, "cam": [-3.1, -9], "crowd": "normal", "ojek": "parked", "seller": "wave", "chalk": 0, "sign": 0, "float": 1.2, "grate": 0, "remote": 0}, {"expr": "confused", "pose": "idle", "from": [0.2, 7.2], "to": [0.2, 7.2], "yaw": 2.5, "cam": [-3.1, -6], "crowd": "normal", "ojek": "parked", "seller": "happy", "chalk": 0, "sign": 0, "float": 1.2, "grate": 0, "remote": 0}, {"expr": "normal", "pose": "walk", "from": [0.2, 7.0], "to": [0.0, 2.0], "yaw": null, "cam": [3.1, -9], "crowd": "normal", "ojek": "parked", "seller": "idle", "chalk": 0, "sign": 0, "float": 1.25, "grate": 0, "remote": 0}, {"expr": "thinking", "pose": "crouch", "from": [0.0, 2.0], "to": [0.0, 2.0], "yaw": 2.4, "cam": [-3.1, -6], "crowd": "normal", "ojek": "parked", "seller": "idle", "chalk": 0, "sign": 0, "float": 1.3, "grate": 0, "remote": 0}, {"expr": "suspicious", "pose": "walk", "from": [0.0, 2.0], "to": [-0.4, -4.0], "yaw": null, "cam": [3.1, -9], "crowd": "loop", "ojek": "parked", "seller": "idle", "chalk": 0, "sign": 0, "float": 1.3, "grate": 0, "remote": 0}, {"expr": "normal", "pose": "walk", "from": [-0.4, -4.0], "to": [-0.6, -9.0], "yaw": null, "cam": [-3.1, -9], "crowd": "loop", "ojek": "peek", "seller": "idle", "chalk": 0, "sign": 0, "float": 1.35, "grate": 0, "remote": 0}, {"expr": "thinking", "pose": "crouch", "from": [-0.6, -9.0], "to": [-0.6, -9.0], "yaw": 2.4, "cam": [3.1, -6], "crowd": "loop", "ojek": "peek", "seller": "idle", "chalk": 0, "sign": 0, "float": 1.35, "grate": 0, "remote": 0}, {"expr": "confused", "pose": "point", "from": [-0.6, -9.0], "to": [-0.6, -9.0], "yaw": 2.2, "cam": [-3.1, -6], "crowd": "loop", "ojek": "peek", "seller": "idle", "chalk": 0, "sign": 0, "float": 1.4, "grate": 0, "remote": 0}, {"expr": "shocked", "pose": "idle", "from": [0.4, -6.0], "to": [0.4, -6.0], "yaw": 2.9, "cam": [3.1, -7], "crowd": "loop", "ojek": "peek", "seller": "idle", "chalk": 0, "sign": 0, "float": 1.45, "grate": 0, "remote": 0}, {"expr": "panic", "pose": "run", "from": [0.4, -6.0], "to": [0.2, -12.0], "yaw": null, "cam": [-3.1, -8], "crowd": "loop", "ojek": "peek", "seller": "idle", "chalk": 0, "sign": 0, "float": 1.5, "grate": 1, "remote": 0}, {"expr": "suspicious", "pose": "idle", "from": [0.8, -12.5], "to": [0.8, -12.5], "yaw": 2.9, "cam": [-3.1, -6], "crowd": "loop", "ojek": "peek", "seller": "idle", "chalk": 0, "sign": 0, "float": 1.55, "grate": 1, "remote": 0}, {"expr": "panic", "pose": "surprise", "from": [0.8, -12.5], "to": [0.8, -12.5], "yaw": 2.9, "cam": [3.1, -6], "crowd": "loop", "ojek": "peek", "seller": "idle", "chalk": 0, "sign": 0, "float": 1.6, "grate": 1, "remote": 0}]};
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
  g.fillText('AWAS BENDA',320,92);g.font='900 96px Arial';g.fillText('MELAYANG!',320,196);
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
  const g=c.getContext('2d');g.fillStyle='#4a4238';g.fillRect(0,0,512,352);
  g.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<40;i++)g.fillRect((i*97)%512,(i*61)%352,60,8);
  g.strokeStyle='#ffffff';g.lineWidth=24;g.lineCap='round';
  for(let i=0;i<n;i++){const x=296+(i-(n-1)/2)*72,y=118;
    g.beginPath();g.moveTo(x-30,y-64);g.lineTo(x+30,y+64);
    g.moveTo(x+30,y-64);g.lineTo(x-30,y+64);g.stroke();}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;
}
const chalkMats=[0,1,2,3,4,5,6].map(n=>new THREE.MeshLambertMaterial({map:chalkTexture(n)}));
const chalkWall=new THREE.Mesh(new THREE.PlaneGeometry(3.4,2.34),chalkMats[0]);
chalkWall.position.set(-3.96,3.35,0.5);chalkWall.rotation.y=Math.PI/2;chalkWall.visible=false;scene.add(chalkWall);
const chalkStick=box(scene,.09,.09,.42,mat('#ffffff'),0,-5,0,{cast:true});
const gorengan=sph(scene,.3,mat('#c98a3a'),0,-5,0,{cast:true});

box(scene,.9,.18,6.4,mat('#7a5a3a'),3.55,.78,5.3,{cast:true});
for(const bz of[2.6,5.3,8.0])box(scene,.8,.72,.18,mat('#5c4630'),3.55,.36,bz);
window.__mergeStats=mergeStatic(env.group,[...env.animated.map(a=>a.o),env.movingMotor,signPost,chalkWall]);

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


// ---------- benda melayang: props + contact shadow + tali ikatan ----------
let FLOAT=1, GRATE=0, REMOTE=0;
function contactShadow(r){
  const m=new THREE.Mesh(new THREE.CircleGeometry(r,24),
    new THREE.MeshBasicMaterial({color:'#101408',transparent:true,opacity:.32,depthWrite:false}));
  m.rotation.x=-Math.PI/2;m.position.y=.025;scene.add(m);return m;
}
function setShadow(m,x,z,h,r){
  m.position.x=x;m.position.z=z;
  const s=1+h*.16;m.scale.set(s,s,1);
  m.material.opacity=clamp(.34-h*.055,.11,.34);
}
function makeRope(color='#3a6fd8'){
  const m=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,1,6),mat(color));
  m.castShadow=true;scene.add(m);return m;
}
const _up=new THREE.Vector3(0,1,0),_dir=new THREE.Vector3(),_mid=new THREE.Vector3();
function setRope(m,a,b){
  _dir.copy(b).sub(a);const len=_dir.length();
  _mid.copy(a).add(b).multiplyScalar(.5);m.position.copy(_mid);
  m.scale.set(1,len,1);m.quaternion.setFromUnitVectors(_up,_dir.normalize());
}
const floatProps=[];
function floatProp(g,x,z,factor,phase,shadowR,anchorX){
  g.position.set(x,0,z);scene.add(g);
  const p={g,x,z,factor,phase,shadow:contactShadow(shadowR),shadowR,
    rope:makeRope(phase%2?'#c23a30':'#3a6fd8'),anchor:new THREE.Vector3(anchorX,0.55,z+(phase%3-1)*.8)};
  floatProps.push(p);return p;
}
{ // sandal sepasang
  const g=new THREE.Group();
  for(const sx of[-.32,.32]){box(g,.5,.14,1.25,mat('#2f6fd0'),sx,.07,0,{cast:true});
    box(g,.46,.1,.3,mat('#173f7a'),sx,.24,.18,{rx:-.5,cast:true});}
  floatProp(g,-2.3,9.5,1.0,1,.85,-3.9);
}
{ // ember
  const g=new THREE.Group();
  cyl(g,.52,.42,.85,mat('#e2574c'),0,.43,0,{seg:14,cast:true});
  cyl(g,.46,.46,.08,mat('#7fc4e8'),0,.82,0,{seg:14});
  floatProp(g,2.4,4.5,.95,2,.7,3.9);
}
{ // kardus
  const g=new THREE.Group();
  box(g,1.15,1.0,1.15,texMat(TEX.wood('#b98a52',7,[1,1])),0,.5,0,{cast:true});
  box(g,1.2,.1,.3,mat('#8a6535'),0,1.02,0);
  floatProp(g,-2.5,-1.0,.9,3,.85,-3.9);
}
{ // meja warung + piring gorengan
  const g=new THREE.Group();
  box(g,1.9,.14,1.25,texMat(TEX.wood('#7a5230',5,[2,1])),0,1.05,0,{cast:true});
  for(const[lx,lz]of[[-.8,-.45],[.8,-.45],[-.8,.45],[.8,.45]])
    box(g,.13,1.0,.13,mat('#5c4630'),lx,.5,lz,{cast:true});
  cyl(g,.42,.3,.1,mat('#f4ead2'),-.4,1.17,0,{seg:14});
  for(let i=0;i<4;i++)sph(g,.15,mat('#c98a3a'),-.55+(i%2)*.3,1.3,-.15+Math.floor(i/2)*.3,{cast:true});
  cyl(g,.14,.11,.3,mat('#7fc4e8'),.55,1.27,.2,{seg:10});
  floatProp(g,-2.6,6.8,.85,4,1.15,-3.9);
}
{ // kursi plastik
  const g=new THREE.Group();
  box(g,.95,.12,.95,mat('#1f9e6a'),0,.85,0,{cast:true});
  box(g,.95,1.0,.12,mat('#1f9e6a'),0,1.45,-.42,{cast:true});
  for(const[lx,lz]of[[-.38,-.38],[.38,-.38],[-.38,.38],[.38,.38]])
    box(g,.11,.85,.11,mat('#177a50'),lx,.42,lz);
  floatProp(g,2.5,-5.5,.9,5,.75,3.9);
}
if(CFG.stage>=2){ // kulkas
  const g=new THREE.Group();
  box(g,1.25,2.5,1.1,mat('#dfe6ea'),0,1.25,0,{cast:true});
  box(g,1.27,.08,1.12,mat('#9fb2bc'),0,1.75,0);
  box(g,.08,.7,.08,mat('#5c6a72'),.5,1.35,.58);
  floatProp(g,-2.7,-7.5,.68,6,.95,-3.9);
}
if(CFG.stage>=2){ // kandang ayam + ayam tenang
  const g=new THREE.Group();
  box(g,1.3,.12,1.1,mat('#8a6535'),0,.06,0,{cast:true});
  box(g,1.3,.1,1.1,mat('#a87c48'),0,1.25,0,{cast:true});
  for(const[lx,lz]of[[-.6,-.48],[.6,-.48],[-.6,.48],[.6,.48]])
    box(g,.09,1.25,.09,mat('#8a6535'),lx,.62,lz);
  for(let i=0;i<5;i++)box(g,.045,1.1,.045,mat('#c9ccd2'),-.5+i*.25,.65,.52);
  sph(g,.34,mat('#f7f2e6'),0,.48,0,{cast:true});
  sph(g,.2,mat('#f7f2e6'),0,.82,.28,{cast:true});
  box(g,.16,.16,.1,mat('#e2574c'),0,1.02,.3);
  box(g,.2,.1,.22,mat('#f2b233'),0,.78,.5);
  floatProp(g,2.5,1.5,.8,7,.85,3.9);
}
const cartShadow=contactShadow(1.25),catShadow=contactShadow(.8),motorShadow=contactShadow(1.15);
// gorong-gorong + kipas raksasa (blower Pak RT)
const grate=new THREE.Group();grate.position.set(-1.8,0,-11.2);scene.add(grate);
box(grate,2.5,.22,2.5,mat('#5c6066'),0,.11,0,{cast:true});
box(grate,2.1,.1,2.1,mat('#14161c'),0,.2,0);
const fan=new THREE.Group();fan.position.y=.3;grate.add(fan);
{
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.92,.1,8,24),mat('#8a929c'));
  ring.rotation.x=Math.PI/2;ring.castShadow=true;fan.add(ring);
  for(let i=0;i<5;i++){const bl=box(fan,.34,.06,.85,mat('#c9ccd2'),0,0,.48,{cast:true});
    const holder=new THREE.Group();holder.rotation.y=i/5*Math.PI*2;fan.add(holder);
    holder.add(bl);bl.rotation.x=.55;}
  cyl(fan,.24,.24,.22,mat('#e2574c'),0,0,0,{seg:12,cast:true});
}
const grateLid=new THREE.Group();grateLid.position.set(0,.24,-1.15);grate.add(grateLid);
for(let i=0;i<6;i++)box(grateLid,2.2,.09,.22,mat('#3c4148'),0,0,.22+i*.38,{cast:true});
box(grateLid,.24,.12,2.3,mat('#3c4148'),-1.0,0,1.15);box(grateLid,.24,.12,2.3,mat('#3c4148'),1.0,0,1.15);
const grateShadow=contactShadow(1.5);setShadow(grateShadow,-1.8,-11.2,0,1.5);
// remote Pak RT
const remote=new THREE.Group();scene.add(remote);
box(remote,.36,.13,.62,mat('#22242c'),0,0,0,{cast:true});
cyl(remote,.11,.11,.07,mat('#e23a2e'),0,.09,.14,{seg:12});
cyl(remote,.07,.07,.07,mat('#f2b233'),0,.09,-.16,{seg:10});
const remoteShadow=contactShadow(.4);
// angin: daun/kertas berputar naik (deterministik)
const windBits=[];
for(let i=0;i<26;i++){
  const m=box(scene,.3,.03,.42,mat(i%3?'#f4ead2':'#8fc76a'),0,-5,0);
  m.material=new THREE.MeshLambertMaterial({color:i%3?'#f4ead2':'#8fc76a',transparent:true,opacity:.85});
  windBits.push({m,seed:i*1.618,z:-13+(i*1.13)%24,x:((i*37)%50)/10-2.5});
}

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
  const motorAt=(x,z,ry)=>{ojekMotor.position.set(x,FLOAT*.8,z);ojekMotor.rotation.y=ry;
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
    motorAt(2.35,10.6,Math.PI);
    p=sitPose(new THREE.Vector3(3.55,0,4.4),-Math.PI/2,t,{expr:'laughing',seatH:.87});
    p.handR=[-.5,2.5+Math.max(0,Math.sin(t*3))*.6,.7];p.headPitch=.15;
    return p;
  }
  if(mode==='peek'||mode==='rotate'||mode==='caught'){
    motorAt(2.35,-13.8,Math.PI);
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
  const mx=2.35,mz=nearSign?-13.8:10.6;
  motorAt(mx,mz,Math.PI);
  pos=new THREE.Vector3(mx,FLOAT*.8,mz);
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
  
  // benda melayang mengikuti level beat (interpolasi antar beat)
  {const pf=i>0?beats[i-1].float:b.float,pg=i>0?beats[i-1].grate:b.grate,pr=i>0?beats[i-1].remote:b.remote;
   const k=smooth(u/.5);FLOAT=lerp(pf,b.float,k);GRATE=lerp(pg,b.grate,k);REMOTE=lerp(pr,b.remote,k);}
  const mp=mamadPose(t);mamad.applyPose(mp,t);
  for(const m of crowd)m.c.applyPose(crowdPose(m,t,b.crowd,u),t);
  // seller
  let sp;
  if(b.seller==='laugh'){sp=laughPose(new THREE.Vector3(6.6,0,5.3),-Math.PI/2,t);sp.handR=[-1.35,3.6,.75]}
  else if(b.seller==='wave'){sp=idlePose(new THREE.Vector3(6.6,0,5.3),-Math.PI/2,t,{expr:'happy',seed:26});
    sp.handR=[-1.5,4.5+Math.sin(t*6)*.25,.3]}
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
  gorengan.visible=b.pose==='eat'||b.pose==='laugh';
  if(gorengan.visible){gorengan.position.copy(mamad.handWorld.R);gorengan.position.y-=.35}
  // gerobak + peluit mengikuti pemilik
  const penjual=crowd[3].c,satpam=crowd[2].c;
  const pf=new THREE.Vector3(Math.sin(penjual.pose.yaw),0,Math.cos(penjual.pose.yaw));
  cart.position.copy(penjual.root.position).add(pf.multiplyScalar(2.05));
  cart.rotation.y=penjual.pose.yaw;cart.position.y=Math.max(0,FLOAT*.88)+Math.sin(t*1.8)*.05*clamp(FLOAT,0,1);cart.rotation.z=Math.sin(t*1.3)*.03*clamp(FLOAT,0,1);
  cart.visible=b.crowd!=='sit';
  const satHead=new THREE.Vector3();satpam.head.getWorldPosition(satHead);
  const sf=new THREE.Vector3(Math.sin(satpam.pose.yaw),0,Math.cos(satpam.pose.yaw));
  whistle.position.copy(satHead).add(sf.multiplyScalar(.72));whistle.position.y-=.28;
  whistle.visible=b.crowd==='loop'||b.crowd==='exit'||b.crowd==='sit';
  // kucing: dekat Mamad, meong pada beat-nya
  const catPos=new THREE.Vector3(clamp(mp.pos.x+(b.cam[0]<0?2.4:-2.4),-3.3,3.3),0,mp.pos.z+.6);cat.scale.setScalar(.82);
  catPos.y=Math.max(0,FLOAT*1.02)+Math.sin(t*1.7)*.06*clamp(FLOAT,0,1);cat.position.copy(catPos);for(const leg of catLegs)leg.rotation.x=Math.sin(t*2.3+leg.position.x*4)*.16*clamp(FLOAT,0,1);catHead.rotation.z=.22*clamp(FLOAT,0,1);cat.rotation.y=Math.atan2(mp.pos.x-catPos.x,mp.pos.z-catPos.z);
  catBody.position.y=Math.sin(t*2.2)*.02;
  catTail.rotation.z=Math.sin(t*2.6)*.3;
  catHead.rotation.y=Math.sin(t*.9)*.18;
  catMouth.scale.y=(CFG.meowBeat!=null&&i===CFG.meowBeat&&u>.35&&u<.7)?3.2:1;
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
    return pos.clone().add(new THREE.Vector3(0,2.9,0)).distanceTo(closest)<2.6;
  };
  for(const m of crowd){const cp=m.c.root.position;m.c.root.visible=!occludes(cp)&&Math.hypot(cp.x-camera.position.x,cp.z-camera.position.z)>4.4&&Math.hypot(cp.x-mp.pos.x,cp.z-mp.pos.z)>2.35}
  cart.visible=cart.visible&&!occludes(cart.position)&&Math.hypot(cart.position.x-camera.position.x,cart.position.z-camera.position.z)>4.4&&Math.hypot(cart.position.x-mp.pos.x,cart.position.z-mp.pos.z)>2.7;
  cat.visible=!occludes(cat.position);
  if(b.ojek!=='ride'&&b.ojek!=='caught'&&b.ojek!=='rotate')ojek.root.visible=!occludes(ojek.root.position);else ojek.root.visible=true;
  ojekMotor.visible=b.ojek==='ride'||!occludes(ojekMotor.position);if(!ojekMotor.visible&&(b.ojek==='peek'||b.ojek==='parked'))ojek.root.visible=false;rider.root.visible=!(CFG.motorBeat!=null&&i===CFG.motorBeat)||!occludes(rider.root.position);

  // props melayang + contact shadow + tali ikatan
  for(const p of floatProps){
    const h=Math.max(0,FLOAT*p.factor)+Math.sin(t*1.9+p.phase*1.7)*.07*clamp(FLOAT,0,1);
    p.g.position.y=h;
    p.g.rotation.z=Math.sin(t*1.4+p.phase)*.045*clamp(FLOAT,0,1);
    p.g.rotation.x=Math.cos(t*1.1+p.phase*2)*.035*clamp(FLOAT,0,1);
    setShadow(p.shadow,p.x,p.z,h,p.shadowR);
    p.rope.visible=FLOAT>.25;
    if(p.rope.visible)setRope(p.rope,new THREE.Vector3(p.x,h+.5,p.z),p.anchor);
    p.g.visible=!occludes(p.g.position);p.shadow.visible=p.g.visible;p.rope.visible=p.rope.visible&&p.g.visible;
  }
  setShadow(cartShadow,cart.position.x,cart.position.z,cart.position.y,1.25);
  cartShadow.visible=cart.visible;
  setShadow(catShadow,cat.position.x,cat.position.z,cat.position.y,.8);
  catShadow.visible=cat.visible;
  setShadow(motorShadow,ojekMotor.position.x,ojekMotor.position.z,ojekMotor.position.y,1.15);
  // gorong-gorong: bergetar lalu terbuka, kipas berputar
  const rattle=GRATE>0.2&&GRATE<1.6?Math.sin(t*26)*.05:0;
  grateLid.rotation.x=-smooth(clamp(GRATE-1,0,1))*1.85+rattle;
  fan.visible=GRATE>1.35;
  fan.rotation.y=t*(2+FLOAT*7);
  // remote: melayang / di tangan Mamad / di paving (lalu ikut naik lagi)
  if(REMOTE<.5){remote.visible=false;remoteShadow.visible=false}
  else{
    remote.visible=true;remoteShadow.visible=true;
    if(REMOTE<1.5)remote.position.set(1.7,1.4+FLOAT*.55+Math.sin(t*2.1)*.09,4.6);
    else if(REMOTE<2.5){remote.position.copy(mamad.handWorld.R);remote.position.y-=.2}
    else remote.position.set(mp.pos.x+1.25,.1+Math.max(0,FLOAT-.15)*.9,mp.pos.z-1.1);
    remote.rotation.y=t*.7*(REMOTE<1.5?1:0)+.4;
    setShadow(remoteShadow,remote.position.x,remote.position.z,remote.position.y,.4);
    if(REMOTE>=2.5&&FLOAT<1.35){ // kucing mendarat di atas remote
      cat.position.set(remote.position.x,remote.position.y+.18,remote.position.z);
      cat.rotation.y=2.6;setShadow(catShadow,cat.position.x,cat.position.z,cat.position.y,.8);
    }
  }
  // angin berputar naik
  for(const w of windBits){
    const cyc=((t*.55+w.seed)%1);
    w.m.visible=FLOAT>.3;
    w.m.position.set(w.x+Math.sin(t*2+w.seed*7)*.55,.25+cyc*(1.2+FLOAT*1.15),w.z+Math.cos(t*1.6+w.seed*5)*.4);
    w.m.rotation.set(t*2.4+w.seed,t*3.1+w.seed*2,w.seed);
  }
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
