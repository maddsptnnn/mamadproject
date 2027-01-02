// Cerita Kota Mamad pipeline upgrade — arc "Kota yang Semua Kendaraannya Mogok"
// MODE 1 (1 hook sepeda Pak Pos, 2 ojek dorong, 3 reveal sirup SPBU).
// Deterministik updateSceneAtTime(t), narasi deadpan tanpa lip-sync,
// tertawa wajah saja, caption kata-per-kata dari timing.json.
import * as THREE from '../../../vendor/three.module.js';
import {Character,walkPose,idlePose,sitPose,laughPose,talkPose,blendPose} from '../../../lib/character.js';
import {buildGangWarung,applyLighting} from '../../../lib/environment.js';
import {CameraDirector,runQC} from '../../../lib/director.js';
import {mat,texMat,TEX,box,cyl,sph,clamp,lerp,smooth,stats as matStats} from '../../../lib/materials.js';
import {mergeStatic} from '../../../lib/merge.js';

const MODE=1;
const EXPR=["shocked", "confused", "panic", "shocked", "confused", "normal", "happy", "normal", "happy", "happy", "normal", "thinking", "shocked", "shocked", "confused", "normal", "thinking"];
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
const camera=new THREE.PerspectiveCamera(54,W/H,.1,160);
const lights=applyLighting(scene,MODE===2?'siang':'pagi');
const env=buildGangWarung(7);scene.add(env.group);
env.movingMotor.visible=false; // motor lingkungan parkir saja, bukan lalu lintas
window.__mergeStats=mergeStatic(env.group,[...env.animated.map(a=>a.o),env.movingMotor]);

const beatStart=i=>timing.beats[Math.min(i,16)].start;
function beatIndex(t){let i=0;timing.beats.forEach((b,j)=>{if(t>=b.start)i=j});return i}
// Mamad mendorong kendaraannya menyusuri gang -11 -> +10
const MZ0=-11,MZ1=10;
const mamadZ=t=>lerp(MZ0,MZ1,clamp(t/DURATION));
const mamadPos=t=>new THREE.Vector3(-0.9,0,mamadZ(t));
const pushDist=t=>(MZ1-MZ0)*clamp(t/DURATION);

const mamad=new Character({name:'mamad',skin:'#c98d5f',top:'#f06423',pants:'#2b3a55',
  shoes:'#f2f2f2',hair:'#1d1a1c',scale:.95,seed:11,detail:1});
scene.add(mamad.root);

// ---------- pembangun kendaraan (skala wajar, di bawah tinggi tokoh) ----------
function makeMotor(col){
  const m=new THREE.Group();const wheels=[];
  for(const wz of[-.82,.82]){const w=cyl(m,.42,.42,.18,mat('#22242a'),0,.42,wz,{rz:Math.PI/2,cast:true});wheels.push(w);
    cyl(m,.18,.18,.2,mat('#c9ccd2'),0,.42,wz,{rz:Math.PI/2})}
  box(m,.54,.52,1.8,mat(col),0,.8,0,{cast:true});
  box(m,.6,.34,.9,mat('#2b2e35'),0,1.12,-.4,{cast:true});
  box(m,.52,.66,.16,mat(col),0,1.1,.86,{rx:-.32,cast:true});
  cyl(m,.05,.05,1.0,mat('#3c4148'),0,1.58,.76,{rz:Math.PI/2,seg:7});
  sph(m,.14,mat('#fff2c8',{emissive:'#ffca6a',emissiveIntensity:.5}),0,1.34,.98);
  box(m,.46,.42,.55,mat(col),0,1.02,-1.05,{cast:true});
  m.userData.wheels=wheels;m.scale.setScalar(1.55);scene.add(m);return m;
}
function makeCar(col){
  const m=new THREE.Group();const wheels=[];
  box(m,2.0,.85,4.3,mat(col),0,.85,0,{cast:true});
  box(m,1.8,.8,2.2,mat(col),0,1.65,-.2,{cast:true});
  box(m,1.84,.55,2.0,new THREE.MeshLambertMaterial({color:'#9fd0e8',emissive:'#4a7a9a',emissiveIntensity:.25}),0,1.68,-.2);
  for(const[wx,wz]of[[-.95,1.45],[.95,1.45],[-.95,-1.45],[.95,-1.45]]){
    const w=cyl(m,.46,.46,.24,mat('#22242a'),wx,.46,wz,{rz:Math.PI/2,cast:true});wheels.push(w);
    cyl(m,.2,.2,.26,mat('#c9ccd2'),wx,.46,wz,{rz:Math.PI/2})}
  m.scale.setScalar(1.35);
  for(const sx of[-1,1])sph(m,.16,mat('#fff2c8',{emissive:'#ffca6a',emissiveIntensity:.45}),sx*.68,.95,2.16);
  m.userData.wheels=wheels;scene.add(m);return m;
}
function makeAngkot(){
  const m=new THREE.Group();const wheels=[];
  box(m,2.1,1.15,4.9,mat('#f2b233'),0,1.05,0,{cast:true});
  box(m,2.14,.95,4.2,mat('#f7e3c2'),0,2.05,-.25,{cast:true});
  box(m,2.18,.55,4.24,new THREE.MeshLambertMaterial({color:'#9fd0e8',emissive:'#4a7a9a',emissiveIntensity:.25}),0,2.15,-.25);
  box(m,2.2,.16,4.5,mat('#c23a30'),0,2.62,-.25,{cast:true});
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(1.7,.5),
    new THREE.MeshLambertMaterial({map:TEX.sign('ANGKOT','#173f7a','#ffffff')}));
  sign.position.set(0,2.05,2.47);m.add(sign);
  for(const[wx,wz]of[[-.98,1.6],[.98,1.6],[-.98,-1.6],[.98,-1.6]]){
    const w=cyl(m,.48,.48,.26,mat('#22242a'),wx,.48,wz,{rz:Math.PI/2,cast:true});wheels.push(w)}
  m.userData.wheels=wheels;m.scale.setScalar(1.3);scene.add(m);return m;
}
function makeBicycle(){
  const m=new THREE.Group();const wheels=[];
  for(const wz of[-.85,.85]){
    const w=new THREE.Mesh(new THREE.TorusGeometry(.52,.07,8,20),mat('#2b2e35'));
    w.position.set(0,.52,wz);w.rotation.y=Math.PI/2;w.castShadow=true;m.add(w);wheels.push(w);
    cyl(m,.05,.05,1.0,mat('#c9ccd2'),0,.52,wz,{rz:Math.PI/2,seg:6});
  }
  const bar=(x,y,z,len,rx)=>{const b=cyl(m,.05,.05,len,mat('#1f8a70'),x,y,z,{seg:7,cast:true});b.rotation.x=rx;return b};
  bar(0,1.05,0,1.7,Math.PI/2-.18);bar(0,.85,.45,1.15,Math.PI/2+.75);bar(0,.85,-.45,1.15,Math.PI/2-.75);
  box(m,.42,.14,.55,mat('#6b4a2e'),0,1.32,-.55,{cast:true});           // sadel
  cyl(m,.05,.05,.85,mat('#3c4148'),0,1.42,.82,{rz:Math.PI/2,seg:7});   // setang
  sph(m,.11,mat('#ffd94a',{emissive:'#c9a227',emissiveIntensity:.6}),.3,1.5,.82); // bel
  box(m,.85,.6,.7,texMat(TEX.wood('#9a7248',23,[1,1])),0,1.0,-1.15,{cast:true}); // keranjang surat
  box(m,.7,.16,.55,mat('#f4ead2'),0,1.36,-1.15);
  m.userData.wheels=wheels;m.scale.setScalar(1.5);scene.add(m);return m;
}
function spin(veh,dist){for(const w of veh.userData.wheels)w.rotation.x=dist/.45}

// ---------- kendaraan utama + kerumunan pendorong ----------
const mamadMotor=makeMotor('#c23a30');
const bicycle=makeBicycle();
const SKINS=['#c98d5f','#a9744a','#e0aa7e','#8a5a38','#d69a68'];
function person(cfg){
  const c=new Character({name:cfg.name,skin:cfg.skin,top:cfg.top,pants:cfg.pants,
    shoes:'#f2f2f2',hair:'#241c16',scale:cfg.scale??.95,seed:cfg.seed,detail:cfg.detail??0});
  if(cfg.acc==='cap'){const cap=new THREE.Group();cap.position.y=.62;c.head.add(cap);
    cyl(cap,.72,.76,.34,mat(cfg.accCol||'#173f7a'),0,.12,0,{seg:14,cast:true});
    box(cap,.85,.07,.75,mat(cfg.accCol||'#173f7a'),0,.02,.82)}
  if(cfg.acc==='peci')cyl(c.head,.66,.72,.44,mat('#16161c'),0,.78,0,{seg:14,cast:true});
  if(cfg.acc==='bag'){box(c.chest,.75,.9,.34,mat('#c23a30'),0,.25,-.72,{cast:true});
    box(c.arm.L.hand,.55,.7,.3,mat('#f2e3c2'),0,-.65,.1,{cast:true})}
  if(cfg.acc==='apron'){box(c.chest,1.45,1.55,.09,mat('#14532d'),0,-.12,.58);
    box(c.chest,.8,.5,.06,mat('#ffffff'),0,-.5,.64)}
  scene.add(c.root);return c;
}
// pendorong: [tokoh, kendaraan, laneX, offsetZ relatif Mamad, jarak tokoh di belakang kendaraan]
const pushers=[];
function addPusher(cfg,veh,lane,off,behind=1.9){
  const c=person(cfg);pushers.push({c,veh,lane,off,behind,seed:cfg.seed});return c;
}
addPusher({name:'sopirAngkot',skin:SKINS[3],top:'#2f6fd0',pants:'#3a3f47',seed:41,detail:1,acc:'cap'},makeAngkot(),1.75,-4.8,4.3);
addPusher({name:'penumpangAngkot',skin:SKINS[0],top:'#e87fb0',pants:'#54423a',seed:42,acc:'bag'},null,0.55,-4.8,4.3);
addPusher({name:'bapakMobil',skin:SKINS[1],top:'#7a4fd0',pants:'#274435',seed:43,detail:1,acc:'peci'},makeCar('#2f6fd0'),-2.2,-11.5,3.7);
addPusher({name:'ibuMotor',skin:SKINS[2],top:'#f2b233',pants:'#6b4a2e',seed:44,detail:1,acc:'bag'},makeMotor('#1f9e6a'),2.45,4.6,2.6);
addPusher({name:'pemudaMotor',skin:SKINS[3],top:'#e2574c',pants:'#2b3a55',seed:45,acc:'cap'},makeMotor('#2b3a55'),-2.5,-6.2,2.6);
addPusher({name:'nenekMotor',skin:SKINS[4],top:'#8fc7a8',pants:'#54423a',seed:46,scale:.9},makeMotor('#e87fb0'),2.5,-9.8,2.6);
// pejalan kaki hidup (arah sama & berlawanan)
const walkers=[];
function addWalker(cfg,lane,z0,speed,yaw=0){
  const c=person(cfg);walkers.push({c,lane,z0,speed,yaw,seed:cfg.seed});return c;
}
addWalker({name:'ibuBelanja',skin:SKINS[0],top:'#e87fb0',pants:'#54423a',seed:51,detail:1,acc:'bag'},-3.0,-18,.42);
addWalker({name:'anakSekolah',skin:SKINS[4],top:'#f4f4f4',pants:'#c23a30',seed:52,scale:.68,detail:1},-2.95,-23,.44);
addWalker({name:'anakSekolah2',skin:SKINS[1],top:'#f4f4f4',pants:'#2b3a55',seed:53,scale:.66},-2.25,-24,.44);
addWalker({name:'bapakJalan',skin:SKINS[2],top:'#1f9e6a',pants:'#3a3f47',seed:54,acc:'peci'},3.05,24,-.38,Math.PI);
addWalker({name:'ibuJalan',skin:SKINS[3],top:'#f2b233',pants:'#6b4a2e',seed:55,acc:'bag'},-3.05,28,-.36,Math.PI);
// Pak Pos + tokoh khusus per mode
const pakPos=person({name:'pakPos',skin:SKINS[1],top:'#f06423',pants:'#3a3f47',seed:61,detail:1,acc:'cap',accCol:'#c23a30'});
const seller=person({name:'seller',skin:SKINS[2],top:'#1f8a70',pants:'#54423a',seed:26,scale:.93,detail:1,acc:'apron'});
const passenger=person({name:'penumpangOjek',skin:SKINS[0],top:'#e87fb0',pants:'#54423a',seed:62,detail:1,acc:'bag'});
const montir=person({name:'montir',skin:SKINS[3],top:'#2b4a7a',pants:'#22242c',seed:63,detail:1,acc:'cap'});
const satpam=person({name:'satpam',skin:SKINS[3],top:'#2b4a7a',pants:'#22242c',seed:64,detail:1,acc:'cap'});
const petugas=person({name:'petugasSpbu',skin:SKINS[2],top:'#c23a30',pants:'#3a3f47',seed:65,detail:1,acc:'cap',accCol:'#c23a30'});
const anakKap=person({name:'anakKap',skin:SKINS[4],top:'#1f9e6a',pants:'#2b3a55',seed:66,scale:.62,detail:1});
passenger.root.visible=MODE===2;montir.root.visible=MODE===2;satpam.root.visible=MODE===2;
petugas.root.visible=MODE===3;

// ---------- properti per mode: papan, antrian motor, drum sirup, kucing ----------
function signBoard(text,sub,x,z,col='#173f7a'){
  const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
  for(const sx of[-1,1])cyl(g,.09,.09,5.6,mat('#5c5148'),sx*1.5,2.8,0,{seg:8,cast:true});
  const s=new THREE.Mesh(new THREE.PlaneGeometry(3.0,1.3),
    new THREE.MeshLambertMaterial({map:TEX.sign(text,col,'#ffffff',sub),side:THREE.DoubleSide}));
  s.position.y=5.0;g.add(s);return g;
}
let drums=[],pump=null,sirupBottle=null,queueMotors=[];
if(MODE===2){
  signBoard('BENGKEL','MOGOK? ANTRI DULU',3.0,-6,'#8a2a1e');
  for(let i=0;i<5;i++){const m=makeMotor(['#c23a30','#2f6fd0','#f2b233','#1f9e6a','#7a4fd0'][i]);
    m.position.set(2.75,0,-9+i*3.4);queueMotors.push(m)}
}
if(MODE===3){
  signBoard('SPBU','BENSIN ASLI DI SINI',3.0,-1,'#c23a30');
  pump=new THREE.Group();pump.position.set(2.85,0,-3.2);scene.add(pump);
  box(pump,1.1,2.6,.8,mat('#c23a30'),0,1.3,0,{cast:true});
  box(pump,.85,.8,.06,mat('#f4ead2'),0,2.0,.43);
  box(pump,.6,.35,.06,mat('#22242c'),0,1.35,.43);
  cyl(pump,.07,.07,1.6,mat('#22242c'),.68,1.2,.2,{seg:7});
  for(let i=0;i<5;i++){
    const d=new THREE.Group();d.position.set(2.8,0,-8.5+i*2.1);scene.add(d);
    cyl(d,.62,.62,1.7,mat('#e87fb0'),0,.85,0,{seg:16,cast:true});
    cyl(d,.64,.64,.14,mat('#c23a6a'),0,1.74,0,{seg:16});
    const lab=new THREE.Mesh(new THREE.PlaneGeometry(.95,.5),
      new THREE.MeshLambertMaterial({map:TEX.sign('SIRUP','#ffffff','#c23a6a')}));
    lab.position.set(0,.95,.64);d.add(lab);drums.push(d);
  }
  sirupBottle=new THREE.Group();sirupBottle.position.set(2.85,2.6,-3.2);scene.add(sirupBottle);
  cyl(sirupBottle,.34,.4,1.15,new THREE.MeshLambertMaterial({color:'#e83a6a',transparent:true,opacity:.85}),0,.58,0,{seg:14,cast:true});
  cyl(sirupBottle,.13,.2,.4,mat('#c23a6a'),0,1.32,0,{seg:10});
  cyl(sirupBottle,.15,.15,.16,mat('#ffd94a'),0,1.58,0,{seg:10});
}
// kucing oranye tidur di tengah jalan (mode 1) / pinggir (mode lain)
const cat=new THREE.Group();scene.add(cat);
box(cat,.95,.6,1.45,mat('#e88a2e'),0,.42,0,{cast:true});
box(cat,.86,.72,.8,mat('#e88a2e'),0,.62,.82,{cast:true});
for(const sx of[-1,1]){const ear=box(cat,.26,.4,.12,mat('#e88a2e'),sx*.28,1.12,.82,{cast:true});ear.rotation.z=sx*-.25;
  box(cat,.13,.06,.05,mat('#22242c'),sx*.2,.68,1.24)}
const catTail=new THREE.Group();catTail.position.set(0,.55,-.72);cat.add(catTail);
box(catTail,.18,.8,.18,mat('#e88a2e'),0,.32,-.15,{cast:true}).rotation.x=.6;
cat.position.set(MODE===1?0.75:-3.0,0,MODE===1?-1.5:6.5);cat.rotation.y=.5;
// es teh di tangan Mamad (mode 1 beat 12)
const esTeh=new THREE.Group();scene.add(esTeh);
cyl(esTeh,.2,.15,.5,new THREE.MeshLambertMaterial({color:'#d88a3a',transparent:true,opacity:.8}),0,0,0,{seg:12});
cyl(esTeh,.035,.035,.55,mat('#e2574c'),.08,.4,0,{seg:6}).rotation.z=-.25;

// ---------- pose pendorong ----------
function pushPose(pos,t,dist,expr,seed){
  const p=walkPose(pos,0,t,dist,{speed:1.6,expr,armAmp:.25});
  p.handL=[.62,2.05,1.02];p.handR=[-.62,2.05,1.02];   // dua tangan dorong ke depan
  p.spinePitch=.2;p.chestPitch=.1;p.headPitch=-.05;
  return p;
}
function mamadPoseAt(t){
  const bi=beatIndex(t),expr=EXPR[bi],pos=mamadPos(t),dist=pushDist(t);
  const laughBeat=(MODE===2&&bi===10)||(MODE===3&&(bi===6||bi===16));
  if(laughBeat&&MODE!==3||(MODE===3&&bi===16)){
    const p=walkPose(pos,0,t,dist,{speed:1.4,expr:'laughing',armAmp:.2});
    p.handL=[.62,2.05,1.02];p.handR=[-.62,2.05,1.02];p.spinePitch=.16;
    if(MODE===3&&bi===16)p.headYaw=-.5;
    return p;
  }
  const p=pushPose(pos,t,dist,expr,11);
  if(bi===0)p.headYaw=.55;                              // menoleh kota sunyi
  if(MODE===1&&bi>=12)p.headYaw=.7;                     // menatap sepeda Pak Pos
  if(MODE===2&&bi===7)p.headYaw=-.6;
  if(MODE===3&&bi>=3&&bi<=5)p.headPitch=.35;            // menatap tangki sirup
  if(MODE===3&&bi===13){p.handR=[-1.5,4.3,.3];p.headYaw=.3} // motor nyala, tangan naik
  if(MODE===1&&bi===11){p.handL=[.75,3.3,.65]}          // minum es teh
  return p;
}
// posisi sepeda Pak Pos: menyalip Mamad sekitar beat 14 (mode 1/2);
// mode 3 berhenti di depan lalu didorong Mamad di beat 16-17.
function bicycleZ(t){
  if(MODE===3){
    const stopZ=mamadZ(beatStart(15))+3.4;
    if(t<beatStart(14))return lerp(-26,stopZ,clamp(t/beatStart(14)));
    if(t<beatStart(15))return stopZ;
    return mamadZ(t)+2.5;                              // didorong Mamad
  }
  const passT=beatStart(13)+1.2;
  return lerp(-27,mamadZ(passT)+16,clamp(t/(passT+7)));
}

// ---------- kamera: depan 3/4 bergantian sisi, framing hero 40-60% ----------
const director=new CameraDirector(camera,env.obstacles);
director.followHero=false;
for(let i=0;i<9;i++){
  const tt=i/8*DURATION,side=i%2?1:-1;
  director.key(tt,[side*2.0,7.1,mamadZ(tt)+8.9],[-0.55,2.4,mamadZ(tt)-1.4],54);
}
director.key(DURATION,[0.4,7.4,mamadZ(DURATION)+9.6],[-0.7,2.4,mamadZ(DURATION)-1.2],54);

const capEl=document.getElementById('caption');
function setCaption(t){
  let word='';
  for(const b of timing.beats)for(const w of b.words)
    if(t>=w.start&&t<w.end)word=w.word.replace(/[.,!?]/g,'').toUpperCase();
  if(capEl.textContent!==word)capEl.textContent=word;
}
export function updateSceneAtTime(t){
  const bi=beatIndex(t),mp=mamadPoseAt(t);
  mamad.applyPose(mp,t);
  const mPos=mamadPos(t);
  // motor Mamad di depannya; mode 3 beat 16-17 parkir di kiri (Mamad dorong sepeda)
  if(MODE===3&&bi>=15){
    const parkZ=mamadZ(beatStart(15))+2.65;
    mamadMotor.position.set(-2.55,0,parkZ);mamadMotor.rotation.y=.15;
  }else{
    mamadMotor.position.set(mPos.x,0,mPos.z+2.65);mamadMotor.rotation.y=0;
    spin(mamadMotor,pushDist(t));
  }
  // sepeda + Pak Pos
  const bz=bicycleZ(t);
  const bikeLane=MODE===3&&bi>=15?mPos.x:1.25;
  bicycle.position.set(bikeLane,0,bz);bicycle.rotation.y=0;spin(bicycle,bz+27);
  if(MODE===3&&bi>=15){ // Pak Pos jalan di samping sepedanya yang didorong Mamad
    const p=walkPose(new THREE.Vector3(.75,0,mPos.z+.4),0,t,pushDist(t),{speed:1.5,expr:'happy'});
    p.headYaw=-.6;pakPos.applyPose(p,t);
  }else if(MODE===3&&bi===14){ // berhenti, rantai lepas: jongkok lihat rantai
    const p=idlePose(new THREE.Vector3(.35,0,bz-.4),.7,t,{expr:'confused',seed:61});
    p.spinePitch=.4;p.headPitch=.45;p.handR=[-.7,1.4,.8];pakPos.applyPose(p,t);
  }else{ // mengayuh: duduk, kaki memutar, satu tangan dadah saat menyalip
    const p=sitPose(new THREE.Vector3(bikeLane,0,bz-.6),0,t,{expr:'happy',seatH:1.95});
    const pedal=Math.sin(t*5.2);
    p.footL=[.5,.8+pedal*.35,.5+pedal*.35];p.footR=[-.5,.8-pedal*.35,.5-pedal*.35];
    p.stance={L:false,R:false};
    p.handL=[.62,2.5,1.85];p.handR=[-.62,2.5,1.85];p.spinePitch=.22;
    if(bi>=13&&bi<=15)p.handR=[-1.45,4.35,.25];       // dadah santai
    pakPos.applyPose(p,t);
  }
  // pendorong + kendaraan mereka (mode 3 kendaraan menyala & melaju beat 11+)
  const goK=MODE===3?smooth((t-beatStart(10))/6):0;
  for(const pu of pushers){
    const baseZ=mPos.z+pu.off;
    const vehZ=baseZ+goK*14*(pu.veh?1:0);
    if(pu.veh){pu.veh.position.set(pu.lane,0,vehZ);pu.veh.rotation.y=0;spin(pu.veh,pushDist(t)+goK*14)}
    const riding=goK>.55&&pu.veh&&pu.veh!==undefined&&pu.c.name!=='penumpangAngkot';
    if(riding&&pu.veh.geometry===undefined&&pu.behind<2.5){ // pengendara motor naik lagi
      const p=sitPose(new THREE.Vector3(pu.lane,0,vehZ-.4),0,t,{expr:'happy',seatH:1.8});
      p.footL=[.62,.42,.55];p.footR=[-.62,.42,.55];p.handL=[.48,2.35,1.02];p.handR=[-.48,2.35,1.02];
      p.stance={L:false,R:false};pu.c.applyPose(p,t);
    }else{
      const expr=MODE===3&&bi>=10?'happy':(bi===14&&MODE===1?'shocked':'normal');
      const p=pushPose(new THREE.Vector3(pu.lane,0,baseZ-pu.behind),t,pushDist(t)+pu.off,expr,pu.seed);
      if(MODE===1&&bi>=13)p.headYaw=.65;
      pu.c.applyPose(p,t);
    }
  }
  // anak duduk di kap mobil bapakMobil
  const carP=pushers[2];
  const kap=sitPose(new THREE.Vector3(carP.lane,0,mPos.z+carP.off+goK*14+1.5),0,t,{expr:'happy',seatH:2.15});
  kap.handR=[-1.3,3.6,.3];kap.footL=[.5,.95,.9];kap.footR=[-.5,.95,.9];kap.stance={L:false,R:false};
  anakKap.applyPose(kap,t);
  // pejalan kaki
  for(const wk of walkers){
    const z=wk.z0+wk.speed*t;
    const p=walkPose(new THREE.Vector3(wk.lane,0,z),wk.yaw,t,Math.abs(wk.speed)*t,
      {speed:2.2,expr:MODE===1&&bi>=13?'shocked':'happy',armAmp:.8});
    wk.c.applyPose(p,t);
  }
  // ibu warung di counter
  const sp=talkPose(env.anchors.seller.clone(),-Math.PI/2,t,{expr:'happy',dialogue:false});
  seller.applyPose(sp,t);
  // mode 2: penumpang ojek dorong duduk di motor Mamad beat 9-15
  if(MODE===2){
    if(bi>=8&&bi<=14){
      const p=sitPose(new THREE.Vector3(mPos.x,0,mPos.z+2.1),0,t,{expr:bi===10?'laughing':'happy',seatH:1.8});
      p.footL=[.62,.42,.55];p.footR=[-.62,.42,.55];p.stance={L:false,R:false};
      p.handL=[.55,2.3,.75];p.handR=[-.55,2.3,.75];
      if(bi===10)p.headYaw=-.7;
      passenger.applyPose(p,t);
    }else{
      const p=idlePose(new THREE.Vector3(2.9,0,mPos.z+1.2),-2.4,t,{expr:'happy',seed:62});
      p.handR=[-1.4,4.2,.3];passenger.applyPose(p,t);   // melambai manggil
    }
    // montir di bengkel + satpam atur lalu lintas
    const mp2=idlePose(new THREE.Vector3(1.6,0,-2.2),2.6,t,{expr:'confused',seed:63});
    mp2.handR=[-.8,3.4+Math.sin(t*6)*.25,.7];mp2.headPitch=.3;montir.applyPose(mp2,t);
    const stp=idlePose(new THREE.Vector3(-3.0,0,mPos.z+0.8),.4,t,{expr:'normal',seed:64});
    if(bi===12){stp.handR=[-.3,4.35,.62];stp.handL=[1.5,3.2,.2]}else{stp.handL=[1.45,3.0,.15];stp.handR=[-1.45,3.0,.15]}
    satpam.applyPose(stp,t);
  }
  // mode 3: petugas SPBU + drum sirup muncul beat 8+
  if(MODE===3){
    const pp=bi>=2&&bi<=5
      ?idlePose(new THREE.Vector3(2.25,0,mPos.z+2.7),Math.PI+.5,t,{expr:'confused',seed:65})
      :idlePose(new THREE.Vector3(1.7,0,-3.0),-2.2,t,{expr:'happy',seed:65});
    if(bi>=2&&bi<=5){pp.spinePitch=.35;pp.headPitch=.4;pp.handR=[-.7,1.6,.85]}
    if(bi===9)pp.handR=[-.9,3.2,.8];
    petugas.applyPose(pp,t);
    drums.forEach((d,i)=>{d.visible=bi>=7;d.scale.setScalar(bi>=7?clamp((t-beatStart(7)-i*.25)/.5,.01,1):.01)});
    if(sirupBottle)sirupBottle.rotation.y=Math.sin(t*1.4)*.25;
  }
  catTail.rotation.z=Math.sin(t*2.4)*.35;
  esTeh.visible=MODE===1&&bi===11;
  if(esTeh.visible){esTeh.position.copy(mamad.handWorld.L);esTeh.position.y+=.25}
  for(const a of env.animated)a.f(t);
  director.update(t,mp.pos);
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
  const crowd={members:[...pushers.map(p=>({c:p.c})),...walkers.map(w=>({c:w.c})),
    {c:pakPos},{c:seller},{c:anakKap},
    ...(MODE===2?[{c:passenger},{c:montir},{c:satpam}]:[]),
    ...(MODE===3?[{c:petugas}]:[])]};
  const qc=runQC({sample:t=>updateSceneAtTime(t),hero:mamad,camera,
    obstacles:env.obstacles,clearance:env.clearance,crowd,duration:DURATION,step:1/15});
  qc.metrics.beats=timing.beats.length;qc.metrics.words=timing.wordCount;
  qc.metrics.duration=+DURATION.toFixed(3);qc.metrics.mode=MODE;
  return qc;
};
window.__ready=true;
renderFrame(0);
