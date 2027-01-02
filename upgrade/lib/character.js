// Blocky character rig + animation system (upgrade).
// Rig: root -> pelvis -> spine -> chest -> neck -> head
//                   \-> hip -> thigh -> shin -> foot
//      chest -> shoulder -> upperArm -> forearm -> hand
// All pivots sit on the real joint. Limbs are driven by two-bone IK toward
// foot/hand targets, so feet plant on the ground and hands reach props.
// Animation is a pure function of absolute time: pose = state(t), blended
// numerically between states. No delta accumulation -> deterministic shards.
import * as THREE from '../vendor/three.module.js';
import {mat,texMat,TEX,box,cyl,sph,blobShadow,clamp,lerp,smooth,rng} from './materials.js';

export const EXPRESSIONS={
  normal:   {browY:0,   browA:0,   eyeOpen:1,   eyeWide:1,   pupilX:0,pupilY:0,mouthOpen:.06,mouthCurve:.25,mouthWide:.8, cheek:0},
  happy:    {browY:.25, browA:-.15,eyeOpen:.82, eyeWide:1,   pupilX:0,pupilY:.1,mouthOpen:.22,mouthCurve:.85,mouthWide:1,  cheek:.5},
  sad:      {browY:-.1, browA:.55, eyeOpen:.72, eyeWide:.95, pupilX:0,pupilY:-.35,mouthOpen:.05,mouthCurve:-.7,mouthWide:.7,cheek:0},
  angry:    {browY:-.45,browA:-.8, eyeOpen:.62, eyeWide:.95, pupilX:0,pupilY:0,mouthOpen:.12,mouthCurve:-.45,mouthWide:.75,cheek:0},
  confused: {browY:.3,  browA:.35, eyeOpen:.9,  eyeWide:1,   pupilX:.5,pupilY:.2,mouthOpen:.1, mouthCurve:-.1,mouthWide:.55,cheek:0},
  shocked:  {browY:.85, browA:.1,  eyeOpen:1.25,eyeWide:1.3, pupilX:0,pupilY:.15,mouthOpen:.95,mouthCurve:0,  mouthWide:.55,cheek:0},
  panic:    {browY:.7,  browA:.5,  eyeOpen:1.18,eyeWide:1.22,pupilX:.35,pupilY:.1,mouthOpen:.7,mouthCurve:-.35,mouthWide:.9,cheek:.2},
  thinking: {browY:.15, browA:.3,  eyeOpen:.78, eyeWide:.95, pupilX:-.55,pupilY:.45,mouthOpen:.04,mouthCurve:-.15,mouthWide:.5,cheek:0},
  suspicious:{browY:-.3,browA:-.35,eyeOpen:.5,  eyeWide:.95, pupilX:.6,pupilY:0,mouthOpen:.05,mouthCurve:-.2,mouthWide:.6, cheek:0},
  laughing: {browY:.4,  browA:-.2, eyeOpen:.28, eyeWide:1.05,pupilX:0,pupilY:.1,mouthOpen:.85,mouthCurve:1,  mouthWide:1.15,cheek:.8},
};
const FACE_KEYS=Object.keys(EXPRESSIONS.normal);

function drawFace(g,s,p,skin){
  g.clearRect(0,0,s,s);
  const cx=s/2, eyeY=s*.40, eyeDX=s*.185, ew=s*.085*p.eyeWide, eh=s*.105*p.eyeOpen;
  // brows
  g.strokeStyle='#241a12';g.lineCap='round';g.lineWidth=s*.038;
  for(const sx of[-1,1]){const bx=cx+sx*eyeDX,by=eyeY-s*.145-p.browY*s*.045;
    g.beginPath();g.moveTo(bx-sx*ew*1.05,by+p.browA*s*.05);g.quadraticCurveTo(bx,by-s*.028,bx+sx*ew*1.05,by-p.browA*s*.05);g.stroke()}
  // eyes
  for(const sx of[-1,1]){const ex=cx+sx*eyeDX;
    if(p.eyeOpen<.42){g.strokeStyle='#241a12';g.lineWidth=s*.034;g.beginPath();
      g.arc(ex,eyeY-s*.01,ew*.95,Math.PI*1.08,Math.PI*1.92);g.stroke();continue}
    g.fillStyle='#ffffff';g.beginPath();g.ellipse(ex,eyeY,ew,Math.max(eh,s*.012),0,0,7);g.fill();
    const px=ex+p.pupilX*ew*.45,py=eyeY-p.pupilY*eh*.4;
    g.fillStyle='#2a1c10';g.beginPath();g.ellipse(px,py,ew*.46,Math.max(eh*.62,s*.01),0,0,7);g.fill();
    g.fillStyle='#fff';g.beginPath();g.arc(px-ew*.16,py-eh*.22,ew*.16,0,7);g.fill();
    g.strokeStyle='rgba(36,26,18,.85)';g.lineWidth=s*.02;g.beginPath();
    g.ellipse(ex,eyeY,ew,Math.max(eh,s*.012),0,Math.PI*1.02,Math.PI*1.98);g.stroke()}
  // nose
  g.strokeStyle='rgba(120,72,40,.75)';g.lineWidth=s*.022;g.beginPath();
  g.moveTo(cx+s*.012,eyeY+s*.075);g.quadraticCurveTo(cx+s*.045,eyeY+s*.125,cx,eyeY+s*.15);g.stroke();
  // cheeks
  if(p.cheek>0.03){g.fillStyle=`rgba(240,120,90,${.32*p.cheek})`;
    for(const sx of[-1,1]){g.beginPath();g.ellipse(cx+sx*s*.27,s*.60,s*.075,s*.042,0,0,7);g.fill()}}
  // mouth
  const my=s*.665,mw=s*.135*p.mouthWide,mo=p.mouthOpen;
  if(mo>.28){ // open mouth (shock / laugh / talk)
    const mh=s*.16*mo;
    g.fillStyle='#5e2418';g.beginPath();
    g.moveTo(cx-mw,my-mh*.25);
    g.quadraticCurveTo(cx,my-mh*.25-p.mouthCurve*s*.05,cx+mw,my-mh*.25);
    g.quadraticCurveTo(cx+mw*.72,my+mh,cx,my+mh);
    g.quadraticCurveTo(cx-mw*.72,my+mh,cx-mw,my-mh*.25);g.fill();
    g.fillStyle='#e86a7a';g.beginPath();g.ellipse(cx,my+mh*.72,mw*.52,mh*.3,0,0,7);g.fill();
    g.fillStyle='#fff';g.fillRect(cx-mw*.72,my-mh*.3,mw*1.44,s*.032);
  }else{
    g.strokeStyle='#7a3520';g.lineWidth=s*.034;g.beginPath();
    const dip=p.mouthCurve*s*.085;
    g.moveTo(cx-mw,my-dip*.35);g.quadraticCurveTo(cx,my+dip,cx+mw,my-dip*.35);g.stroke();
    if(mo>.1){g.fillStyle='#5e2418';g.beginPath();g.ellipse(cx,my+dip*.45,mw*.55,s*.045*mo*2.4,0,0,7);g.fill()}
  }
}

const DOWN=new THREE.Vector3(0,-1,0);
function solveTwoBone(upper,fore,targetWorld,poleWorldDir,l1,l2){
  const parent=upper.parent;parent.updateWorldMatrix(true,false);
  const target=parent.worldToLocal(targetWorld.clone());
  const origin=upper.position.clone();
  const toT=target.clone().sub(origin);let dist=toT.length();
  const maxD=(l1+l2)*.999;if(dist>maxD){toT.multiplyScalar(maxD/dist);dist=maxD;target.copy(origin).add(toT)}
  const dir=toT.clone().normalize();
  const a=(l1*l1-l2*l2+dist*dist)/(2*dist),h=Math.sqrt(Math.max(0,l1*l1-a*a));
  // pole direction in parent space
  const inv=new THREE.Matrix4().copy(parent.matrixWorld).invert();
  const pole=poleWorldDir.clone().transformDirection(inv);
  const perp=pole.sub(dir.clone().multiplyScalar(pole.dot(dir)));
  if(perp.lengthSq()<1e-6)perp.set(0,0,1);perp.normalize();
  const elbow=origin.clone().add(dir.clone().multiplyScalar(a)).add(perp.multiplyScalar(h));
  const d1=elbow.clone().sub(origin).normalize(),d2=target.clone().sub(elbow).normalize();
  const q1=new THREE.Quaternion().setFromUnitVectors(DOWN,d1);
  const q2=new THREE.Quaternion().setFromUnitVectors(DOWN,d2);
  upper.quaternion.copy(q1);
  fore.quaternion.copy(q1.clone().invert().multiply(q2));
  return elbow;
}

export class Character{
  constructor(o={}){
    this.name=o.name||'char';this.detail=o.detail??1;this.seed=o.seed??1;
    const skin=o.skin||'#c98d5f',top=o.top||'#f06423',pants=o.pants||'#2b3a55',
          shoes=o.shoes||'#f2f2f2',hairC=o.hair||'#1d1a1c';
    this.skin=skin;
    const mSkin=mat(skin),mTop=texMat(TEX.fabric(top,this.seed,[2,2])),
          mTopDark=texMat(TEX.fabric(shadeHex(top,.82),this.seed,[2,2])),
          mPants=texMat(TEX.fabric(pants,this.seed+1,[2,2])),
          mHair=mat(hairC),mShoe=mat(shoes),mSole=mat('#22242c');
    const root=this.root=new THREE.Group();root.scale.setScalar(o.scale??.95);
    this.blob=blobShadow(root,1.02);
    // pelvis / spine / chest / neck / head
    const pelvis=this.pelvis=new THREE.Group();pelvis.position.y=2.02;root.add(pelvis);
    box(pelvis,1.72,.62,.98,mPants,0,.08,0,{cast:true});               // hips/jeans top
    box(pelvis,1.76,.16,1.02,mat('#1c2739'),0,.36,0);                  // belt line
    const spine=this.spine=new THREE.Group();spine.position.y=.34;pelvis.add(spine);
    box(spine,1.86,.78,1.02,mTop,0,.34,0,{cast:true});                 // hoodie lower
    const hem=this.hem=new THREE.Group();hem.position.set(0,.02,-.5);spine.add(hem);
    box(hem,1.7,.5,.1,mTopDark,0,-.22,-.04,{cast:true});               // jacket hem (secondary)
    const chest=this.chest=new THREE.Group();chest.position.y=.72;spine.add(chest);
    box(chest,1.9,.86,1.02,mTop,0,.36,0,{cast:true});                  // hoodie chest
    if(this.detail>0){
      box(chest,.16,.8,.06,mat('#d8d8de'),0,.36,.55);                  // zipper
      box(chest,.95,.42,.08,mTopDark,0,-.02,.54);                      // kangaroo pocket
      box(chest,.5,.34,.1,mat('#ffffff'),0,.62,.54);                   // white tee V
      const hood=box(chest,1.25,.62,.42,mTopDark,0,.78,-.62,{cast:true});hood.rotation.x=.35; // hood behind neck
      for(const sx of[-1,1])cyl(chest,.035,.035,.5,mat('#f4f4f4'),sx*.22,.42,.6,{rx:.12,seg:6}); // drawstrings
    }
    const neck=this.neck=new THREE.Group();neck.position.y=.84;chest.add(neck);
    cyl(neck,.3,.34,.34,mSkin,0,.1,0,{cast:true});
    const head=this.head=new THREE.Group();head.position.y=.72;neck.add(head);
    box(head,1.32,1.26,1.22,mSkin,0,0,0,{cast:true});
    box(head,.16,.3,.1,mSkin,-.72,0,0);box(head,.16,.3,.1,mSkin,.72,0,0); // ears
    // face plane (canvas, interpolated expression)
    this.faceCanvas=document.createElement('canvas');this.faceCanvas.width=this.faceCanvas.height=256;
    this.faceCtx=this.faceCanvas.getContext('2d');
    this.faceTex=new THREE.CanvasTexture(this.faceCanvas);this.faceTex.colorSpace=THREE.SRGBColorSpace;this.faceTex.anisotropy=4;
    const face=new THREE.Mesh(new THREE.PlaneGeometry(1.24,1.18),
      new THREE.MeshLambertMaterial({map:this.faceTex,transparent:true}));
    face.position.z=.615;head.add(face);
    this._faceKey='';
    // messy hair: cap + spikes (secondary motion group)
    const hair=this.hair=new THREE.Group();hair.position.y=.58;head.add(hair);
    box(hair,1.42,.34,1.32,mHair,0,.1,-.04,{cast:true});
    box(hair,1.42,.72,.34,mHair,0,-.22,-.52,{cast:true});
    const r=rng(this.seed*7+3),spikes=this.detail>0?9:5;
    this.hairSpikes=[];
    for(let i=0;i<spikes;i++){const sp=new THREE.Group();
      sp.position.set(-.55+i*(1.1/Math.max(1,spikes-1))+(r()-.5)*.12,.24,.42-r()*.75);hair.add(sp);
      const m=box(sp,.28,.4+r()*.22,.3,mHair,0,.18,0,{cast:true});m.rotation.z=(r()-.5)*.7;m.rotation.x=-.35-r()*.5;
      this.hairSpikes.push({g:sp,ph:r()*6.28,amp:.05+r()*.07})}
    // arms: shoulder -> upperArm -> forearm -> hand
    this.arm={};
    for(const[s,sx]of[['L',1],['R',-1]]){
      const sh=new THREE.Group();sh.position.set(sx*1.14,.66,0);chest.add(sh);
      sph(sh,.4,mTop,0,0,0,{cast:true});
      box(sh,.7,.95,.7,mTop,0,-.46,0,{cast:true});
      const fo=new THREE.Group();fo.position.y=-.95;sh.add(fo);
      box(fo,.62,.8,.62,mTop,0,-.38,0,{cast:true});
      box(fo,.74,.18,.74,mTopDark,0,-.72,0);                           // cuff
      const hand=new THREE.Group();hand.position.y=-.86;fo.add(hand);
      box(hand,.62,.5,.62,mSkin,0,-.2,0,{cast:true});
      this.arm[s]={sh,fo,hand,sx};
    }
    // legs: hip -> thigh -> shin -> foot
    this.leg={};
    for(const[s,sx]of[['L',1],['R',-1]]){
      const hip=new THREE.Group();hip.position.set(sx*.48,-.08,0);pelvis.add(hip);
      box(hip,.86,1.02,.9,mPants,0,-.5,0,{cast:true});
      const shin=new THREE.Group();shin.position.y=-1.02;hip.add(shin);
      box(shin,.76,.9,.8,mPants,0,-.44,0,{cast:true});
      const foot=new THREE.Group();foot.position.y=-.92;shin.add(foot);
      box(foot,.8,.3,1.18,mShoe,0,-.06,.16,{cast:true});
      box(foot,.84,.12,1.24,mSole,0,-.24,.16);
      this.leg[s]={hip,shin,foot,sx};
    }
    this.pose=null;this.footWorld={L:new THREE.Vector3(),R:new THREE.Vector3()};
    this.headBox={min:new THREE.Vector3(),max:new THREE.Vector3()};this.headTop=0;
    this.handWorld={L:new THREE.Vector3(),R:new THREE.Vector3()};
    this.stance={L:true,R:true};
  }
  setFace(p){
    const key=FACE_KEYS.map(k=>Math.round(p[k]*36)).join(',');
    if(key===this._faceKey)return;this._faceKey=key;
    drawFace(this.faceCtx,256,p,this.skin);this.faceTex.needsUpdate=true;
  }
  // pose: numeric fields + foot/hand targets in root-local space + expression params
  applyPose(pose,t){
    this.pose=pose;
    const root=this.root;
    root.position.copy(pose.pos);root.rotation.y=pose.yaw;
    this.pelvis.position.y=2.02+(pose.pelvisY||0);
    this.pelvis.position.x=pose.pelvisX||0;
    this.pelvis.rotation.set(pose.pelvisPitch||0,pose.pelvisYaw||0,pose.pelvisRoll||0);
    this.spine.rotation.set(pose.spinePitch||0,pose.spineYaw||0,pose.spineRoll||0);
    this.chest.rotation.set(pose.chestPitch||0,pose.chestYaw||0,pose.chestRoll||0);
    // head stabilization: counter most of pelvis+chest roll/pitch, keep authored look
    this.neck.rotation.set((pose.headPitch||0)-((pose.pelvisPitch||0)+(pose.chestPitch||0))*.55,
      pose.headYaw||0,(pose.headRoll||0)-((pose.pelvisRoll||0)+(pose.chestRoll||0))*.7);
    // secondary motion (deterministic springs as phase-lagged sines of gait/body accel)
    const sec=pose.secondary??1,ph=pose.gaitPhase||0;
    this.hair.rotation.x=Math.sin(ph*2-1.1)*.045*sec+(pose.headPitch||0)*-.25;
    this.hair.rotation.z=Math.sin(ph-0.9)*.05*sec;
    for(const sp of this.hairSpikes)sp.g.rotation.x=Math.sin(t*7+sp.ph)*sp.amp*sec+Math.sin(ph*2+sp.ph)*sp.amp*1.6*sec;
    this.hem.rotation.x=.12+Math.sin(ph*2-1.4)*.14*sec+(pose.spinePitch||0)*.4;
    root.updateMatrixWorld(true);
    // IK limbs. Poles: knees forward, elbows back+out.
    const fwd=new THREE.Vector3(Math.sin(pose.yaw),0,Math.cos(pose.yaw));
    const right=new THREE.Vector3(Math.cos(pose.yaw),0,-Math.sin(pose.yaw));
    for(const s of['L','R']){
      const leg=this.leg[s],ft=pose['foot'+s];
      const target=root.localToWorld(new THREE.Vector3(ft[0],ft[1],ft[2]));
      solveTwoBone(leg.hip,leg.shin,target,fwd.clone().add(new THREE.Vector3(0,.15,0)),1.02,.92);
      // keep foot flat on ground (toe lift only while swinging, from pose)
      leg.foot.rotation.set(pose['toe'+s]||0,0,0);
      leg.foot.getWorldPosition(this.footWorld[s]);
      const arm=this.arm[s],ht=pose['hand'+s];
      const hTarget=root.localToWorld(new THREE.Vector3(ht[0],ht[1],ht[2]));
      const pole=fwd.clone().multiplyScalar(-1).add(right.clone().multiplyScalar(leg.sx*.55)).add(new THREE.Vector3(0,-.35,0));
      solveTwoBone(arm.sh,arm.fo,hTarget,pole,.95,.86);
      arm.hand.getWorldPosition(this.handWorld[s]);
    }
    this.stance=pose.stance||{L:true,R:true};
    // head bounding box dunia (kepala + rambut) untuk QC head-clearance bangunan
    root.updateMatrixWorld(true);
    const hc=new THREE.Vector3();this.head.getWorldPosition(hc);
    const sc=root.scale.x;
    this.headBox.min.set(hc.x-.78*sc,hc.y-.66*sc,hc.z-.72*sc);
    this.headBox.max.set(hc.x+.78*sc,hc.y+1.18*sc,hc.z+.72*sc);
    this.headTop=this.headBox.max.y;
    // blob shadow follows root, shrinks when airborne
    const air=clamp(pose.pos.y,0,1.2);this.blob.scale.setScalar(1-air*.22);
    this.blob.material.opacity=1-air*.35;
    // face (+ blink, deterministic)
    const face={...pose.face};
    const blink=((t+this.seed*.37)%3.4)<.11;
    if(blink&&face.eyeOpen>.45)face.eyeOpen=.08;
    this.setFace(face);
  }
}
function shadeHex(hex,v){const n=parseInt(hex.slice(1),16);
  const c=x=>Math.max(0,Math.min(255,Math.round(x*v))).toString(16).padStart(2,'0');
  return '#'+c(n>>16&255)+c(n>>8&255)+c(n&255)}

// ---------- pose construction ----------
const V=(x,y,z)=>[x,y,z];
export function basePose(pos,yaw,expr='normal'){
  return{pos:pos.clone(),yaw,pelvisY:0,pelvisX:0,pelvisPitch:0,pelvisYaw:0,pelvisRoll:0,
    spinePitch:0,spineYaw:0,spineRoll:0,chestPitch:0,chestYaw:0,chestRoll:0,
    headPitch:0,headYaw:0,headRoll:0,gaitPhase:0,secondary:1,
    footL:V(.48,.3,0),footR:V(-.48,.3,0),toeL:0,toeR:0,
    handL:V(1.32,2.15,.05),handR:V(-1.32,2.15,.05),
    stance:{L:true,R:true},face:{...EXPRESSIONS[expr]}};
}
const D2R=Math.PI/180;
// Walk with true foot planting: stance foot target moves backward in root
// space at exactly root speed (world-locked), swing foot arcs forward.
// dist = metres travelled along path; speed only shapes bob/lean.
export function walkPose(pos,yaw,t,dist,{speed=2.6,expr='normal',armAmp=1,lookYaw=0}={}){
  const p=basePose(pos,yaw,expr),S=2.7;               // full gait cycle travel (2 steps)
  const phase=dist/S;p.gaitPhase=phase*Math.PI;
  for(const[s,off,sx]of[['L',0,1],['R',.5,-1]]){
    const u=((phase+off)%1+1)%1;
    if(u<.5){const k=u*2;p['foot'+s]=V(sx*.48,.3,S/4-k*S/2);p['toe'+s]=k>.82?-(k-.82)*2.4:0;p.stance[s]=true}
    else{const k=(u-.5)*2;p['foot'+s]=V(sx*.48,.3+Math.sin(k*Math.PI)*.52,-S/4+k*S/2);
      p['toe'+s]=Math.sin(k*Math.PI)*-.5;p.stance[s]=false}
  }
  const sw=Math.sin(phase*Math.PI*2);
  p.pelvisY=-.07+Math.abs(Math.cos(phase*Math.PI*2))*.09;      // double-bounce
  p.pelvisX=sw*.11;                                            // weight shift over stance foot
  p.pelvisRoll=sw*.055;p.pelvisYaw=sw*.10;p.pelvisPitch=.07;
  p.chestYaw=-sw*.09;p.chestRoll=-sw*.03;p.spinePitch=.05;
  p.headYaw=lookYaw+Math.sin(t*.7)*.06;p.headRoll=-sw*.03;
  const swing=.62*armAmp;
  p.handL=V(1.3,2.12+Math.abs(sw)*.08,-sw*swing);
  p.handR=V(-1.3,2.12+Math.abs(sw)*.08,sw*swing);
  return p;
}
export function idlePose(pos,yaw,t,{expr='normal',seed=1,gesture=0}={}){
  const p=basePose(pos,yaw,expr),b=Math.sin(t*1.9+seed*1.7);
  p.pelvisY=b*.028;p.pelvisX=Math.sin(t*.45+seed)*.05;p.pelvisRoll=Math.sin(t*.45+seed)*.02;
  p.chestPitch=b*.022;p.headYaw=Math.sin(t*.55+seed*2)*.16;p.headPitch=Math.sin(t*.8+seed)*.045;
  p.handL=V(1.3,2.12+b*.05,Math.sin(t*1.9+seed)*.07);
  p.handR=V(-1.3,2.12-b*.05,-Math.sin(t*1.9+seed)*.07);
  if(gesture>0){const g=Math.sin(t*5.2)*gesture;                 // talk gesture (right hand)
    p.handR=V(-1.05,2.95+Math.sin(t*5.2+1.2)*.22,.62+g*.3);p.chestYaw=-.12*gesture;p.headRoll=.06*gesture}
  return p;
}
export function surprisePose(pos,yaw,t,{expr='shocked',k=1}={}){
  const p=basePose(pos,yaw,expr),hop=Math.sin(clamp(k)*Math.PI)*.34;
  p.pos.y+=hop;p.pelvisY=-.16*k;p.pelvisPitch=-.1*k;p.chestPitch=-.16*k;p.headPitch=-.22*k;
  p.footL=V(.62,.3+hop*.4,-.12);p.footR=V(-.62,.3+hop*.4,.18);p.stance={L:k>=1,R:k>=1};
  p.handL=V(1.55,4.35,.25);p.handR=V(-1.55,4.35,.25);            // hands up beside head (IK)
  p.secondary=1.7;p.gaitPhase=t*9;
  return p;
}
export function laughPose(pos,yaw,t,{expr='laughing'}={}){
  const p=idlePose(pos,yaw,t,{expr,seed:3});
  // Rule: laughing is face only. Body calm, tiny breathing bob, hands on belly.
  p.pelvisY=Math.sin(t*6.5)*.016;p.chestPitch=.05+Math.sin(t*6.5)*.014;p.headPitch=-.06;
  p.handL=V(.62,2.35,.62);p.handR=V(-.62,2.35,.62);p.secondary=.35;
  return p;
}
export function talkPose(pos,yaw,t,{expr='happy',dialogue=false}={}){
  const p=idlePose(pos,yaw,t,{expr,seed:5,gesture:1});
  if(dialogue)p.face.mouthOpen=.25+Math.abs(Math.sin(t*11))*.55; // lip-sync ONLY for real dialogue
  return p;
}
export function sitPose(pos,yaw,t,{expr='normal',seatH=1.05}={}){
  const p=basePose(pos,yaw,expr);
  p.pelvisY=-(2.02-seatH-.28);p.spinePitch=.1;p.chestPitch=.06;
  p.footL=V(.5,.3,.95);p.footR=V(-.5,.3,.8);
  p.handL=V(.78,seatH+.42,.55);p.handR=V(-.78,seatH+.42,.55);    // hands rest on thighs
  p.headYaw=Math.sin(t*.6)*.12;
  return p;
}
export function pickUpPose(pos,yaw,t,{expr='thinking',k=.7,target=[.7,.35,.95]}={}){
  const p=basePose(pos,yaw,expr);
  p.pelvisY=-.42*k;p.spinePitch=.55*k;p.chestPitch=.3*k;p.headPitch=.3*k;
  p.footL=V(.52,.3,.28);p.footR=V(-.52,.3,-.34);
  p.handR=V(...target);p.handL=V(1.15,1.7,-.25);
  return p;
}
export function jumpPose(pos,yaw,t,{expr='happy',k=.5}={}){
  const p=basePose(pos,yaw,expr),air=Math.sin(clamp(k)*Math.PI);
  p.pos.y+=air*1.05;p.pelvisPitch=.12;p.chestPitch=.1;p.headPitch=-.12;
  p.footL=V(.55,.5,-.35);p.footR=V(-.55,.75,.25);p.toeL=.6;p.toeR=.6;
  p.handL=V(1.6,4.1,.1);p.handR=V(-1.6,4.1,.1);p.stance={L:false,R:false};p.secondary=1.5;
  return p;
}
export const STATES={idle:idlePose,walk:walkPose,run:(pos,yaw,t,dist,o={})=>walkPose(pos,yaw,t,dist,{...o,speed:5,armAmp:1.5}),
  surprise:surprisePose,laugh:laughPose,talk:talkPose,sit:sitPose,pickUp:pickUpPose,jump:jumpPose,stand:idlePose};

// numeric pose blending (crossfade between states)
const NUM=['pelvisY','pelvisX','pelvisPitch','pelvisYaw','pelvisRoll','spinePitch','spineYaw','spineRoll',
  'chestPitch','chestYaw','chestRoll','headPitch','headYaw','headRoll','gaitPhase','secondary','toeL','toeR'];
export function blendPose(a,b,w){
  const p={pos:a.pos.clone().lerp(b.pos,w),yaw:lerpAngle(a.yaw,b.yaw,w),stance:w<.5?a.stance:b.stance,face:{}};
  for(const k of NUM)p[k]=lerp(a[k]||0,b[k]||0,w);
  for(const k of['footL','footR','handL','handR'])p[k]=[0,1,2].map(i=>lerp(a[k][i],b[k][i],w));
  for(const k of FACE_KEYS)p.face[k]=lerp(a.face[k],b.face[k],w);
  return p;
}
export function lerpAngle(a,b,w){let d=(b-a)%(Math.PI*2);if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;return a+d*w}
