// Cerita Kota Mamad pipeline upgrade — arc Kota yang Semua Warganya Jadi Mungil (kota-mungil-2).
// Deterministik updateSceneAtTime(t). Narasi deadpan tanpa lip-sync; tertawa wajah saja.
// QC head-clearance: Mamad selalu di tengah gang (x -1..1.2), jauh dari header/kanopi/papan
// warung (x>=2.2) dan atap rumah; saat membesar (ep3) ia menunduk/jongkok, kepala tidak
// menembus bangunan mana pun. Warga mungil skala ~0.38 (setinggi lutut Mamad).
import * as THREE from '../../../vendor/three.module.js';
import {Character,walkPose,idlePose,sitPose,pickUpPose,surprisePose,laughPose,
  talkPose,blendPose,lerpAngle} from '../../../lib/character.js';
import {buildGangWarung,applyLighting} from '../../../lib/environment.js';
import {CameraDirector,runQC} from '../../../lib/director.js';
import {mat,texMat,TEX,box,cyl,sph,clamp,lerp,smooth,stats as matStats} from '../../../lib/materials.js';
import {mergeStatic} from '../../../lib/merge.js';

const CFG={"seed": 52, "lighting": "siang", "bg": "#8fcdf5", "mamadKeys": [[1, -0.6, 9.4, 0.3], [4, -0.1, 9.0, 0.1], [8, 0.3, 8.8, -0.15], [11, 0.15, 8.9, 0.05], [14, -0.25, 9.1, 0.3], [16, -0.4, 9.1, 0.45], [18, -0.45, 9.1, 0.5]], "mamad": {"lookDown": [2, 4, 5, 6, 8, 13, 14], "spoonHold": [3], "point": [5, 7], "pickup": [9], "tired": [10, 13], "laugh": [12], "surprise": [15, 16, 17], "gesture": [8], "exprByBeat": ["normal", "confused", "happy", "happy", "thinking", "happy", "normal", "panic", "thinking", "panic", "happy", "happy", "confused", "panic", "shocked", "shocked", "shocked"]}, "chars": [{"id": "seller", "top": "#1f8a70", "pants": "#54423a", "seed": 26, "keys": [[1, 1.9, 7.2, -0.55], [6, 1.75, 6.9, -0.55], [15, 1.35, 8.1, -0.5], [18, 1.35, 8.1, -0.5]], "expr": "happy", "acc": "apron", "scale": 0.38, "scaleFactor": 1.0, "wave": [2], "cheer": [4, 6], "gesture": [6, 14], "holdUp": [15, 16, 17]}, {"id": "satpam", "top": "#2b4a7a", "pants": "#22242c", "seed": 33, "keys": [[1, -2.0, 7.6, 0.5], [9, -1.7, 7.2, 0.5], [18, -2.0, 7.6, 0.5]], "expr": "normal", "acc": "cap", "scale": 0.4, "scaleFactor": 1.05, "wave": [3], "cheer": [11]}, {"id": "ibu1", "top": "#e87fb0", "pants": "#54423a", "seed": 31, "keys": [[1, -0.75, 9.7, 2.95], [8, -0.55, 9.5, 2.95], [14, -0.8, 9.4, 2.95], [18, -0.8, 9.4, 2.95]], "expr": "happy", "acc": "bag", "scale": 0.37, "scaleFactor": 0.97, "wave": [2, 8], "cheer": [8, 14]}, {"id": "ibu2", "top": "#f2b233", "pants": "#6b4a2e", "seed": 32, "keys": [[1, 0.15, 9.9, 3.05], [9, 0.35, 9.6, 3.05], [14, 0.1, 9.5, 3.05], [18, 0.1, 9.5, 3.05]], "expr": "happy", "acc": "hijab", "scale": 0.38, "scaleFactor": 1.0, "cheer": [8, 14], "wave": [14]}, {"id": "bapak", "top": "#7a4fd0", "pants": "#274435", "seed": 36, "keys": [[1, 1.0, 9.8, 3.1], [9, 0.85, 9.5, 3.1], [14, 1.0, 9.4, 3.1], [18, 1.0, 9.4, 3.1]], "expr": "normal", "acc": "peci", "scale": 0.39, "scaleFactor": 1.03, "cheer": [8, 14], "point": [15]}, {"id": "anak", "top": "#1f9e6a", "pants": "#2b3a55", "seed": 35, "keys": [[1, -1.9, 9.8, 0.65], [10, -1.2, 9.9, 0.5], [13, -1.8, 8.6, 0.6], [18, -1.8, 8.6, 0.6]], "expr": "happy", "scale": 0.3, "scaleFactor": 0.78, "cheer": [11], "laugh": [12]}, {"id": "pemuda", "top": "#2f6fd0", "pants": "#3a3f47", "seed": 38, "keys": [[1, 2.2, 6.4, -0.6], [10, 1.95, 6.0, -0.6], [18, 2.2, 6.4, -0.6]], "expr": "normal", "acc": "cap", "scale": 0.39, "scaleFactor": 1.02, "cheer": [7, 12], "wave": [16]}, {"id": "rider", "top": "#e2574c", "pants": "#3a3f47", "seed": 29, "keys": [[1, 2.45, 4.9, -0.3], [18, 2.45, 4.9, -0.3]], "expr": "normal", "acc": "cap", "scale": 0.38, "scaleFactor": 1.0, "sit": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17], "seatH": 1.15, "wave": [5, 6]}], "motorKeys": [[1, 2.45, 4.9, -0.3], [18, 2.45, 4.9, -0.3]], "spoon": [2, 3], "miniCity": [4, 17], "jamu": [15, 17], "jamuLabel": "PENINGGI", "lifts": [{"who": "ibu1", "beats": [2, 3], "relMamad": true, "dx": -0.75, "dz": 1.85, "y": 2.35, "yaw": 0.15}, {"who": "ibu2", "beats": [2, 3], "relMamad": true, "dx": -0.05, "dz": 2.05, "y": 2.4, "yaw": 0.1}, {"who": "bapak", "beats": [2, 3], "relMamad": true, "dx": 0.65, "dz": 1.85, "y": 2.35, "yaw": 0.05}, {"who": "anak", "beats": [11, 11], "relMamad": true, "dx": 0.95, "dz": 0.75, "y": 2.9, "yaw": 0.2, "bob": true}, {"who": "anak", "beats": [12, 12], "relMamad": true, "dx": 0.15, "dz": 0.72, "y": 2.15, "yaw": 0.1}], "bubbles": [{"beat": 8, "who": "ibu1", "dy": 3.4, "lines": ["MAMAD,", "TOLONG!"]}, {"beat": 14, "who": "bapak", "dy": 3.4, "lines": ["RAKSASA NGGAK", "BOLEH LIBUR!"]}, {"beat": 16, "who": "seller", "dy": 3.6, "lines": ["KAMU MINUM", "APA, MAD?"]}], "boards": [{"id": "papan1", "lines": ["ANTRE", "SENDOK"], "bg": "#5e379e", "fg": "#ffe9a8", "x": -2.72, "z": 5.4, "yaw": 0.55, "beats": [2, 3]}], "catKeys": [[1, -2.7, 11.4, 0.8], [13, -2.1, 9.6, 0.5], [18, -2.1, 9.6, 0.5]], "catMeow": [], "camera": [[1, [-2.0, 7.3, 18.3], [-0.2, 2.9, 9.2], 56], [5, [2.0, 7.3, 18.3], [0, 2.9, 9.4], 56], [9, [-1.8, 7.1, 17.9], [-0.2, 2.9, 9.2], 56], [13, [1.8, 7.2, 18.1], [0.1, 3.0, 9.6], 56], [16, [-1.3, 6.9, 16.5], [-0.3, 3.1, 9.4], 54], [18, [-1.1, 6.9, 16.3], [-0.3, 3.1, 9.4], 54]]};
const timing=await (await fetch('./timing.json')).json();
const DURATION=timing.totalDuration;
const B=n=>{if(n>=18)return DURATION;if(n<=1)return timing.beats[0].start;const i=Math.floor(n),f=n-i,a=timing.beats[i-1].start;const b=i>=17?DURATION:timing.beats[i].start;return a+(b-a)*f};
const beatAt=t=>{let i=1;timing.beats.forEach((b,j)=>{if(t>=b.start)i=j+1});return i};
const inBeats=(list,t)=>{const b=beatAt(t);return (list||[]).includes(b)};
// skala per beat (kunci [beat,skala], interpolasi smooth antar beat)
function scaleAt(keys,t){if(!keys)return null;
  if(t<=B(keys[0][0]))return keys[0][1];
  for(let i=0;i<keys.length-1;i++){const a=keys[i],b=keys[i+1];
    if(t>=B(a[0])&&t<=B(b[0]))return lerp(a[1],b[1],smooth((t-B(a[0]))/Math.max(.001,B(b[0])-B(a[0]))))}
  return keys[keys.length-1][1]}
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
const lights=applyLighting(scene,CFG.lighting||'pagi');
const env=buildGangWarung(CFG.seed||51);scene.add(env.group);
env.movingMotor.visible=false;
window.__mergeStats=mergeStatic(env.group,[...env.animated.map(a=>a.o),env.movingMotor]);

class Track{
  constructor(keys){this.keys=keys.map(k=>({t:B(k[0]),x:k[1],z:k[2],yaw:k[3]??0}));
    this.samples=[];let d=0,prev=this.posAt(0);
    for(let t=0;t<=DURATION+.001;t+=.02){const p=this.posAt(t);d+=p.distanceTo(prev);prev=p;
      this.samples.push({t,d})}}
  posAt(t){const ks=this.keys;
    if(t<=ks[0].t)return new THREE.Vector3(ks[0].x,0,ks[0].z);
    for(let i=0;i<ks.length-1;i++){const a=ks[i],b=ks[i+1];
      if(t>=a.t&&t<=b.t){const u=smooth((t-a.t)/Math.max(.001,b.t-a.t));
        return new THREE.Vector3(lerp(a.x,b.x,u),0,lerp(a.z,b.z,u))}}
    const l=ks[ks.length-1];return new THREE.Vector3(l.x,0,l.z)}
  yawAt(t){const ks=this.keys;
    if(t<=ks[0].t)return ks[0].yaw;
    for(let i=0;i<ks.length-1;i++){const a=ks[i],b=ks[i+1];
      if(t>=a.t&&t<=b.t){const u=smooth((t-a.t)/Math.max(.001,b.t-a.t));
        return lerpAngle(a.yaw,b.yaw,u)}}
    return ks[ks.length-1].yaw}
  distAt(t){const s=this.samples,i=clamp(t/.02,0,s.length-1),i0=Math.floor(i),
    i1=Math.min(s.length-1,i0+1);return lerp(s[i0].d,s[i1].d,i-i0)}
  speedAt(t){return Math.max(0,(this.distAt(Math.min(DURATION,t+.15))-
    this.distAt(Math.max(0,t-.15)))/.3)}
}
function accessory(c,kind){
  if(kind==='cap'){const cap=new THREE.Group();cap.position.y=.62;c.head.add(cap);
    cyl(cap,.72,.76,.34,mat('#173f7a'),0,.12,0,{seg:14,cast:true});box(cap,.85,.07,.75,mat('#173f7a'),0,.02,.82)}
  if(kind==='peci')cyl(c.head,.66,.72,.44,mat('#16161c'),0,.78,0,{seg:14,cast:true});
  if(kind==='bag'){box(c.chest,.75,.9,.34,mat('#c23a30'),0,.25,-.72,{cast:true});
    box(c.arm.L.hand,.55,.7,.3,mat('#f2e3c2'),0,-.65,.1,{cast:true})}
  if(kind==='apron'){box(c.chest,1.45,1.55,.09,mat('#14532d'),0,-.12,.58);
    box(c.chest,.8,.5,.06,mat('#ffffff'),0,-.5,.64)}
  if(kind==='hijab'){box(c.head,1.5,1.15,1.42,mat('#e8eef2'),0,.28,-.08,{cast:true});
    box(c.chest,1.95,.7,1.1,mat('#e8eef2'),0,.72,0)}
}
const SKINS=['#c98d5f','#a9744a','#e0aa7e','#8a5a38','#d69a68'];
function makeChar(cfg){
  const c=new Character({name:cfg.id,skin:cfg.skin||SKINS[cfg.seed%5],top:cfg.top,
    pants:cfg.pants||'#3a3f47',shoes:'#f2f2f2',hair:'#1d1a1c',
    scale:cfg.scale??.95,seed:cfg.seed,detail:cfg.detail??1});
  if(cfg.acc)accessory(c,cfg.acc);
  scene.add(c.root);
  return{cfg,c,track:new Track(cfg.keys)};
}
const mamadM=makeChar({id:'mamad',top:'#f06423',pants:'#2b3a55',skin:'#c98d5f',
  seed:11,keys:CFG.mamadKeys});
Object.assign(mamadM.cfg,CFG.mamad||{});
const mamad=mamadM.c;
const crowd=CFG.chars.map(makeChar);
const byId={mamad:mamadM};crowd.forEach(m=>byId[m.cfg.id]=m);

function poseForRaw(m,t){
  const cfg=m.cfg,pos=m.track.posAt(t),yaw=m.track.yawAt(t),sp=m.track.speedAt(t);
  const beat=beatAt(t);
  const expr=(cfg.exprByBeat&&cfg.exprByBeat[beat-1])||cfg.expr||'normal';
  let p;
  if(inBeats(cfg.sit,t))p=sitPose(pos,yaw,t,{expr,seatH:cfg.seatH??1.14});
  else if(inBeats(cfg.laugh,t))p=laughPose(pos,yaw,t);
  else if(inBeats(cfg.surprise,t))p=surprisePose(pos,yaw,t,{expr:'shocked',k:.85});
  else if(inBeats(cfg.pickup,t))p=pickUpPose(pos,yaw,t,{expr,k:.9,target:cfg.pickTarget||[.55,.7,.95]});
  else if(sp>.22){const wp=walkPose(pos,yaw,t,m.track.distAt(t),
      {speed:Math.max(2.0,sp),expr,armAmp:cfg.armAmp??1,lookYaw:Math.sin(t*.8+cfg.seed)*.2});
    if(sp<.85){const ip=idlePose(pos,yaw,t,{expr,seed:cfg.seed});
      p=blendPose(ip,wp,(sp-.22)/.63);p.stance={L:false,R:false}}
    else p=wp}
  else p=idlePose(pos,yaw,t,{expr,seed:cfg.seed,gesture:inBeats(cfg.gesture,t)?1:0});
  if(inBeats(cfg.point,t)){p.handR=[-1.15,3.55,.95];p.headYaw=-.2;p.headPitch=.28}
  if(inBeats(cfg.lookDown,t)){p.headPitch=.42;p.spinePitch=.18}
  if(inBeats(cfg.lookUp,t)){p.headPitch=-.34}
  if(inBeats(cfg.palm,t)){ // telapak tangan turun, ibu mungil naik
    p.pelvisY=-.5;p.spinePitch=.42;p.chestPitch=.2;p.headPitch=.3;
    p.handR=[-.55,1.15,1.25];p.handL=[1.15,1.9,-.2]}
  if(inBeats(cfg.carry,t)){p.handL=[.8,2.5,.9];p.handR=[-.8,2.5,.9];p.headPitch=.22}
  if(inBeats(cfg.spoonHold,t)){p.handL=[.55,2.35,1.15];p.handR=[-.55,2.35,1.15];p.headPitch=.3;p.spinePitch=.14}
  if(inBeats(cfg.tired,t)){p.spinePitch=.3;p.chestPitch=.18;p.headPitch=.38;
    p.handL=[.72,1.85,.62];p.handR=[-.72,1.85,.62];p.pelvisY=-.14}
  if(inBeats(cfg.crouch,t)){ // jongkok/nunduk: kepala jauh di bawah header
    p.pelvisY=-.72;p.spinePitch=.4;p.chestPitch=.24;p.headPitch=.26;
    p.footL=[.58,.3,.32];p.footR=[-.58,.3,-.3];
    p.handL=[1.0,1.35,.55];p.handR=[-1.0,1.35,.55]}
  if(inBeats(cfg.drink,t)){const k=.5+.5*Math.sin((t-B(beat))*2.6);
    p.handR=[lerp(-.8,-.3,k),lerp(2.4,4.35,k),.62];p.headPitch=lerp(.1,-.24,k)}
  if(inBeats(cfg.shake,t)){p.pelvisX=Math.sin(t*26)*.09;p.headRoll=Math.sin(t*26)*.08;
    p.handL=[1.35,3.4,.4];p.handR=[-1.35,3.4,.4]}
  if(inBeats(cfg.eat,t)){const k=Math.max(0,Math.sin((t-B(beat))*3.4));
    p.handR=[lerp(-.78,-.28,k),lerp(2.2,3.95,k),.55];p.headPitch=lerp(.05,.28,k)}
  if(inBeats(cfg.cheer,t)){const k=Math.abs(Math.sin(t*6.5+cfg.seed));
    p.handL=[1.05,4.55+k*.55,.45];p.handR=[-1.05,4.55+(1-k)*.55,.45];p.headPitch=-.16}
  if(inBeats(cfg.wave,t)){const k=Math.sin(t*8+cfg.seed);
    p.handR=[-1.25,4.7,.35];p.handL=[.85,2.3,.35];p.headRoll=k*.07}
  if(inBeats(cfg.clap,t)){const k=Math.abs(Math.sin(t*7));
    p.handL=[.35,3.5,.75];p.handR=[-.35-k*.5,3.5,.75]}
  if(inBeats(cfg.nod,t))p.headPitch=.22+Math.sin(t*5)*.16;
  if(inBeats(cfg.holdUp,t)){p.handR=[-1.2,4.3,.6];p.handL=[1.2,3.2,.5]}
  if(inBeats(cfg.air,t))p.stance={L:false,R:false};
  if(sp<=.45&&!inBeats(cfg.sit,t)&&!inBeats(cfg.laugh,t)&&!inBeats(cfg.air,t)&&!inBeats(cfg.surprise,t))p.stance={L:true,R:true};
  const _yd=m.track.yawAt(t+.15)-m.track.yawAt(Math.max(0,t-.15));
  const yawRate=Math.abs(Math.atan2(Math.sin(_yd),Math.cos(_yd)))/.3;
  if(yawRate>.45||t<.3)p.stance={L:false,R:false};
  return p;
}
function poseFor(m,t){
  let p=poseForRaw(m,t);
  for(let i=2;i<=17;i++){const tt=B(i);
    if(Math.abs(t-tt)<.45){const other=poseForRaw(m,t<tt?tt+.46:tt-.46);
      const w=smooth((t-(tt-.45))/.9);
      p=t<tt?blendPose(p,other,w):blendPose(other,p,w);
      p.stance={L:false,R:false};break}}
  return p;
}
// ---------- gelembung teks ----------
function bubbleTexture(lines){
  const c=document.createElement('canvas');c.width=640;c.height=340;
  const g=c.getContext('2d');
  g.fillStyle='rgba(255,252,240,.97)';
  const r=42;g.beginPath();g.roundRect(8,8,624,300,r);g.fill();
  g.beginPath();g.moveTo(290,306);g.lineTo(330,306);g.lineTo(305,338);g.closePath();g.fill();
  g.strokeStyle='#26324a';g.lineWidth=9;g.beginPath();g.roundRect(8,8,624,300,r);g.stroke();
  g.fillStyle='#1d2739';g.textAlign='center';g.textBaseline='middle';
  let fs=lines.length>2?42:50;g.font=`900 ${fs}px Arial`;while(lines.some(l=>g.measureText(l).width>560)&&fs>26){fs-=3;g.font=`900 ${fs}px Arial`}
  lines.forEach((ln,i)=>g.fillText(ln,320,158+(i-(lines.length-1)/2)*(fs+12)));
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;
}
const bubbles=(CFG.bubbles||[]).map(b=>{
  const m=new THREE.Mesh(new THREE.PlaneGeometry(b.w||3.2,(b.w||3.2)*.46),
    new THREE.MeshBasicMaterial({map:bubbleTexture(b.lines),transparent:true,depthWrite:false,depthTest:false}));
  m.renderOrder=5;scene.add(m);return{...b,mesh:m};
});
function textBoard(lines,bg,fg,w=3.4,h=2.1){
  const grp=new THREE.Group();
  const c=document.createElement('canvas');c.width=640;c.height=400;const g=c.getContext('2d');
  g.fillStyle=bg;g.fillRect(0,0,640,400);g.strokeStyle=fg;g.lineWidth=16;g.strokeRect(16,16,608,368);
  g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';
  const fs=lines.length>2?52:74;g.font=`900 ${fs}px Arial`;
  lines.forEach((ln,i)=>g.fillText(ln,320,200+(i-(lines.length-1)/2)*(fs+18)));
  const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
  const board=new THREE.Mesh(new THREE.PlaneGeometry(w,h),
    new THREE.MeshLambertMaterial({map:tex,side:THREE.DoubleSide}));
  board.position.y=3.1;grp.add(board);
  box(grp,w+.15,h+.15,.12,mat('#5c4630'),0,3.1,-.09,{cast:true});
  for(const sx of[-1,1])box(grp,.16,3.3,.16,mat('#5c4630'),sx*(w/2-.3),1.65,-.12,{cast:true});
  return grp;
}
const props={};
function addProp(name,grp,cfg){grp.position.set(cfg.x||0,cfg.y||0,cfg.z||0);
  grp.rotation.y=cfg.yaw||0;scene.add(grp);props[name]={grp,cfg};return grp}
for(const p of CFG.boards||[])addProp(p.id,textBoard(p.lines,p.bg||'#173f7a',p.fg||'#ffffff',p.w,p.h),p);
// genangan besar (danau buat warga mungil)
const puddleGrp=new THREE.Group();scene.add(puddleGrp);
const ripples=[];
{
  const disc=new THREE.Mesh(new THREE.CircleGeometry(1.9,28),
    new THREE.MeshLambertMaterial({color:'#5f9ec4',transparent:true,opacity:.75,emissive:'#2c5a7a',emissiveIntensity:.45}));
  disc.rotation.x=-Math.PI/2;disc.position.y=.04;disc.scale.set(1,.72,1);puddleGrp.add(disc);
  for(let i=0;i<3;i++){
    const ring=new THREE.Mesh(new THREE.RingGeometry(.5,.58,28),
      new THREE.MeshBasicMaterial({color:'#dff2ff',transparent:true,opacity:.6,side:THREE.DoubleSide}));
    ring.rotation.x=-Math.PI/2;ring.position.y=.06;puddleGrp.add(ring);ripples.push(ring);
  }
  puddleGrp.position.set(0.95,0,8.15);
}
// motor mungil + roda
const miniMotor=new THREE.Group();scene.add(miniMotor);const miniWheels=[];
{
  const col='#c23a30';
  for(const wz of[-.78,.78]){const w=cyl(miniMotor,.4,.4,.17,mat('#22242a'),0,.4,wz,{rz:Math.PI/2,cast:true});miniWheels.push(w);
    cyl(miniMotor,.17,.17,.19,mat('#c9ccd2'),0,.4,wz,{rz:Math.PI/2})}
  box(miniMotor,.52,.5,1.7,mat(col),0,.78,0,{cast:true});
  box(miniMotor,.58,.34,.85,mat('#2b2e35'),0,1.08,-.38,{cast:true});
  box(miniMotor,.5,.62,.16,mat(col),0,1.05,.82,{rx:-.32,cast:true});
  cyl(miniMotor,.05,.05,.95,mat('#3c4148'),0,1.52,.72,{rz:Math.PI/2,seg:7});
  sph(miniMotor,.13,mat('#fff2c8',{emissive:'#ffca6a',emissiveIntensity:.7}),0,1.28,.94);
  box(miniMotor,.44,.4,.55,mat(col),0,.98,-1.02,{cast:true});
  miniMotor.scale.setScalar(.42);
}
const motorTrack=new Track(CFG.motorKeys||[[1,2.0,5.2,0],[18,2.0,5.2,0]]);
// sendok raksasa (perahu warga)
const spoon=new THREE.Group();scene.add(spoon);
{
  const bowl=sph(spoon,.88,new THREE.MeshLambertMaterial({color:'#d8dde2',emissive:'#6d727c',emissiveIntensity:.25}),0,0,.9,{cast:true});
  bowl.scale.set(1,.22,1.45);
  const rim=sph(spoon,.95,mat('#b8bcc2'),0,-.07,.9);rim.scale.set(1,.16,1.45);
  const handle=box(spoon,.34,.09,3.4,mat('#c9ccd2'),0,.02,-1.55,{cast:true});
  handle.rotation.x=.06;
}
// meja warung + kota mini di atasnya
const miniCity=new THREE.Group();scene.add(miniCity);
const miniLamps=[];
{
  // meja
  box(miniCity,3.6,.14,2.4,texMat(TEX.wood('#9a7248',23,[2,1])),0,1.5,0,{cast:true});
  for(const[lx,lz]of[[-1.6,-1.0],[1.6,-1.0],[-1.6,1.0],[1.6,1.0]])
    box(miniCity,.14,1.5,.14,mat('#5c4630'),lx,.75,lz,{cast:true});
  box(miniCity,3.3,.08,.5,mat('#7a5230'),0,.35,1.05);
  // jalan mini + garis
  box(miniCity,3.3,.04,.62,mat('#3c4148'),0,1.6,.55);
  for(let i=0;i<6;i++)box(miniCity,.34,.05,.08,mat('#f4f4f4'),-1.4+i*.56,1.62,.55);
  // rumah-rumah kotak korek
  const cols=['#e87fb0','#f2b233','#7fd68a','#8fc7e8','#e8a85c','#c9a8e8'];
  const spots=[[-1.35,-.62],[-.45,-.68],[.45,-.62],[1.35,-.68],[-.9,.02],[.95,.0]];
  spots.forEach(([hx,hz],i)=>{
    box(miniCity,.62,.55,.55,mat(cols[i]),hx,1.86,hz,{cast:true});
    const roof=box(miniCity,.74,.1,.66,mat('#8a4a3a'),hx,2.2,hz,{cast:true});roof.rotation.z=.16;
    box(miniCity,.2,.34,.05,mat('#5c4630'),hx,1.76,hz+.29);
    box(miniCity,.16,.16,.05,new THREE.MeshLambertMaterial({color:'#ffe9a8',emissive:'#ffca6a',emissiveIntensity:.8}),hx+.18,1.95,hz+.29);
  });
  // warung mini + papan
  box(miniCity,.95,.72,.7,mat('#1f8a70'),0,1.95,-.05,{cast:true});
  const awn=box(miniCity,1.1,.06,.85,texMat(TEX.awning('#e2574c','#f4ead2',[1,1])),0,2.38,.02,{cast:true});awn.rotation.x=.25;
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(.95,.3),
    new THREE.MeshLambertMaterial({map:TEX.sign('WARUNG MINI','#14532d','#ffd94a')}));
  sign.position.set(0,2.18,.32);miniCity.add(sign);
  // lampu jalan tusuk sate
  for(const lx of[-1.55,0,1.55]){
    cyl(miniCity,.025,.025,.95,mat('#d8b878'),lx,2.05,.95,{seg:5});
    const bulbMat=new THREE.MeshLambertMaterial({color:'#fff2c8',emissive:'#ffca6a',emissiveIntensity:1.4});
    sph(miniCity,.11,bulbMat,lx,2.56,.95);miniLamps.push(bulbMat);
  }
  // pohon mini + pagar
  for(const[px,pz]of[[-1.6,-.1],[1.65,-.15],[-.2,-.95]]){
    cyl(miniCity,.04,.05,.4,mat('#6b4a2e'),px,1.78,pz,{seg:6});
    const lf=sph(miniCity,.3,mat('#2e8a4a'),px,2.18,pz,{cast:true});lf.scale.y=.85;
  }
  miniCity.position.set(1.95,0,7.4);miniCity.rotation.y=-.22;
}
// tangga + daftar permintaan
const ladder=new THREE.Group();scene.add(ladder);
{
  for(const sx of[-1,1]){const rail=box(ladder,.11,4.6,.11,mat('#a8845a'),sx*.55,2.3,0,{cast:true});rail.rotation.x=-.18}
  for(let i=0;i<7;i++){const rung=cyl(ladder,.05,.05,1.1,mat('#8a6a44'),0,.55+i*.6,-i*.11,{rz:Math.PI/2,seg:7,cast:true})}
  ladder.position.set(-2.5,0,7.4);ladder.rotation.y=.5;
}
const daftar=new THREE.Group();scene.add(daftar);
{
  box(daftar,1.15,1.5,.06,mat('#fff8e2'),0,0,0,{cast:true});
  box(daftar,1.15,.3,.07,mat('#c23a30'),0,.68,0);
  for(let i=0;i<5;i++)box(daftar,.88,.08,.02,mat('#3c4148'),0,.32-i*.24,.045);
  const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');
  g.fillStyle='#ffffff';g.textAlign='center';g.font='900 72px Arial';g.fillText('TOLONG!',256,88);
  const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
  const lab=new THREE.Mesh(new THREE.PlaneGeometry(1.05,.26),new THREE.MeshBasicMaterial({map:tex,transparent:true}));
  lab.position.set(0,.68,.05);daftar.add(lab);
  daftar.position.set(-1.9,1.15,8.6);daftar.rotation.y=.45;
}
// botol jamu
const jamu=new THREE.Group();scene.add(jamu);
{
  cyl(jamu,.34,.4,1.25,new THREE.MeshLambertMaterial({color:'#2e7a3a',emissive:'#1a4a22',emissiveIntensity:.4}),0,.62,0,{seg:14,cast:true});
  cyl(jamu,.16,.24,.42,mat('#2e7a3a'),0,1.45,0,{seg:12,cast:true});
  cyl(jamu,.19,.19,.2,mat('#c23a30'),0,1.72,0,{seg:12,cast:true});
  const c=document.createElement('canvas');c.width=512;c.height=384;const g=c.getContext('2d');
  g.fillStyle='#fff8e2';g.fillRect(0,0,512,384);g.strokeStyle='#2e7a3a';g.lineWidth=18;g.strokeRect(14,14,484,356);
  g.fillStyle='#1a4a22';g.textAlign='center';g.font='900 96px Arial';g.fillText('JAMU',256,140);
  g.font='900 64px Arial';g.fillText(CFG.jamuLabel||'PENINGGI',256,238);
  g.font='900 52px Arial';g.fillStyle='#c23a30';g.fillText('BADAN',256,322);
  const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
  const lab=new THREE.Mesh(new THREE.PlaneGeometry(.62,.47),new THREE.MeshLambertMaterial({map:tex}));
  lab.position.set(0,.66,.41);jamu.add(lab);
}
// pintu warung (bukti reveal ep3): daun pintu normal 6.2 di samping Mamad raksasa
const doorProof=new THREE.Group();scene.add(doorProof);
{
  box(doorProof,2.3,6.6,.18,mat('#f0e8d8'),0,3.3,-.06,{cast:true});
  box(doorProof,1.95,6.25,.16,texMat(TEX.wood('#6b4a2e',11,[1,2])),0,3.12,.05,{cast:true});
  box(doorProof,1.5,1.7,.06,mat('#9fd0e8',{emissive:'#4a7a9a',emissiveIntensity:.3}),0,4.9,.15);
  sph(doorProof,.1,mat('#c9a227'),.72,3.0,.2);
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(2.2,.55),
    new THREE.MeshLambertMaterial({map:TEX.sign('PINTU WARUNG','#14532d','#ffd94a')}));
  sign.position.set(0,7.05,.1);doorProof.add(sign);
  doorProof.position.set(3.0,0,6.4);doorProof.rotation.y=-.28;
}
// kursi (duduk warung / naik kursi takut kucing)
const chair=new THREE.Group();scene.add(chair);
{
  box(chair,1.3,.16,1.2,mat('#7a5a3a'),0,1.18,0,{cast:true});
  box(chair,1.3,1.8,.16,mat('#7a5a3a'),0,2.1,-.55,{cast:true});
  for(const[lx,lz]of[[-.55,-.48],[.55,-.48],[-.55,.48],[.55,.48]])
    box(chair,.13,1.18,.13,mat('#5c4630'),lx,.59,lz,{cast:true});
  chair.position.set(-.4,0,8.9);chair.rotation.y=.25;
}
// kerupuk mungil
const kerupuk=new THREE.Group();scene.add(kerupuk);
cyl(kerupuk,.42,.42,.08,mat('#f2e3c2'),0,0,0,{rx:Math.PI/2.4,seg:18,cast:true});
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
const catTrack=new Track(CFG.catKeys||[[1,-2.8,11,0.8],[18,-2.8,11,0.8]]);

const director=new CameraDirector(camera,env.obstacles);
director.followHero=false;
for(const k of CFG.camera)director.key(B(k[0]),k[1],k[2],k[3]||54);
const capEl=document.getElementById('caption');
function setCaption(t){let word='';
  for(const b of timing.beats)for(const w of b.words)
    if(t>=w.start&&t<w.end)word=w.word.replace(/[.,!?]/g,'').toUpperCase();
  if(capEl.textContent!==word)capEl.textContent=word}

export function updateSceneAtTime(t){
  const beat=beatAt(t);
  // skala: warga mungil / Mamad membesar-menyusut (ep3), selalu di tengah gang
  const ms=scaleAt(CFG.mamadScaleKeys,t);if(ms)mamad.root.scale.setScalar(ms);
  const cs=scaleAt(CFG.crowdScaleKeys,t);
  if(cs)for(const m of crowd)if(!m.cfg.fixedScale)m.c.root.scale.setScalar(cs*(m.cfg.scaleFactor||1));
  // hoodie ketat saat membesar
  const tight=CFG.tightBeats&&inBeats(CFG.tightBeats,t)?1:0;
  mamad.chest.scale.set(1+tight*.2,1,1+tight*.14);
  mamad.applyPose(poseFor(mamadM,t),t);
  if(CFG.mamadLiftY&&inBeats(CFG.mamadLiftY.beats,t))mamad.root.position.y+=CFG.mamadLiftY.y;
  for(const m of crowd)m.c.applyPose(poseFor(m,t),t);
  const mp=mamadM.track.posAt(t);
  // motor mungil (+ diangkat dua jari)
  const mot=motorTrack.posAt(t);
  let motY=0;
  if(CFG.motorLift&&beat>=CFG.motorLift[0]&&beat<=CFG.motorLift[1]){
    const u=smooth(clamp((t-B(CFG.motorLift[0]))/1.1));
    motY=u*1.55+Math.sin(t*3)*.05*u;
  }
  miniMotor.position.set(mot.x,motY,mot.z);miniMotor.rotation.y=motorTrack.yawAt(t);
  miniMotor.rotation.z=motY>.1?Math.sin(t*2.4)*.1:0;
  for(const w of miniWheels)w.rotation.x=(mot.z)/.17;
  // rider mungil duduk di motor
  const rider=byId.rider;
  if(rider){rider.c.root.position.set(mot.x,motY+.42,mot.z-.12);
    rider.c.root.rotation.y=motorTrack.yawAt(t);rider.c.blob.visible=motY<.1}
  // warga diangkat / di telapak / di bahu / di kantong / di sendok / di meja
  for(const lift of CFG.lifts||[]){
    if(beat<lift.beats[0]||beat>lift.beats[1])continue;
    const m=byId[lift.who];if(!m)continue;
    const u=smooth(clamp((t-B(lift.beats[0]))/.9));
    const base=lift.relMamad?mp:(lift.at?new THREE.Vector3(...lift.at):m.track.posAt(t));
    m.c.root.position.set(base.x+(lift.dx||0),lerp(0,lift.y||1.6,u)+(lift.bob?Math.sin(t*5)*.06:0),base.z+(lift.dz||0));
    if(lift.yaw!==undefined)m.c.root.rotation.y=lift.yaw;
    m.c.blob.visible=false;
  }
  for(const m of crowd)if(!(CFG.lifts||[]).some(l=>l.who===m.cfg.id&&beat>=l.beats[0]&&beat<=l.beats[1])&&m.cfg.id!=='rider')m.c.blob.visible=true;
  // genangan + riak
  puddleGrp.visible=!!CFG.puddle&&beat>=CFG.puddle[0]&&beat<=CFG.puddle[1];
  ripples.forEach((r,i)=>{const k=((t*.45+i/3)%1);r.scale.setScalar(.5+k*2.6);r.material.opacity=.55*(1-k)});
  // sendok perahu
  spoon.visible=!!CFG.spoon&&beat>=CFG.spoon[0]&&beat<=CFG.spoon[1];
  if(spoon.visible){
    const liftU=beat>=3?smooth(clamp((t-B(3))/1.0)):0;
    spoon.position.set(mp.x-.1,lerp(.28,2.0,liftU)+Math.sin(t*2.2)*.05*liftU,mp.z+1.25);
    spoon.rotation.set(lerp(0,-.1,liftU),.15,Math.sin(t*1.8)*.04*liftU);
  }
  // kota mini di meja
  miniCity.visible=!!CFG.miniCity&&beat>=CFG.miniCity[0]&&beat<=CFG.miniCity[1];
  miniLamps.forEach((m,i)=>m.emissiveIntensity=1.2+Math.sin(t*6+i*2)*.5);
  ladder.visible=!!CFG.ladder&&beat>=CFG.ladder[0]&&beat<=CFG.ladder[1];
  daftar.visible=ladder.visible;
  if(daftar.visible)daftar.rotation.z=Math.sin(t*3)*.05;
  // botol jamu: di tangan Bu Lastri / Mamad minum / di meja
  jamu.visible=!!CFG.jamu&&beat>=CFG.jamu[0]&&beat<=CFG.jamu[1];
  if(jamu.visible){
    if(CFG.jamuHold==='mamad'&&beat>=10){jamu.position.set(mp.x-.55,3.55,mp.z+.75);jamu.rotation.z=.7}
    else if(byId.seller){const sp=byId.seller.c.root.position;
      const sc=byId.seller.c.root.scale.x;
      jamu.position.set(sp.x-.5*sc,2.6*sc,sp.z+.45*sc);jamu.rotation.z=0;
      jamu.scale.setScalar(Math.max(.55,sc*1.15))}
  }
  doorProof.visible=!!CFG.doorProof&&beat>=CFG.doorProof[0]&&beat<=CFG.doorProof[1];
  chair.visible=!!CFG.chair&&beat>=CFG.chair[0]&&beat<=CFG.chair[1];
  kerupuk.visible=!!CFG.kerupuk&&beat>=CFG.kerupuk[0]&&beat<=CFG.kerupuk[1];
  if(kerupuk.visible){kerupuk.position.set(mp.x-.75,3.1,mp.z+.85);kerupuk.rotation.z=t*1.5}
  for(const[name,{grp,cfg}]of Object.entries(props))
    grp.visible=cfg.beats?inBeats(cfg.beats,t):true;
  // kucing (raksasa di punchline ep3)
  const cp=catTrack.posAt(t),cy=catTrack.yawAt(t),cmoving=catTrack.speedAt(t)>.35;
  const catS=scaleAt(CFG.catScaleKeys,t)||1;cat.scale.setScalar(catS);
  cat.position.copy(cp);cat.rotation.y=cy;
  const legSwing=cmoving?Math.sin(t*10)*.55:0;
  catLegs.forEach((leg,i)=>leg.rotation.x=legSwing*(i%2?1:-1));
  catBody.position.y=cmoving?Math.abs(Math.sin(t*10))*.07:Math.sin(t*2.2)*.02;
  catTail.rotation.z=Math.sin(t*2.6)*.3;
  catHead.rotation.y=Math.sin(t*.9)*.18;
  catMouth.scale.y=inBeats(CFG.catMeow,t)?(2.2+Math.abs(Math.sin(t*11))*1.6):1;
  for(const a of env.animated)a.f(t);
  scene.background.set(CFG.bg||'#a8d8f2');
  director.update(t,mp);
  for(const b of bubbles){
    const on=beat===b.beat;b.mesh.visible=on;if(!on)continue;
    const u=clamp((t-B(b.beat))/.28);
    b.mesh.scale.setScalar(.55+.45*smooth(u));
    const m=byId[b.who];
    if(m){const sc=m.c.root.scale.x;
      b.mesh.position.copy(m.c.root.position).add(new THREE.Vector3(b.dx||0,(b.dy??6.1)*Math.max(sc,.55),b.dz||0))}
    else b.mesh.position.set(b.x||0,b.y||6.4,b.z||8);
    b.mesh.position.x=clamp(b.mesh.position.x,-1.15,1.15);
    b.mesh.lookAt(camera.position);
  }
  setCaption(t);
}
function renderFrame(t){const t0=performance.now();updateSceneAtTime(t);
  renderer.render(scene,camera);
  return{ms:performance.now()-t0,drawCalls:renderer.info.render.calls,
    triangles:renderer.info.render.triangles,...matStats()}}
window.__render=renderFrame;window.__update=updateSceneAtTime;window.__duration=DURATION;
window.__qc=()=>{
  const members=[...crowd.map(m=>({c:m.c}))];
  const qc=runQC({sample:t=>updateSceneAtTime(t),hero:mamad,camera,
    obstacles:env.obstacles,clearance:env.clearance,crowd:{members},
    duration:DURATION,step:1/15});
  qc.metrics.beats=timing.beats.length;qc.metrics.words=timing.wordCount;
  qc.metrics.duration=+DURATION.toFixed(3);
  return qc};
window.__ready=true;
renderFrame(0);
