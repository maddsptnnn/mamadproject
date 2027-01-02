// Crowd system, cinematic camera director, automated QC.
import * as THREE from '../vendor/three.module.js';
import {Character,walkPose,idlePose,sitPose,talkPose,blendPose,EXPRESSIONS} from './character.js';
import {mat,box,cyl,clamp,lerp,smooth,rng} from './materials.js';

const SKINS=['#c98d5f','#a9744a','#e0aa7e','#8a5a38','#d69a68'];
const TOPS=['#2f6fd0','#e2574c','#1f9e6a','#f2b233','#7a4fd0','#e87fb0','#f4f4f4','#2b3a55'];
const PANTS=['#2b3a55','#3a3f47','#6b4a2e','#274435','#54423a'];
function accessory(char,kind,color){
  if(kind==='cap'){const cap=new THREE.Group();cap.position.y=.62;char.head.add(cap);
    cyl(cap,.72,.76,.34,mat(color),0,.12,0,{seg:14,cast:true});box(cap,.85,.07,.75,mat(color),0,.02,.82)}
  if(kind==='peci'){cyl(char.head,.66,.72,.44,mat('#16161c'),0,.78,0,{seg:14,cast:true})}
  if(kind==='apron'){box(char.chest,1.45,1.55,.09,mat(color),0,-.12,.58);box(char.chest,.8,.5,.06,mat('#ffffff'),0,-.5,.64)}
  if(kind==='phone'){box(char.arm.R.hand,.42,.78,.07,mat('#22242c'),0,-.45,.18,{rx:-.5});
    box(char.arm.R.hand,.34,.64,.02,mat('#9ad4ff',{emissive:'#5a9ac8',emissiveIntensity:.7}),0,-.45,.23,{rx:-.5})}
  if(kind==='bag'){box(char.chest,.75,.9,.34,mat(color),0,.25,-.72,{cast:true})}
}

// Each crowd member: varied look + own activity function pose(t). LOD: detail 0
// for background walkers (no pocket/drawstrings, fewer hair spikes, static face).
export function buildCrowd(scene,anchors){
  const members=[];
  function add(cfg,update){
    const c=new Character({name:cfg.name,skin:cfg.skin,top:cfg.top,pants:cfg.pants,
      shoes:cfg.shoes||'#f2f2f2',hair:cfg.hair||'#241c16',scale:cfg.scale??.95,seed:cfg.seed,detail:cfg.detail??0});
    if(cfg.acc)accessory(c,cfg.acc,cfg.accColor||'#c23a30');
    scene.add(c.root);members.push({c,update,activity:cfg.activity});return c;
  }
  // walker opposite direction, left lane
  add({name:'walkerA',skin:SKINS[1],top:TOPS[0],pants:PANTS[1],seed:21,acc:'cap',accColor:'#173f7a',activity:'walk'},
    t=>{const z=1.5+t*1.55;return walkPose(new THREE.Vector3(2.65,0,z),0,t,t*1.55,{expr:t>4.3&&t<5.4?'shocked':'normal'})});
  // walker same direction behind Mamad, right lane, slower
  add({name:'walkerB',skin:SKINS[2],top:TOPS[5],pants:PANTS[3],seed:22,scale:.9,acc:'bag',accColor:'#7a4fd0',activity:'walk'},
    t=>{const z=-19.5+t*1.72;return walkPose(new THREE.Vector3(2.5,0,z),0,t,t*1.72,{expr:'happy',lookYaw:-.25})});
  // ibu with shopping bag crossing far background
  add({name:'ibuCross',skin:SKINS[0],top:TOPS[3],pants:PANTS[4],seed:23,scale:.92,activity:'walk'},
    t=>{const x=-3.4+((t*.85)%6.2);return walkPose(new THREE.Vector3(x,0,-15.8),Math.PI/2,t,t*.85,{expr:'normal',armAmp:.55})});
  // phone guy leaning near wall
  add({name:'phoneGuy',skin:SKINS[3],top:TOPS[6],pants:PANTS[0],seed:24,detail:1,acc:'phone',activity:'phone'},
    t=>{const p=idlePose(new THREE.Vector3(3.28,0,-4.9),-2.2,t,{expr:'thinking',seed:24});
      p.headPitch=.42;p.handR=[-.55,3.15,.72];p.handL=[1.25,2.2,.1];p.pelvisRoll=.05;return p});
  // kid sitting on crate, legs swinging (IK feet targets oscillate)
  add({name:'kid',skin:SKINS[4],top:TOPS[2],pants:PANTS[2],seed:25,scale:.68,activity:'sit'},
    t=>{const p=sitPose(new THREE.Vector3(3.55,0,-3.4),-.5,t,{expr:'happy',seatH:1.15});
      p.footL=[.5,.55+Math.sin(t*4.4)*.3,1.05];p.footR=[-.5,.55+Math.sin(t*4.4+Math.PI)*.3,1.05];
      p.handL=[.95,1.55,.35];p.handR=[-.95,1.55,.35];return p});
  // seller behind counter (detail 1, talk gesture, apron)
  add({name:'seller',skin:SKINS[2],top:'#1f8a70',pants:PANTS[4],seed:26,detail:1,scale:.93,acc:'apron',accColor:'#14532d',activity:'seller'},
    t=>{const talk=t>8.8;const p=talkPose(anchors.seller.clone(),-Math.PI/2,t,{expr:t>4.3&&t<5.4?'shocked':'happy',dialogue:talk});
      if(!talk){p.handL=[1.15,2.5,.55];p.handR=[-1.15,2.5,.55]}return p});
  // buyer seated at counter stool, eating
  add({name:'buyer',skin:SKINS[1],top:TOPS[1],pants:PANTS[0],seed:27,detail:1,acc:'peci',activity:'eat'},
    t=>{const p=sitPose(new THREE.Vector3(7.55,0,3.85),Math.PI/2,t,{expr:'happy',seatH:1.08});
      const k=(Math.sin(t*2.6)+1)/2;p.handR=[-.35,3.15+k*.75,.55-k*.25];p.headPitch=.18-k*.14;
      p.handL=[.7,2.15,.75];return p});
  // diner at table inside
  add({name:'diner',skin:SKINS[0],top:TOPS[4],pants:PANTS[1],seed:28,scale:.94,activity:'eat'},
    t=>{const p=sitPose(new THREE.Vector3(4.75,0,3.35),Math.PI/2,t,{expr:'normal',seatH:.82});
      p.handR=[-.5,2.5+Math.max(0,Math.sin(t*3.1))*.55,.7];p.headPitch=.22;return p});
  // motor rider (position driven by main timeline, hands on handlebar via IK)
  const rider=add({name:'rider',skin:SKINS[3],top:'#1f9e6a',pants:PANTS[1],seed:29,detail:1,acc:'cap',accColor:'#14532d',activity:'ride'},
    (t,motorPos)=>{const p=sitPose(motorPos.clone().add(new THREE.Vector3(0,.62,-.25)),0,t,{expr:'normal',seatH:1.15});
      p.footL=[.62,.42,.55];p.footR=[-.62,.42,.55];
      p.handL=[.48,2.35,1.02];p.handR=[-.48,2.35,1.02];p.spinePitch=.16;p.chestPitch=.1;return p});
  return{members,rider,
    update(t,motorPos){for(const m of members)m.c.applyPose(m.update(t,motorPos),t)}};
}

// ---------- camera director ----------
export class CameraDirector{
  constructor(camera,obstacles){this.camera=camera;this.obstacles=obstacles;
    this.keys=[];this.look=new THREE.Vector3()}
  key(t,pos,look,fov=50){this.keys.push({t,pos:new THREE.Vector3(...pos),look:new THREE.Vector3(...look),fov});
    this.keys.sort((a,b)=>a.t-b.t);return this}
  update(t,heroPos){
    const ks=this.keys;let a=ks[0],b=ks[ks.length-1];
    for(let i=0;i<ks.length-1;i++)if(t>=ks[i].t&&t<=ks[i+1].t){a=ks[i];b=ks[i+1];break}
    if(t<ks[0].t){a=b=ks[0]}if(t>ks[ks.length-1].t){a=b=ks[ks.length-1]}
    const w=a===b?0:smooth((t-a.t)/(b.t-a.t));
    const pos=a.pos.clone().lerp(b.pos,w);
    // subtle handheld breathing (deterministic, tiny)
    pos.x+=Math.sin(t*1.7)*.035;pos.y+=Math.sin(t*2.3+1)*.03;
    const look=a.look.clone().lerp(b.look,w);
    if(heroPos&&this.followHero!==false&&a.follow!==false)look.lerp(new THREE.Vector3(heroPos.x,heroPos.y+2.6,heroPos.z),.35);
    // anti-clip: push camera out of obstacle AABBs (smallest penetration axis)
    for(const o of this.obstacles){
      if(pos.x>o.min.x&&pos.x<o.max.x&&pos.y>o.min.y&&pos.y<o.max.y&&pos.z>o.min.z&&pos.z<o.max.z){
        const dxl=pos.x-o.min.x,dxr=o.max.x-pos.x,dzl=pos.z-o.min.z,dzr=o.max.z-pos.z;
        const m=Math.min(dxl,dxr,dzl,dzr);
        if(m===dxl)pos.x=o.min.x-.05;else if(m===dxr)pos.x=o.max.x+.05;
        else if(m===dzl)pos.z=o.min.z-.05;else pos.z=o.max.z+.05;
      }
    }
    this.camera.position.copy(pos);this.camera.fov=lerp(a.fov,b.fov,w);
    this.camera.updateProjectionMatrix();this.camera.lookAt(look);this.look.copy(look);
    return{pos,look};
  }
}

// ---------- automated QC ----------
export function runQC({sample,hero,camera,obstacles,clearance=[],crowd,duration=10,step=1/30}){
  const issues=[],headIssues=[],metrics={maxStanceFootSpeed:0,maxFootFloat:0,framingMin:9,framingMax:0,
    cameraClips:0,crowdMoved:0,shadowContactMax:0,samples:0,
    headPenetrations:0,minHeadClearance:99,heroHeadTopMax:0,
    minOverheadBottom:clearance.length?Math.min(...clearance.map(c=>c.min.y)):null};
  let prev=null;const crowdStart=new Map();
  for(let t=0;t<=duration+1e-6;t+=step){
    sample(t);metrics.samples++;
    const feet={L:hero.footWorld.L.clone(),R:hero.footWorld.R.clone()};
    for(const s of['L','R']){
      const fy=feet[s].y-.285; // sole approx (foot group origin above sole)
      if(hero.stance[s])metrics.maxFootFloat=Math.max(metrics.maxFootFloat,Math.abs(fy));
      if(prev&&hero.stance[s]&&prev.stance[s]){
        const v=Math.hypot(feet[s].x-prev.feet[s].x,feet[s].z-prev.feet[s].z)/step; // horizontal sliding only
        metrics.maxStanceFootSpeed=Math.max(metrics.maxStanceFootSpeed,v);
        if(v>1.6&&issues.length<40)issues.push({t:+t.toFixed(2),type:'foot-sliding',detail:`${s} stance foot ${v.toFixed(2)} u/s`});
      }
      if(hero.stance[s]&&Math.abs(fy)>.34&&issues.length<40)
        issues.push({t:+t.toFixed(2),type:'foot-floating',detail:`${s} sole y=${fy.toFixed(2)}`});
    }
    // framing: project hero head/foot to NDC, height fraction
    camera.updateMatrixWorld();
    const head=new THREE.Vector3();hero.head.getWorldPosition(head);head.y+=.75;
    const foot=new THREE.Vector3(hero.root.position.x,0,hero.root.position.z);
    const camDir=new THREE.Vector3();camera.getWorldDirection(camDir);
    const inFront=head.clone().sub(camera.position).dot(camDir)>0;
    const ph=head.clone().project(camera),pf=foot.clone().project(camera);
    const frac=Math.abs(ph.y-pf.y)/2;
    if(inFront&&Math.abs(ph.x)<1.15&&Math.abs(pf.x)<1.15){
      metrics.framingMin=Math.min(metrics.framingMin,frac);
      metrics.framingMax=Math.max(metrics.framingMax,frac);
    }
    if(inFront&&Math.abs(ph.x)>1.02&&issues.length<40)issues.push({t:+t.toFixed(2),type:'framing',detail:`head x=${ph.x.toFixed(2)}`});
    // camera inside obstacle?
    const cp=camera.position;
    for(const o of obstacles)if(cp.x>o.min.x&&cp.x<o.max.x&&cp.y>o.min.y&&cp.y<o.max.y&&cp.z>o.min.z&&cp.z<o.max.z){
      metrics.cameraClips++;if(issues.length<40)issues.push({t:+t.toFixed(2),type:'camera-clipping',detail:cp.toArray().map(v=>v.toFixed(1)).join(',')});break}
    // shadow contact: blob under root
    const blobW=new THREE.Vector3();hero.blob.getWorldPosition(blobW);
    metrics.shadowContactMax=Math.max(metrics.shadowContactMax,
      Math.hypot(blobW.x-hero.root.position.x,blobW.z-hero.root.position.z));
    // head clearance: bbox kepala semua tokoh vs bangunan/header/kanopi/papan
    const chars=[hero,...crowd.members.map(m=>m.c)];
    metrics.heroHeadTopMax=Math.max(metrics.heroHeadTopMax,hero.headTop||0);
    for(const ch of chars){
      const hb=ch.headBox;if(!hb)continue;
      for(const o of[...obstacles,...clearance]){
        const overlapXZ=hb.min.x<o.max.x&&hb.max.x>o.min.x&&hb.min.z<o.max.z&&hb.max.z>o.min.z;
        if(!overlapXZ)continue;
        const gap=o.min.y-hb.max.y; // celah vertikal ke elemen di atas kepala
        if(gap>=-.001&&o.min.y>1)metrics.minHeadClearance=Math.min(metrics.minHeadClearance,gap);
        const overlapY=hb.min.y<o.max.y&&hb.max.y>o.min.y;
        if(overlapY){
          metrics.headPenetrations++;
          if(headIssues.length<40)headIssues.push({t:+t.toFixed(2),type:'head-penetration',
            detail:`${ch.name} kepala menembus ${o.label||'bangunan'} pos=${ch.root.position.x.toFixed(2)},${ch.root.position.z.toFixed(2)} headX=${hb.min.x.toFixed(2)}..${hb.max.x.toFixed(2)} headZ=${hb.min.z.toFixed(2)}..${hb.max.z.toFixed(2)} boxX=${o.min.x.toFixed(2)}..${o.max.x.toFixed(2)} boxZ=${o.min.z.toFixed(2)}..${o.max.z.toFixed(2)} boxY=${o.min.y.toFixed(2)}..${o.max.y.toFixed(2)}`});
        }
      }
    }
    // crowd activity
    for(const m of crowd.members){const p=m.c.root.position;
      if(!crowdStart.has(m.c.name))crowdStart.set(m.c.name,p.clone());
      else if(p.distanceTo(crowdStart.get(m.c.name))>.4&&!m._counted){m._counted=true;metrics.crowdMoved++}}
    prev={feet,stance:{...hero.stance}};
  }
  metrics.maxStanceFootSpeed=+metrics.maxStanceFootSpeed.toFixed(3);
  metrics.maxFootFloat=+metrics.maxFootFloat.toFixed(3);
  metrics.framingMin=+metrics.framingMin.toFixed(3);metrics.framingMax=+metrics.framingMax.toFixed(3);
  metrics.shadowContactMax=+metrics.shadowContactMax.toFixed(3);
  metrics.minHeadClearance=metrics.minHeadClearance>90?null:+metrics.minHeadClearance.toFixed(3);
  metrics.heroHeadTopMax=+metrics.heroHeadTopMax.toFixed(3);
  if(metrics.minOverheadBottom!=null)metrics.minOverheadBottom=+metrics.minOverheadBottom.toFixed(3);
  return{metrics,issues:issues.slice(0,40),headIssues,issueCount:issues.length+metrics.headPenetrations};
}
