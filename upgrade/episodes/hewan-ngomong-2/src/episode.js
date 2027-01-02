// Cerita Kota Mamad pipeline upgrade — arc Kota yang Semua Hewannya Bisa Ngomong.
// Deterministik updateSceneAtTime(t). Narasi deadpan tanpa lip-sync;
// lip-sync HANYA dialog kutipan hewan (mulut/paruh + gelembung). Tertawa wajah saja.
import * as THREE from '../../../vendor/three.module.js';
import {Character,walkPose,idlePose,sitPose,pickUpPose,surprisePose,laughPose,
  talkPose,blendPose,lerpAngle} from '../../../lib/character.js';
import {buildGangWarung,applyLighting} from '../../../lib/environment.js';
import {CameraDirector,runQC} from '../../../lib/director.js';
import {mat,texMat,TEX,box,cyl,sph,clamp,lerp,smooth,stats as matStats} from '../../../lib/materials.js';
import {mergeStatic} from '../../../lib/merge.js';

const CFG={"seed": 23, "lighting": "pagi", "mamadKeys": [[1, -0.3, 8.7, 0.25], [18, -0.3, 8.7, 0.25]], "mamad": {"exprByBeat": ["shocked", "shocked", "confused", "shocked", "normal", "confused", "confused", "thinking", "happy", "thinking", "normal", "normal", "thinking", "shocked", "confused", "shocked", "panic"], "surprise": [2, 4, 14], "point": [11, 16], "gesture": [10, 13], "chin": [15], "pickup": [17]}, "chars": [{"id": "seller", "top": "#1f8a70", "pants": "#54423a", "seed": 26, "keys": [[1, 3.15, 6.6, -0.7], [18, 3.15, 6.6, -0.7]], "acc": "apron", "scale": 0.93, "expr": "happy", "gesture": [5, 9], "laugh": [9]}, {"id": "pakrt", "top": "#7a4a2e", "pants": "#3a3f47", "seed": 41, "keys": [[1, 2.0, 5.6, -0.3], [18, 2.0, 5.6, -0.3]], "acc": "peci", "expr": "normal", "write": [13, 14, 15], "exprByBeat": ["normal", "shocked", "shocked", "normal", "normal", "normal", "normal", "normal", "normal", "normal", "normal", "normal", "normal", "normal", "normal", "normal", "normal"]}, {"id": "satpam", "top": "#2b4a7a", "pants": "#22242c", "seed": 33, "keys": [[1, -2.75, 5.9, 0.4], [9, -2.4, 5.3500000000000005, 0.4], [18, -2.75, 5.9, 0.4]], "acc": "cap", "expr": "normal", "whistle": [7], "exprByBeat": ["normal", "normal", "normal", "normal", "normal", "shocked", "shocked", "normal", "normal", "normal", "normal", "normal", "normal", "normal", "normal", "normal", "normal"]}, {"id": "ibu1", "top": "#e87fb0", "pants": "#54423a", "seed": 31, "keys": [[1, -1.45, 5.4, 0.25], [9, -1.1, 4.8500000000000005, 0.25], [18, -1.45, 5.4, 0.25]], "acc": "bag", "expr": "happy", "laugh": [9]}, {"id": "ibu2", "top": "#f2b233", "pants": "#6b4a2e", "seed": 32, "keys": [[1, 0.45, 5.1, 0.1], [9, 0.10000000000000003, 4.55, 0.1], [18, 0.45, 5.1, 0.1]], "acc": "hijab", "expr": "happy", "laugh": [9]}, {"id": "bapak", "top": "#7a4fd0", "pants": "#274435", "seed": 36, "keys": [[1, -3.0, 4.9, 0.5], [9, -3.35, 4.3500000000000005, 0.5], [18, -3.0, 4.9, 0.5]], "acc": "peci", "expr": "normal", "laugh": [9]}, {"id": "anak", "top": "#1f9e6a", "pants": "#2b3a55", "seed": 35, "keys": [[1, 3.0, 5.5, -0.4], [9, 3.35, 4.95, -0.4], [18, 3.0, 5.5, -0.4]], "scale": 0.68, "expr": "happy", "laugh": [9]}, {"id": "pemuda", "top": "#2f6fd0", "pants": "#3a3f47", "seed": 38, "keys": [[1, -0.35, 4.7, 0.15], [9, -0.7, 4.15, 0.15], [18, -0.35, 4.7, 0.15]], "acc": "cap", "expr": "normal", "laugh": [9]}], "bubbles": [{"beat": 2, "who": "cat", "dy": 3.0, "lines": ["PAK RT SEMBUNYIIN", "GORENGAN!"]}, {"beat": 4, "who": "ayam", "dy": 3.4, "lines": ["JAGUNG TIGA", "KARUNG, BU!"]}, {"beat": 6, "who": "anjing", "dy": 3.6, "lines": ["YANG TIDUR RONDA", "SATPAM!"]}, {"beat": 8, "who": "burung", "dy": 3.2, "lines": ["JEMURAN NYANGKUT", "DI KABEL!"]}, {"beat": 11, "who": "cat", "dy": 3.0, "lines": ["IKAN! JAGUNG!", "TULANG!"]}, {"beat": 16, "who": "cat", "dy": 3.1, "lines": ["INI BIANG", "MASALAHNYA."]}], "toa": {"x": -3.45, "z": 6.2}, "catKeys": [[1, -1.7, 9.3, 0.4], [18, -1.7, 9.3, 0.4]], "ayamKeys": [[1, 1.4, 9.4, -0.4], [18, 1.4, 9.4, -0.4]], "anjingKeys": [[1, 2.35, 9.9, -0.6], [18, 2.35, 9.9, -0.6]], "burungKeys": [[1, -2.45, 9.8, 0.6], [18, -2.45, 9.8, 0.6]], "sangkar": [3.2, 0, 7.9], "karungPos": [3.25, 0, 10.6], "camera": [[1, [-2.1, 7.0, 17.3], [-0.2, 2.9, 9.2], 57], [5, [2.1, 7.0, 17.3], [0, 2.9, 9.4], 57], [9, [-1.9, 6.8, 16.8], [-0.2, 2.9, 9.2], 57], [13, [1.9, 6.9, 17.0], [0.1, 3.0, 9.6], 57], [16, [1.6, 6.6, 15.8], [0.6, 3.0, 10.0], 56], [18, [1.8, 6.5, 15.4], [1.0, 2.8, 10.4], 56]], "animalTalk": {"cat": [2, 11, 16], "ayam": [4, 11], "anjing": [6, 11], "burung": [8, 12]}, "catMeow": [1], "anjingWag": [11], "burungFly": [8], "boards": [{"id": "papan1", "lines": ["TUNTUTAN", "HEWAN"], "bg": "#173f7a", "fg": "#ffffff", "x": -3.35, "z": 6.9, "yaw": 0.55, "beats": [10, 11, 12, 13, 14, 15, 16, 17]}], "karungBeats": [14, 15, 16, 17], "mangkok": {"followCat": true, "beats": [14, 15, 16, 17]}, "catatan": {"follow": "pakrt", "followY": 3.6, "followFwd": 0.9, "beats": [13, 14, 15, 16, 17]}};
const timing=await (await fetch('./timing.json')).json();
const DURATION=timing.totalDuration;
const B=n=>{if(n>=18)return DURATION;if(n<=1)return timing.beats[0].start;const i=Math.floor(n),f=n-i,a=timing.beats[i-1].start;const b=i>=17?DURATION:timing.beats[i].start;return a+(b-a)*f};
const beatAt=t=>{let i=1;timing.beats.forEach((b,j)=>{if(t>=b.start)i=j+1});return i};
const inBeats=(list,t)=>{const b=beatAt(t);return (list||[]).includes(b)};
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
const env=buildGangWarung(CFG.seed||7);scene.add(env.group);
window.__mergeStats=mergeStatic(env.group,[...env.animated.map(a=>a.o),env.movingMotor]);

// ---------- track kunci per beat ----------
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
  else if(inBeats(cfg.pickup,t))p=pickUpPose(pos,yaw,t,{expr,k:.85,target:[.55,.8,.95]});
  else if(inBeats(cfg.talk,t))p=talkPose(pos,yaw,t,{expr,dialogue:true});
  else if(sp>.25){const wp=walkPose(pos,yaw,t,m.track.distAt(t),
      {speed:Math.max(2.2,sp),expr,armAmp:cfg.armAmp??1,lookYaw:Math.sin(t*.8+cfg.seed)*.2});
    if(sp<.9){const ip=idlePose(pos,yaw,t,{expr,seed:cfg.seed});
      p=blendPose(ip,wp,(sp-.25)/.65);p.stance={L:false,R:false}}
    else p=wp}
  else p=idlePose(pos,yaw,t,{expr,seed:cfg.seed,gesture:inBeats(cfg.gesture,t)?1:0});
  // aksi khusus sinkron beat
  if(inBeats(cfg.belly,t)){p.handR=[-.35,2.45,.62];p.handL=[.35,2.45,.62];p.headPitch=.25}
  if(inBeats(cfg.chin,t)){p.handR=[-.3,4.15,.55];p.headPitch=.18;p.headYaw=.3}
  if(inBeats(cfg.point,t)){p.handR=[-1.15,3.55,.95];p.headYaw=-.2}
  if(inBeats(cfg.eat,t)){const k=Math.max(0,Math.sin((t-B(beat))*3.4));
    p.handR=[lerp(-.78,-.28,k),lerp(2.2,3.95,k),.55];p.headPitch=lerp(.05,.28,k)}
  if(inBeats(cfg.stir,t)){const a=t*3.2;p.handR=[-.5+Math.cos(a)*.45,2.9,.95+Math.sin(a)*.3];
    p.handL=[.7,2.4,.7];p.spinePitch=.18;p.headPitch=.3}
  if(inBeats(cfg.clap,t)){const k=Math.abs(Math.sin(t*7));
    p.handL=[.35,3.5,.75];p.handR=[-.35-k*.5,3.5,.75];p.headPitch=-.08}
  if(inBeats(cfg.nod,t))p.headPitch=.22+Math.sin(t*5)*.16;
  if(inBeats(cfg.sleep,t)){p.headPitch=.55;p.headRoll=.22;p.handL=[.62,2.2,.5];p.handR=[-.62,2.2,.5]}
  if(inBeats(cfg.whistle,t)){p.handR=[-.3,4.35,.62];p.headPitch=.12}
  if(inBeats(cfg.write,t)){p.handR=[-.9,3.7,.7+Math.sin(t*6)*.12];p.headYaw=-.5}
  if(inBeats(cfg.holdUp,t)){p.handR=[-1.2,4.3,.6];p.handL=[1.2,3.2,.5]}
  if(inBeats(cfg.carry,t)){p.handL=[.75,2.6,.85];p.handR=[-.75,2.6,.85]}
  if(sp<=.45&&!inBeats(cfg.sit,t)&&!inBeats(cfg.laugh,t))p.stance={L:true,R:true};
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
// ---------- gelembung pantun ----------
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
  const m=new THREE.Mesh(new THREE.PlaneGeometry(b.w||3.1,(b.w||3.1)*.46),
    new THREE.MeshBasicMaterial({map:bubbleTexture(b.lines),transparent:true,depthWrite:false,depthTest:false}));
  m.renderOrder=5;scene.add(m);return{...b,mesh:m};
});

// ---------- props ----------
function textBoard(lines,bg,fg,w=3.6,h=2.3){
  const grp=new THREE.Group();
  const c=document.createElement('canvas');c.width=640;c.height=400;const g=c.getContext('2d');
  g.fillStyle=bg;g.fillRect(0,0,640,400);g.strokeStyle=fg;g.lineWidth=16;g.strokeRect(16,16,608,368);
  g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';
  const fs=lines.length>2?52:72;g.font=`900 ${fs}px Arial`;
  lines.forEach((ln,i)=>g.fillText(ln,320,200+(i-(lines.length-1)/2)*(fs+18)));
  const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
  const board=new THREE.Mesh(new THREE.PlaneGeometry(w,h),
    new THREE.MeshLambertMaterial({map:tex,side:THREE.DoubleSide}));
  board.position.y=3.4;grp.add(board);
  box(grp,w+.15,h+.15,.12,mat('#5c4630'),0,3.4,-.09,{cast:true});
  for(const sx of[-1,1])box(grp,.16,3.6,.16,mat('#5c4630'),sx*(w/2-.3),1.8,-.12,{cast:true});
  return grp;
}
const props={};
function addProp(name,grp,cfg){grp.position.set(cfg.x||0,cfg.y||0,cfg.z||0);
  grp.rotation.y=cfg.yaw||0;scene.add(grp);props[name]={grp,cfg};return grp}
// toa gang (tiang + corong)
{const g=new THREE.Group();
 cyl(g,.13,.17,7.6,mat('#5c5148'),0,3.8,0,{cast:true,seg:9});
 const horn=cyl(g,.95,.28,1.5,mat('#d8dde2'),.75,7.35,0,{rz:Math.PI/2.25,cast:true,seg:16});
 cyl(g,.3,.3,.5,mat('#3c4148'),0,7.0,0,{rz:Math.PI/2,seg:10});
 box(g,.55,.75,.4,mat('#3c4148'),0,6.1,.3);
 addProp('toa',g,CFG.toa||{x:-3.45,z:-1.5,yaw:0});}
// piring bayam / nasi ayam / duku / sate (di counter atau meja)
function plateProp(kind){
  const g=new THREE.Group();
  cyl(g,.62,.45,.14,mat('#f4f4f4'),0,.07,0,{seg:16,cast:true});
  if(kind==='bayam')for(let i=0;i<7;i++)sph(g,.24,mat(i%2?'#2e8a4a':'#3aa85c'),
    Math.cos(i*2.4)*.3,.32,Math.sin(i*2.4)*.3,{cast:true}).scale.y=.7;
  if(kind==='nasi'){sph(g,.42,mat('#f7f7f7'),-.12,.34,0,{cast:true}).scale.y=.75;
    box(g,.55,.34,.4,mat('#a86a34'),.34,.3,.12,{cast:true});
    sph(g,.2,mat('#e2574c'),.3,.5,-.25)}
  if(kind==='ikan'){box(g,1.15,.32,.5,mat('#7fb6c9'),0,.3,0,{cast:true});
    box(g,.45,.5,.12,mat('#5e93a8'),-.72,.34,0,{cast:true});
    sph(g,.09,mat('#22242c'),.42,.42,.26)}
  if(kind==='jagung'){const j=cyl(g,.3,.36,1.25,mat('#f2c233'),0,.42,0,{rz:Math.PI/2,seg:12,cast:true});
    for(let i=0;i<6;i++)sph(g,.13,mat('#ffd94a'),-.45+i*.18,.66,(i%2?.16:-.16))}
  if(kind==='tulang'){cyl(g,.17,.17,1.25,mat('#f4ead2'),0,.34,0,{rz:Math.PI/2,seg:10,cast:true});
    for(const sx of[-1,1])for(const sy of[-1,1])sph(g,.26,mat('#f4ead2'),sx*.66,.34+sy*.2,0,{cast:true})}
  if(kind==='duku')for(let i=0;i<8;i++)sph(g,.19,mat('#e8d9a8'),
    Math.cos(i*2.2)*.32,.3+(i%2)*.14,Math.sin(i*2.2)*.32,{cast:true});
  if(kind==='sate')for(let s=0;s<3;s++){const sk=new THREE.Group();
    sk.position.set(-.3+s*.3,.22,0);sk.rotation.z=.5;g.add(sk);
    cyl(sk,.03,.03,1.25,mat('#d8b878'),0,0,0,{seg:6});
    for(let i=0;i<4;i++)box(sk,.3,.3,.3,mat(i%2?'#8a4a26':'#b06a34'),0,.05+i*.3,0,{cast:true})}
  return g;
}
for(const[kind,cfg]of Object.entries(CFG.plates||{}))addProp('plate_'+kind,plateProp(kind),cfg);
// papan pengumuman (bisa berganti teks per beat)
for(const p of CFG.boards||[])addProp(p.id,textBoard(p.lines,p.bg||'#173f7a',p.fg||'#ffffff',p.w,p.h),p);
// pita penutup gang
{const g=new THREE.Group();
 for(let i=0;i<8;i++)box(g,.85,.5,.08,mat(i%2?'#f2b233':'#26282e'),-3+i*.86,2.6,0,{cast:true});
 for(const sx of[-1,1])cyl(g,.09,.11,2.9,mat('#6d6a62'),sx*3.3,1.45,0,{cast:true,seg:8});
 addProp('pita',g,CFG.pita||{x:0,z:7.8});}
// mic + stand
{const g=new THREE.Group();
 cyl(g,.05,.05,3.4,mat('#3c4148'),0,1.7,0,{seg:8,cast:true});
 cyl(g,.42,.5,.1,mat('#26282e'),0,.05,0,{seg:12});
 const mic=cyl(g,.17,.2,.85,mat('#26282e'),.25,3.65,0,{rz:.9,cast:true,seg:12});
 sph(g,.3,mat('#8d939e'),.62,3.95,0,{cast:true});
 addProp('mic',g,CFG.mic||{x:6.6,z:4.6,yaw:-.6});}
// kuali raksasa + uap
const steam=[];
{const g=new THREE.Group();
 cyl(g,1.55,1.1,1.0,mat('#33363c'),0,1.15,0,{seg:20,cast:true});
 cyl(g,1.42,1.42,.16,mat('#c98a3a'),0,1.68,0,{seg:20});
 for(let i=0;i<9;i++)sph(g,.17,mat(['#e2574c','#7fd68a','#f2e3c2'][i%3]),
   Math.cos(i*2.6)*.9,1.8,Math.sin(i*2.6)*.9);
 for(const a of[0,2.1,4.2])box(g,.14,1.0,.14,mat('#5c4630'),Math.cos(a)*1.05,.5,Math.sin(a)*1.05);
 for(let i=0;i<5;i++){const st=sph(g,.22,new THREE.MeshLambertMaterial(
   {color:'#ffffff',transparent:true,opacity:.4}),0,2.0,0);steam.push({st,i})}
 addProp('kuali',g,CFG.kuali||{x:0,z:8.5});}
// catatan utang (kertas di tangan / papan kecil)
{const g=new THREE.Group();
 box(g,.85,1.15,.06,mat('#fff8e2'),0,0,0,{cast:true});
 for(let i=0;i<5;i++)box(g,.62,.07,.02,mat('#8a4a26'),0,.38-i*.19,.045);
 box(g,.85,.2,.07,mat('#c23a30'),0,.62,0);
 addProp('catatan',g,CFG.catatan||{x:0,y:-10,z:0});}
// mangkok kucing
{const g=new THREE.Group();
 cyl(g,.45,.3,.28,mat('#2f6fd0'),0,.14,0,{seg:14,cast:true});
 addProp('mangkok',g,CFG.mangkok||{x:0,y:-10,z:0});}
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
const catTrack=new Track(CFG.catKeys||[[1,-2.6,-16,0],[18,-2.6,-16,0]]);
// ---------- hewan: ayam, anjing, burung, beo ----------
function makeAyam(){
  const g=new THREE.Group();scene.add(g);const body=new THREE.Group();g.add(body);
  box(body,.85,.8,1.15,mat('#f4ead2'),0,.95,0,{cast:true});
  box(body,.7,.55,.18,mat('#e8d9a8'),0,.9,.55);
  for(const sx of[-1,1])box(body,.14,.55,.85,mat('#e0cfa0'),sx*.5,1.0,-.05,{cast:true});
  const head=new THREE.Group();head.position.set(0,1.62,.52);body.add(head);
  box(head,.55,.6,.55,mat('#f4ead2'),0,0,0,{cast:true});
  for(let i=-1;i<=1;i++)box(head,.16,.34,.3,mat('#c23a30'),i*.18,.45,0,{cast:true});
  const beakTop=box(head,.34,.13,.5,mat('#f2a233'),0,.02,.48,{cast:true});
  const beakBot=box(head,.3,.1,.44,mat('#e08a1e'),0,-.14,.44,{cast:true});
  for(const sx of[-1,1])box(head,.11,.11,.05,mat('#22242c'),sx*.17,.14,.29);
  box(head,.3,.34,.14,mat('#c23a30'),0,-.42,.3);
  const tail=new THREE.Group();tail.position.set(0,1.35,-.55);body.add(tail);
  for(let i=-1;i<=1;i++){const f=box(tail,.16,.95,.12,mat(i?'#2f6fd0':'#1f8a70'),i*.22,.4,-.2,{cast:true});f.rotation.x=-.6;f.rotation.z=i*.3}
  const legs=[];
  for(const sx of[-1,1]){const leg=new THREE.Group();leg.position.set(sx*.24,.58,.05);body.add(leg);
    cyl(leg,.05,.05,.58,mat('#f2a233'),0,-.29,0,{seg:6});box(leg,.3,.07,.42,mat('#f2a233'),0,-.58,.08);legs.push(leg)}
  return{g,body,head,beakBot,legs,tail};
}
function makeAnjing(){
  const g=new THREE.Group();scene.add(g);const body=new THREE.Group();g.add(body);
  box(body,1.0,.85,1.7,mat('#b07a45'),0,.95,0,{cast:true});
  box(body,.85,.6,.2,mat('#e8d0ae'),0,.85,.8);
  const head=new THREE.Group();head.position.set(0,1.55,.95);body.add(head);
  box(head,.85,.8,.8,mat('#b07a45'),0,0,0,{cast:true});
  box(head,.55,.45,.55,mat('#e8d0ae'),0,-.18,.55,{cast:true});
  box(head,.26,.2,.12,mat('#22242c'),0,-.05,.86);
  const jaw=box(head,.5,.14,.6,mat('#8a5a30'),0,-.48,.5,{cast:true});
  for(const sx of[-1,1]){box(head,.13,.13,.05,mat('#22242c'),sx*.22,.16,.42);
    const ear=box(head,.24,.75,.14,mat('#6b4423'),sx*.52,.05,0,{cast:true});ear.rotation.z=sx*.25}
  box(body,1.06,.3,.5,mat('#c23a30'),0,1.32,.62,{cast:true}); // kalung satpam
  const legs=[];
  for(const[lx,lz]of[[-.34,.55],[.34,.55],[-.34,-.55],[.34,-.55]]){
    const leg=new THREE.Group();leg.position.set(lx,.58,lz);body.add(leg);
    box(leg,.3,.62,.34,mat('#b07a45'),0,-.29,0,{cast:true});legs.push(leg)}
  const tail=new THREE.Group();tail.position.set(0,1.3,-.85);body.add(tail);
  box(tail,.2,.85,.2,mat('#b07a45'),0,.35,-.15,{cast:true}).rotation.x=.55;
  return{g,body,head,jaw,legs,tail};
}
function makeBurung(col,scale=1){
  const g=new THREE.Group();scene.add(g);const body=new THREE.Group();g.add(body);
  sph(body,.42,mat(col),0,.55,0,{cast:true}).scale.set(1,.95,1.25);
  sph(body,.3,mat('#f7f3e2'),0,.45,.28);
  const head=new THREE.Group();head.position.set(0,.98,.32);body.add(head);
  sph(head,.34,mat(col),0,0,0,{cast:true});
  const beakTop=box(head,.2,.1,.42,mat('#f2a233'),0,-.02,.42,{cast:true});
  const beakBot=box(head,.17,.08,.36,mat('#e08a1e'),0,-.13,.38,{cast:true});
  for(const sx of[-1,1])box(head,.09,.09,.05,mat('#22242c'),sx*.15,.1,.3);
  const wings=[];
  for(const sx of[-1,1]){const w=new THREE.Group();w.position.set(sx*.36,.72,0);body.add(w);
    box(w,.12,.5,.8,mat(col),sx*.1,-.2,-.05,{cast:true});wings.push(w)}
  box(body,.3,.1,.65,mat(col),0,.5,-.62,{cast:true}).rotation.x=.35;
  for(const sx of[-1,1])cyl(body,.035,.035,.3,mat('#8a5a30'),sx*.14,.12,.05,{seg:5});
  g.scale.setScalar(scale);
  return{g,body,head,beakBot,wings};
}
const ayam=makeAyam(),anjing=makeAnjing();
const burungs=[makeBurung('#2f6fd0'),makeBurung('#e87fb0',.88),makeBurung('#1f9e6a',.94)];
const beo=makeBurung('#2eaa4a',1.25);
// sangkar beo di dekat warung
const sangkar=new THREE.Group();scene.add(sangkar);
{
  cyl(sangkar,.07,.09,4.6,mat('#5c5148'),0,2.3,0,{seg:8,cast:true});
  cyl(sangkar,.95,.95,.12,mat('#8a5a2a'),0,4.62,0,{seg:16,cast:true});
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2;
    cyl(sangkar,.035,.035,1.9,mat('#c9ccd2'),Math.cos(a)*.92,5.6,Math.sin(a)*.92,{seg:5})}
  const dome=new THREE.Mesh(new THREE.SphereGeometry(.98,14,8,0,Math.PI*2,0,Math.PI/2),
    new THREE.MeshLambertMaterial({color:'#c9ccd2',wireframe:true}));
  dome.position.y=6.55;sangkar.add(dome);
  cyl(sangkar,.05,.05,1.6,mat('#8a5a2a'),0,5.25,0,{rz:Math.PI/2,seg:7});
  sangkar.position.set(...(CFG.sangkar||[3.4,0,6.2]));
}
// karung pakan ungu berlabel
const karung=new THREE.Group();scene.add(karung);
{
  box(karung,1.5,2.0,.85,mat('#7a4fd0'),0,1.0,0,{cast:true});
  box(karung,1.56,.34,.9,mat('#5e379e'),0,2.05,0,{cast:true});
  const c=document.createElement('canvas');c.width=512;c.height=512;const g2=c.getContext('2d');
  g2.fillStyle='#ffffff';g2.fillRect(36,90,440,320);g2.strokeStyle='#5e379e';g2.lineWidth=14;g2.strokeRect(36,90,440,320);
  g2.fillStyle='#5e379e';g2.textAlign='center';g2.font='900 92px Arial';
  g2.fillText('PAKAN',256,215);g2.fillText('BEO',256,320);g2.font='900 64px Arial';g2.fillText('PINTAR',256,395);
  const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
  const label=new THREE.Mesh(new THREE.PlaneGeometry(1.34,1.34),new THREE.MeshLambertMaterial({map:tex}));
  label.position.set(0,1.05,.44);karung.add(label);
  karung.position.set(...(CFG.karungPos||[-2.6,0,10.6]));karung.rotation.y=.5;
}
const ayamTrack=new Track(CFG.ayamKeys||[[1,1.6,10,2.8],[18,1.6,10,2.8]]);
const anjingTrack=new Track(CFG.anjingKeys||[[1,2.7,10.8,2.8],[18,2.7,10.8,2.8]]);
const burungTrack=new Track(CFG.burungKeys||[[1,-2.8,10.4,2.8],[18,-2.8,10.4,2.8]]);
const animalPos={cat:new THREE.Vector3(),ayam:new THREE.Vector3(),anjing:new THREE.Vector3(),
  burung:new THREE.Vector3(),beo:new THREE.Vector3()};

// motor + rider
const riderM=CFG.riderId?byId[CFG.riderId]:null;
const motorTrack=new Track(CFG.motorKeys||[[1,2.55,-24,0],[18,2.55,-24,0]]);

// ---------- kamera ----------
const director=new CameraDirector(camera,env.obstacles);
director.followHero=false;
for(const k of CFG.camera)director.key(B(k[0]),k[1],k[2],k[3]||54);

// ---------- caption kata-per-kata ----------
const capEl=document.getElementById('caption');
function setCaption(t){let word='';
  for(const b of timing.beats)for(const w of b.words)
    if(t>=w.start&&t<w.end)word=w.word.replace(/[.,!?]/g,'').toUpperCase();
  if(capEl.textContent!==word)capEl.textContent=word}

const pagiBg=new THREE.Color('#a8d8f2'),soreBg=new THREE.Color('#f7c98a'),
  subuhBg=new THREE.Color('#7d9cc4');
export function updateSceneAtTime(t){
  const beat=beatAt(t);
  mamad.applyPose(poseFor(mamadM,t),t);
  for(const m of crowd)if(m!==riderM)m.c.applyPose(poseFor(m,t),t);
  // motor + rider
  const mp=motorTrack.posAt(t);env.movingMotor.position.copy(mp);
  env.movingMotor.rotation.y=motorTrack.yawAt(t);
  for(const w of env.movingMotor.userData.wheels)w.rotation.x=(mp.z+24)/.4;
  if(riderM){const rp=sitPose(mp.clone().add(new THREE.Vector3(0,.62,-.25)),
      motorTrack.yawAt(t),t,{expr:inBeats(riderM.cfg.talk,t)?'happy':'normal',seatH:1.15});
    rp.footL=[.62,.42,.55];rp.footR=[-.62,.42,.55];
    rp.handL=[.48,2.35,1.02];rp.handR=[-.48,2.35,1.02];rp.spinePitch=.16;
    if(inBeats(riderM.cfg.talk,t))rp.face.mouthOpen=.3+Math.abs(Math.sin(t*11))*.5;
    riderM.c.applyPose(rp,t)}
  // kucing
  const cp=catTrack.posAt(t),cy=catTrack.yawAt(t),cmoving=catTrack.speedAt(t)>.4;
  cat.position.copy(cp);cat.rotation.y=cy;
  const legSwing=cmoving?Math.sin(t*10)*.55:0;
  catLegs.forEach((leg,i)=>leg.rotation.x=legSwing*(i%2?1:-1));
  catBody.position.y=cmoving?Math.abs(Math.sin(t*10))*.07:Math.sin(t*2.2)*.02;
  catTail.rotation.z=Math.sin(t*2.6)*.3;
  catHead.rotation.y=Math.sin(t*.9)*.18;
  const talk=CFG.animalTalk||{};
  catMouth.scale.y=(inBeats(CFG.catMeow,t)||inBeats(talk.cat,t))?(2.2+Math.abs(Math.sin(t*11))*1.6):1;
  catHead.rotation.x=inBeats(talk.cat,t)?Math.sin(t*7)*.12:0;
  animalPos.cat.copy(cp);
  // ayam
  {const p=ayamTrack.posAt(t),mv=ayamTrack.speedAt(t)>.4;
   ayam.g.position.copy(p);ayam.g.rotation.y=ayamTrack.yawAt(t);
   ayam.body.position.y=mv?Math.abs(Math.sin(t*11))*.08:Math.sin(t*2.4)*.02;
   ayam.legs.forEach((l,i)=>l.rotation.x=mv?Math.sin(t*11)*(i?-.7:.7):0);
   const tk=inBeats(talk.ayam,t);
   ayam.head.rotation.x=tk?Math.sin(t*9)*.22:(inBeats(CFG.ayamPeck,t)?Math.max(0,Math.sin(t*6))*.7:Math.sin(t*1.8)*.08);
   ayam.beakBot.position.y=tk?-.14-Math.abs(Math.sin(t*12))*.16:-.14;
   ayam.tail.rotation.z=Math.sin(t*3.1)*.15;animalPos.ayam.copy(p)}
  // anjing
  {const p=anjingTrack.posAt(t),mv=anjingTrack.speedAt(t)>.4;
   anjing.g.position.copy(p);anjing.g.rotation.y=anjingTrack.yawAt(t);
   anjing.body.position.y=mv?Math.abs(Math.sin(t*10))*.07:Math.sin(t*2.1)*.02;
   anjing.legs.forEach((l,i)=>l.rotation.x=mv?Math.sin(t*10)*(i%2?-.6:.6):0);
   const tk=inBeats(talk.anjing,t);
   anjing.head.rotation.x=tk?Math.sin(t*8)*.14:Math.sin(t*1.5)*.06;
   anjing.jaw.position.y=tk?-.48-Math.abs(Math.sin(t*11))*.2:-.48;
   anjing.tail.rotation.z=Math.sin(t*(inBeats(CFG.anjingWag,t)?13:4))*.5;animalPos.anjing.copy(p)}
  // burung-burung
  {const p=burungTrack.posAt(t);
   burungs.forEach((b,i)=>{
     const off=new THREE.Vector3((i-1)*1.05,0,Math.abs(i-1)*.5);
     const fly=inBeats(CFG.burungFly,t)?Math.sin(clamp((t-B(beat))/.9)*Math.PI)*2.2:0;
     b.g.position.copy(p).add(off);b.g.position.y=fly+Math.abs(Math.sin(t*3+i*2))*.06;
     b.g.rotation.y=burungTrack.yawAt(t)+Math.sin(t*1.3+i)*.25;
     const tk=inBeats(talk.burung,t)&&i===1;
     b.head.rotation.x=tk?Math.sin(t*10)*.2:Math.sin(t*2.2+i*1.7)*.12;
     b.beakBot.position.y=tk?-.13-Math.abs(Math.sin(t*13))*.12:-.13;
     b.wings.forEach((w,j)=>w.rotation.z=(j?-1:1)*(fly>.1?Math.sin(t*22)*.9:.12+Math.sin(t*2+i)*.08));
   });
   animalPos.burung.copy(p).add(new THREE.Vector3(0,.6,.4))}
  // beo di sangkar
  {const sp=sangkar.position;beo.g.position.set(sp.x,4.95,sp.z);
   beo.g.rotation.y=.6+Math.sin(t*.9)*.3;
   const tk=inBeats(talk.beo,t);
   beo.head.rotation.x=tk?Math.sin(t*9)*.2:Math.sin(t*1.7)*.1;
   beo.beakBot.position.y=tk?-.13-Math.abs(Math.sin(t*12))*.14:-.13;
   beo.wings.forEach((w,j)=>w.rotation.z=(j?-1:1)*(.15+(tk?Math.abs(Math.sin(t*8))*.4:0)));
   animalPos.beo.copy(beo.g.position)}
  karung.visible=CFG.karungBeats?inBeats(CFG.karungBeats,t):true;
  sangkar.visible=true;beo.g.visible=true;
  // props visibilitas per beat + follow
  for(const[name,{grp,cfg}]of Object.entries(props)){
    grp.visible=cfg.beats?inBeats(cfg.beats,t):(name==='toa');
    if(cfg.follow&&byId[cfg.follow]){const m=byId[cfg.follow];
      grp.position.copy(m.c.root.position);
      grp.position.y=cfg.followY??3.1;
      const f=new THREE.Vector3(Math.sin(m.c.pose.yaw),0,Math.cos(m.c.pose.yaw));
      grp.position.add(f.multiplyScalar(cfg.followFwd??.85));
      grp.rotation.y=m.c.pose.yaw+(cfg.yawOff||0)}
    if(name==='mangkok'&&cfg.followCat){grp.position.copy(cp);
      grp.position.add(new THREE.Vector3(Math.sin(cy),0,Math.cos(cy)).multiplyScalar(1.25));
      grp.position.y=0}
  }
  for(const{st,i}of steam){const k=((t*.5+i*.2)%1);
    st.position.set(Math.sin(t*2+i*2)*.5*k,1.95+k*1.3,Math.cos(t*1.7+i)*.4*k);
    st.scale.setScalar(.8+k*1.8);st.material.opacity=.42*(1-k)}
  // gelembung
  for(const b of bubbles){
    const on=beat===b.beat;
    b.mesh.visible=on;if(!on)continue;
    const u=clamp((t-B(b.beat))/.28);
    b.mesh.scale.setScalar(.55+.45*smooth(u));
    if(b.who==='toa')b.mesh.position.set((CFG.toa?.x??-3.45)+4.0,7.0,(CFG.toa?.z??-1.5)+1.2);
    else if(animalPos[b.who])b.mesh.position.copy(animalPos[b.who]).add(new THREE.Vector3(b.dx||0,b.dy??3.2,b.dz||0));
    else if(byId[b.who]){const m=byId[b.who];
      b.mesh.position.copy(m.c.root.position).add(new THREE.Vector3(b.dx||0,6.0+(b.dy||0),b.dz||0))}
    else b.mesh.position.set(b.x||0,b.y||7,b.z||0);
    b.mesh.position.x=clamp(b.mesh.position.x,-1.0,1.0);
    b.mesh.lookAt(camera.position);
  }
  for(const a of env.animated)a.f(t);
  if(CFG.soreFrom){const k=smooth((t-B(CFG.soreFrom))/7);
    scene.background.copy(pagiBg).lerp(soreBg,k);
    lights.sun.color.set('#ffe3b0').lerp(new THREE.Color('#ffb066'),k)}
  if(CFG.subuh){const k=smooth(t/9);
    scene.background.copy(subuhBg).lerp(pagiBg,k)}
  director.update(t,mamadM.track.posAt(t));
  // gelembung selalu menghadap kamera setelah kamera bergerak
  for(const b of bubbles)if(b.mesh.visible)b.mesh.lookAt(camera.position);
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
