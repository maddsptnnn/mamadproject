// Episode penuh pipeline upgrade: "Satu Kota Antri di Belakang Gue!"
// Deterministik updateSceneAtTime(t). Narasi deadpan 160 kata/17 beat,
// caption kata-per-kata dari timing.json, tidak lip-sync narasi,
// tertawa wajah saja. Bangunan tinggi + QC head-clearance (revisi Achmad).
import * as THREE from '../../../vendor/three.module.js';
import {Character,walkPose,idlePose,sitPose,pickUpPose,surprisePose,laughPose,
  talkPose,blendPose,EXPRESSIONS} from '../../../lib/character.js';
import {buildGangWarung,applyLighting} from '../../../lib/environment.js';
import {CameraDirector,runQC} from '../../../lib/director.js';
import {mat,texMat,TEX,box,cyl,sph,clamp,lerp,smooth,stats as matStats} from '../../../lib/materials.js';
import {mergeStatic} from '../../../lib/merge.js';

const timing=await (await fetch('./timing.json')).json();
const DURATION=timing.totalDuration; // 64.746
const params=new URLSearchParams(location.search);
const W=+(params.get('w')||720),H=+(params.get('h')||1280);
const renderer=new THREE.WebGLRenderer({antialias:params.get('aa')!=='0',preserveDrawingBuffer:true});
renderer.setSize(W,H);renderer.setPixelRatio(1);
renderer.shadowMap.enabled=params.get('shadow')!=='0';renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
renderer.outputColorSpace=THREE.SRGBColorSpace;
document.getElementById('app').appendChild(renderer.domElement);
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(52,W/H,.1,160);
const lights=applyLighting(scene,'pagi');
const env=buildGangWarung(7);scene.add(env.group);
window.__mergeStats=mergeStatic(env.group,[...env.animated.map(a=>a.o),env.movingMotor]);

// ---------- Mamad (desain source: hoodie oranye, jeans, sepatu putih) ----------
const mamad=new Character({name:'mamad',skin:'#c98d5f',top:'#f06423',pants:'#2b3a55',
  shoes:'#f2f2f2',hair:'#1d1a1c',scale:.95,seed:11,detail:1});
scene.add(mamad.root);

// stiker NOMOR SATU di punggung hoodie
function stickerTexture(){
  const c=document.createElement('canvas');c.width=512;c.height=352;
  const g=c.getContext('2d');
  g.fillStyle='#ffd94a';g.fillRect(0,0,512,352);
  g.strokeStyle='#c23a30';g.lineWidth=26;g.strokeRect(20,20,472,312);
  g.fillStyle='#8a1e14';g.textAlign='center';g.font='900 118px Arial';
  g.fillText('NOMOR',256,150);g.font='900 150px Arial';g.fillText('SATU',256,300);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;
}
const sticker=new THREE.Mesh(new THREE.PlaneGeometry(1.55,1.07),
  new THREE.MeshLambertMaterial({map:stickerTexture(),side:THREE.DoubleSide}));
scene.add(sticker);

// ---------- trajectory Mamad (kunci posisi per beat) ----------
const KEYS=[ // [t,x,z]
  [0,-0.7,-13.5],[3.16,-0.6,-9.5],[6.25,-0.55,-6.2],[8.0,-0.55,-6.2],
  [10.27,1.0,-2.6],[14.02,0.9,0.2],[18.34,0.7,3.2],[22.06,0.7,3.2],
  [25.69,5.6,5.1],[29.65,7.0,6.5],[33.51,7.0,6.5],[37.19,6.55,5.55],
  [44.77,6.55,5.55],[46.2,3.1,5.6],[47.89,2.95,7.55],[49.9,3.1,5.6],
  [51.3,6.3,5.35],[52.31,7.55,5.3],[60.4,7.55,5.3],[61.4,3.1,6.4],
  [62.3,0.2,8.2],[64.75,0.2,8.2]];
const TANGENTS=KEYS.map((k,i)=>{
  const a=KEYS[Math.max(0,i-1)],b=KEYS[Math.min(KEYS.length-1,i+1)];
  const segLen=Math.hypot(KEYS[Math.min(KEYS.length-1,i+1)][1]-k[1],KEYS[Math.min(KEYS.length-1,i+1)][2]-k[2]);
  const prevLen=Math.hypot(k[1]-a[1],k[2]-a[2]);
  if(segLen<.01||prevLen<.01)return[0,0]; // berhenti beneran di key ini
  return[(b[1]-a[1])/(b[0]-a[0]),(b[2]-a[2])/(b[0]-a[0])];
});
function posAt(t){
  if(t<=KEYS[0][0])return new THREE.Vector3(KEYS[0][1],0,KEYS[0][2]);
  for(let i=0;i<KEYS.length-1;i++){
    const a=KEYS[i],b=KEYS[i+1];
    if(t>=a[0]&&t<=b[0]){
      const dt=b[0]-a[0],u=(t-a[0])/dt,u2=u*u,u3=u2*u;
      const h00=2*u3-3*u2+1,h10=u3-2*u2+u,h01=-2*u3+3*u2,h11=u3-u2;
      return new THREE.Vector3(
        h00*a[1]+h10*dt*TANGENTS[i][0]+h01*b[1]+h11*dt*TANGENTS[i+1][0],0,
        h00*a[2]+h10*dt*TANGENTS[i][1]+h01*b[2]+h11*dt*TANGENTS[i+1][1]);
    }
  }
  const l=KEYS[KEYS.length-1];return new THREE.Vector3(l[1],0,l[2]);
}
// tabel jarak tempuh kumulatif (untuk foot planting + antrian berbasis jarak)
const SAMPLES=[];{let d=0,prev=posAt(0);
  for(let t=0;t<=DURATION+.001;t+=.01){const p=posAt(t);d+=p.distanceTo(prev);prev=p;
    SAMPLES.push({t,p,d})}}
function distAt(t){
  const i=clamp(t/.01,0,SAMPLES.length-1),i0=Math.floor(i),i1=Math.min(SAMPLES.length-1,i0+1);
  return lerp(SAMPLES[i0].d,SAMPLES[i1].d,i-i0);
}
function posAtDist(d){
  if(d<=0){const p=SAMPLES[0].p.clone();p.z+=d;return{pos:p,yaw:0}}
  for(let i=1;i<SAMPLES.length;i++)if(SAMPLES[i].d>=d){
    const a=SAMPLES[i-1],b=SAMPLES[i],u=(d-a.d)/Math.max(.0001,b.d-a.d);
    const pos=a.p.clone().lerp(b.p,u);
    const tan=b.p.clone().sub(a.p);
    return{pos,yaw:tan.lengthSq()>.0001?Math.atan2(tan.x,tan.z):0};
  }
  const l=SAMPLES[SAMPLES.length-1];return{pos:l.p.clone(),yaw:0};
}
const speedAt=t=>Math.max(0,(distAt(Math.min(DURATION,t+.12))-distAt(Math.max(0,t-.12)))/.24);
function yawAt(t){
  if(t>=25.69&&t<33.51)return -1.15;                    // sembunyi, menghadap gang
  if(t>=33.51&&t<44.77)return Math.PI/2;               // punggung ke kamera (stiker)
  if(t>=52.31&&t<60.52)return Math.PI/2;               // duduk menghadap counter
  if(t>=62.3)return 0;                                 // lingkaran, menghadap kamera
  const a=posAt(Math.max(0,t-.15)),b=posAt(Math.min(DURATION,t+.15));
  const dx=b.x-a.x,dz=b.z-a.z;
  if(Math.hypot(dx,dz)>.02)return Math.atan2(dx,dz);
  if(t<8)return .35; if(t<22.06)return .15; return 0;
}
const EXPR_BY_BEAT=['shocked','confused','suspicious','normal','confused','normal',
  'panic','panic','thinking','shocked','thinking','normal','suspicious','happy',
  'happy','confused','laughing'];
function beatIndex(t){let i=0;timing.beats.forEach((b,j)=>{if(t>=b.start)i=j});return i}
function mamadPoseRaw(t){
  const pos=posAt(t),yaw=yawAt(t),dist=distAt(t),sp=speedAt(t);
  const expr=EXPR_BY_BEAT[beatIndex(t)];
  let p;
  if(t>=25.81&&t<33.51){                               // jongkok sembunyi etalase
    p=pickUpPose(pos,yaw,t,{expr,k:.92,target:[.75,.5,.8]});
    p.headYaw=.5;p.handL=[1.15,1.5,.55];
  }else if(t>=33.51&&t<41.19){                         // raba punggung, stiker terlihat
    p=idlePose(pos,yaw,t,{expr,seed:11});
    const reach=smooth((t-34.2)/1.2);
    p.handR=[lerp(-1.3,-.35,reach),lerp(2.1,3.35,reach),lerp(.05,-.72,reach)];
    p.handL=[1.3,2.1,.05];p.headYaw=-.55;p.chestYaw=-.18;
  }else if(t>=41.19&&t<44.77){                         // copot stiker (pop 42.45)
    p=idlePose(pos,yaw,t,{expr,seed:11});
    const k=smooth((t-41.6)/.85);
    p.handR=[lerp(-.35,1.7,k),lerp(3.35,4.6,k),lerp(-.72,-.3,k)];
    p.headYaw=-.4;p.secondary=1.4;
  }else if(t>=44.89&&t<47.89&&sp<.35){                 // jongkok tempel ke kucing
    p=pickUpPose(pos,-2.55,t,{expr,k:.85,target:[.55,.75,.95]});
  }else if(t>=52.31&&t<60.52){                         // duduk makan gorengan
    p=sitPose(pos,yaw,t,{expr,seatH:1.14});
    const bite=smooth((t-55.2)/.8)*(1-smooth((t-56.6)/.8));
    p.handR=[lerp(-.78,-.28,bite),lerp(1.56,3.95,bite),lerp(.55,.5,bite)];
    p.handL=[.78,1.56,.75];p.headPitch=lerp(.08,.3,bite);
    if(t>=56.42)p.headYaw=-.85;                        // menoleh ke kucing di belakang
  }else if(t>=62.3){                                   // tengah lingkaran, ketawa wajah saja
    p=laughPose(pos,yaw,t);
  }else if(sp>.12||t<22.06||(t>=44.77&&t<52.31)||(t>=60.52&&t<62.3)){
    p=walkPose(pos,yaw,t,dist,{speed:Math.max(2.2,sp),expr,
      armAmp:t>=22.06&&t<25.69?1.55:1,lookYaw:t<3.16?.55:Math.sin(t*.8)*.18});
    if(t>=22.06&&t<25.69)p.spinePitch=.16;
  }else{
    p=idlePose(pos,yaw,t,{expr,seed:11});
    if(t>=6.25&&t<8){p.headYaw=.8;p.handR=[-1.25,3.1,.4]}      // menoleh antrian
    if(t>=18.34&&t<22.06)p.headYaw=-.7;                          // lihat kucing belakang
  }
  if(t<.3)p.stance={L:false,R:false}; // langkah pertama dari diam
  return p;
}
const TRANSITIONS=[6.25,8.0,18.34,22.06,25.69,33.51,44.77,47.89,52.31,60.52,62.3];
function mamadPose(t){
  let p=mamadPoseRaw(t);
  for(const tt of TRANSITIONS){
    if(Math.abs(t-tt)<.38){
      const other=mamadPoseRaw(t<tt?tt+.39:tt-.39);
      const w=smooth((t-(tt-.38))/.76);
      p=t<tt?blendPose(p,other,w):blendPose(other,p,w);
      p.stance={L:false,R:false}; // transisi pose, bukan stance
      break;
    }
  }
  return p;
}

// ---------- antrian warga ----------
const SKINS=['#c98d5f','#a9744a','#e0aa7e','#8a5a38','#d69a68'];
const QUEUE=[
  {name:'ibu1',top:'#e87fb0',pants:'#54423a',skin:SKINS[0],seed:31,detail:1,acc:'bag'},
  {name:'ibu2',top:'#f2b233',pants:'#6b4a2e',skin:SKINS[2],seed:32,detail:1,acc:'bag'},
  {name:'satpam',top:'#2b4a7a',pants:'#22242c',skin:SKINS[3],seed:33,detail:1,acc:'cap'},
  {name:'penjual',top:'#f4f4f4',pants:'#3a3f47',skin:SKINS[1],seed:34,detail:1,acc:'peci'},
  {name:'anak',top:'#1f9e6a',pants:'#2b3a55',skin:SKINS[4],seed:35,scale:.68,detail:1},
  {name:'bapak',top:'#7a4fd0',pants:'#274435',skin:SKINS[0],seed:36,acc:'peci'},
  {name:'ibu3',top:'#e2574c',pants:'#2b3a55',skin:SKINS[2],seed:37,acc:'bag'},
  {name:'pemuda',top:'#2f6fd0',pants:'#3a3f47',skin:SKINS[3],seed:38,acc:'cap'},
  {name:'nenek',top:'#8fc7a8',pants:'#54423a',skin:SKINS[4],seed:39,scale:.9},
];
function accessory(c,kind){
  if(kind==='cap'){const cap=new THREE.Group();cap.position.y=.62;c.head.add(cap);
    cyl(cap,.72,.76,.34,mat('#173f7a'),0,.12,0,{seg:14,cast:true});box(cap,.85,.07,.75,mat('#173f7a'),0,.02,.82)}
  if(kind==='peci')cyl(c.head,.66,.72,.44,mat('#16161c'),0,.78,0,{seg:14,cast:true});
  if(kind==='bag'){box(c.chest,.75,.9,.34,mat('#c23a30'),0,.25,-.72,{cast:true});
    box(c.arm.L.hand,.55,.7,.3,mat('#f2e3c2'),0,-.65,.1,{cast:true})}
  if(kind==='apron'){box(c.chest,1.45,1.55,.09,mat('#14532d'),0,-.12,.58);
    box(c.chest,.8,.5,.06,mat('#ffffff'),0,-.5,.64)}
}
const queue=QUEUE.map((cfg,i)=>{
  const c=new Character({name:cfg.name,skin:cfg.skin,top:cfg.top,pants:cfg.pants,
    shoes:'#f2f2f2',hair:'#241c16',scale:cfg.scale??.95,seed:cfg.seed,detail:cfg.detail??0});
  if(cfg.acc)accessory(c,cfg.acc);
  scene.add(c.root);
  return{c,i,cfg};
});
// properti antrian: gerobak penjual, bangku anak, peluit satpam
const cart=new THREE.Group();scene.add(cart);
box(cart,1.9,1.0,1.15,texMat(TEX.wood('#7a5230',11,[2,1])),0,1.25,0,{cast:true});
box(cart,1.35,.8,.95,new THREE.MeshLambertMaterial({color:'#cfeaf2',transparent:true,opacity:.38}),0,2.15,0);
box(cart,2.2,.08,1.5,texMat(TEX.awning('#e2574c','#f4ead2',[2,1])),0,3.05,0,{cast:true});
for(const sx of[-1,1]){cyl(cart,.04,.04,1.3,mat('#6d6a62'),sx*.95,2.45,.62,{seg:7});
  const w=cyl(cart,.42,.42,.12,mat('#26282e'),sx*.8,.42,.6,{rx:Math.PI/2,cast:true})}
const stoolProp=new THREE.Group();scene.add(stoolProp);
box(stoolProp,.95,.12,.95,mat('#2f6fd0'),0,.55,0,{cast:true});
for(const[lx,lz]of[[-.38,-.38],[.38,-.38],[-.38,.38],[.38,.38]])
  box(stoolProp,.12,1.05,.12,mat('#2f6fd0'),lx,0,lz);
const whistle=box(scene,.16,.14,.34,mat('#c9ccd2'),0,-5,0,{cast:true});
const gorengan=sph(scene,.3,mat('#c98a3a'),0,-5,0,{cast:true});

// ibu warung + pengunjung meja + pengendara motor
const seller=new Character({name:'seller',skin:SKINS[2],top:'#1f8a70',pants:'#54423a',
  shoes:'#f2f2f2',hair:'#241c16',scale:.93,seed:26,detail:1});
accessory(seller,'apron');scene.add(seller.root);
const diner=new Character({name:'diner',skin:SKINS[0],top:'#7a4fd0',pants:'#3a3f47',
  shoes:'#f2f2f2',hair:'#241c16',scale:.94,seed:28,detail:0});
scene.add(diner.root);
const rider=new Character({name:'rider',skin:SKINS[3],top:'#1f9e6a',pants:'#3a3f47',
  shoes:'#f2f2f2',hair:'#241c16',scale:.95,seed:29,detail:1});
accessory(rider,'cap');scene.add(rider.root);

// ---------- kucing oranye ----------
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
const CAT_KEYS=[[0,null],[44.89,[2.35,8.25]],[47.89,[2.35,8.25]],[52.31,[1.1,14.6]],
  [54.6,[4.9,9.2]],[56.42,[6.65,6.75]],[60.52,[6.65,6.75]],[62.3,[1.35,9.7]],[64.75,[1.35,9.7]]];
function catPosAt(t){
  if(t<44.89){const q=posAtDist(distAt(t)-10*2.35);q.pos.x+=1.15;return{pos:q.pos,yaw:q.yaw,moving:speedAt(t)>.32}} // kucing di samping antrian
  for(let i=1;i<CAT_KEYS.length;i++){
    const a=CAT_KEYS[i-1],b=CAT_KEYS[i];
    if(t>=a[0]&&t<=b[0]){
      const pa=a[1]?new THREE.Vector3(a[1][0],0,a[1][1]):posAtDist(distAt(44.89)-23.5).pos;
      const pb=new THREE.Vector3(b[1][0],0,b[1][1]);
      const u=smooth((t-a[0])/(b[0]-a[0])),pos=pa.clone().lerp(pb,u);
      const d=pb.clone().sub(pa);
      return{pos,yaw:d.lengthSq()>.01?Math.atan2(d.x,d.z):2.6,
        moving:d.length()/(b[0]-a[0])>.3&&u>0&&u<1};
    }
  }
  return{pos:new THREE.Vector3(1.35,0,9.7),yaw:2.6,moving:false};
}

// posisi antrian: ikut Mamad -> ikut kucing -> lingkaran
function queuePose(member,t){
  const{c,i}=member,spacing=2.35;
  const expr=t>=60.52?'laughing':t>=48.01?'happy':(t>=6.25&&t<8?'shocked':'normal');
  let pos,yaw,dist,moving;
  if(t<48.01){
    const q=posAtDist(distAt(t)-(i+1)*spacing);
    pos=q.pos;yaw=q.yaw;dist=distAt(t)-(i+1)*spacing;moving=speedAt(t)>.32;
    // antrian tidak ikut masuk warung: berhenti di depan pintu
    if(pos.x>3.4&&pos.z>2.2&&pos.z<8.4){pos.x=3.15-(i%2)*.5;pos.z=-1.2-i*.58;yaw=Math.PI/2;moving=false}
  }else if(t<60.52){
    const cp=catPosAt(Math.max(44.89,t-i*.5));
    const back=new THREE.Vector3(Math.sin(cp.yaw),0,Math.cos(cp.yaw)).multiplyScalar(-(i+1)*spacing*.82);
    pos=cp.pos.clone().add(back);yaw=cp.yaw;dist=t*2.2-i*spacing;moving=cp.moving;
    pos.x=clamp(pos.x,-3.2,3.12);
    if(pos.x>2.6&&pos.z>2.2&&pos.z<11.5){pos.x=3.0-(i%2)*.5;pos.z=-1.2-i*.58;yaw=Math.PI/2;moving=false}
  }else{
    const ang=(i/queue.length)*Math.PI*2+.5;
    const target=new THREE.Vector3(0.2+Math.cos(ang)*2.55,0,8.2+Math.sin(ang)*4.55);
    const cp=catPosAt(60.52-i*.5);
    const back=new THREE.Vector3(Math.sin(cp.yaw),0,Math.cos(cp.yaw)).multiplyScalar(-(i+1)*spacing*.82);
    const from=cp.pos.clone().add(back);from.x=clamp(from.x,-3.2,3.12);
    const u=smooth((t-60.52)/1.9);
    pos=from.clone().lerp(target,u);
    yaw=u<.85?Math.atan2(target.x-from.x,target.z-from.z)
      :Math.atan2(0.2-target.x,8.2-target.z);
    dist=t*2.4-i*spacing;moving=u>0&&u<1;
  }
  let p;
  if(moving)p=walkPose(pos,yaw,t,dist,{speed:2.5,expr,armAmp:.8});
  else p=idlePose(pos,yaw,t,{expr,seed:member.cfg.seed});
  if(member.cfg.name==='satpam'&&t>=10.39&&t<14.02){ // niup peluit prit
    p.handR=[-.3,4.35,.62];p.headPitch=.12;
  }
  if(member.cfg.name==='penjual'){p.handL=[.75,2.5,.95];p.handR=[-.75,2.5,.95]}
  if(member.cfg.name==='anak'){p.handL=[.62,4.15,.1];p.handR=[-.62,4.15,.1]}
  if(t>=62.3){const lp=laughPose(pos,yaw,t);p=blendPose(p,lp,smooth((t-62.3)/.6))}
  return p;
}

// ---------- kamera ----------
const director=new CameraDirector(camera,env.obstacles);
director.followHero=false; // kunci authored, jangan tarik look ke hero (antrian menutupi)
director
  .key(0,    [-3.1,6.4,0.5],[-0.7,2.9,-12.0],56)
  .key(3.16, [-3.15,6.0,3.8],[-0.6,2.9,-8.5],56)
  .key(6.25, [-3.15,5.8,6.2],[-0.55,2.9,-5.5],56)
  .key(8.2,  [3.15,6.6,2.8],[-0.5,2.8,-7.0],57)
  .key(10.27,[3.15,5.9,5.8],[0.4,2.8,-2.0],57)
  .key(12.2, [-3.1,5.8,-1.0],[-0.6,3.0,-7.0],56)
  .key(16.2, [3.1,6.2,7.8],[-0.3,2.7,-3.5],57)
  .key(20.2, [3.1,6.5,-14.5],[-0.8,1.2,-19.5],55)
  .key(22.06,[-3.15,6.0,10.8],[0.7,2.9,3.2],56)
  .key(25.69,[-2.6,6.4,15.0],[4.2,2.9,5.0],56)
  .key(29.65,[4.8,5.2,3.0],[7.2,2.6,6.3],57)
  .key(33.51,[4.9,5.3,3.1],[8.8,3.1,5.3],57)
  .key(37.19,[-0.6,5.2,5.55],[6.55,3.2,5.55],52)
  .key(41.19,[1.8,5.0,5.55],[6.55,3.3,5.55],50)
  .key(44.77,[-1.2,5.2,5.55],[6.2,3.1,5.55],55)
  .key(47.89,[-1.4,4.6,13.8],[2.8,1.7,7.9],55)
  .key(52.31,[-3.1,6.8,19.0],[1.2,2.6,10.8],57)
  .key(56.3, [-2.8,5.8,1.5],[7.2,2.7,5.8],56)
  .key(60.4, [-2.8,5.8,1.5],[7.0,2.7,6.0],56)
  .key(64.75,[0.2,9.2,21.0],[0.2,2.3,8.2],58);

// ---------- caption kata-per-kata ----------
const capEl=document.getElementById('caption');
function setCaption(t){
  let word='';
  for(const b of timing.beats)for(const w of b.words)
    if(t>=w.start&&t<w.end)word=w.word.replace(/[.,!?]/g,'').toUpperCase();
  if(capEl.textContent!==word)capEl.textContent=word;
}
function motorPosAt(t){
  if(t<22.06)return new THREE.Vector3(2.55,0,-21);
  if(t>25.69)return new THREE.Vector3(2.55,0,19);
  return new THREE.Vector3(2.55,0,-17+(t-22.06)/3.63*34);
}
const soreBg=new THREE.Color('#f7c98a'),pagiBg=new THREE.Color('#a8d8f2');
export function updateSceneAtTime(t){
  const mp=mamadPose(t);mamad.applyPose(mp,t);
  for(const m of queue)m.c.applyPose(queuePose(m,t),t);
  // seller + diner
  const sellerExpr=t>=29.77&&t<33.51?'laughing':'happy';
  const sp=t>=29.77&&t<33.51
    ?laughPose(env.anchors.seller.clone(),-Math.PI/2,t)
    :talkPose(env.anchors.seller.clone(),-Math.PI/2,t,{expr:sellerExpr,dialogue:false});
  if(t>=29.77&&t<33.51)sp.handR=[-1.35,3.6,.75];     // menunjuk punggung Mamad
  seller.applyPose(sp,t);
  const dp=sitPose(new THREE.Vector3(4.75,0,3.35),Math.PI/2,t,{expr:'happy',seatH:.82});
  dp.handR=[-.5,2.5+Math.max(0,Math.sin(t*3.1))*.55,.7];dp.headPitch=.2;
  diner.applyPose(dp,t);
  // motor + rider
  const motorP=motorPosAt(t);env.movingMotor.position.copy(motorP);
  for(const w of env.movingMotor.userData.wheels)w.rotation.x=(motorP.z+21)/.4;
  const rp=sitPose(motorP.clone().add(new THREE.Vector3(0,.62,-.25)),0,t,{expr:'normal',seatH:1.15});
  rp.footL=[.62,.42,.55];rp.footR=[-.62,.42,.55];
  rp.handL=[.48,2.35,1.02];rp.handR=[-.48,2.35,1.02];rp.spinePitch=.16;
  rider.applyPose(rp,t);
  // kucing
  const cp=catPosAt(t);cat.position.copy(cp.pos);cat.rotation.y=cp.yaw;
  const legSwing=cp.moving?Math.sin(t*10)*.55:0;
  catLegs.forEach((leg,i)=>leg.rotation.x=legSwing*(i%2?1:-1));
  catBody.position.y=cp.moving?Math.abs(Math.sin(t*10))*.07:Math.sin(t*2.2)*.02;
  catTail.rotation.z=Math.sin(t*2.6)*.3;
  catHead.rotation.y=Math.sin(t*.9)*.18;
  catMouth.scale.y=(t>19.9&&t<20.7)?3.2:1;           // meong
  // properti mengikuti pemiliknya
  const penjual=queue[3].c,anak=queue[4].c,satpam=queue[2].c;
  const pf=new THREE.Vector3(Math.sin(penjual.pose.yaw),0,Math.cos(penjual.pose.yaw));
  cart.position.copy(penjual.root.position).add(pf.multiplyScalar(2.05));
  cart.rotation.y=penjual.pose.yaw;
  stoolProp.position.copy(anak.root.position);stoolProp.position.y=4.55*anak.root.scale.x;
  stoolProp.rotation.y=anak.pose.yaw;
  const satHead=new THREE.Vector3();satpam.head.getWorldPosition(satHead);
  const sf=new THREE.Vector3(Math.sin(satpam.pose.yaw),0,Math.cos(satpam.pose.yaw));
  whistle.position.copy(satHead).add(sf.multiplyScalar(.72));whistle.position.y-=.28;
  whistle.visible=t>=10.39&&t<14.02;
  gorengan.visible=t>=52.31&&t<60.52;
  if(gorengan.visible){
    gorengan.position.copy(mamad.handWorld.R);gorengan.position.y-=.35;
  }
  // stiker: punggung Mamad -> tangan -> punggung kucing
  if(t<42.45){
    const back=new THREE.Vector3(Math.sin(mp.yaw),0,Math.cos(mp.yaw)).multiplyScalar(-.58);
    sticker.position.copy(mp.pos).add(back.multiplyScalar(1.18));sticker.position.y=3.6;sticker.position.z-=.55;
    sticker.rotation.set(0,mp.yaw+Math.PI,0);
  }else if(t<47.6){
    sticker.position.copy(mamad.handWorld.R);sticker.position.y-=.3;sticker.position.x-=.85;
    sticker.rotation.set(-.4,mp.yaw+Math.PI,.25);
  }else{
    const back=new THREE.Vector3(Math.sin(cp.yaw),0,Math.cos(cp.yaw)).multiplyScalar(-.55);
    sticker.position.copy(cp.pos).add(back);sticker.position.y=1.75;sticker.position.x+=.45;
    sticker.rotation.set(-.5,cp.yaw+Math.PI,0);
    sticker.scale.setScalar(.8);
  }
  if(t<47.6)sticker.scale.setScalar(1);
  sticker.lookAt(camera.position); // teks NOMOR SATU selalu terbaca penonton
  for(const a of env.animated)a.f(t);
  // cahaya bergeser sore di akhir
  const soreK=smooth((t-54)/8);
  scene.background.copy(pagiBg).lerp(soreBg,soreK);
  lights.sun.color.set('#ffe3b0').lerp(new THREE.Color('#ffb066'),soreK);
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
  const crowd={members:[...queue.map(m=>({c:m.c})),{c:seller},{c:diner}]};
  const qc=runQC({sample:t=>updateSceneAtTime(t),hero:mamad,camera,
    obstacles:env.obstacles,clearance:env.clearance,crowd,duration:DURATION,step:1/15});
  // kontak tangan: stiker saat copot + gorengan ke mulut saat kriuk
  updateSceneAtTime(42.6);
  const stickerHand=mamad.handWorld.R.distanceTo(sticker.position);
  updateSceneAtTime(56.07);
  const headW=new THREE.Vector3();mamad.head.getWorldPosition(headW);
  const eatHandMouth=mamad.handWorld.R.distanceTo(headW);
  qc.metrics.stickerHandDist=+stickerHand.toFixed(3);
  qc.metrics.eatHandHeadDist=+eatHandMouth.toFixed(3);
  qc.metrics.beats=timing.beats.length;qc.metrics.words=timing.wordCount;
  qc.metrics.duration=+DURATION.toFixed(3);
  return qc;
};
window.__ready=true;
renderFrame(0);
