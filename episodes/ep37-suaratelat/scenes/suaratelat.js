// Episode 37 "Suara Kotaku Telat 10 Detik!" Bagian 1 — arc Kota yang Suaranya Telat.
// Semua suara datang 10 detik terlambat; cliffhanger bisikan suara sendiri dari kemarin.
// Deadpan, lofi, Visual QC + zaylento.
import { setThree, T, D, Classic, world, life, loadMouth, renderShot, loadFonts, mat, box, sign, direct, captions, grade, loadModels, texturize, vividize, updateVivid, renderPreset } from '../lib/blocky/index.js'

function angkot(){
  const g=new T.Group(); const col='#f2c14e'
  box(g,8.2,3.4,3.8,col,0,2.6,0); box(g,8.4,0.5,4.0,'#e8a83c',0,4.5,0)
  box(g,7.4,1.5,3.9,'#bfe0f4',0,3.5,0)
  for(let i=0;i<4;i++) box(g,0.35,1.6,4.0,col,-3.2+i*2.1,3.5,0)
  box(g,0.5,0.8,1.0,'#ffe9a8',4.25,1.9,-1.2); box(g,0.5,0.8,1.0,'#ffe9a8',4.25,1.9,1.2)
  box(g,0.5,0.8,1.0,'#e8392c',-4.25,1.9,-1.2); box(g,0.5,0.8,1.0,'#e8392c',-4.25,1.9,1.2)
  box(g,8.3,0.7,3.9,'#2e7d4f',0,1.15,0)
  const wheels=[]
  for(const dx of[-2.8,2.8])for(const dz of[-1.95,1.95]){
    const w=new T.Mesh(new T.CylinderGeometry(1.0,1.0,0.55,20),mat('#1c1e26')); w.rotation.x=Math.PI/2; w.position.set(dx,1.0,dz); g.add(w); wheels.push(w)
    const hub=new T.Mesh(new T.CylinderGeometry(0.45,0.45,0.6,14),mat('#cfd6dd')); hub.rotation.x=Math.PI/2; hub.position.set(dx,1.0,dz); g.add(hub); wheels.push(hub)}
  g.userData={carried:true,wheels}; texturize(g); return g
}
function motor(){
  const g=new T.Group()
  box(g,4.6,1.1,1.3,'#3d8bfd',0,1.7,0); box(g,2.2,0.7,1.2,'#22242c',-0.7,2.5,0)
  box(g,1.5,1.6,1.25,'#31556e',1.9,2.5,0)
  const lamp=new T.Mesh(new T.SphereGeometry(0.5,14,10),new T.MeshBasicMaterial({color:'#ffe9a8'})); lamp.position.set(2.75,2.8,0); g.add(lamp)
  const wheels=[]
  for(const dx of[-1.9,1.9]){
    const w=new T.Mesh(new T.CylinderGeometry(0.95,0.95,0.45,18),mat('#1c1e26')); w.rotation.x=Math.PI/2; w.position.set(dx,0.95,0); g.add(w); wheels.push(w)
    const hub=new T.Mesh(new T.CylinderGeometry(0.4,0.4,0.5,12),mat('#cfd6dd')); hub.rotation.x=Math.PI/2; hub.position.set(dx,0.95,0); g.add(hub); wheels.push(hub)}
  g.userData={carried:true,wheels}; texturize(g); return g
}
function kucing(){
  const g=new T.Group(); const col='#e8933c'
  box(g,1.9,1.2,1.1,col,0,1.0,0); box(g,1.15,1.05,1.05,col,1.35,1.55,0)
  for(const dz of[-0.35,0.35]){const e=box(g,0.34,0.55,0.18,col,1.25,2.3,dz); e.rotation.z=-0.2}
  for(const dx of[-0.7,0.7])for(const dz of[-0.35,0.35]) box(g,0.34,1.0,0.34,col,dx,0.5,dz)
  const tail=box(g,1.5,0.3,0.3,col,-1.55,1.7,0); tail.rotation.z=0.7
  box(g,0.16,0.22,0.1,'#14161c',1.95,1.65,-0.28); box(g,0.16,0.22,0.1,'#14161c',1.95,1.65,0.28)
  box(g,0.14,0.14,0.2,'#ef5da8',1.98,1.35,0)
  g.userData={carried:true,tail}; texturize(g); return g
}
function toplesKerupuk(){
  const g=new T.Group()
  const jar=new T.Mesh(new T.CylinderGeometry(1.9,1.9,4.4,22),new T.MeshBasicMaterial({color:'#dff2ff',transparent:true,opacity:0.32}))
  jar.position.y=2.2; g.add(jar)
  for(let i=0;i<14;i++){
    const k=new T.Mesh(new T.CylinderGeometry(0.85,0.85,0.22,14),mat(i%2?'#f2d38a':'#e8b96a'))
    k.position.set(Math.sin(i*2.4)*0.85,0.55+(i%5)*0.78,Math.cos(i*1.9)*0.85)
    k.rotation.set(Math.sin(i)*0.7,i,Math.cos(i*1.3)*0.6); g.add(k)}
  const lid=new T.Mesh(new T.CylinderGeometry(2.05,2.05,0.5,22),mat('#e8392c')); lid.position.y=4.65; g.add(lid)
  const knob=new T.Mesh(new T.SphereGeometry(0.45,14,10),mat('#f2c14e')); knob.position.y=5.15; g.add(knob)
  box(g,4.4,0.5,4.4,'#a8763e',0,0.25,0)
  g.userData={carried:true}; texturize(g); return g
}
// ---------- SET: kota cerah padat berlapis ----------
function kotaSet(){
  const g=new T.Group()
  box(g,56,0.3,30,'#3a3f4a',0,-0.15,4)
  for(let i=-5;i<=5;i++) box(g,2.8,0.36,0.55,'#ffffff',i*4.6,-0.1,7.5)
  for(let i=-5;i<=5;i++) box(g,2.2,0.36,0.4,'#f2c14e',i*4.6+2.3,-0.1,11.5)
  box(g,56,0.5,6.0,'#b8bcc4',0,0.1,-2.6)
  for(let i=-9;i<=9;i++) box(g,0.16,0.55,6.0,'#9aa0aa',i*2.8,0.12,-2.6)
  const cols=['#e8a0a0','#a0c8e8','#f2d38a','#a8d8a8','#e8b8d8']
  const brick=['#c96a5a','#6a9ac9','#d9a84e','#6ab87a','#c97ab8']
  for(let i=0;i<5;i++){
    const bx=-21+i*10.5, bh=15+((i*7)%9)
    if(i===2) continue // tengah: jam kota
    box(g,9,bh,7,cols[i],bx,bh/2,-11.5)
    box(g,9.6,1.1,7.6,brick[i],bx,bh+0.55,-11.5)
    for(let r=0;r<Math.floor(bh/3.2);r++)for(let c=0;c<3;c++)
      box(g,1.7,1.5,0.22,(r+c+i)%3?'#bfe0f4':'#ffe9a8',bx-2.7+c*2.7,3.2+r*3.2,-7.9)
    for(let r=0;r<Math.floor(bh/2.2);r++) box(g,9.1,0.16,0.14,brick[i],bx,1.6+r*2.2,-7.92)
    for(let s=0;s<5;s++){const aw=box(g,1.7,0.28,3.2,s%2?'#ffffff':brick[i],bx-3.4+s*1.7,5.9,-6.1); aw.rotation.x=0.3}
    box(g,7.6,3.6,0.25,'#dff2ff',bx,3.4,-7.85)
  }
  // papan SEKOLAH di gedung kanan
  const sk=sign('SEKOLAH',7.6,1.7,'#31556e','#ffe9a8',150); sk.position.set(21,12.6,-7.7); g.add(sk)
  // warung Bu Tini kiri
  box(g,9.0,6.6,5.8,'#ffe2a8',-15.5,3.3,-6.6)
  box(g,9.8,0.5,6.6,'#2e7d4f',-15.5,6.9,-6.6)
  const awn=box(g,9.6,0.3,3.6,'#e8392c',-15.5,5.8,-3.4); awn.rotation.x=0.32
  for(let s=0;s<6;s++){const st=box(g,1.55,0.34,3.6,s%2?'#ffffff':'#e8392c',-19.4+s*1.58,5.82,-3.4); st.rotation.x=0.32}
  box(g,7.2,3.6,0.25,'#fff3cf',-15.5,3.0,-3.65)
  for(let i=0;i<6;i++) box(g,0.95,1.2,0.2,['#c96a2e','#6aa84f','#e8a83c','#b03a2e','#d98a4e','#57d977'][i],-18.2+i*1.1,2.3,-3.45)
  for(let i=0;i<4;i++){const jar=new T.Mesh(new T.CylinderGeometry(0.5,0.5,1.1,12),mat(['#f2c14e','#ef5da8','#57d977','#3d8bfd'][i])); jar.position.set(-17.6+i*1.45,4.15,-3.5); g.add(jar)}
  const ws=sign('WARUNG BU TINI',8.2,1.6,'#2e7d4f','#ffffff',150); ws.position.set(-15.5,7.9,-4.6); g.add(ws)
  const warungLamp=new T.Mesh(new T.SphereGeometry(0.62,14,10),new T.MeshBasicMaterial({color:'#ffe9a8'})); warungLamp.position.set(-15.5,5.1,-2.9); g.add(warungLamp)
  const warungGlow=new T.Mesh(new T.SphereGeometry(3.2,18,12),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.18})); warungGlow.position.copy(warungLamp.position); g.add(warungGlow)
  // jam menara tengah
  box(g,5.8,26,5.8,'#e8c98a',0,13,-12.5)
  for(let r=0;r<8;r++) box(g,5.9,0.18,0.16,'#d9a84e',0,2.4+r*3.0,-9.55)
  box(g,3.2,5.2,0.3,'#7a5230',0,2.6,-9.5)
  const roof=new T.Mesh(new T.ConeGeometry(4.8,5.8,4),mat('#b03a2e')); roof.position.set(0,30,-12.5); roof.rotation.y=D(45); g.add(roof)
  const face=new T.Mesh(new T.CylinderGeometry(2.6,2.6,0.4,28),mat('#ffffff')); face.rotation.x=Math.PI/2; face.position.set(0,22.3,-9.55); g.add(face)
  const ring=new T.Mesh(new T.TorusGeometry(2.65,0.24,10,32),mat('#c9a24a')); ring.position.set(0,22.3,-9.42); g.add(ring)
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2; box(g,0.22,0.5,0.15,'#22242c',Math.sin(a)*1.95,22.3+Math.cos(a)*1.95,-9.3)}
  const handH=box(g,0.32,1.6,0.18,'#22242c',0,22.9,-9.28)
  const handM=box(g,0.24,2.25,0.18,'#e8392c',0,23.25,-9.24)
  const bell=new T.Mesh(new T.SphereGeometry(1.05,16,12),mat('#c9a24a')); bell.scale.y=1.15; bell.position.set(0,26.9,-9.8); g.add(bell)
  // pos satpam kanan
  box(g,6.4,6.2,5.2,'#31556e',14.8,3.1,-5.4)
  box(g,7.2,0.6,6.0,'#f2c14e',14.8,6.5,-5.4)
  box(g,4.6,2.8,0.25,'#dff2ff',14.8,3.9,-2.75)
  box(g,0.28,2.8,0.28,'#31556e',14.8,3.9,-2.7)
  box(g,1.9,3.4,0.25,'#1f3a5f',12.6,1.7,-2.75)
  const ps=sign('POS SATPAM',6.6,1.5,'#1f3a5f','#ffe9a8',150); ps.position.set(14.8,7.6,-3.4); g.add(ps)
  const posLamp=new T.Mesh(new T.SphereGeometry(0.55,14,10),new T.MeshBasicMaterial({color:'#ffe9a8'})); posLamp.position.set(17.6,5.9,-2.7); g.add(posLamp)
  // lampu jalan + lampu merah
  const bulbs=[]
  for(const lx of[-19,-8.8,7,19]){
    box(g,0.32,10.5,0.32,'#3c4656',lx,5.25,-0.4); box(g,2.4,0.28,0.28,'#3c4656',lx+(lx<0?1:-1),10.4,-0.4)
    const bulb=new T.Mesh(new T.SphereGeometry(0.55,14,10),new T.MeshBasicMaterial({color:'#fff3cf'})); bulb.position.set(lx+(lx<0?2.1:-2.1),10.1,-0.4); g.add(bulb); bulbs.push(bulb)}
  const traffic=new T.Group(); traffic.position.set(10.5,0,1.2); g.add(traffic)
  box(traffic,0.4,11,0.4,'#3c4656',0,5.5,0)
  box(traffic,2.0,5.6,1.1,'#22242c',0,12.6,0)
  const tLights={}
  for(const [id,dy,col] of [['red',14.4,'#e8392c'],['yellow',12.6,'#f2c14e'],['green',10.8,'#57d977']]){
    const l=new T.Mesh(new T.CylinderGeometry(0.68,0.68,0.4,18),new T.MeshBasicMaterial({color:col}))
    l.rotation.x=Math.PI/2; l.position.set(0,dy,0.65); traffic.add(l); tLights[id]=l}
  for(const px of[-11,11,-23,23]){box(g,0.55,4.4,0.55,'#7a5230',px,2.2,-1.4);
    const leaf=new T.Mesh(new T.SphereGeometry(2.4,14,10),mat('#3e9e4f')); leaf.position.set(px,6.4,-1.4); g.add(leaf);
    const leaf2=new T.Mesh(new T.SphereGeometry(1.6,14,10),mat('#57c96a')); leaf2.position.set(px+1.2,7.5,-1.4); g.add(leaf2)}
  for(let i=0;i<9;i++) box(g,0.22,3.4,0.22,'#6d7488',-22+i*1.5,1.7,3.4)
  box(g,13,0.3,0.3,'#6d7488',-16,3.3,3.4); box(g,13,0.3,0.3,'#6d7488',-16,1.6,3.4)
  box(g,6.2,0.4,2.2,'#a8763e',-6.5,1.9,-1.8)
  const back=box(g,6.2,2.4,0.35,'#a8763e',-6.5,3.4,-2.8); back.rotation.x=-0.22
  for(const dx of[-2.6,2.6]) box(g,0.4,1.9,1.9,'#8a6a42',-6.5+dx,0.95,-1.8)
  const sun=new T.Mesh(new T.SphereGeometry(2.7,20,14),new T.MeshBasicMaterial({color:'#ffd94a'})); sun.position.set(18,28,-17); g.add(sun)
  const sunGlow=new T.Mesh(new T.SphereGeometry(5.2,18,12),new T.MeshBasicMaterial({color:'#ffe98a',transparent:true,opacity:0.25})); sunGlow.position.copy(sun.position); g.add(sunGlow)
  const clouds=[]
  for(let i=0;i<6;i++){const cl=new T.Group();
    for(const [dx,dy,r] of [[0,0,2.1],[2.2,0.4,1.45],[-2.2,0.3,1.35]]){
      const s=new T.Mesh(new T.SphereGeometry(r,14,10),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.95}))
      s.position.set(dx,dy,0); s.scale.y=0.5; cl.add(s)}
    cl.position.set(-21+i*8.4,26+((i*37)%50)/10,-16); g.add(cl); clouds.push(cl)}
  g.userData={carried:true,bulbs,handH,handM,bell,clouds,sun,tLights,warungGlow}
  texturize(g); return g
}


// ---------- GELOMBANG SUARA tertunda ----------
function gelombang(col='#3d8bfd'){
  const g=new T.Group(); const rings=[]
  for(let i=0;i<3;i++){
    const r=new T.Mesh(new T.TorusGeometry(1.1+i*1.05,0.22,10,28,Math.PI*1.25),
      new T.MeshBasicMaterial({color:col,transparent:true,opacity:0.95-i*0.22}))
    r.rotation.z=-Math.PI*0.62; r.userData.ph=i/3; g.add(r); rings.push(r)}
  const dot=new T.Mesh(new T.SphereGeometry(0.55,14,10),new T.MeshBasicMaterial({color:col})); g.add(dot)
  g.userData={carried:true,rings}; texturize(g); return g
}
// ---------- PETIR + awan gelap ----------
function petirSet(){
  const g=new T.Group()
  for(let i=0;i<5;i++){const c=new T.Mesh(new T.SphereGeometry(2.6-((i*13)%10)/10,16,12),mat(i%2?'#4a5468':'#5a6478',0.7))
    c.scale.y=0.55; c.position.set(-5.5+i*2.8,5.6+((i*7)%10)/8,0); g.add(c)}
  const bolt=new T.Group(); g.add(bolt)
  const seg=[[0,4.4,0.5],[-0.9,2.2,-0.55],[0.35,1.1,0.45],[-0.75,-1.2,-0.5],[0.2,-2.6,0.35]]
  for(const [x,y,rz] of seg){const b=box(bolt,0.95,2.7,0.5,'#ffd94a',x,y,0.6); b.rotation.z=rz
    const glow=box(bolt,1.5,2.7,0.3,'#ffe98a',x,y,0.35); glow.rotation.z=rz; glow.material=new T.MeshBasicMaterial({color:'#ffe98a',transparent:true,opacity:0.4})}
  g.userData={carried:true,bolt}; texturize(g); return g
}
// ---------- GEROBAK penjual keliling ----------
function gerobak(){
  const g=new T.Group()
  box(g,6.4,3.4,3.6,'#a8763e',0,2.9,0)
  box(g,6.8,0.4,4.0,'#7a5230',0,4.8,0)
  box(g,5.6,2.2,0.25,'#dff2ff',0,3.3,1.85)
  for(let i=0;i<5;i++){const jar=new T.Mesh(new T.CylinderGeometry(0.52,0.52,1.15,12),mat(['#f2c14e','#ef5da8','#57d977','#3d8bfd','#e8392c'][i])); jar.position.set(-2.2+i*1.1,5.6,0.6); g.add(jar)}
  const bowl=new T.Mesh(new T.CylinderGeometry(1.25,0.8,0.85,18),mat('#cfd6dd',0.3)); bowl.position.set(2.1,5.45,-0.9); g.add(bowl)
  const stick=box(g,0.22,2.2,0.22,'#7a5230',3.0,6.2,-0.9); stick.rotation.z=-0.7
  const umb=new T.Mesh(new T.ConeGeometry(4.6,1.9,10),mat('#e8392c',0.6)); umb.position.y=9.0; g.add(umb)
  const umb2=new T.Mesh(new T.ConeGeometry(4.65,0.7,10),mat('#ffffff',0.6)); umb2.position.y=8.35; g.add(umb2)
  box(g,0.3,4.4,0.3,'#5a4630',0,6.9,0)
  const wheels=[]
  for(const dx of[-2.2,2.2]){const w=new T.Mesh(new T.CylinderGeometry(1.15,1.15,0.45,18),mat('#1c1e26')); w.rotation.x=Math.PI/2; w.position.set(dx,1.15,1.95); g.add(w); wheels.push(w)
    const hub=new T.Mesh(new T.CylinderGeometry(0.45,0.45,0.5,12),mat('#cfd6dd')); hub.rotation.x=Math.PI/2; hub.position.set(dx,1.15,1.95); g.add(hub); wheels.push(hub)}
  box(g,3.4,0.3,0.3,'#7a5230',-4.6,2.4,1.2); box(g,3.4,0.3,0.3,'#7a5230',-4.6,2.4,-1.2)
  const gs=sign('BAKSO KELILING',5.6,1.25,'#b03a2e','#ffe9a8',150); gs.position.set(0,1.7,1.95); g.add(gs)
  g.userData={carried:true,wheels,stick}; texturize(g); return g
}
// ---------- MEGAFON ----------
function megafon(){
  const g=new T.Group()
  const cone=new T.Mesh(new T.ConeGeometry(1.7,3.4,20,1,true),mat('#e8392c',0.45)); cone.rotation.z=Math.PI/2; g.add(cone)
  const rim=new T.Mesh(new T.TorusGeometry(1.7,0.2,10,24),mat('#ffffff',0.4)); rim.rotation.y=Math.PI/2; rim.position.x=1.7; g.add(rim)
  box(g,0.5,1.5,0.5,'#31556e',-1.5,-0.9,0)
  const mouth=new T.Mesh(new T.CylinderGeometry(0.55,0.7,1.0,14),mat('#31556e')); mouth.rotation.z=Math.PI/2; mouth.position.x=-2.0; g.add(mouth)
  g.userData={carried:true}; texturize(g); return g
}
// ---------- KULIT PISANG ----------
function kulitPisang(){
  const g=new T.Group()
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2
    const p=box(g,0.55,0.22,2.1,'#f2d94a',Math.cos(a)*0.95,0.35,Math.sin(a)*0.95); p.rotation.y=-a; p.rotation.x=0.45}
  const core=new T.Mesh(new T.SphereGeometry(0.6,12,10),mat('#e8c93c')); core.scale.y=0.6; core.position.y=0.3; g.add(core)
  g.userData={carried:true}; texturize(g); return g
}
// ---------- JAM 10 DETIK ----------
function jamSepuluh(){
  const g=new T.Group()
  const face=new T.Mesh(new T.CylinderGeometry(2.5,2.5,0.45,28),mat('#ffffff',0.35)); face.rotation.x=Math.PI/2; g.add(face)
  const ring=new T.Mesh(new T.TorusGeometry(2.55,0.3,10,32),mat('#e8392c',0.4)); ring.position.z=0.15; g.add(ring)
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2; box(g,0.24,0.55,0.18,i%3?'#22242c':'#e8392c',Math.sin(a)*1.9,Math.cos(a)*1.9,0.3)}
  const hand=box(g,0.3,2.0,0.2,'#e8392c',0,0.85,0.35)
  const hand2=box(g,0.36,1.4,0.2,'#22242c',0.55,0.45,0.35); hand2.rotation.z=-0.9
  const pivot=new T.Group(); pivot.position.z=0.35; g.add(pivot); pivot.add(hand); hand.position.set(0,0.85,0)
  g.userData={carried:true,pivot}; texturize(g); return g
}
// ---------- SOSOK SUARA kemarin (siluet bisikan) ----------
function sosokSuara(){
  const g=new T.Group(); const col='#22304a'
  const body=box(g,3.4,5.6,2.0,col,0,3.4,0); body.material=new T.MeshBasicMaterial({color:col,transparent:true,opacity:0.88})
  const head=box(g,3.0,3.0,2.6,col,0,7.9,0); head.material=new T.MeshBasicMaterial({color:col,transparent:true,opacity:0.88})
  box(g,3.3,1.1,2.9,'#16223a',0,9.7,0)
  for(const dx of[-0.75,0.75]){const eye=new T.Mesh(new T.SphereGeometry(0.34,12,10),new T.MeshBasicMaterial({color:'#7fe0d4'})); eye.position.set(dx,8.25,1.35); g.add(eye)}
  const mouth=box(g,1.1,0.28,0.2,'#7fe0d4',0,7.15,1.35); mouth.material=new T.MeshBasicMaterial({color:'#7fe0d4'})
  for(const dx of[-2.15,2.15]){const arm=box(g,1.05,4.6,1.4,col,dx,3.9,0); arm.rotation.z=dx<0?0.16:-0.16; arm.material=new T.MeshBasicMaterial({color:col,transparent:true,opacity:0.88})}
  for(const dx of[-0.95,0.95]) box(g,1.25,2.4,1.6,col,dx,0.9,0)
  const halo=new T.Mesh(new T.SphereGeometry(5.6,18,12),new T.MeshBasicMaterial({color:'#3d8bfd',transparent:true,opacity:0.14})); halo.position.y=5.2; g.add(halo)
  g.userData={carried:true,halo}; texturize(g); return g
}

export default {
  async create({THREE,scene,render}){
    setThree(THREE); await loadFonts()
    await loadModels(['rumah_kampung','house_suburban','pagar_kebun','mailbox','flower_planter'])
    const w=world({kind:'suburb',theme:'day',seed:3737,clearStage:{x:0,z:0,rx:38,rz:30}})
    scene.add(w.root); w.root.visible=false; scene.fog=w.fog
    const S={mood:w.mood,mouth:await loadMouth(),world:w}
    const L=life(w,{people:0,cars:0,seed:373,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
    const C=(o)=>{const c=Classic(o); scene.add(c.root); return c}
    S.mamad=C({name:'mamad',skin:'#c98d5f',top:{kind:'hoodie',color:'#f06423'},pants:{kind:'jeans',color:'#2b3a55',shoes:'#f2f2f2',sole:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:0.95,seed:11})
    S.tini=C({name:'bu-tini',skin:'#d3ab88',top:{kind:'pedagang',color:'#3e9e4f'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'bob',color:'#2a1c14'},scale:0.92,seed:61})
    S.sinta=C({name:'sinta',skin:'#d3ab88',top:{kind:'tee',color:'#ef5da8'},pants:{kind:'skirt',color:'#7b2d8b',shoes:'#ffffff',sole:'#e8392c'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.95,seed:23})
    S.ibu=C({name:'ibu',skin:'#d3ab88',top:{kind:'pedagang',color:'#31556e'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'none'},scale:0.92,seed:91})
    S.ibu.wear('hijab','#7b8ba0')
    S.budi=C({name:'budi',skin:'#c98d5f',top:{kind:'tee',color:'#3d8bfd'},pants:{kind:'jeans',color:'#3a3f4a',shoes:'#ffffff'},hair:{style:'messy',color:'#1d1a1c'},scale:0.94,seed:37})
    S.satpam=C({name:'pak-satpam',skin:'#b98b68',top:{kind:'ojek',color:'#1f3a5f'},pants:{kind:'jeans',color:'#22242c',shoes:'#14161c',sole:'#ffffff'},hair:{style:'none'},scale:1.0,seed:47})
    S.satpam.wear('cap','#1f3a5f')
    S.all=[S.mamad,S.tini,S.sinta,S.ibu,S.budi,S.satpam,...L.people]
    S.kota=kotaSet(); scene.add(S.kota)
    S.angkot=angkot(); scene.add(S.angkot)
    S.motor=motor(); scene.add(S.motor)
    S.kucing=kucing(); scene.add(S.kucing)
    S.toples=toplesKerupuk(); scene.add(S.toples)
    S.wave1=gelombang('#3d8bfd'); scene.add(S.wave1)
    S.wave2=gelombang('#f28c28'); scene.add(S.wave2)
    S.wave3=gelombang('#ef5da8'); scene.add(S.wave3)
    S.petir=petirSet(); scene.add(S.petir)
    S.gerobak=gerobak(); scene.add(S.gerobak)
    S.megafon=megafon(); scene.add(S.megafon)
    S.pisang=kulitPisang(); scene.add(S.pisang)
    S.jam10=jamSepuluh(); scene.add(S.jam10)
    S.sosok=sosokSuara(); scene.add(S.sosok)
    const key=new THREE.DirectionalLight(0xfff0d0,0.95); key.position.set(-14,24,14); scene.add(key)
    const fill=new THREE.DirectionalLight(0xffd9a0,0.5); fill.position.set(14,10,14); scene.add(fill)
    const rim=new THREE.DirectionalLight(0x8fb8e8,0.5); rim.position.set(0,18,-16); scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xcfe4ff,0x6a7a5a,0.65))
    const mkSign=(txt,bg,fg,w=9.6)=>{const s=sign(txt,w,2.0,bg,fg,165); s.userData.carried=true; scene.add(s); return s}
    S.signTelat=mkSign('SUARA TELAT 10 DETIK!','#e8392c','#ffffff',12.5)
    S.signKlakson=mkSign('KLAKSONNYA TELAT!','#f28c28','#ffffff',11.5)
    S.signKosong=mkSign('JALANNYA KOSONG...','#31556e','#ffe9a8',11)
    S.signLelucon=mkSign('LELUCON TERLUCU','#ef5da8','#ffffff',10.5)
    S.signTawa=mkSign('TAWANYA TELAT!','#2e7d4f','#ffffff',10.5)
    S.signTopik=mkSign('TOPIK BARU...','#31556e','#bfe8ff',9.5)
    S.signKilat=mkSign('KILAT TANPA SUARA','#4a5468','#ffd94a',11.5)
    S.signGuntur=mkSign('GUNTURNYA DATANG!','#4a5468','#ffffff',11.5)
    S.signJerit=mkSign('JERITANNYA NYUSUL!','#ef5da8','#ffffff',11.5)
    S.signKaget=mkSign('KAGET 2 KALI!','#e8392c','#ffe9a8',10)
    S.signAwas=mkSign('AWAS!!!','#e8392c','#ffffff',8.5)
    S.signMakasih=mkSign('MAKASIH... KE SIAPA?','#31556e','#ffe9a8',12)
    S.signGang=mkSign('BUNYINYA DI GANG SEBELAH','#b03a2e','#ffffff',13)
    S.signMana=mkSign('PENJUALNYA MANA?','#2e7d4f','#ffffff',11)
    S.signDentang=mkSign('DENTANG JAM LALU!','#7a5230','#ffe9a8',11.5)
    S.signPeluit=mkSign('PELUITNYA TELAT!','#1f3a5f','#ffe9a8',11)
    S.signIsyarat=mkSign('BAHASA ISYARAT DADAKAN','#0e7c86','#ffffff',12.5)
    S.signSunyi=mkSign('SUNYI... TAPI RAME','#31556e','#bfe8ff',11)
    S.signKemarin=mkSign('SUARA DARI KEMARIN SORE','#22304a','#7fe0d4',13)
    S.signBisik=mkSign('BELUM GUE UCAPKAN...','#22304a','#7fe0d4',12)
    S.props=[S.kota,S.angkot,S.motor,S.kucing,S.toples,S.wave1,S.wave2,S.wave3,S.petir,S.gerobak,S.megafon,S.pisang,S.jam10,S.sosok,
      S.signTelat,S.signKlakson,S.signKosong,S.signLelucon,S.signTawa,S.signTopik,S.signKilat,S.signGuntur,S.signJerit,S.signKaget,S.signAwas,S.signMakasih,S.signGang,S.signMana,S.signDentang,S.signPeluit,S.signIsyarat,S.signSunyi,S.signKemarin,S.signBisik]
    if(render?.vivid||renderPreset().vivid) S.vividFx=vividize(scene,{world:w,cast:S.all.map(c=>c.root),night:false})
    return S
  },
  update(env){
    const {state:S,globalT:t,index:k,p:bp=0}=env
    const d=direct(env,S.all); const {show,cam}=d
    if(S.vividFx) updateVivid(S.vividFx,t,S.all.map(c=>c.root))
    for(const [pi,p] of S.props.entries()){p.visible=false;p.position.set(300+pi*90,-80,300);p.rotation.set(0,0,0);p.scale.setScalar(1)}
    const F=(n,f)=>f[Math.min(n,f.length-1)]
    const put=(p,x,y,z,ry=0,s=1)=>{p.visible=true;p.position.set(x,y,z);p.rotation.y=D(ry);p.scale.setScalar(s)}
    const sway=(ph,amp=1)=>Math.sin(t*2.1+ph)*amp
    const breathe=(c,ph=0)=>{c.root.position.y+=0.035+Math.sin(t*1.9+ph)*0.035}
    const up=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[118+a,22],armR:[118-a,22],head:[-16+sway(1,2),ry,sway(2,2)],torso:[-3,sway(3,2),0]});breathe(c,ry)}
    const lookUp=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[30+a,16],armR:[30-a,16],head:[-20+sway(1,2),ry,sway(2,2)],torso:[-4,sway(3,2),0]});breathe(c,ry)}
    const sad=(c,ry)=>{const a=sway(ry,3);c.pose({armL:[8+a,10],armR:[8-a,10],head:[17+sway(1,2),ry,sway(2,2)],torso:[7,0,0]});breathe(c,ry)}
    const shy=(c,ry)=>{const a=sway(ry,3);c.pose({armL:[52+a,30],armR:[52-a,30],head:[13+sway(1,2),ry,sway(2,3)],torso:[5,0,sway(3,2)]});breathe(c,ry)}
    const point=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[14+a,8],armR:[112+sway(1,5),-4],head:[-13+sway(2,2),ry,0],torso:[3,sway(3,3),0]});breathe(c,ry)}
    const shrug=(c,ry)=>{const a=sway(ry,5);c.pose({armL:[62+a,42],armR:[62-a,42],head:[4,ry,sway(1,4)],torso:[2,0,sway(2,2)]});breathe(c,ry)}
    const gest=(c,ry)=>{const a=sway(ry,6);c.pose({armL:[48+a,26],armR:[48-a,26],head:[-4+sway(1,3),ry,sway(2,3)],torso:[2,sway(3,3),0]});breathe(c,ry)}
    const clap=(c,ry)=>{const a=Math.sin(t*9+ry)*16;c.pose({armL:[86+a,20],armR:[86-a,20],head:[-8+sway(1,2),ry,0],torso:[2,0,0]});breathe(c,ry)}
    const ears=(c,ry)=>{c.pose({armL:[142,52],armR:[142,52],head:[8,ry,sway(1,3)],torso:[6,0,0]});breathe(c,ry)}
    const acts=[['suara','telat'],['Angkot','klaksonnya'],['menoleh','kosong'],['warung','lelucon'],['diam','tertawa'],['ganti','topik'],['Kilat','tanpa'],['guntur','mengagetkan'],['menjerit','menyusul'],['kaget','petir'],['terpeleset','trotoar'],['teriak','awas'],['Suaranya','tersenyum'],['makasih','kosong'],['Penjual','memukul'],['Bunyinya','tertinggal'],['Warga','mencari'],['berdentang','lewat'],['meniup','peluit'],['bicara','isyarat'],['pulang','sunyi'],['Malamnya','kemarin'],['membisikkan','belum']]
    const n=d.cut(acts[k][0],acts[k][1])
    d.actionAt(acts[k][0],'a1x',()=>{}); d.actionAt(acts[k][1],'a2x',()=>{})
    const K=S.kota.userData
    K.clouds.forEach((cl,i)=>{cl.position.x=-21+i*8.4+Math.sin(t*0.25+i*1.7)*1.3})
    K.handM.rotation.z=-t*0.9; K.handH.rotation.z=-t*0.14
    K.bell.rotation.z=(k===17)?Math.sin(t*7)*0.3:Math.sin(t*1.5)*0.05
    K.tLights.green.material.color.set('#57d977')
    K.warungGlow.material.opacity=0.14+Math.sin(t*4)*0.04
    S.kucing.userData.tail.rotation.z=0.7+Math.sin(t*4.2)*0.22
    for(const wv of [S.wave1,S.wave2,S.wave3]) wv.userData.rings.forEach((r,i)=>{const u=(t*0.55+r.userData.ph)%1;r.scale.setScalar(0.75+u*0.55);r.material.opacity=(0.95-i*0.2)*(1-u*0.55)})
    S.petir.userData.bolt.visible=true; S.petir.userData.bolt.scale.setScalar(1+Math.max(0,Math.sin(t*9))*0.12)
    S.jam10.userData.pivot.rotation.z=-t*1.15
    S.gerobak.userData.stick.rotation.z=-0.7+Math.max(0,Math.sin(t*6.5))*0.75
    S.sosok.userData.halo.material.opacity=0.11+Math.sin(t*3.2)*0.05
    put(S.kota,0,0,0)
    const wide=(side=1)=>cam([side*(4.2-bp*1.0),7.4-bp*0.5,21.5-bp*1.6],[side*bp*0.5,5.6,-1.5],62)
    const mid=(side=1)=>cam([side*(5.8-bp*1.2),6.2-bp*0.4,16.5-bp*1.4],[0.2,5.2,-0.6],58)
    const sky=(side=1)=>cam([side*(3.5-bp*0.8),6.6,23-bp*1.6],[0,9.2,-2],64)

    if(k===0){put(S.signTelat,0.9,14.2,-5); put(S.jam10,6.0,11.4,-3,0,0.9); put(S.wave1,-7.6,8.6,1.5,0,1.15)
      show(S.mamad,-2.2,0,5.2,14,F(n,['oh','shock','determined'])); gest(S.mamad,12)
      show(S.sinta,2.8,0,3.4,-14,F(n,['oh','shock','oh'])); ears(S.sinta,-12)
      put(S.kucing,-8.6,0,3.8,10,0.95)
      mid(-1)
    }else if(k===1){put(S.signKlakson,-1,16.0,-5)
      put(S.angkot,-7.0+bp*1.6,0,8.8,0,0.75); S.angkot.userData.wheels.forEach(w=>w.rotation.z=-t*4)
      put(S.wave2,6.6,7.2,4.5,180,1.05)
      show(S.mamad,-2.2,0,4.6,24,F(n,['oh','shock','oh'])); point(S.mamad,34)
      show(S.budi,4.0,0,2.8,-16,F(n,['oh','shock','oh'])); ears(S.budi,-14)
      cam([0,7.4,23-bp*1.6],[0,5.8,-1],62)
    }else if(k===2){put(S.signKosong,-1,16.0,-5)
      show(S.mamad,-3.2,0,5.2,-28,F(n,['oh','shock','sad'])); shrug(S.mamad,-24)
      put(S.kucing,4.8,0,4.6,-14,0.95)
      show(S.sinta,8.6,0,2.6,-16,F(n,['oh','sad','oh'])); shrug(S.sinta,-14)
      wide(-1)
    }else if(k===3){put(S.signLelucon,-4.5,15.6,-5); put(S.toples,-9.6,0,1.4,0,0.95)
      show(S.mamad,-3.4,0,5.0,18,F(n,['smile','happy','smile'])); gest(S.mamad,16)
      show(S.tini,0.8,0,3.2,-16,F(n,['oh','smile','oh'])); gest(S.tini,-14)
      show(S.sinta,5.6,0,2.4,-16,F(n,['smile','oh','smile'])); gest(S.sinta,-14)
      cam([-4.5+bp*1.4,6.8,20.5-bp*1.8],[-3,6.2,0],60)
    }else if(k===4){put(S.signTawa,-1,16.0,-5); put(S.wave3,5.6,8.8,1.0,0,1.1)
      show(S.tini,0.4,0,4.2,10,F(n,['oh','oh','happy']))
      if(n>=1){S.tini.pose({armL:[96+sway(1,5),34],armR:[96-sway(1,5),34],head:[-14,10,sway(2,3)],torso:[-3,0,0]});breathe(S.tini,1)}else shy(S.tini,10)
      show(S.mamad,-5.2,0,5.7,18,F(n,['oh','smirk','oh'])); gest(S.mamad,16)
      show(S.sinta,5.8,0,2.8,-16,F(n,['oh','shock','happy'])); gest(S.sinta,-14)
      cam([-1+bp*0.8,7.2,22.5-bp*1.6],[0,5.8,-1],62)
    }else if(k===5){put(S.signTopik,3.8,15.8,-5); put(S.toples,-9.6,0,1.4,0,0.95)
      show(S.mamad,-3.8,0,5.0,16,F(n,['oh','determined','oh'])); point(S.mamad,26)
      show(S.tini,1.6,0,3.4,-14,F(n,['happy','happy','smile']))
      S.tini.pose({armL:[96+sway(1,5),34],armR:[96-sway(1,5),34],head:[-14,-12,sway(2,3)],torso:[-3,0,0]});breathe(S.tini,1)
      show(S.budi,6.6,0,2.4,-16,F(n,['oh','shock','oh'])); shrug(S.budi,-14)
      wide(-1)
    }else if(k===6){put(S.signKilat,-2.4,16.8,-5); put(S.petir,4.5,15.5,-4,0,1.15)
      show(S.mamad,-4.2,0,5.2,16,F(n,['oh','shock','scared'])); lookUp(S.mamad,14)
      show(S.sinta,1.6,0,3.6,-12,F(n,['oh','shock','scared'])); lookUp(S.sinta,-10)
      show(S.satpam,6.8,0,2.4,-16,F(n,['oh','shock','oh'])); lookUp(S.satpam,-14)
      sky(-1)
    }else if(k===7){put(S.signGuntur,-1,17.4,-5); put(S.petir,5.5,16.5,-5,0,0.95); put(S.wave1,-6.8,10.5,0,0,1.5)
      show(S.mamad,-3.8,0,5.2,14,F(n,['oh','shock','scared'])); up(S.mamad,12)
      show(S.sinta,1.2,0,3.8,-12,F(n,['oh','shock','scared'])); ears(S.sinta,-10)
      show(S.budi,6.4,0,2.6,-16,F(n,['oh','shock','scared'])); up(S.budi,-14)
      sky(1)
    }else if(k===8){put(S.signJerit,0,13.8,-5); put(S.wave3,5.8,8.6,0.5,0,1.1)
      show(S.sinta,0.2,0,4.6,8,F(n,['shock','scared','shock'])); ears(S.sinta,6)
      show(S.mamad,-6.0,0,5.2,18,F(n,['oh','shock','oh'])); gest(S.mamad,16)
      show(S.ibu,5.8,0,2.8,-16,F(n,['oh','shock','oh'])); gest(S.ibu,-14)
      cam([-1+bp*0.8,7.2,23-bp*1.6],[0,5.8,-1],62)
    }else if(k===9){put(S.signKaget,-1,15.0,-5); put(S.petir,6.4,14.2,-4,0,0.8)
      show(S.sinta,0.6,0,4.6,10,F(n,['shock','scared','shock'])); up(S.sinta,8)
      show(S.mamad,-5.0,0,5.2,18,F(n,['oh','smirk','oh'])); gest(S.mamad,16)
      put(S.kucing,4.8,0,4.4,-30,0.95)
      cam([-1+bp*0.8,7.2,22.5-bp*1.6],[0,5.8,-1],62)
    }else if(k===10){put(S.toples,-10.4,0,1.2,0,0.9); put(S.pisang,2.4,0,6.4,20,1.15)
      show(S.budi,2.6,0,4.2,-8,F(n,['oh','shock','scared']))
      S.budi.pose({armL:[128,40],armR:[96,30],legR:[42,0],head:[-12,-8,sway(1,4)],torso:[-7,0,7]});breathe(S.budi,2)
      show(S.mamad,-2.6,0,5.4,18,F(n,['oh','shock','oh'])); point(S.mamad,28)
      show(S.tini,-7.8,0,5.5,20,F(n,['oh','shock','oh'])); gest(S.tini,18)
      cam([-3.5+bp*1.4,6.6,20.5-bp*1.8],[-1,6.0,0],60)
    }else if(k===11){put(S.signAwas,-4.0,15.8,-5); put(S.pisang,5.2,0,6.2,20,1.1)
      show(S.mamad,-4.6,0,5.2,22,F(n,['determined','shock','determined']))
      S.mamad.pose({armL:[58+sway(1,4),26],armR:[118,8],head:[-8,24,0],torso:[4,10,0]});breathe(S.mamad,1)
      put(S.megafon,-0.9,8.3,5.6,0,0.8)
      show(S.budi,3.8,0,4.0,-18,F(n,['scared','shock','oh'])); up(S.budi,-16)
      wide(-1)
    }else if(k===12){put(S.wave1,2.2,8.4,3.2,0,1.0)
      show(S.budi,4.2,0,4.2,-14,F(n,['oh','smile','happy'])); gest(S.budi,-12)
      show(S.mamad,-3.2,0,5.2,16,F(n,['oh','smirk','smile'])); gest(S.mamad,14)
      put(S.kucing,-8.2,0,3.8,10,0.95)
      wide(-1)
    }else if(k===13){put(S.signMakasih,-1,16.0,-5)
      show(S.budi,2.2,0,4.4,-30,F(n,['smile','happy','smile']))
      S.budi.pose({armL:[52+sway(1,4),28],armR:[52-sway(1,4),28],head:[18,-30,0],torso:[16,0,0]});breathe(S.budi,2)
      show(S.mamad,-4.4,0,5.2,16,F(n,['oh','smirk','oh'])); shrug(S.mamad,14)
      put(S.kucing,8.2,0,4.2,-16,0.95)
      wide(-1)
    }else if(k===14){
      put(S.gerobak,-0.5+bp*1.6,0,2.2,0,0.92); S.gerobak.userData.wheels.forEach(w=>w.rotation.z=-t*3.2)
      show(S.budi,-5.2+bp*1.2,0,5.5,20,F(n,['determined','oh','determined'])); gest(S.budi,18)
      show(S.mamad,4.4,0,4.8,-18,F(n,['oh','smile','oh'])); gest(S.mamad,-16)
      cam([1.0-bp*0.8,7.0,24.5-bp*1.6],[-0.5,5.8,0],64)
    }else if(k===15){put(S.signGang,-1,16.4,-5); put(S.wave2,-8.2,8.8,1.0,0,1.3)
      put(S.gerobak,7.8,0,1.6,0,0.72)
      show(S.mamad,-2.8,0,5.2,-20,F(n,['oh','shock','oh'])); point(S.mamad,-30)
      show(S.ibu,2.6,0,3.4,-14,F(n,['oh','shock','oh'])); ears(S.ibu,-12)
      wide(1)
    }else if(k===16){put(S.signMana,-1,16.0,-5)
      show(S.ibu,-3.8,0,4.4,16,F(n,['oh','shock','oh'])); gest(S.ibu,14)
      show(S.sinta,2.4,0,3.8,-10,F(n,['oh','shock','oh'])); gest(S.sinta,-8)
      show(S.tini,7.4,0,3.0,-16,F(n,['oh','shock','oh'])); gest(S.tini,-14)
      show(S.mamad,-9.0,0,5.9,20,F(n,['oh','smirk','oh'])); gest(S.mamad,18)
      cam([0,7.4,24.5-bp*1.6],[0,5.8,-1],62)
    }else if(k===17){put(S.signDentang,-1,17.6,-5); put(S.jam10,7.2,11.8,-3,0,0.85); put(S.wave1,-7.8,11.0,0,0,1.35)
      show(S.mamad,-4.4,0,5.2,14,F(n,['oh','shock','oh'])); lookUp(S.mamad,12)
      show(S.sinta,0.8,0,3.8,-12,F(n,['oh','shock','oh'])); lookUp(S.sinta,-10)
      show(S.satpam,6.0,0,2.6,-16,F(n,['oh','smile','oh'])); lookUp(S.satpam,-14)
      sky(-1)
    }else if(k===18){put(S.signPeluit,-1,16.0,-5); put(S.wave2,6.8,8.8,0.5,0,1.2)
      put(S.motor,-6.9+bp*1.4,0,6.4,0,0.76); S.motor.userData.wheels.forEach(w=>w.rotation.z=-t*4.5)
      show(S.satpam,2.0,0,4.2,-20,F(n,['determined','oh','determined']))
      S.satpam.pose({armL:[86,18],armR:[86,18],head:[-4,-20,0],torso:[3,-8,0]});breathe(S.satpam,1)
      show(S.mamad,-3.4,0,5.2,18,F(n,['oh','shock','oh'])); point(S.mamad,28)
      cam([0,7.4,23-bp*1.6],[0,5.8,-1],62)
    }else if(k===19){put(S.signIsyarat,-1,16.2,-5)
      show(S.mamad,-5.8,0,5.0,16,F(n,['oh','smile','determined'])); clap(S.mamad,14)
      show(S.sinta,-0.4,0,4.0,-8,F(n,['smile','oh','happy'])); gest(S.sinta,-6)
      show(S.ibu,4.8,0,3.2,-14,F(n,['smile','oh','happy'])); clap(S.ibu,-12)
      show(S.satpam,9.4,0,2.2,-16,F(n,['oh','smile','oh'])); gest(S.satpam,-14)
      cam([0,7.4,24.5-bp*1.6],[0,5.8,-1],62)
    }else if(k===20){put(S.signSunyi,-1,16.0,-5); put(S.wave1,-8.0,9.4,0.5,0,1.2); put(S.wave3,7.6,10.6,0,180,1.05)
      show(S.mamad,-4.6+bp*3.0,0,5.4,42,F(n,['oh','sad','oh'])); S.mamad.walk(t*6.4,30); breathe(S.mamad,3)
      put(S.kucing,3.6,0,4.0,-14,0.95)
      show(S.sinta,7.6,0,2.8,-16,F(n,['sad','oh','smile'])); shy(S.sinta,-14)
      cam([-4+bp*1.6,6.6,20.5-bp*1.8],[-0.5,5.8,0],60)
    }else if(k===21){put(S.signKemarin,-1,15.6,-5); put(S.sosok,3.9,0,1.2,-14,0.98); put(S.wave1,0.6,9.2,3.4,180,1.15)
      show(S.mamad,-3.9,0,5.4,20,F(n,['oh','shock','scared'])); shy(S.mamad,18)
      put(S.kucing,-9.0,0,3.8,10,0.95)
      cam([-3.5+bp*1.4,7.0,21.5-bp*1.8],[0,6.6,0],62)
    }else{put(S.signBisik,-0.6,14.4,-5); put(S.sosok,3.7,0,1.6,-16,1.02); put(S.wave1,0.1,9.4,3.6,180,1.1)
      show(S.mamad,-3.2,0,5.4,18,F(n,['oh','shock','scared'])); ears(S.mamad,16)
      cam([-2.2+bp*0.9,6.6,19.5-bp*1.6],[0.2,6.2,0],60)
    }
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(((t+i*1.31)%3.7)<0.12)})
    S.mood('day',[0,0,-2])
    S.tone='warm'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'warm',amount:0.35}); captions(env)},
}
