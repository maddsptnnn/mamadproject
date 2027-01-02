// Cerita Kota Mamad pipeline upgrade — arc Kota Pantun (config-driven).
// Deterministik updateSceneAtTime(t). Narasi deadpan tanpa lip-sync;
// lip-sync HANYA dialog kutipan (talkBeats Mamad / talk warga bergelembung).
// Pantun warga tampil sebagai gelembung teks. Tertawa wajah saja.
import * as THREE from '../../../vendor/three.module.js';
import {Character,walkPose,idlePose,sitPose,pickUpPose,surprisePose,laughPose,
  talkPose,blendPose,lerpAngle} from '../../../lib/character.js';
import {buildGangWarung,applyLighting} from '../../../lib/environment.js';
import {CameraDirector,runQC} from '../../../lib/director.js';
import {mat,texMat,TEX,box,cyl,sph,clamp,lerp,smooth,stats as matStats} from '../../../lib/materials.js';
import {mergeStatic} from '../../../lib/merge.js';

const CFG={"seed": 13, "lighting": "pagi", "subuh": true, "mamadKeys": [[1, -0.7, -6, 0.3], [2, 1.8, 2.6, 1.0], [2.6, 4.9, 5.3, 1.570795], [3, 5.9, 6.4, 0.9], [7, 5.9, 6.4, 0.6], [8, 5.9, 6.4, 0.9], [9, 4.6, 5.3, -1.570795], [10, 7.55, 5.86, 0.9], [12, 7.55, 5.86, 0.6], [13, 6.6, 5.5, -1.570795], [13.5, 3.4, 5.8, -1.570795], [14, 0.0, 7.7, 0.2], [15, 0.0, 7.7, 0.2], [16, 0.0, 7.7, 0.9], [17, 0.0, 7.7, 0.2], [18, 0.0, 7.7, 0.2]], "mamad": {"pickup": [7], "sit": [10, 11, 12], "eat": [11], "stir": [14], "talk": [17], "laugh": [17], "surprise": [3, 5, 16], "chin": [4, 6], "gesture": [9, 13], "exprByBeat": ["suspicious", "thinking", "shocked", "thinking", "shocked", "confused", "normal", "happy", "happy", "happy", "happy", "panic", "shocked", "normal", "happy", "shocked", "laughing"]}, "chars": [{"id": "pakrt", "top": "#7a4a2e", "pants": "#3a3f47", "seed": 41, "acc": "peci", "keys": [[1, 7.55, 4.78, 1.570795], [8, 7.55, 4.78, 0.4], [9, 6.2, 3.6, -1.570795], [13, 5.6, 5.3, -1.570795], [13.4, 3.2, 5.6, -1.570795], [14, 2.2, 9.2, -2.6], [18, 2.2, 9.2, -2.6]], "sleep": [1, 2, 3, 4, 5, 6, 7], "sit": [1, 2, 3, 4, 5, 6, 7], "laugh": [8], "talk": [8, 13], "expr": "happy"}, {"id": "seller", "top": "#1f8a70", "pants": "#54423a", "seed": 26, "acc": "apron", "scale": 0.93, "keys": [[1, 9.5, 5.3, -1.570795], [12, 9.5, 5.3, -1.570795], [12.6, 4.6, 5.4, -1.570795], [13, 2.6, 7.6, -2.4], [14, -2.2, 9.4, 2.6], [18, -2.2, 9.4, 2.6]], "talk": [10, 12], "holdUp": [12, 13], "expr": "happy"}, {"id": "satpam", "top": "#2b4a7a", "pants": "#22242c", "seed": 33, "acc": "cap", "keys": [[1, 2.5, 11.8, -2.8], [9, 2.5, 11.8, -2.8], [14, 2.6, 12.6, -2.9], [18, 2.6, 12.6, -2.9]], "whistle": [15], "talk": [9], "expr": "normal"}, {"id": "ibu1", "top": "#e87fb0", "pants": "#54423a", "seed": 31, "acc": "bag", "keys": [[1, 1.6, 13.5, 2.8], [6, 1.4, 11.5, 3.14159], [9, 1.4, 11.5, -2.2], [11, 1.4, 11.5, -2.2], [12, 3.0, 4.2, 2.0], [14, -2.4, 10.6, 2.9], [18, -2.4, 10.6, 2.9]], "talk": [6, 9, 12], "nod": [13], "laugh": [17], "expr": "happy"}, {"id": "ibu2", "top": "#f2b233", "pants": "#6b4a2e", "seed": 32, "acc": "hijab", "keys": [[1, -1.7, 13.2, 2.9], [6, -1.6, 11.2, 3.14159], [9, -1.6, 11.2, -2.0], [11, -1.6, 11.2, -2.0], [12, 3.05, 6.8, 2.2], [14, 2.4, 11.8, -2.9], [18, 2.4, 11.8, -2.9]], "talk": [9], "nod": [13], "laugh": [17], "expr": "happy"}, {"id": "bapak", "top": "#7a4fd0", "pants": "#274435", "seed": 36, "acc": "peci", "keys": [[1, 2.2, 15.0, 2.7], [9, 2.2, 13.0, -2.4], [12, 2.8, 10.6, 2.6], [14, -2.5, 9.2, 1.9], [18, -2.5, 9.2, 1.9]], "nod": [13], "laugh": [17], "expr": "normal"}, {"id": "anak", "top": "#1f9e6a", "pants": "#2b3a55", "seed": 35, "scale": 0.68, "keys": [[1, -2.2, 15.2, 2.8], [9, -2.0, 12.8, -2.2], [14, 2.5, 9.6, -2.7], [18, 2.5, 9.6, -2.7]], "nod": [13], "laugh": [17], "expr": "happy"}, {"id": "pemuda", "top": "#2f6fd0", "pants": "#3a3f47", "seed": 38, "acc": "cap", "keys": [[1, 0.5, 16.0, 2.6], [9, 0.6, 14.0, -2.5], [14, -1.9, 12.2, 2.9], [18, -1.9, 12.2, 2.9]], "nod": [13], "laugh": [17], "expr": "normal"}], "bubbles": [{"beat": 1, "who": "toa", "lines": ["Pantun lagi, pantun lagi", "sepanjang malam ini!"]}, {"beat": 4, "who": "pakrt", "dx": -1.3, "lines": ["Jalan-jalan ke kota Blitar", "jangan lupa beli sate..."]}, {"beat": 5, "who": "toa", "lines": ["Jalan-jalan ke kota Blitar", "jangan lupa beli sate!"]}, {"beat": 6, "who": "ibu1", "dx": -0.9, "dz": 1.2, "lines": ["Bangun pagi, dengar pantun", "kepala ikut berima!"]}, {"beat": 8, "who": "pakrt", "dx": -1.3, "lines": ["Maaf ya, warga semua", "itu latihan saya..."]}, {"beat": 9, "who": "ibu1", "dx": -0.9, "dz": 1.2, "lines": ["Pagi! Sarapan yuk!"]}, {"beat": 9, "who": "ibu2", "dx": 0.9, "lines": ["Akhirnya normal lagi!"]}, {"beat": 10, "who": "seller", "dx": -1.7, "lines": ["Nasi ayam beneran", "tanpa rima, Mamad!"]}, {"beat": 12, "who": "seller", "dx": -1.7, "lines": ["Janji traktir kemarin", "tetap ditagih ya!"]}, {"beat": 13, "who": "pakrt", "dx": -1.3, "lines": ["Janji pantun tetap janji."]}, {"beat": 16, "who": "cat", "lines": ["Meong meong, minta ikan", "jangan lupa sambalnya!"]}, {"beat": 17, "who": "mamad", "lines": ["Jalan-jalan ke kota Blitar", "jangan tagih gue lagi, bubar!"]}], "boards": [{"id": "papanLomba", "lines": ["LOMBA PANTUN", "KELURAHAN"], "bg": "#8a2a1e", "fg": "#ffe9a8", "x": 9.9, "z": 3.3, "yaw": -1.570795, "beats": [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]}], "plates": {"nasi": {"x": 8.15, "y": 1.78, "z": 5.9, "beats": [10, 11, 12]}}, "mic": {"x": 6.7, "z": 4.35, "yaw": -0.7, "beats": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]}, "kuali": {"x": 0, "z": 9.3, "beats": [14, 15, 16, 17]}, "catatan": {"follow": "seller", "followY": 3.6, "followFwd": 0.9, "beats": [12, 13]}, "mangkok": {"followCat": true, "beats": [15, 16, 17]}, "toa": {"x": -3.45, "z": 0.5}, "catKeys": [[1, -2.7, 12, 2.8], [14, -2.7, 12, 2.8], [15, 1.8, 8.4, -2.4], [18, 1.8, 8.4, -2.4]], "catMeow": [16], "camera": [[1, [-2.6, 7.2, 5.5], [-0.2, 3.1, -4.5], 58], [2.5, [-2.9, 7.1, 12.0], [4.4, 3.1, 5.4], 58], [4, [-3.4, 6.9, 5.3], [7.2, 3.4, 5.2], 57], [6, [-2.9, 7.2, 11.8], [5.4, 3.1, 5.6], 58], [7.5, [-3.4, 6.9, 5.3], [7.2, 3.4, 5.2], 57], [9, [-3.0, 7.4, 18.4], [0.8, 3.2, 11.0], 58], [10.5, [-3.4, 6.9, 5.3], [7.2, 3.4, 5.6], 57], [12.5, [-3.2, 7.1, 9.5], [5.6, 3.3, 5.5], 58], [14, [-1.6, 7.6, 19.6], [0.0, 3.0, 9.2], 58], [15.5, [1.7, 7.4, 19.2], [0.0, 3.0, 9.2], 58], [17, [-1.5, 7.4, 19.4], [0.0, 3.1, 9.4], 58], [18, [-1.5, 7.4, 19.4], [0.0, 3.1, 9.4], 58]]};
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
    new THREE.MeshBasicMaterial({map:bubbleTexture(b.lines),transparent:true,depthWrite:false}));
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
  catMouth.scale.y=inBeats(CFG.catMeow,t)?3.2:1;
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
    if(b.who==='toa')b.mesh.position.set((CFG.toa?.x??-3.45)+2.0,7.0,(CFG.toa?.z??-1.5)+1.2);
    else if(b.who==='cat')b.mesh.position.copy(cp).add(new THREE.Vector3(0,3.1,0));
    else if(byId[b.who]){const m=byId[b.who];
      b.mesh.position.copy(m.c.root.position).add(new THREE.Vector3(b.dx||0,6.0,b.dz||0))}
    else b.mesh.position.set(b.x||0,b.y||7,b.z||0);
    b.mesh.position.x=clamp(b.mesh.position.x,-1.1,7.6);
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
