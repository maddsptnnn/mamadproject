// Cerita Kota Mamad pipeline upgrade — arc Tangga Gang yang Anak Tangganya Nambah Terus.
// Deterministik updateSceneAtTime(t). Narasi deadpan tanpa lip-sync; tertawa wajah saja.
import * as THREE from '../../../vendor/three.module.js';
import {Character,walkPose,idlePose,sitPose,pickUpPose,surprisePose,laughPose,blendPose,lerpAngle} from '../../../lib/character.js';
import {applyLighting} from '../../../lib/environment.js';
import {CameraDirector,runQC} from '../../../lib/director.js';
import {mat,texMat,TEX,box,cyl,sph,clamp,lerp,smooth,rng,stats as matStats} from '../../../lib/materials.js';

const CFG={"variant": 3, "seed": 47, "light": "pagi", "steps": 34, "labelFactor": 5, "mamadKeys": [[1, -0.7, 0, -16.9, 0.0], [2, -0.7, 0, -16.6, 0.0], [3, -0.5, 0, -16.2, 3.141592653589793], [4, -0.5, 0, -15.9, 0.0], [5, -0.3, 0, -15.6, 0.0], [6, -0.1, 0, -15.3, 0.0], [7, -0.4, 0, -15.0, 0.0], [8, -0.4, 0, -15.0, 0.0], [9, 0.1, 0, -14.6, 0.0], [10, 0.3, 2.6, -10.32, 0.0], [11, 0.3, 2.6, -10.32, 0.0], [12, 0.3, 0, -15.6, 0.0], [13, 0.2, 0, -15.3, 0.0], [14, 0.3, 2.6, -10.32, 0], [15, 0.3, 4.16, -7.56, 0], [16, 1.4, 5.2, -2.2, 0], [17, 1.1, 5.2, -2.5, 0], [18, 1.1, 5.2, -2.5, 0]], "chars": [{"id": "seller", "top": "#1f8a70", "pants": "#54423a", "seed": 26, "keys": [[1, 3.5, 0, -12.5, -1.2], [8, 3.5, 0, -12.5, -1.2], [9, 3.5, 0, -12.5, -1.2], [10, 3.5, 0, -9.6, -1.2], [11, 1.0, 4.16, -7.56, 0.0], [13, 2.6, 5.2, -4.4, -0.7], [18, 2.6, 5.2, -4.4, -0.7]], "expr": "happy", "acc": ["apron"], "scale": 0.93, "poseByBeat": ["auto", "auto", "auto", "auto", "auto", "auto", "auto", "gesture", "gesture", "auto", "auto", "auto", "auto", "auto", "wave", "holdUp", "clap"]}, {"id": "satpam", "top": "#2b4a7a", "pants": "#22242c", "seed": 33, "keys": [[1, -1.05, 6.76, -2.96, 0.0], [4, -1.05, 3.64, -8.48, 0.0], [6, 0.9, 0, -14.8, -0.5], [8, 1.6, 0, -15.6, -0.5], [11, 1.4, 0, -16.4, 0.0], [14, 1.0, 2.08, -11.24, 0.0], [18, 1.0, 3.12, -9.4, 0.0]], "expr": "normal", "acc": ["cap"], "poseByBeat": ["auto", "auto", "auto", "auto", "auto", "whistle", "auto", "clap", "auto", "point", "auto", "auto", "auto", "auto", "auto", "auto", "auto"]}, {"id": "ibu1", "top": "#e87fb0", "pants": "#54423a", "seed": 31, "keys": [[1, -1.05, 7.8, -1.12, 0.0], [4, -1.05, 4.16, -7.56, 0.0], [6, -2.4, 0, -15.8, 0.6], [9, -2.2, 0, -16.6, 0.5], [13, -1.9, 0, -17.6, 0.4], [15, -1.0, 1.56, -12.16, 0.0], [18, -1.0, 2.6, -10.32, 0.0]], "expr": "happy", "acc": ["hijab", "bag"], "poseByBeat": ["auto", "auto", "auto", "auto", "auto", "auto", "auto", "clap", "auto", "auto", "auto", "auto", "carry", "auto", "auto", "auto", "auto"]}, {"id": "ibu2", "top": "#f2b233", "pants": "#6b4a2e", "seed": 32, "keys": [[1, -1.05, 8.84, 0.72, 0.0], [4, -1.05, 4.68, -6.64, 0.0], [5, -1.4, 0, -16.5, 0.4], [6, 2.8, 0, -17.8, -0.6], [10, 2.4, 0, -16.8, -0.4], [13, 0.4, 0, -18.2, 0], [16, -1.0, 2.08, -11.24, 0.0], [18, -1.0, 2.08, -11.24, 0.0]], "expr": "happy", "acc": ["bag"], "poseByBeat": ["auto", "auto", "auto", "auto", "auto", "auto", "auto", "clap", "auto", "auto", "auto", "auto", "eat", "auto", "auto", "auto", "auto"]}, {"id": "anak", "top": "#1f9e6a", "pants": "#2b3a55", "seed": 35, "keys": [[1, -1.05, 9.88, 2.56, 0.0], [4, -1.05, 5.2, -5.72, 0.0], [6, -2.8, 0, -14.2, 0.7], [10, -1.8, 0, -15.4, 0.5], [12, -1.5, 0, -16.2, 0.4], [14, 0.95, 1.56, -12.16, 0.0], [18, 0.95, 3.64, -8.48, 0.0]], "expr": "happy", "scale": 0.68, "poseByBeat": ["auto", "auto", "auto", "auto", "auto", "auto", "auto", "clap", "auto", "auto", "auto", "chin", "auto", "auto", "auto", "auto", "clap"], "exprByBeat": ["happy", "happy", "happy", "happy", "happy", "happy", "happy", "happy", "happy", "happy", "happy", "sad", "happy", "happy", "happy", "happy", "happy"]}, {"id": "bapak", "top": "#7a4fd0", "pants": "#274435", "seed": 36, "keys": [[1, -1.05, 10.92, 4.4, 0.0], [4, -1.05, 5.72, -4.8, 0.0], [5, -1.2, 0, -15.8, 0.4], [6, 3.4, 0, -14.6, -0.7], [9, 3.0, 0, -15.8, -0.5], [13, 2.6, 0, -17.4, -0.4], [16, 0.5, 0, -16.5, 0], [18, 1.0, 1.56, -12.16, 0.0]], "expr": "normal", "acc": ["peci"], "poseByBeat": ["auto", "auto", "auto", "auto", "auto", "auto", "auto", "clap", "auto", "auto", "auto", "auto", "carry", "auto", "auto", "auto", "auto"]}, {"id": "pemuda", "top": "#2f6fd0", "pants": "#3a3f47", "seed": 38, "keys": [[1, -1.05, 8.32, -0.2, 0.0], [4, -1.05, 4.68, -6.64, 0.0], [6, -2.8, 0, -17.2, 0.8], [8, -2.6, 0, -18.6, 0.6], [11, -2.8, 0, -20.5, 0.4], [14, -2.4, 0, -18.8, 0.4], [18, -2.4, 0, -18.8, 0.4]], "expr": "happy", "acc": ["cap"], "poseByBeat": ["auto", "auto", "auto", "auto", "auto", "auto", "auto", "gesture", "auto", "auto", "auto", "auto", "carry", "auto", "auto", "auto", "auto"]}, {"id": "tukang", "top": "#e87a1e", "pants": "#3a3f47", "seed": 44, "keys": [[1, 4.25, 12.6, 4.5, -1.2], [2, 4.25, 12.6, 4.5, -1.2], [4, 4.25, 8.4, -6, -1.2], [4.6, 3.6, 0, -8, -1.2], [5, 2.2, 0, -15.2, -0.8], [6, 2.6, 0, -14.6, -0.9], [6.5, 3.6, 0, -8, -1.2], [6.8, 4.25, 12.6, -8, -1.2], [7, 4.25, 12.6, 4.5, -1.2], [10, 4.25, 12.6, 4.5, -1.2], [13, 4.25, 16.8, 4.5, -1.2], [18, 4.25, 16.8, 4.5, -1.2]], "expr": "normal", "acc": ["helmet", "vest"], "poseByBeat": ["auto", "point", "auto", "auto", "bow", "auto", "gesture", "gesture", "auto", "auto", "auto", "auto", "auto", "auto", "auto", "wave", "auto"]}], "camera": [[1, [4.15, 7.0, -5.9], [-0.9, 2.55, -16.9], 55], [2, [4.15, 7.0, -5.6], [-0.9, 2.55, -16.6], 55], [2.5, [4.8, 9, -16.8], [-0.6, 3.8, -16.4], 57], [2.85, [0.8, 6.0, -24.0], [-0.5, 4.2, -16.2], 58], [3, [0.8, 6.0, -24.0], [0, 10, 8], 58], [3.15, [0.8, 6.0, -24.0], [-0.5, 4.2, -16.0], 58], [3.5, [4.8, 10, -18], [-0.4, 3.8, -15.8], 57], [4, [4.15, 7.0, -4.9], [-0.7, 2.55, -15.9], 55], [5, [4.15, 7.0, -4.6], [-0.5, 2.55, -15.6], 55], [6, [4.15, 7.0, -4.3], [-0.3, 2.55, -15.3], 55], [6.5, [4.8, 9, -15.5], [-0.2, 3.8, -15.2], 57], [6.85, [0.6, 6.5, -24.5], [-0.3, 4.2, -15.1], 58], [7, [0.6, 6.5, -24.5], [0.5, 9.5, 2], 58], [8, [0.2, 7.0, -24.0], [0.5, 9, 0], 58], [8.15, [0.2, 7.0, -24.0], [-0.3, 4.2, -15.0], 58], [8.5, [4.8, 10, -17], [-0.3, 3.8, -15.0], 57], [9, [4.15, 7.0, -3.6], [-0.1, 2.55, -14.6], 55], [10, [4.15, 9.6, 0.68], [0.1, 5.15, -10.32], 55], [11, [4.15, 9.6, 0.68], [0.1, 5.15, -10.32], 55], [12, [4.15, 7.0, -4.6], [0.1, 2.55, -15.6], 55], [13, [4.15, 7.0, -4.3], [0.0, 2.55, -15.3], 55], [14, [4.15, 9.6, 0.68], [0.1, 5.15, -10.32], 55], [14.5, [4.15, 11.0, -0.5], [0.85, 6.4, -6.2], 56], [15, [2.9, 11.5, -0.5], [0.3, 7.76, -7.56], 68], [15.5, [2.9, 12.0, -1.2], [0.85, 8.28, -4.9], 68], [16, [2.9, 12.2, -0.8], [1.55, 8.8, -2.4], 68], [17, [2.9, 11.8, -0.8], [1.55, 8.6, -2.5], 68], [18, [2.9, 11.6, -0.6], [1.55, 8.6, -2.5], 68]], "boards": [{"id": "blipat", "lines": ["TANGGA LIPAT", "DARURAT"], "bg": "#8a2a1e", "fg": "#ffe9a8", "x": 4.35, "y": 14.6, "z": 8.5, "yaw": -0.5, "w": 2.7, "h": 1.9, "beats": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]}, {"id": "b10", "lines": ["10 ANAK", "TANGGA"], "bg": "#14532d", "fg": "#ffd94a", "x": -2.45, "y": 12.4, "z": -9.32, "yaw": 0.3, "w": 2.6, "h": 1.9, "beats": [10, 11, 12, 13, 14, 15, 16, 17]}], "cabang": {"pos": [3.35, 0, -12.5], "sign": ["WARUNG CABANG", "TUTUP"], "beats": [1, 2, 3, 4, 5, 6, 7, 8, 9]}, "tikars": [{"pos": [0, 0.02, -17.9], "ry": 0.1, "beats": [13, 14, 15, 16, 17]}], "flagBeats": [14], "flagPotBeats": [15, 16, 17], "flagPot": [1.55, 4.16, -7.0], "bekalBeats": [14, 15, 16, 17], "stickerBeats": [16, 17], "foldFrom": 7, "foldTo": 10.5, "mamadPoseByBeat": ["point", "point", "point", "chin", "gesture", "gesture", "point", "clap", "auto", "point", "auto", "gesture", "auto", "flag", "pickup", "laugh", "pant"], "mamadExprByBeat": ["shocked", "confused", "shocked", "thinking", "normal", "confused", "panic", "happy", "normal", "happy", "confused", "sad", "happy", "happy", "happy", "laughing", "panic"]};
const timing=await (await fetch('./timing.json')).json();
const DURATION=timing.totalDuration, NB=timing.beats.length;
const B=n=>{if(n>=NB+1)return DURATION;if(n<=1)return timing.beats[0].start;
  const i=Math.floor(n),f=n-i,a=timing.beats[i-1].start;
  const b=i>=NB?DURATION:timing.beats[i].start;return a+(b-a)*f};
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
const camera=new THREE.PerspectiveCamera(55,W/H,.1,220);
const lights=applyLighting(scene,CFG.light||'pagi');
if(CFG.variant===2)scene.fog=new THREE.Fog('#dfe9ee',26,72);

const N=CFG.steps, RISE=.52, RUN=.92, Z0=-14;
const stepZ=i=>Z0+i*RUN, stepY=i=>(i+1)*RISE;
const topY=stepY(N-1), topZ=stepZ(N-1);
const obstacles=[],clearance=[];
const addObs=(x0,y0,z0,x1,y1,z1)=>obstacles.push({min:new THREE.Vector3(x0,y0,z0),max:new THREE.Vector3(x1,y1,z1)});
const addClear=(x0,y0,z0,x1,y1,z1,label)=>clearance.push({min:new THREE.Vector3(x0,y0,z0),max:new THREE.Vector3(x1,y1,z1),label});
const animated=[];
const R=rng(CFG.seed);

// ---------- tanah gang ----------
{const ground=new THREE.Mesh(new THREE.PlaneGeometry(34,96),texMat(TEX.asphalt(7,[3,10])));
 ground.rotation.x=-Math.PI/2;ground.position.set(1,0,2);ground.receiveShadow=true;scene.add(ground);
 for(const sx of[-1,1]){const pav=new THREE.Mesh(new THREE.PlaneGeometry(1.7,92),texMat(TEX.paving(9,[1,26])));
  pav.rotation.x=-Math.PI/2;pav.position.set(sx<0?-3.1:4.6,.035,2);pav.receiveShadow=true;scene.add(pav)}
 const pud=new THREE.Mesh(new THREE.CircleGeometry(1.2,20),new THREE.MeshLambertMaterial({color:'#5f87a0',transparent:true,opacity:.4}));
 pud.rotation.x=-Math.PI/2;pud.position.set(3.4,.03,-17.5);pud.scale.set(.8,1.3,1);scene.add(pud);}
// ---------- bangunan tinggi dua sisi ----------
const wallCols=['#e8d9b8','#d9e4d0','#f0c9a8','#cfdde8','#e6cfc0','#d8cfe0','#f2e3c2','#cfe0d8'];
function building(side,zc,depth,h,col){
  const g=new THREE.Group();scene.add(g);
  const faceX=side<0?-3.7:5.2, cx=faceX+side*2.6;
  box(g,5.2,h,depth,texMat(TEX.plaster(col,3+Math.floor(R()*19),[2,3])),cx,h/2,zc,{cast:false});
  const roof=box(g,5.9,.16,depth+.7,texMat(TEX.corrugated('#8a5a4a',15,[4,2])),cx,h+.35,zc,{cast:true});
  roof.rotation.z=side*.18;
  box(g,.18,.8,depth,mat('#7a6a58'),faceX-side*.05,.4,zc);
  for(let wy=3.4;wy<h-1.6;wy+=3.1)for(let wz=zc-depth/2+1.5;wz<zc+depth/2-1;wz+=2.3){
    if(R()<.18)continue;
    box(g,.1,1.9,1.35,mat('#f4efe2'),faceX-side*.06,wy,wz);
    box(g,.07,1.7,1.15,new THREE.MeshLambertMaterial({color:'#9fd0e8',emissive:'#4a7a9a',emissiveIntensity:.3}),faceX-side*.12,wy,wz);
    box(g,.08,1.7,.08,mat('#f4efe2'),faceX-side*.16,wy,wz);
    if(R()>.55){const curt=box(g,.05,1.6,.5,texMat(TEX.fabric(['#e88ca0','#8fc7a8','#f2d38a'][Math.floor(R()*3)],21,[1,2])),faceX-side*.2,wy,wz-.3);
      animated.push({o:curt,f:t=>{curt.rotation.y=Math.sin(t*1.6+wy+wz)*.09}})}
    if(R()>.6)box(g,.5,.75,1.0,mat('#d8dde2'),faceX-side*(side>0?.18:.35),wy-1.5,wz+.4,{cast:true}); // AC
  }
  // pintu lantai dasar + kanopi di atas kepala
  const dz=zc+(R()-.5)*depth*.5;
  box(g,.14,6.2,1.9,texMat(TEX.wood('#6b4a2e',11,[1,2])),faceX-side*.08,3.1,dz);
  const can=box(g,side>0?.7:1.35,.12,2.7,texMat(TEX.awning('#b8543c','#f4ead2',[2,1])),faceX-side*(side>0?.35:.72),6.95,dz,{cast:true});
  can.rotation.z=side*.22;
  addClear(Math.min(faceX,faceX-side*(side>0?.75:1.45)),6.72,dz-1.35,Math.max(faceX,faceX-side*(side>0?.75:1.45)),7.3,dz+1.35,'kanopi pintu');
  cyl(g,.07,.07,h,mat('#b8bcc2'),faceX-side*.18,h/2,zc-depth/2+.5,{seg:8});
  addObs(Math.min(cx-2.6,cx+2.6),0,zc-depth/2,Math.max(cx-2.6,cx+2.6),h,zc+depth/2);
  addClear(Math.min(cx-3,cx+3),h-.1,zc-depth/2-.3,Math.max(cx-3,cx+3),h+1,zc+depth/2+.3,'atap gedung');
  return g;
}
building(-1,-19,11,24,wallCols[0]);building(-1,-8,11,29,wallCols[3]);building(-1,3,11,26,wallCols[1]);
building(-1,14,11,30,wallCols[4]);building(-1,25,11,25,wallCols[2]);
building(1,-19,11,27,wallCols[5]);building(1,-8,11,31,wallCols[6]);building(1,3,11,25,wallCols[7]);
building(1,14,11,29,wallCols[0]);building(1,25,11,26,wallCols[3]);
// skyline jauh + awan
for(let i=0;i<8;i++){const bx=-18+i*5,bh=16+R()*14;
  box(scene,4,bh,4,texMat(TEX.plaster(wallCols[i%8],30+i,[1,2])),bx,bh/2,44+R()*6);
  box(scene,4,bh*.8,4,texMat(TEX.plaster(wallCols[(i+3)%8],40+i,[1,2])),bx,bh*.4,-42-R()*6)}
for(let i=0;i<6;i++){const cl=new THREE.Group();cl.position.set(-16+R()*32,30+R()*6,-24+R()*48);scene.add(cl);
  for(let k=0;k<4;k++)sph(cl,1.2+R(),mat('#ffffff'),k*1.4-2,R()*.5,0).scale.y=.55;
  const x0=cl.position.x,sp=.15+R()*.15;animated.push({o:cl,f:t=>{cl.position.x=x0+((t*sp)%9)}})}
// tiang + kabel + jemuran tinggi (di atas kepala semua tokoh di tanah)
const poleTops=[];
for(const[px,pz]of[[-3.3,-18],[5.05,-10],[-3.3,-2],[5.05,6],[-3.3,14],[5.05,20]]){
  cyl(scene,.13,.17,13,mat('#5c5148'),px,6.5,pz,{cast:true,seg:9});
  box(scene,.14,.14,1.9,mat('#5c5148'),px,12.2,pz,{cast:true});
  poleTops.push(new THREE.Vector3(px,12.25,pz));
  sph(scene,.18,mat('#fff2c8',{emissive:'#ffca6a',emissiveIntensity:.5}),px+(px<0?.9:-.9),11.4,pz);
}
{const cm=new THREE.LineBasicMaterial({color:'#22242a'});
 const cable=(a,b,sag=.9)=>{const mid=a.clone().lerp(b,.5);mid.y-=sag;
   scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(new THREE.QuadraticBezierCurve3(a,mid,b).getPoints(20)),cm))};
 for(let i=0;i<poleTops.length-1;i++)cable(poleTops[i],poleTops[i+1]);
 // banner gang di mulut gang bawah
 const banner=new THREE.Mesh(new THREE.PlaneGeometry(8.4,1.05),
   new THREE.MeshLambertMaterial({map:TEX.sign('GANG MELATI','#173f7a','#ffffff','RT 04 · RW 07'),side:THREE.DoubleSide}));
 banner.position.set(.7,10.4,-20.8);scene.add(banner);
 addClear(-3.6,9.8,-21.05,5.0,11.05,-20.55,'banner gang');
 animated.push({o:banner,f:t=>{banner.rotation.y=Math.sin(t*1.1)*.04}});
 // jemuran di atas gang bawah
 cable(new THREE.Vector3(-3.6,10.4,-12.5),new THREE.Vector3(5.1,10.65,-12.5),.55);
 const cols=['#e2574c','#f2f2f2','#3a6fd8','#f2b233','#7fd68a','#e87fb0'];
 for(let i=0;i<6;i++){const x=-2.6+i*1.35,sy=10.5-Math.sin((x+3.6)/8.7*Math.PI)*.55;
   const cloth=new THREE.Group();cloth.position.set(x,sy,-12.5);scene.add(cloth);
   box(cloth,.92,1.05,.05,texMat(TEX.fabric(cols[i],40+i,[1,1])),0,-.55,0,{cast:true});
   animated.push({o:cloth,f:t=>{cloth.rotation.x=Math.sin(t*1.7+i*1.3)*.13}})}
 addClear(-3.2,8.7,-12.85,4.7,10.9,-12.15,'jemuran');
}
// props gang bawah: gerobak, motor parkir, krat, tanaman, tong
function gerobak(x,z,ry,txt){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;scene.add(g);
  box(g,2.3,1.05,1.15,texMat(TEX.wood('#7a5230',11,[2,1])),0,1.12,0,{cast:true});
  const glass=box(g,1.5,.85,.95,new THREE.MeshLambertMaterial({color:'#cfeaf2',transparent:true,opacity:.38}),-.25,2.18,0);
  cyl(g,.34,.34,.72,mat('#b8bcc2'),.78,2.1,0,{cast:true});
  for(const sx of[-1,1])cyl(g,.44,.44,.12,mat('#26282e'),sx*.85,.44,.62,{rx:Math.PI/2,cast:true});
  const can=box(g,2.9,.08,1.95,texMat(TEX.awning('#e2574c','#f4ead2',[2,1])),0,6.85,0,{cast:true});can.rotation.x=.1;
  for(const sx of[-1,1])for(const sz of[-1,1])cyl(g,.05,.05,5.1,mat('#6d6a62'),sx*1.3,4.3,sz*.8,{seg:7});
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(2.1,.66),new THREE.MeshLambertMaterial({map:TEX.sign(txt,'#8a2a1e','#ffe9a8')}));
  sign.position.set(0,1.14,.6);g.add(sign);
  addClear(x-1.6,6.55,z-1.1,x+1.6,7.15,z+1.1,'kanopi gerobak');return g}
gerobak(-2.9,-20.5,Math.PI/2,'BAKSO SAPI');gerobak(4.3,-21.5,-Math.PI/2,'ES TEH');
function motor(x,z,ry,col){const m=new THREE.Group();m.position.set(x,0,z);m.rotation.y=ry;scene.add(m);
  for(const wz of[-.78,.78]){cyl(m,.4,.4,.17,mat('#22242a'),0,.4,wz,{rz:Math.PI/2,cast:true});
    cyl(m,.17,.17,.19,mat('#c9ccd2'),0,.4,wz,{rz:Math.PI/2})}
  box(m,.52,.5,1.7,mat(col),0,.78,0,{cast:true});box(m,.58,.34,.85,mat('#2b2e35'),0,1.08,-.38,{cast:true});
  box(m,.5,.62,.16,mat(col),0,1.05,.82,{rx:-.32,cast:true});
  cyl(m,.05,.05,.95,mat('#3c4148'),0,1.52,.72,{rz:Math.PI/2,seg:7});
  sph(m,.13,mat('#fff2c8',{emissive:'#ffca6a',emissiveIntensity:.65}),0,1.28,.94);return m}
motor(-3.0,-12.5,.15,'#2f6fd0');motor(4.5,10,-.1,'#c23a30');
for(let i=0;i<6;i++){const x=i%2?4.7:-3.2,z=-14+i*5.5;
  box(scene,.78,.62,.78,texMat(TEX.wood('#9a7248',23,[1,1])),x,.31,z,{ry:R()*.5,cast:true});
  if(i%2)box(scene,.66,.55,.66,texMat(TEX.wood('#86643e',24,[1,1])),x,.9,z,{ry:R()*.6,cast:true});
  const p=new THREE.Group();p.position.set(x+(i%2?.5:-.5),0,z+1.6);scene.add(p);
  cyl(p,.3,.22,.42,mat('#b85c38'),0,.21,0,{cast:true});
  const lv=new THREE.Group();lv.position.y=.42;p.add(lv);
  for(let k=0;k<7;k++){const a=k/7*6.28,lf=sph(lv,.3,mat(k%2?'#2e8a4a':'#3aa85c'),Math.cos(a)*.3,.34+(k%3)*.14,Math.sin(a)*.3,{cast:true});lf.scale.set(1,.62,1)}
  animated.push({o:lv,f:t=>{lv.rotation.z=Math.sin(t*1.8+i)*.045}})}
cyl(scene,.42,.36,1.05,mat('#2e7a55'),-3.2,.53,-17.8,{cast:true});

// ---------- TANGGA menjulang ----------
const stairGroup=new THREE.Group();scene.add(stairGroup);
const foldGroup=new THREE.Group();scene.add(foldGroup); // anak tangga lipat (v3: 10..N-1)
const stepCols=['#b8b2a4','#c2bba9','#aaa294'];
function buildSteps(from,to,parent){
  for(let i=from;i<to;i++){
    const y=stepY(i),z=stepZ(i);
    box(parent,3.4,RISE,RUN+.08,mat(stepCols[i%3]),0,y-RISE/2,z,{cast:true});
    box(parent,3.4,.09,.16,mat(i%5===4?'#f2b233':'#8d8674'),0,y-.045,z+RUN/2-.02); // nosing / penanda tiap 5
    if(i%5===4){ // nomor anak tangga kecil di sisi
      const c=document.createElement('canvas');c.width=128;c.height=128;const g=c.getContext('2d');
      g.fillStyle='#173f7a';g.fillRect(0,0,128,128);g.fillStyle='#fff';g.font='900 52px Arial';
      g.textAlign='center';g.textBaseline='middle';g.fillText(String(CFG.variant===3&&i<10?i+1:Math.round((i+1)*CFG.labelFactor)),64,66);
      const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
      const pl=new THREE.Mesh(new THREE.PlaneGeometry(.62,.62),new THREE.MeshLambertMaterial({map:tex}));
      pl.position.set(1.72,y+.35,z);pl.rotation.y=Math.PI/2;parent.add(pl);}
  }
  // stringer miring + pegangan dua sisi
  const zA=stepZ(from)-.4,zB=stepZ(to-1)+.5,yA=stepY(from)-RISE,yB=stepY(to-1);
  const len=Math.hypot(zB-zA,yB-yA),ang=Math.atan2(yB-yA,zB-zA);
  for(const sx of[-1,1]){
    const st=box(parent,.22,.5,len,mat('#6d6a62'),sx*1.78,(yA+yB)/2-.35,(zA+zB)/2,{cast:true});
    st.rotation.x=-ang;
    const rail=cyl(parent,.07,.07,len,mat('#3c6a8a'),sx*1.82,(yA+yB)/2+2.5,(zA+zB)/2,{seg:9,cast:true});
    rail.rotation.x=Math.PI/2-ang;
    for(let i=from;i<to;i+=3)cyl(parent,.055,.055,2.5,mat('#4a4e56'),sx*1.82,stepY(i)+1.25,stepZ(i),{seg:7,cast:true});
  }
  // tiang penyangga ke tanah
  for(let i=from+4;i<to;i+=6)for(const sx of[-1,1])
    cyl(parent,.14,.18,stepY(i),mat('#7a766a'),sx*1.55,stepY(i)/2-.2,stepZ(i),{seg:8,cast:true});
}
if(CFG.variant===3){buildSteps(0,10,stairGroup);buildSteps(10,N,foldGroup)}
else buildSteps(0,N,stairGroup);
// anak tangga ekstra muncul di bawah (cliffhanger v1)
const extraSteps=new THREE.Group();scene.add(extraSteps);
for(let i=0;i<6;i++){box(extraSteps,3.4,RISE,RUN+.08,mat('#c9a86a'),0,RISE*(i+.5),-15.2-i*RUN,{cast:true});
  box(extraSteps,3.4,.09,.16,mat('#c23a30'),0,RISE*(i+1)-.045,-15.2-i*RUN-RUN/2+.02)}
extraSteps.visible=false;
// platform atas + warung Bu Lastri
const platY=CFG.variant===3?stepY(9):topY, platZ=CFG.variant===3?stepZ(9)+2.6:topZ+2.8;
const platX=CFG.variant===3?2.3:0, warungX=CFG.variant===3?2.6:-.4, warungSX=CFG.variant===3?.75:1;
{box(scene,7.6,.5,5.6,mat('#a89f8c'),platX,platY-.25,platZ,{cast:true});
 for(const sx of[-3.4,3.4])for(const sz of[-2.4,2.4])
   cyl(scene,.18,.22,platY,mat('#7a766a'),platX+sx,platY/2-.2,platZ+sz,{seg:8,cast:true});
 const W=new THREE.Group();W.position.set(warungX,platY,platZ+3.4);W.scale.x=warungSX;scene.add(W);
 box(W,7.4,8.4,.4,texMat(TEX.plaster('#f2e4c4',31,[3,1.4])),0,4.2,2.6);
 box(W,.4,8.4,5.2,texMat(TEX.plaster('#d9e8d8',33,[2,1.4])),-3.7,4.2,0);
 box(W,.4,8.4,5.2,texMat(TEX.plaster('#d9e8d8',34,[2,1.4])),3.7,4.2,0);
 box(W,.5,8.4,.8,texMat(TEX.brick('#b05c3c',8,[1,1.4])),-3.45,4.2,-2.4,{cast:true});
 box(W,.5,8.4,.8,texMat(TEX.brick('#b05c3c',9,[1,1.4])),3.45,4.2,-2.4,{cast:true});
 box(W,7.4,1.6,.45,texMat(TEX.plaster('#f2e4c4',35,[3,.6])),0,7.6,-2.4,{cast:true});
 const roof=box(W,8.2,.16,6.2,texMat(TEX.corrugated('#1f8a70',15,[4,2])),0,8.75,.2,{cast:true});roof.rotation.x=.14;
 const sign=new THREE.Mesh(new THREE.PlaneGeometry(6.2,1.35),
   new THREE.MeshLambertMaterial({map:TEX.sign('WARUNG MAKAN','#14532d','#ffd94a','BU LASTRI · BUKA TIAP HARI')}));
 sign.position.set(0,6.55,-2.66);sign.rotation.y=Math.PI;W.add(sign);
 const awn=box(W,7.0,.1,2.0,texMat(TEX.awning('#1f8a70','#f4ead2',[4,1])),0,7.05,-3.3,{cast:true});awn.rotation.x=-.28;
 addClear(warungX-2.7,platY+6.55,platZ-.2,warungX+2.7,platY+7.6,platZ+1.2,'kanopi warung atas');
 // counter + etalase + makanan + bangku + rak toples
 box(W,4.6,1.68,1.05,texMat(TEX.wood('#8a5f36',11,[3,1])),0,.84,.9,{cast:true});
 box(W,4.85,.1,1.3,texMat(TEX.wood('#6b4a2e',12,[3,1])),0,1.73,.9,{cast:true});
 box(W,3.4,1.05,.85,new THREE.MeshLambertMaterial({color:'#d8f0f4',transparent:true,opacity:.32}),-.3,2.3,.85);
 const fc=['#e8a85c','#c23a30','#7fd68a','#f2e3c2','#d86a4a','#a86a34'];
 for(let i=0;i<12;i++)sph(W,.17,mat(fc[i%6]),-1.7+(i%6)*.55,1.98+Math.floor(i/6)*.44,.85+(i%2?.16:-.16));
 sph(W,.34,mat('#f7f7f7'),1.9,1.95,.9);
 for(let i=0;i<4;i++){const sx=-1.8+i*1.2;
   cyl(W,.42,.42,.12,mat(i%2?'#c23a30':'#2f6fd0'),sx,1.14,-.5,{cast:true,seg:14});
   cyl(W,.07,.07,1.08,mat('#8d939e'),sx,.56,-.5,{seg:8})}
 for(let sh=0;sh<3;sh++){box(W,4.6,.09,.5,texMat(TEX.wood('#7a5230',11,[3,1])),0,3.1+sh*1.05,2.25);
   for(let i=0;i<7;i++){cyl(W,.18,.18,.5,mat(fc[(i+sh)%6]),-1.8+i*.6,3.4+sh*1.05,2.25,{seg:10});
     cyl(W,.19,.19,.08,mat('#3c4148'),-1.8+i*.6,3.69+sh*1.05,2.25,{seg:10})}}
 const menu=new THREE.Mesh(new THREE.PlaneGeometry(2.2,1.5),
   new THREE.MeshLambertMaterial({map:TEX.sign('MENU','#26282e','#ffffff','NASI · AYAM · ES TEH')}));
 menu.position.set(3.45,4.6,.6);menu.rotation.y=-Math.PI/2;W.add(menu);
 for(const lx of[-2,1.6]){cyl(W,.03,.03,1.1,mat('#33363c'),lx,7.9,-.6,{seg:6});
   cyl(W,.18,.5,.46,mat('#1f6a55'),lx,7.25,-.6,{seg:14,cast:true});
   sph(W,.17,mat('#fff0bc',{emissive:'#ffc46a',emissiveIntensity:1.4}),lx,7.0,-.6);
   addClear(warungX+lx*warungSX-.55,platY+6.7,platZ+2.2,warungX+lx*warungSX+.55,platY+7.6,platZ+3.4,'lampu warung')}
 addObs(warungX-3.7*warungSX,platY,platZ+5.6,warungX+3.7*warungSX,platY+8.6,platZ+6.6);
}
// ---------- papan teks ----------
function textBoard(lines,bg,fg,w=3.4,h=2.1){
  const g=new THREE.Group();
  const c=document.createElement('canvas');c.width=640;c.height=400;const x=c.getContext('2d');
  x.fillStyle=bg;x.fillRect(0,0,640,400);x.strokeStyle=fg;x.lineWidth=16;x.strokeRect(16,16,608,368);
  x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';
  let fs=lines.length>2?54:76;x.font=`900 ${fs}px Arial`;
  while(lines.some(l=>x.measureText(l).width>560)&&fs>30){fs-=4;x.font=`900 ${fs}px Arial`}
  lines.forEach((ln,i)=>x.fillText(ln,320,200+(i-(lines.length-1)/2)*(fs+18)));
  const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
  const board=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:tex,side:THREE.DoubleSide}));
  board.position.y=0;g.add(board);
  box(g,w+.15,h+.15,.12,mat('#5c4630'),0,0,-.09,{cast:true});
  for(const sx of[-1,1])box(g,.16,7.4,.16,mat('#5c4630'),sx*(w/2-.3),-3.7,-.14,{cast:true});
  return g;
}
const boards={};
for(const b of CFG.boards||[]){
  const g=textBoard(b.lines,b.bg||'#173f7a',b.fg||'#ffffff',b.w,b.h);
  g.position.set(b.x,b.y,b.z);g.rotation.y=b.yaw||0;scene.add(g);boards[b.id]={g,cfg:b};
  addClear(b.x-(b.w||3.4)/2,b.y-(b.h||2.1)/2,b.z-.25,b.x+(b.w||3.4)/2,b.y+(b.h||2.1)/2,b.z+.25,'papan '+b.id);
}
// ---------- pos istirahat / cabang / lapak ----------
function stall(x,y,z,signLines,canopyCol){
  const g=new THREE.Group();g.position.set(x,y,z);scene.add(g);
  box(g,2.6,.4,3.4,mat('#a89f8c'),0,-.2,0,{cast:true}); // platform samping
  for(const sx of[-1.1,1.1])for(const sz of[-1.5,1.5])
    cyl(g,.1,.13,Math.max(.5,y),mat('#7a766a'),sx,-y/2,sz,{seg:7,cast:true});
  box(g,2.2,1.5,2.6,texMat(TEX.wood('#8a5f36',11,[2,1])),.2,.75,0,{cast:true});
  box(g,2.4,.1,2.85,texMat(TEX.wood('#6b4a2e',12,[2,1])),.2,1.55,0,{cast:true});
  const fc=['#e8a85c','#c23a30','#7fd68a','#f2e3c2','#d86a4a'];
  for(let i=0;i<8;i++)sph(g,.16,mat(fc[i%5]),-.3+(i%2)*.5,1.78,-1.05+Math.floor(i/2)*.65);
  cyl(g,.3,.26,.85,mat('#b8bcc2'),.75,2.0,.8,{cast:true}); // termos/dandang
  cyl(g,.32,.32,.1,mat('#8d939e'),.75,2.47,.8);
  for(let i=0;i<4;i++)cyl(g,.13,.1,.3,mat('#f4f4f4'),-.55,1.75,-.9+i*.55,{seg:9}); // gelas es teh
  const can=box(g,3.0,.09,3.6,texMat(TEX.awning(canopyCol,'#f4ead2',[2,2])),0,6.6,0,{cast:true});
  can.rotation.z=.16;
  for(const sx of[-1.3,1.3])for(const sz of[-1.6,1.6])cyl(g,.05,.05,6.6,mat('#6d6a62'),sx,3.3,sz,{seg:7});
  const sb=textBoard(signLines,'#8a2a1e','#ffe9a8',2.9,1.7);
  sb.position.set(-.2,4.6,-1.95);sb.rotation.y=-Math.PI/2;g.add(sb);
  addClear(x-1.1,y+6.4,z-1.75,x+1.1,y+7.15,z+1.75,'kanopi lapak');
  return g;
}
const posStall=CFG.posStall?stall(...CFG.posStall.pos,CFG.posStall.sign,'#e2574c'):null;
const cabang=CFG.cabang?stall(...CFG.cabang.pos,CFG.cabang.sign,'#1f8a70'):null;
// tikar piknik + bekal di platform pos / gang
function tikar(x,y,z,ry=0){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;scene.add(g);
  box(g,3.2,.07,2.4,texMat(TEX.fabric('#c23a30',44,[3,2])),0,.04,0);
  box(g,3.2,.08,.5,texMat(TEX.fabric('#f2e3c2',45,[3,1])),0,.045,0);
  for(let i=0;i<3;i++){box(g,.62,.3,.45,mat(['#2f6fd0','#f2b233','#1f9e6a'][i]),-1+i*1.0,.22,-.7,{cast:true});
    cyl(g,.16,.13,.4,mat('#f4f4f4'),-1+i*1.0,.28,.55,{seg:10})}
  return g}
const tikars=(CFG.tikars||[]).map(t=>({g:tikar(...t.pos,t.ry||0),cfg:t}));
// ---------- kabut (v2) ----------
const fogPuffs=[];
if(CFG.variant===2){
  const fm=new THREE.MeshLambertMaterial({color:'#eef4f6',transparent:true,opacity:.28});
  for(let i=0;i<18;i++){const s=sph(scene,.9+R()*1.2,fm,-4+R()*3.5,12+R()*14,2+R()*24);
    s.scale.y=.45;fogPuffs.push({s,x:s.position.x,ph:R()*6.28})}
}
// ---------- gedung sebelah: perancah + engkol + tukang platform (v3) ----------
let winch=null,scaffold=null;
if(CFG.variant===3){
  scaffold=new THREE.Group();scene.add(scaffold);
  const sx=4.85;
  for(const pz of[-9,-3,3,9])for(const px of[sx-.55,sx+.55])
    cyl(scaffold,.07,.07,17,mat('#8d939e'),px,8.5,pz,{seg:7,cast:true});
  for(const py of[4.2,8.4,12.6,16.8]){
    box(scaffold,1.2,.14,19,texMat(TEX.wood('#9a7248',23,[1,6])),sx,py,0,{cast:true});
    cyl(scaffold,.05,.05,19,mat('#8d939e'),sx-.45,py+1.1,0,{rx:Math.PI/2,seg:7});
  }
  for(let i=0;i<7;i++)box(scaffold,.8,.7,.8,texMat(TEX.wood('#86643e',24,[1,1])),sx,12.6+.45,-8+i*2.6,{cast:true});
  // engkol/kerek di platform atas perancah
  winch=new THREE.Group();winch.position.set(sx-.55,17.6,4.5);scene.add(winch);
  box(winch,1.3,.9,1.1,mat('#3c4148'),0,-.45,0,{cast:true});
  const wheel=new THREE.Group();wheel.position.set(-.75,.35,0);winch.add(wheel);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(.85,.09,8,22),mat('#c23a30'));
  rim.rotation.y=Math.PI/2;rim.castShadow=true;wheel.add(rim);
  for(let i=0;i<4;i++){const sp=box(wheel,.08,1.6,.08,mat('#8d939e'),0,0,0);sp.rotation.x=i*Math.PI/4}
  cyl(wheel,.16,.16,.5,mat('#5c4630'),0,0,0,{rz:Math.PI/2,seg:9});
  winch.userData.wheel=wheel;
  // kabel dari engkol ke tangga lipat
  const cm=new THREE.LineBasicMaterial({color:'#22242a'});
  for(const tz of[-2,4,10]){
    const a=new THREE.Vector3(sx-1.1,17.9,4.5),b=new THREE.Vector3(1.7,stepY(20),tz);
    const mid=a.clone().lerp(b,.5);mid.y-=.7;
    const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints(
      new THREE.QuadraticBezierCurve3(a,mid,b).getPoints(16)),cm);
    line.userData.tz=tz;scene.add(line);(winch.userData.cables??=[]).push(line);
  }
}
// ---------- track kunci per beat ----------
class Track{
  constructor(keys){this.keys=keys.map(k=>({t:B(k[0]),x:k[1],y:k[2],z:k[3],yaw:k[4]??0}));
    this.samples=[];let d=0,prev=this.posAt(0);
    for(let t=0;t<=DURATION+.001;t+=.02){const p=this.posAt(t);d+=p.distanceTo(prev);prev=p;
      this.samples.push({t,d})}}
  posAt(t){const ks=this.keys;
    if(t<=ks[0].t)return new THREE.Vector3(ks[0].x,ks[0].y,ks[0].z);
    for(let i=0;i<ks.length-1;i++){const a=ks[i],b=ks[i+1];
      if(t>=a.t&&t<=b.t){const u=smooth((t-a.t)/Math.max(.001,b.t-a.t));
        return new THREE.Vector3(lerp(a.x,b.x,u),lerp(a.y,b.y,u),lerp(a.z,b.z,u))}}
    const l=ks[ks.length-1];return new THREE.Vector3(l.x,l.y,l.z)}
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
  if(kind==='helmet'){const hm=new THREE.Group();hm.position.y=.55;c.head.add(hm);
    const dome=new THREE.Mesh(new THREE.SphereGeometry(.78,14,8,0,Math.PI*2,0,Math.PI/2),mat('#f2b233'));
    dome.castShadow=true;hm.add(dome);cyl(hm,.86,.86,.09,mat('#f2b233'),0,0,0,{seg:16,cast:true})}
  if(kind==='bag'){box(c.chest,.75,.9,.34,mat('#c23a30'),0,.25,-.72,{cast:true});
    box(c.arm.L.hand,.55,.7,.3,mat('#f2e3c2'),0,-.65,.1,{cast:true})}
  if(kind==='apron'){box(c.chest,1.45,1.55,.09,mat('#14532d'),0,-.12,.58);
    box(c.chest,.8,.5,.06,mat('#ffffff'),0,-.5,.64)}
  if(kind==='hijab'){box(c.head,1.5,1.15,1.42,mat('#e8eef2'),0,.28,-.08,{cast:true});
    box(c.chest,1.95,.7,1.1,mat('#e8eef2'),0,.72,0)}
  if(kind==='vest')box(c.chest,1.7,1.5,.95,mat('#e87a1e'),0,.05,0);
}
const SKINS=['#c98d5f','#a9744a','#e0aa7e','#8a5a38','#d69a68'];
function makeChar(cfg){
  const c=new Character({name:cfg.id,skin:cfg.skin||SKINS[cfg.seed%5],top:cfg.top,
    pants:cfg.pants||'#3a3f47',shoes:'#f2f2f2',hair:'#1d1a1c',
    scale:cfg.scale??.95,seed:cfg.seed,detail:cfg.detail??1});
  (cfg.acc||[]).forEach(a=>accessory(c,a));
  scene.add(c.root);
  return{cfg,c,track:new Track(cfg.keys)};
}
const mamadM=makeChar({id:'mamad',top:'#f06423',pants:'#2b3a55',skin:'#c98d5f',seed:11,keys:CFG.mamadKeys,poseByBeat:CFG.mamadPoseByBeat,exprByBeat:CFG.mamadExprByBeat});
const crowd=CFG.chars.map(makeChar);
const byId={mamad:mamadM};crowd.forEach(m=>byId[m.cfg.id]=m);

function stairYAt(z){
  if(z<Z0-.7)return 0;
  const i=clamp(Math.floor((z-Z0+RUN/2)/RUN),0,N-1);
  if(z>stepZ(N-1)+RUN/2)return CFG.variant===3?stepY(9):topY;
  return stepY(i);
}
function poseForRaw(m,t){
  const cfg=m.cfg,pos=m.track.posAt(t),yaw=m.track.yawAt(t),sp=m.track.speedAt(t);
  const beat=beatAt(t);
  const expr=(cfg.exprByBeat&&cfg.exprByBeat[beat-1])||cfg.expr||'normal';
  const poseName=(cfg.poseByBeat&&cfg.poseByBeat[beat-1])||'auto';
  let p;
  if(poseName==='sit')p=sitPose(pos,yaw,t,{expr,seatH:cfg.seatH??1.05});
  else if(poseName==='laugh')p=laughPose(pos,yaw,t);
  else if(poseName==='surprise')p=surprisePose(pos,yaw,t,{expr:'shocked',k:.8});
  else if(poseName==='pickup')p=pickUpPose(pos,yaw,t,{expr,k:.85,target:[.5,.7,.95]});
  else if(sp>.3){const wp=walkPose(pos,yaw,t,m.track.distAt(t),
      {speed:Math.max(2.0,sp),expr,armAmp:cfg.armAmp??1,lookYaw:Math.sin(t*.8+cfg.seed)*.15});
    if(sp<.95){const ip=idlePose(pos,yaw,t,{expr,seed:cfg.seed});
      p=blendPose(ip,wp,(sp-.3)/.65)}else p=wp}
  else p=idlePose(pos,yaw,t,{expr,seed:cfg.seed,gesture:poseName==='gesture'?1:0});
  // aksi sinkron beat
  if(poseName==='point'){p.handR=[-1.2,4.1,.8];p.headPitch=-.28;p.headYaw=-.15}
  if(poseName==='wave'){const w=Math.sin(t*7);p.handR=[-1.35,4.9,.3];p.handL=[1.25,2.2,.1];
    p.headRoll=w*.08;p.chestRoll=w*.05}
  if(poseName==='clap'){const k=Math.abs(Math.sin(t*7.5));
    p.handL=[.32,3.55,.8];p.handR=[-.32-k*.55,3.55,.8];p.headPitch=-.06}
  if(poseName==='whistle'){p.handR=[-.28,4.35,.6];p.handL=[1.3,2.2,.1];p.headPitch=.1}
  if(poseName==='rail'){p.handR=[-1.55,2.9,.35];p.handL=[.7,2.3,.6];p.spinePitch=.22;p.headPitch=.15}
  if(poseName==='pant'){p.spinePitch=.5;p.chestPitch=.25;p.headPitch=.4;
    p.handL=[.62,1.95,.75];p.handR=[-.62,1.95,.75];p.pelvisY=-.18}
  if(poseName==='flag'||poseName==='flagclimb'){p.handR=[-1.05,4.35,.45];p.headPitch=-.12}
  if(poseName==='carry'){p.handL=[.72,2.55,.85];p.handR=[-.72,2.55,.85];p.spinePitch=.12}
  if(poseName==='chin'){p.handR=[-.3,4.15,.55];p.headPitch=.18;p.headYaw=.3}
  if(poseName==='eat'){const k=Math.max(0,Math.sin((t-B(beat))*3.2));
    p.handR=[lerp(-.78,-.28,k),lerp(2.2,3.95,k),.55];p.headPitch=lerp(.05,.28,k)}
  if(poseName==='bow'){p.spinePitch=.45;p.chestPitch=.3;p.headPitch=.35;
    p.handL=[.6,2.2,.7];p.handR=[-.6,2.2,.7]}
  if(poseName==='stir'){const a=t*3.2;p.handR=[-.5+Math.cos(a)*.45,2.9,.95+Math.sin(a)*.3];
    p.handL=[.7,2.4,.7];p.spinePitch=.18;p.headPitch=.3}
  if(poseName==='holdUp'){p.handR=[-1.2,4.4,.6];p.handL=[1.2,3.1,.5]}
  // foot planting di anak tangga: sesuaikan tinggi kaki dgn permukaan tangga
  const sy=stairYAt(pos.z);
  if(Math.abs(sy-pos.y)<1.25){
    for(const s of['L','R']){
      const fz=pos.z+Math.cos(yaw)*p['foot'+s][2]+Math.sin(yaw)*p['foot'+s][0]*0;
      const target=stairYAt(fz);
      if(Math.abs(target-pos.y)<1.25)p['foot'+s][1]+=(target-pos.y);
    }
  }
  p.stance={L:false,R:false}; // permukaan tangga: QC float/slide tanah tidak berlaku
  return p;
}
function poseFor(m,t){
  let p=poseForRaw(m,t);
  for(let i=2;i<=NB;i++){const tt=B(i);
    if(Math.abs(t-tt)<.42){const other=poseForRaw(m,t<tt?tt+.43:tt-.43);
      const w=smooth((t-(tt-.42))/.84);
      p=t<tt?blendPose(p,other,w):blendPose(other,p,w);
      p.stance={L:false,R:false};break}}
  return p;
}
// ---------- props ikut tokoh ----------
const flag=new THREE.Group();scene.add(flag);
{cyl(flag,.045,.045,3.4,mat('#8a5a2a'),0,1.7,0,{seg:7,cast:true});
 const cloth=box(flag,1.5,.95,.05,mat('#c23a30'),.78,2.95,0,{cast:true});
 box(flag,1.5,.3,.06,mat('#ffffff'),.78,2.62,0);
 flag.userData.cloth=cloth}
const potFlag=new THREE.Group();scene.add(potFlag);
{cyl(potFlag,.55,.42,.8,mat('#b85c38'),0,.4,0,{cast:true,seg:12});
 for(let k=0;k<6;k++){const a=k/6*6.28,lf=sph(potFlag,.28,mat(k%2?'#2e8a4a':'#3aa85c'),Math.cos(a)*.32,.95+(k%3)*.13,Math.sin(a)*.32,{cast:true});lf.scale.set(1,.62,1)}}
const bekal=new THREE.Group();scene.add(bekal);
{box(bekal,.85,.42,.62,mat('#2f6fd0'),0,0,0,{cast:true});
 box(bekal,.9,.14,.66,mat('#f2b233'),0,.28,0,{cast:true});
 cyl(bekal,.16,.13,.5,mat('#f4f4f4'),.62,.1,0,{seg:10,cast:true})}
const telur=sph(scene,.24,mat('#f7ead2'),0,-10,0,{cast:true});
const esteh=new THREE.Group();scene.add(esteh);
{cyl(esteh,.2,.15,.55,new THREE.MeshLambertMaterial({color:'#c98a3a',transparent:true,opacity:.85}),0,0,0,{seg:11,cast:true});
 cyl(esteh,.035,.035,.7,mat('#c23a30'),.08,.4,0,{rz:-.25,seg:6})}
const sticker=new THREE.Group();scene.add(sticker);
{cyl(sticker,.42,.42,.07,mat('#ffd94a'),0,0,0,{rx:Math.PI/2,seg:18,cast:true});
 cyl(sticker,.27,.27,.09,mat('#c23a30'),0,0,0,{rx:Math.PI/2,seg:18})}
// ---------- kamera ----------
const director=new CameraDirector(camera,obstacles);
director.followHero=false;
for(const k of CFG.camera)director.key(B(k[0]),k[1],k[2],k[3]||56);
// ---------- caption ----------
const capEl=document.getElementById('caption');
function setCaption(t){let word='';
  for(const b of timing.beats)for(const w of b.words)
    if(t>=w.start&&t<w.end)word=w.word.replace(/[.,!?]/g,'').toUpperCase();
  if(capEl.textContent!==word)capEl.textContent=word}
export function updateSceneAtTime(t){
  const beat=beatAt(t);
  mamadM.c.applyPose(poseFor(mamadM,t),t);
  for(const m of crowd)m.c.applyPose(poseFor(m,t),t);
  const hp=mamadM.track.posAt(t),hyaw=mamadM.track.yawAt(t);
  const fwd=new THREE.Vector3(Math.sin(hyaw),0,Math.cos(hyaw));
  const right=new THREE.Vector3(Math.cos(hyaw),0,-Math.sin(hyaw));
  // bendera: di tangan Mamad / tertancap pot
  const flagMode=CFG.flagBeats&&inBeats(CFG.flagBeats,t)?'hand':
    (CFG.flagPotBeats&&inBeats(CFG.flagPotBeats,t)?'pot':'off');
  flag.visible=flagMode!=='off';potFlag.visible=!!CFG.flagPotBeats;
  if(flagMode==='hand'){
    flag.position.copy(hp).add(right.clone().multiplyScalar(-1.05)).add(fwd.clone().multiplyScalar(.45));
    flag.position.y=hp.y+2.6;flag.rotation.y=hyaw+Math.sin(t*2.2)*.18;
    flag.rotation.z=Math.sin(t*3.1)*.07;
    flag.userData.cloth.rotation.y=Math.sin(t*6)*.22;
  }else if(flagMode==='pot'){
    flag.position.set(CFG.flagPot[0],CFG.flagPot[1]+.55,CFG.flagPot[2]);
    flag.rotation.set(0,Math.sin(t*1.4)*.15,Math.sin(t*2.6)*.05);
    flag.userData.cloth.rotation.y=Math.sin(t*5)*.2;
  }
  if(CFG.flagPot)potFlag.position.set(...CFG.flagPot);
  bekal.visible=!!(CFG.bekalBeats&&inBeats(CFG.bekalBeats,t));
  if(bekal.visible){bekal.position.copy(hp).add(fwd.clone().multiplyScalar(.85));
    bekal.position.y=hp.y+2.55;bekal.rotation.y=hyaw}
  telur.visible=!!(CFG.telurBeats&&inBeats(CFG.telurBeats,t));
  if(telur.visible){telur.position.copy(hp).add(right.clone().multiplyScalar(-.8)).add(fwd.clone().multiplyScalar(.55));
    telur.position.y=hp.y+2.3}
  esteh.visible=!!(CFG.estehBeats&&inBeats(CFG.estehBeats,t)&&byId.anak);
  if(esteh.visible){const ap=byId.anak.track.posAt(t),ay=byId.anak.track.yawAt(t);
    esteh.position.copy(ap).add(new THREE.Vector3(Math.sin(ay),0,Math.cos(ay)).multiplyScalar(.55));
    esteh.position.y=ap.y+2.0}
  sticker.visible=!!(CFG.stickerBeats&&inBeats(CFG.stickerBeats,t));
  if(sticker.visible){sticker.position.copy(hp).add(fwd.clone().multiplyScalar(.62));
    sticker.position.y=hp.y+3.35;sticker.rotation.y=hyaw}
  // papan & lapak per beat
  for(const[id,{g,cfg}]of Object.entries(boards))g.visible=cfg.beats?inBeats(cfg.beats,t):true;
  if(posStall)posStall.visible=CFG.posStall.beats?inBeats(CFG.posStall.beats,t):true;
  if(cabang)cabang.visible=CFG.cabang.beats?inBeats(CFG.cabang.beats,t):true;
  for(const{g,cfg}of tikars)g.visible=cfg.beats?inBeats(cfg.beats,t):true;
  // cliffhanger v1: anak tangga ekstra muncul
  extraSteps.visible=!!(CFG.extraBeats&&inBeats(CFG.extraBeats,t));
  if(extraSteps.visible){const u=clamp((t-B(beat))/.5);
    extraSteps.position.y=-(1-smooth(u))*1.4}
  // goyang tangga v2 beat 15
  stairGroup.position.x=(CFG.shakeBeats&&inBeats(CFG.shakeBeats,t))?Math.sin(t*26)*.035:0;
  // tangga lipat ditarik masuk gedung v3
  if(CFG.variant===3){
    const a=B(CFG.foldFrom),b=B(CFG.foldTo);
    const k=smooth((t-a)/Math.max(.01,b-a));
    foldGroup.position.set(-1.9+k*8.3,Math.sin(k*Math.PI)*4.5+k*2.6,0);
    foldGroup.rotation.z=-k*.06;
    if(winch){winch.userData.wheel.rotation.x=-(t>=a&&t<=b?(t-a)*2.4:(t>b?(b-a)*2.4:0));
      for(const line of winch.userData.cables||[]){
        const pos=line.geometry.attributes.position;
        const end=new THREE.Vector3(1.7+foldGroup.position.x,stepY(20)+foldGroup.position.y,line.userData.tz);
        const start=new THREE.Vector3(3.45,17.9,4.5);
        for(let i=0;i<pos.count;i++){const u=i/(pos.count-1);
          const p=start.clone().lerp(end,u);p.y-=Math.sin(u*Math.PI)*.7;
          pos.setXYZ(i,p.x,p.y,p.z)}
        pos.needsUpdate=true;
      }}
  }
  for(const f of fogPuffs){f.s.position.x=f.x+Math.sin(t*.22+f.ph)*1.1;
    f.s.material.opacity=.26+Math.sin(t*.4+f.ph)*.07}
  for(const a of animated)a.f(t);
  director.update(t,hp);
  setCaption(t);
}
function renderFrame(t){const t0=performance.now();updateSceneAtTime(t);
  renderer.render(scene,camera);
  return{ms:performance.now()-t0,drawCalls:renderer.info.render.calls,
    triangles:renderer.info.render.triangles,...matStats()}}
window.__render=renderFrame;window.__update=updateSceneAtTime;window.__duration=DURATION;
window.__qc=()=>{
  const qc=runQC({sample:t=>updateSceneAtTime(t),hero:mamadM.c,camera,
    obstacles,clearance,crowd:{members:crowd.map(m=>({c:m.c}))},
    duration:DURATION,step:1/15});
  qc.metrics.beats=timing.beats.length;qc.metrics.words=timing.wordCount;
  qc.metrics.duration=+DURATION.toFixed(3);
  return qc};
window.__ready=true;
renderFrame(0);
