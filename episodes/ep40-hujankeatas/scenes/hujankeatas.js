// Episode 40 "Hujan di Kotaku Jatuh ke Atas!" Bagian 1 — hujan naik, genangan
// melayang jadi danau langit, diketuk dari atas oleh suara Mamad sendiri.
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

// ---------- HUJAN NAIK: tetes memanjang naik dari jalan ke langit ----------
function hujanNaik(){
  const g=new T.Group(); const drops=[]
  for(let i=0;i<110;i++){
    const d=new T.Mesh(new T.CylinderGeometry(0.07,0.16,1.15,6),
      new T.MeshBasicMaterial({color:i%3?'#7fc4f0':'#bfe8ff',transparent:true,opacity:0.9}))
    d.userData={x:-20+((i*37)%400)/10,z:-4+((i*53)%130)/10,ph:((i*29)%100)/100,sp:2.6+((i*17)%40)/28}
    g.add(d); drops.push(d)}
  const splashes=[]
  for(let i=0;i<22;i++){
    const r=new T.Mesh(new T.TorusGeometry(0.55,0.09,8,20),
      new T.MeshBasicMaterial({color:'#bfe8ff',transparent:true,opacity:0.85}))
    r.rotation.x=Math.PI/2
    r.userData={x:-17+((i*61)%340)/10,z:0.5+((i*43)%95)/10,ph:((i*31)%100)/100}
    g.add(r); splashes.push(r)}
  g.userData={carried:true,drops,splashes}; return g
}
// ---------- GENANGAN / DANAU MELAYANG ----------
function genangan(r,col='#4aa8e0'){
  const g=new T.Group()
  const disc=new T.Mesh(new T.CylinderGeometry(r,r*0.92,r*0.16,36),
    new T.MeshBasicMaterial({color:col,transparent:true,opacity:0.55}))
  g.add(disc)
  const top=new T.Mesh(new T.CylinderGeometry(r*0.94,r*0.94,r*0.07,36),
    new T.MeshBasicMaterial({color:'#9fd8f8',transparent:true,opacity:0.6}))
  top.position.y=r*0.1; g.add(top)
  const rim=new T.Mesh(new T.TorusGeometry(r,r*0.045,10,44),
    new T.MeshBasicMaterial({color:'#dff4ff',transparent:true,opacity:0.95}))
  rim.rotation.x=Math.PI/2; rim.position.y=r*0.08; g.add(rim)
  const rings=[]
  for(let i=0;i<4;i++){
    const ring=new T.Mesh(new T.TorusGeometry(r*(0.25+i*0.18),r*0.022,8,40),
      new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.75-i*0.13}))
    ring.rotation.x=Math.PI/2; ring.position.y=r*0.16; ring.userData.ph=i/4
    g.add(ring); rings.push(ring)}
  const drips=[]
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2
    const dr=new T.Mesh(new T.SphereGeometry(r*0.07,10,8),
      new T.MeshBasicMaterial({color:'#7fc4f0',transparent:true,opacity:0.9}))
    dr.scale.y=1.7; dr.userData={a,ph:i/10}; g.add(dr); drips.push(dr)}
  g.userData={carried:true,rings,drips,r}; return g
}
function payung(col='#e8392c'){
  const g=new T.Group()
  const canopy=new T.Mesh(new T.ConeGeometry(3.4,1.7,14),mat(col,0.5)); canopy.position.y=4.6; g.add(canopy)
  for(let i=0;i<7;i++){const a=i/7*Math.PI*2
    const tip=new T.Mesh(new T.SphereGeometry(0.28,10,8),mat('#ffffff'))
    tip.position.set(Math.cos(a)*3.35,3.85,Math.sin(a)*3.35); g.add(tip)}
  box(g,0.22,4.6,0.22,'#5a4630',0,2.3,0)
  const hook=new T.Mesh(new T.TorusGeometry(0.55,0.13,8,16),mat('#c9a24a')); hook.position.y=0.15; g.add(hook)
  const pool=new T.Mesh(new T.CylinderGeometry(2.5,1.6,0.5,20),
    new T.MeshBasicMaterial({color:'#7fc4f0',transparent:true,opacity:0.8}))
  pool.position.y=4.35; g.add(pool)
  g.userData={carried:true,pool}; texturize(g); return g
}
function jemuran(){
  const g=new T.Group()
  for(const dx of[-5.2,5.2]){box(g,0.35,7.6,0.35,'#7a5230',dx,3.8,0); box(g,2.2,0.3,0.3,'#7a5230',dx,7.3,0)}
  const line=box(g,10.8,0.09,0.09,'#3c4656',0,7.45,0)
  const shirts=[]
  const cols=['#3d8bfd','#ef5da8','#57d977','#f2c14e','#ffffff','#e8392c']
  for(let i=0;i<6;i++){
    const s=new T.Group(); s.position.set(-4.3+i*1.75,7.45,0)
    box(s,1.45,2.1,0.18,cols[i],0,-1.25,0)
    box(s,0.55,0.8,0.18,cols[i],-0.95,-0.75,0); box(s,0.55,0.8,0.18,cols[i],0.95,-0.75,0)
    box(s,0.18,0.5,0.18,'#c9a24a',-0.5,-0.15,0); box(s,0.18,0.5,0.18,'#c9a24a',0.5,-0.15,0)
    const wet=box(s,1.45,0.85,0.2,'#4aa8e0',0,-1.95,0.02); wet.material.transparent=true; wet.material.opacity=0.75
    s.userData={wet,ph:i*1.3}; g.add(s); shirts.push(s)}
  const drops=[]
  for(let i=0;i<14;i++){
    const d=new T.Mesh(new T.SphereGeometry(0.2,10,8),new T.MeshBasicMaterial({color:'#7fc4f0',transparent:true,opacity:0.95}))
    d.scale.y=1.8; d.userData={x:-4.6+((i*37)%92)/10,ph:((i*29)%100)/100}; g.add(d); drops.push(d)}
  g.userData={carried:true,shirts,drops}; texturize(g); return g
}
function perahuKertas(){
  const g=new T.Group()
  const hull=box(g,3.6,0.9,1.7,'#ffffff',0,0.45,0); hull.rotation.z=0.0
  const bow=new T.Mesh(new T.ConeGeometry(0.95,1.9,4),mat('#ffffff',0.5))
  bow.rotation.z=-Math.PI/2; bow.rotation.y=D(45); bow.position.set(2.55,0.5,0); g.add(bow)
  const stern=bow.clone(); stern.rotation.z=Math.PI/2; stern.position.x=-2.55; g.add(stern)
  const sail=new T.Mesh(new T.ConeGeometry(1.35,3.0,4),mat('#f2f6ff',0.5))
  sail.scale.z=0.28; sail.rotation.y=D(45); sail.position.y=2.3; g.add(sail)
  box(g,0.16,2.6,0.16,'#c9a24a',0,1.9,0)
  const flag=box(g,1.1,0.6,0.08,'#e8392c',0.62,3.35,0)
  g.userData={carried:true,flag,sail}; texturize(g); return g
}
function ikan(col='#f28c28'){
  const g=new T.Group()
  const body=new T.Mesh(new T.SphereGeometry(1.35,18,14),mat(col,0.45))
  body.scale.set(1.5,0.85,0.6); g.add(body)
  const tail=new T.Mesh(new T.ConeGeometry(1.0,1.8,4),mat('#e8762c',0.5))
  tail.scale.z=0.3; tail.rotation.z=Math.PI/2; tail.rotation.y=D(45); tail.position.x=-2.6; g.add(tail)
  const fin=new T.Mesh(new T.ConeGeometry(0.7,1.2,4),mat('#e8762c',0.5))
  fin.scale.z=0.3; fin.rotation.y=D(45); fin.position.set(-0.2,1.25,0); g.add(fin)
  for(const dz of[-0.72,0.72]) box(g,0.3,0.38,0.14,'#14161c',1.45,0.35,dz)
  const stripe=new T.Mesh(new T.TorusGeometry(0.95,0.2,8,20),mat('#ffffff',0.5))
  stripe.scale.set(1,1,0.65); stripe.rotation.y=Math.PI/2; stripe.position.x=0.35; g.add(stripe)
  const bubbles=[]
  for(let i=0;i<7;i++){
    const b=new T.Mesh(new T.SphereGeometry(0.26+((i*23)%30)/90,10,8),
      new T.MeshBasicMaterial({color:'#dff4ff',transparent:true,opacity:0.75}))
    b.userData.ph=i/7; g.add(b); bubbles.push(b)}
  g.userData={carried:true,tail,bubbles}; texturize(g); return g
}
function daunPayung(){
  const g=new T.Group()
  const leaf=new T.Mesh(new T.SphereGeometry(2.6,18,12),mat('#3e9e4f',0.5))
  leaf.scale.set(1.25,0.32,1); g.add(leaf)
  const leaf2=new T.Mesh(new T.SphereGeometry(1.9,16,10),mat('#57c96a',0.5))
  leaf2.scale.set(1.2,0.3,0.95); leaf2.position.y=0.35; g.add(leaf2)
  box(g,0.2,2.6,0.2,'#2e7d4f',0,-1.4,0)
  g.userData={carried:true}; texturize(g); return g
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
// siluet di balik danau: kepala+bahu gelap + tangan mengetuk
function siluet(){
  const g=new T.Group(); const col='#1f3a5f'
  const head=new T.Mesh(new T.SphereGeometry(1.7,18,14),mat(col,0.6)); head.position.y=3.4; g.add(head)
  const hair=new T.Mesh(new T.SphereGeometry(1.78,18,12),mat('#14161c',0.6))
  hair.scale.y=0.62; hair.position.y=4.15; g.add(hair)
  box(g,4.6,3.4,2.2,col,0,0.6,0)
  const arm=new T.Group(); arm.position.set(2.2,1.9,0.6); g.add(arm)
  const upper=box(arm,1.0,3.4,1.0,col,0.7,-1.5,0); upper.rotation.z=0.45
  const hand=new T.Mesh(new T.SphereGeometry(0.95,14,10),mat('#c98d5f',0.55))
  hand.position.set(1.9,-3.3,0.3); arm.add(hand)
  for(const dz of[-0.62,0.62]) box(g,0.34,0.42,0.16,'#ffe9a8',dz,3.55,1.62)
  const glow=new T.Mesh(new T.SphereGeometry(4.4,18,12),
    new T.MeshBasicMaterial({color:'#9fd8f8',transparent:true,opacity:0.22}))
  glow.position.y=2.0; g.add(glow)
  g.userData={carried:true,arm,hand}; texturize(g); return g
}
export default {
  async create({THREE,scene,render}){
    setThree(THREE); await loadFonts()
    await loadModels(['rumah_kampung','house_suburban','pagar_kebun','mailbox','flower_planter'])
    const w=world({kind:'suburb',theme:'day',seed:4040,clearStage:{x:0,z:0,rx:38,rz:30}})
    scene.add(w.root); w.root.visible=false; scene.fog=w.fog
    const S={mood:w.mood,mouth:await loadMouth(),world:w}
    const L=life(w,{people:0,cars:0,seed:404,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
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
    S.hujan=hujanNaik(); scene.add(S.hujan)
    S.genangan=genangan(4.6); scene.add(S.genangan)
    S.genangan2=genangan(3.2,'#5ab0e8'); scene.add(S.genangan2)
    S.danau=genangan(11,'#3d9ad8'); scene.add(S.danau)
    S.payung=payung('#e8392c'); scene.add(S.payung)
    S.payung2=payung('#3d8bfd'); scene.add(S.payung2)
    S.jemuran=jemuran(); scene.add(S.jemuran)
    S.perahu=perahuKertas(); scene.add(S.perahu)
    S.ikan=ikan(); scene.add(S.ikan)
    S.ikan2=ikan('#ef5da8'); scene.add(S.ikan2)
    S.daun=daunPayung(); scene.add(S.daun)
    S.angkot=angkot(); scene.add(S.angkot)
    S.kucing=kucing(); scene.add(S.kucing)
    S.siluet=siluet(); scene.add(S.siluet)
    const key=new THREE.DirectionalLight(0xfff0d0,0.95); key.position.set(-14,24,14); scene.add(key)
    const fill=new THREE.DirectionalLight(0xffd9a0,0.5); fill.position.set(14,10,14); scene.add(fill)
    const rim=new THREE.DirectionalLight(0x8fb8e8,0.5); rim.position.set(0,18,-16); scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xcfe4ff,0x6a7a5a,0.65))
    const mkSign=(txt,bg,fg,w=10.5)=>{const s=sign(txt,w,2.0,bg,fg,165); s.userData.carried=true; scene.add(s); return s}
    S.signAtas=mkSign('HUJAN KE ATAS?!','#31556e','#ffffff',11)
    S.signNaik=mkSign('NAIK, BUKAN TURUN!','#0e7c86','#ffffff',11.5)
    S.signMelayang=mkSign('GENANGANNYA MELAYANG!','#0e7c86','#ffe9a8',12.5)
    S.signTerbalik=mkSign('PAYUNG TERBALIK!','#e8392c','#ffffff',11)
    S.signBasahBawah=mkSign('BASAH DARI BAWAH!','#31556e','#bfe8ff',11.5)
    S.signCiprat=mkSign('CIPRATANNYA NAIK!','#f2c14e','#22242c',11)
    S.signPerahu=mkSign('PERAHU DI LANGIT!','#ef5da8','#ffffff',11)
    S.signIkan=mkSign('IKAN DI ATAS KEPALA!','#f28c28','#ffffff',12)
    S.signPeluit=mkSign('PRIIIT!','#1f3a5f','#ffe9a8',7.5)
    S.signLagi=mkSign('NAIK LAGI...','#0e7c86','#ffffff',9)
    S.signBawahBasah=mkSign('BAWAHNYA BASAH!','#31556e','#ffffff',11)
    S.signKering=mkSign('SEPATUNYA KERING?!','#e8392c','#ffe9a8',11.5)
    S.signAwan=mkSign('AWANNYA BINGUNG!','#7b8ba0','#ffffff',11)
    S.signDanau=mkSign('DANAU DI LANGIT!','#0e7c86','#ffe9a8',11)
    S.signJauh=mkSign('BERLAYAR JAUH!','#ef5da8','#ffffff',10)
    S.signDaun=mkSign('PAYUNG DAUN!','#2e7d4f','#ffffff',9.5)
    S.signJemuran=mkSign('SUDAH KERING!','#2e7d4f','#ffe9a8',10)
    S.signBerhenti=mkSign('ANGKOT BERHENTI!','#f2c14e','#22242c',11)
    S.signMenengadah=mkSign('SEMUA MENENGADAH!','#31556e','#ffffff',11.5)
    S.signBergetar=mkSign('DANAUNYA BERGETAR!','#0e7c86','#ffffff',12)
    S.signKetuk=mkSign('TOK... TOK... TOK...','#1f3a5f','#ffe9a8',11)
    S.signMamad=mkSign('"MAMAD..."','#1f3a5f','#ffffff',9)
    S.signSendiri=mkSign('SUARA GUE SENDIRI?!','#b03a2e','#ffffff',12)
    S.props=[S.kota,S.hujan,S.genangan,S.genangan2,S.danau,S.payung,S.payung2,S.jemuran,S.perahu,S.ikan,S.ikan2,S.daun,S.angkot,S.kucing,S.siluet,
      S.signAtas,S.signNaik,S.signMelayang,S.signTerbalik,S.signBasahBawah,S.signCiprat,S.signPerahu,S.signIkan,S.signPeluit,S.signLagi,
      S.signBawahBasah,S.signKering,S.signAwan,S.signDanau,S.signJauh,S.signDaun,S.signJemuran,S.signBerhenti,S.signMenengadah,
      S.signBergetar,S.signKetuk,S.signMamad,S.signSendiri]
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
    const point=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[14+a,8],armR:[112+sway(1,5),-4],head:[-13+sway(2,2),ry,0],torso:[3,sway(3,3),0]});breathe(c,ry)}
    const shrug=(c,ry)=>{const a=sway(ry,5);c.pose({armL:[62+a,42],armR:[62-a,42],head:[4,ry,sway(1,4)],torso:[2,0,sway(2,2)]});breathe(c,ry)}
    const gest=(c,ry)=>{const a=sway(ry,6);c.pose({armL:[48+a,26],armR:[48-a,26],head:[-4+sway(1,3),ry,sway(2,3)],torso:[2,sway(3,3),0]});breathe(c,ry)}
    const clap=(c,ry)=>{const a=Math.sin(t*9+ry)*16;c.pose({armL:[86+a,20],armR:[86-a,20],head:[-8+sway(1,2),ry,0],torso:[2,0,0]});breathe(c,ry)}
    const holdUp=(c,ry)=>{const a=sway(ry,3);c.pose({armL:[96+a,14],armR:[96-a,14],head:[-14+sway(1,2),ry,0],torso:[-3,0,0]});breathe(c,ry)}
    const acts=[['hujan','atas'],['naik','langit'],['Genangan','melayang'],['terbalik','bawah'],['menjemur','bawah'],['Angkot','naik'],['perahu','langit'],['Ikan','kepala'],['peluit','naik'],['berhenti','lagi'],['payung','basah'],['basah','kering'],['Awan','bingung'],['danau','langit'],['berlayar','jauh'],['daun','payung'],['mengangkat','kering'],['berhenti','menatap'],['menengadah','berlari'],['bergetar','berenang'],['diketuk','atas'],['memanggil','danau'],['suaranya','sendiri']]
    const n=d.cut(acts[k][0],acts[k][1])
    d.actionAt(acts[k][0],'a1x',()=>{}); d.actionAt(acts[k][1],'a2x',()=>{})
    const K=S.kota.userData
    K.clouds.forEach((cl,i)=>{cl.position.x=-21+i*8.4+Math.sin(t*0.25+i*1.7)*1.3
      const thin=(k===12)?0.45:1; cl.scale.set(thin,thin,1)})
    K.handM.rotation.z=-t*0.5; K.handH.rotation.z=-t*0.08
    K.bell.rotation.z=Math.sin(t*1.5)*0.04
    K.tLights.green.material.color.set('#57d977')
    K.warungGlow.material.opacity=0.14+Math.sin(t*4)*0.04
    S.kucing.userData.tail.rotation.z=0.7+Math.sin(t*4.2)*0.22
    // hujan naik (beat 10: berhenti sebentar lalu naik lagi)
    const rainSpeed=(k===9&&n===1)?0.06:1
    S.hujan.userData.drops.forEach(dr=>{const u=dr.userData
      const y=((u.ph+t*0.14*u.sp*rainSpeed)%1)*19
      dr.position.set(u.x+Math.sin(t*1.6+u.ph*20)*0.25,y,u.z)
      dr.scale.y=0.8+((y/19)*0.7)})
    S.hujan.userData.splashes.forEach(r=>{const u=r.userData
      const ph=(t*0.9+u.ph)%1; r.position.set(u.x,0.35+ph*1.6,u.z)
      r.scale.setScalar(0.5+ph*1.5); r.material.opacity=0.85*(1-ph)})
    const animGenangan=(g,baseY,amp=0.35)=>{
      g.position.y=baseY+Math.sin(t*1.7+baseY)*amp
      g.rotation.z=Math.sin(t*1.3+baseY)*0.02
      g.userData.rings.forEach(ring=>{const ph=(t*0.55+ring.userData.ph)%1
        ring.scale.setScalar(0.45+ph*1.15); ring.material.opacity=0.7*(1-ph)})
      g.userData.drips.forEach(dr=>{const u=dr.userData
        const ph=(t*0.8+u.ph)%1
        dr.position.set(Math.cos(u.a)*g.userData.r*0.92,-0.4+ph*2.2,Math.sin(u.a)*g.userData.r*0.92)
        dr.material.opacity=0.9*(1-ph*0.6)})}
    S.jemuran.userData.shirts.forEach(s=>{s.rotation.x=Math.sin(t*2.4+s.userData.ph)*0.13
      s.userData.wet.material.opacity=(k>=16)?0.08:0.75})
    S.jemuran.userData.drops.forEach(dr=>{const u=dr.userData
      const ph=(t*0.7+u.ph)%1; dr.position.set(u.x,2.2+ph*4.6,0.4); dr.material.opacity=0.95*(1-ph*0.5)})
    S.perahu.userData.flag.rotation.y=Math.sin(t*6)*0.35
    const animIkan=(g,ph=0)=>{g.userData.tail.rotation.y=Math.sin(t*7+ph)*0.45
      g.userData.bubbles.forEach(b=>{const u=(t*0.35+b.userData.ph)%1
        b.position.set(2.1+u*1.2,0.4+u*2.4,Math.sin(u*9+b.userData.ph*20)*0.4)
        b.material.opacity=0.75*(1-u*0.7)})}
    animIkan(S.ikan,0); animIkan(S.ikan2,2.4)
    S.siluet.userData.arm.rotation.z=(k>=20)?Math.max(0,Math.sin(t*5.2))*0.5-0.1:Math.sin(t*1.8)*0.08
    const wide=(side=1)=>cam([side*(4.2-bp*1.0),7.4-bp*0.5,21.5-bp*1.6],[side*bp*0.5,5.6,-1.5],62)
    const mid=(side=1)=>cam([side*(5.8-bp*1.2),6.2-bp*0.4,16.5-bp*1.4],[0.2,5.2,-0.6],58)
    const sky=(side=1)=>cam([side*(3.5-bp*0.8),6.6,23-bp*1.6],[0,9.2,-2],64)
    const lake=(side=1)=>cam([side*(4.0-bp*0.9),7.0,24.5-bp*1.8],[0,10.0,-2],66)
    const rain=(s=1)=>{put(S.hujan,0,0,0,0,s)}

    if(k===0){put(S.kota,0,0,0); rain(); put(S.signAtas,0,15.4,-5)
      put(S.genangan,5.5,8.5,2.5,0,0.9); animGenangan(S.genangan,8.5)
      show(S.mamad,-4.6,0,5.6,14,F(n,['oh','shock','oh'])); lookUp(S.mamad,12)
      show(S.sinta,2.2,0,4.0,-12,F(n,['oh','shock','oh'])); point(S.sinta,-24)
      put(S.kucing,-9.6,0,4.0,12,0.95)
      sky(-1)
    }else if(k===1){put(S.kota,0,0,0); rain(1.15); put(S.signNaik,0,15.8,-5)
      put(S.genangan2,-7.5,11,1.5,0,0.9); animGenangan(S.genangan2,11)
      show(S.mamad,-3.8,0,5.6,14,F(n,['oh','shock','oh'])); point(S.mamad,24)
      show(S.budi,3.6,0,4.2,-14,F(n,['oh','shock','scared'])); lookUp(S.budi,-12)
      show(S.ibu,8.6,0,2.8,-16,F(n,['oh','shock','oh'])); gest(S.ibu,-14)
      sky(1)
    }else if(k===2){put(S.kota,0,0,0); rain(); put(S.signMelayang,-1.5,15.6,-5)
      put(S.genangan,0.5,6.5+bp*4.5,3.2,0,1.05); animGenangan(S.genangan,6.5+bp*4.5,0.2)
      put(S.genangan2,-9,9.5,1.8,0,0.85); animGenangan(S.genangan2,9.5)
      show(S.mamad,-3.7,0,6.0,16,F(n,['oh','shock','oh'])); up(S.mamad,14)
      show(S.sinta,3.8,0,3.8,-14,F(n,['oh','shock','happy'])); clap(S.sinta,-12)
      cam([0,7.2,22.5-bp*1.6],[0,6.0,0],62)
    }else if(k===3){put(S.kota,0,0,0); rain(); put(S.signTerbalik,-2,15.4,-5)
      show(S.ibu,-3.7,0,5.2,14,F(n,['oh','shock','happy'])); holdUp(S.ibu,12)
      put(S.payung,-3.7,10.3,5.2,0,1.0); S.payung.rotation.z=Math.PI; S.payung.rotation.y=D(20)
      show(S.budi,3.4,0,4.4,-14,F(n,['oh','shock','happy'])); holdUp(S.budi,-12)
      put(S.payung2,3.4,10.3,4.4,0,0.95); S.payung2.rotation.z=Math.PI; S.payung2.rotation.y=D(-15)
      show(S.mamad,8.6,0,3.4,-16,F(n,['oh','smile','happy'])); gest(S.mamad,-14)
      wide(1)
    }else if(k===4){put(S.kota,0,0,0); rain(); put(S.signBasahBawah,-2,16.2,-5)
      put(S.jemuran,1.5,0,1.2,0,1.0)
      show(S.tini,-5.6,0,5.4,16,F(n,['oh','shock','oh'])); point(S.tini,26)
      show(S.mamad,7.8,0,4.6,-16,F(n,['oh','shock','oh'])); lookUp(S.mamad,-14)
      wide(-1)
    }else if(k===5){put(S.kota,0,0,0); rain(); put(S.signCiprat,-2,15.6,-5)
      put(S.angkot,-3.5+bp*5.5,0,7.4,0,0.8); S.angkot.userData.wheels.forEach(w=>w.rotation.z=-t*5)
      put(S.genangan,4.5,7.5,4.5,0,0.7); animGenangan(S.genangan,7.5)
      show(S.mamad,-3.9,0,6.2,16,F(n,['oh','shock','oh'])); point(S.mamad,24)
      show(S.sinta,4.0,0,4.0,-14,F(n,['oh','shock','happy'])); clap(S.sinta,-12)
      cam([0,7.4,23-bp*1.6],[0,6.2,0],62)
    }else if(k===6){put(S.kota,0,0,0); rain(0.8); put(S.signPerahu,0,16.4,-5)
      put(S.genangan,2.5,10.5,2.2,0,1.15); animGenangan(S.genangan,10.5)
      put(S.perahu,2.5+Math.sin(t*0.9)*2.2,10.2+Math.sin(t*1.7)*0.35,6.4,Math.sin(t*0.9)*18,0.95)
      S.perahu.rotation.z=Math.sin(t*2.1)*0.09
      show(S.sinta,-4.4,0,5.4,16,F(n,['happy','laugh','happy'])); clap(S.sinta,14)
      show(S.mamad,6.4,0,4.6,-14,F(n,['oh','smile','happy'])); lookUp(S.mamad,-12)
      sky(-1)
    }else if(k===7){put(S.kota,0,0,0); rain(0.8); put(S.signIkan,0,16.6,-5)
      put(S.genangan,0,11.5,2.0,0,1.25); animGenangan(S.genangan,11.5)
      put(S.ikan,Math.sin(t*0.8)*4.2,10.3+Math.sin(t*1.9)*0.4,4.6,Math.cos(t*0.8)>0?0:180,0.95)
      S.ikan.rotation.z=Math.sin(t*2.4)*0.1
      show(S.mamad,-5.2,0,5.4,14,F(n,['oh','shock','happy'])); point(S.mamad,24)
      show(S.sinta,2.4,0,4.2,-12,F(n,['oh','shock','happy'])); up(S.sinta,-10)
      show(S.budi,7.8,0,3.2,-16,F(n,['oh','shock','oh'])); lookUp(S.budi,-14)
      sky(1)
    }else if(k===8){put(S.kota,0,0,0); rain(); put(S.signPeluit,4.5,15.2,-5)
      show(S.satpam,-2.8,0,5.2,14,F(n,['determined','shock','determined']))
      S.satpam.pose({armL:[64+sway(1,3),18],armR:[64-sway(1,3),18],head:[-18,12,0],torso:[-4,0,0]}); breathe(S.satpam,2)
      put(S.genangan2,4.8,9.8,2.6,0,0.85); animGenangan(S.genangan2,9.8)
      show(S.mamad,7.6,0,4.4,-16,F(n,['oh','shock','oh'])); lookUp(S.mamad,-14)
      show(S.sinta,-7.8,0,4.2,16,F(n,['oh','shock','oh'])); gest(S.sinta,14)
      wide(-1)
    }else if(k===9){put(S.kota,0,0,0); rain(); put(S.signLagi,-2,15.6,-5)
      put(S.genangan,3.5,10,2.4,0,0.95); animGenangan(S.genangan,10)
      show(S.satpam,-4.6,0,5.2,14,F(n,['shock','oh','shock'])); shrug(S.satpam,12)
      show(S.mamad,2.2,0,5.6,-12,F(n,['oh','shock','oh'])); lookUp(S.mamad,-10)
      show(S.ibu,7.8,0,3.4,-16,F(n,['oh','shock','happy'])); gest(S.ibu,-14)
      sky(1)
    }else if(k===10){put(S.kota,0,0,0); rain(); put(S.signBawahBasah,-2,15.8,-5)
      show(S.mamad,-2.6,0,5.4,12,F(n,['oh','shock','oh'])); holdUp(S.mamad,10)
      put(S.payung,-2.6,7.4,4.6,0,0.92)
      put(S.genangan,1.8,6.4,4.2,0,0.5); animGenangan(S.genangan,6.4,0.15)
      show(S.sinta,4.6,0,4.2,-14,F(n,['oh','laugh','happy'])); clap(S.sinta,-12)
      mid(-1)
    }else if(k===11){put(S.kota,0,0,0); rain(0.9); put(S.signKering,0,15.4,-5)
      show(S.mamad,-2.8,0,5.2,12,F(n,['oh','shock','oh']))
      S.mamad.pose({armL:[40+sway(1,4),20],armR:[86+sway(1,4),10],head:[12,10,sway(2,3)],torso:[12,0,0]}); breathe(S.mamad,2)
      put(S.genangan2,2.8,3.2,5.6,0,0.6); animGenangan(S.genangan2,3.2,0.18)
      show(S.budi,6.2,0,4.2,-14,F(n,['oh','laugh','happy'])); gest(S.budi,-12)
      put(S.kucing,-8.4,0,4.2,10,0.95)
      cam([-3.5+bp,6.4,18-bp*1.4],[0,5.4,0],58)
    }else if(k===12){put(S.kota,0,0,0); rain(1.1); put(S.signAwan,0,16.2,-5)
      put(S.genangan,-5,12,2,0,0.9); animGenangan(S.genangan,12)
      put(S.genangan2,6,13,1.6,0,0.8); animGenangan(S.genangan2,13)
      show(S.mamad,-3.6,0,5.4,14,F(n,['oh','shock','oh'])); point(S.mamad,24)
      show(S.ibu,3.8,0,4.2,-14,F(n,['oh','shock','oh'])); lookUp(S.ibu,-12)
      sky(-1)
    }else if(k===13){put(S.kota,0,0,0); rain(0.7); put(S.signDanau,0,12.6,3)
      put(S.danau,0,16.5,-2.5,0,0.55+bp*0.23); animGenangan(S.danau,16.5,0.3)
      put(S.perahu,-4.5,15.6,3.6,12,0.85); S.perahu.rotation.z=Math.sin(t*2)*0.08
      put(S.ikan,4.2,15.4,3.2,180,0.85)
      show(S.mamad,-5.4,0,5.6,14,F(n,['oh','shock','oh'])); up(S.mamad,12)
      show(S.sinta,1.6,0,4.4,-12,F(n,['oh','shock','happy'])); point(S.sinta,-22)
      show(S.tini,7.4,0,3.2,-16,F(n,['oh','shock','oh'])); lookUp(S.tini,-14)
      lake(1)
    }else if(k===14){put(S.kota,0,0,0); rain(0.6); put(S.signJauh,0,12.6,3)
      put(S.danau,0,16.5,-2.5,0,0.78); animGenangan(S.danau,16.5,0.3)
      put(S.perahu,-6+bp*11,15.7+Math.sin(t*1.8)*0.3,3.8,8,0.95); S.perahu.rotation.z=Math.sin(t*2.2)*0.09
      show(S.sinta,-4.6,0,5.4,16,F(n,['happy','laugh','happy'])); clap(S.sinta,14)
      show(S.mamad,4.2,0,4.8,-14,F(n,['oh','smile','happy'])); lookUp(S.mamad,-12)
      lake(-1)
    }else if(k===15){put(S.kota,0,0,0); rain(0.7); put(S.signDaun,0,12.6,3)
      put(S.danau,1,16.5,-2.5,0,0.76); animGenangan(S.danau,16.5,0.3)
      put(S.ikan,Math.sin(t*0.7)*4.5,15.3,3.4,Math.cos(t*0.7)>0?0:180,1.0)
      put(S.daun,Math.sin(t*0.7)*4.5,17.9+Math.sin(t*1.8)*0.3,3.4,0,0.95); S.daun.rotation.z=Math.sin(t*1.6)*0.1
      show(S.mamad,-5.6,0,5.4,14,F(n,['oh','shock','happy'])); point(S.mamad,24)
      show(S.sinta,4.8,0,4.4,-14,F(n,['oh','laugh','happy'])); clap(S.sinta,-12)
      lake(1)
    }else if(k===16){put(S.kota,0,0,0); rain(0.8); put(S.signJemuran,-2,16.4,-5)
      put(S.jemuran,1.5,0,1.2,0,1.0)
      show(S.tini,-5.6,0,5.4,16,F(n,['oh','happy','laugh'])); up(S.tini,14)
      show(S.mamad,7.8,0,4.6,-16,F(n,['oh','smile','happy'])); gest(S.mamad,-14)
      wide(-1)
    }else if(k===17){put(S.kota,0,0,0); rain(0.6); put(S.signBerhenti,0,12.6,3)
      put(S.danau,2,16.5,-2.5,0,0.76); animGenangan(S.danau,16.5,0.3)
      put(S.angkot,-2.5,0,8.8,0,0.9)
      show(S.budi,4.4,0,6.2,10,F(n,['oh','shock','oh'])); lookUp(S.budi,8)
      show(S.mamad,-7.5,0,5.5,16,F(n,['oh','shock','oh'])); gest(S.mamad,14)
      lake(1)
    }else if(k===18){put(S.kota,0,0,0); rain(0.55); put(S.signMenengadah,0,12.6,3)
      put(S.danau,0,16.5,-2.5,0,0.78); animGenangan(S.danau,16.5,0.3)
      show(S.mamad,-6.8,0,5.4,12,F(n,['oh','shock','oh'])); lookUp(S.mamad,10)
      show(S.sinta,-1.8,0,4.4,-10,F(n,['oh','shock','happy'])); lookUp(S.sinta,-8)
      show(S.tini,3.2,0,3.6,-14,F(n,['oh','shock','oh'])); lookUp(S.tini,-12)
      show(S.satpam,8.2,0,2.8,-16,F(n,['oh','shock','oh'])); lookUp(S.satpam,-14)
      lake(-1)
    }else if(k===19){put(S.kota,0,0,0); rain(0.5); put(S.signBergetar,0,12.6,3)
      put(S.danau,0,16.5,-2.5,0,0.78); animGenangan(S.danau,16.5,0.3)
      S.danau.rotation.x=Math.sin(t*9)*0.018
      put(S.ikan,Math.sin(t*1.4)*5.5,15.5,3.2,Math.cos(t*1.4)>0?0:180,0.9)
      put(S.perahu,-5.5,15.8,3.6,10,0.85); S.perahu.rotation.z=Math.sin(t*5)*0.12
      show(S.mamad,-5.2,0,5.6,14,F(n,['oh','shock','scared'])); point(S.mamad,24)
      show(S.sinta,2.2,0,4.4,-12,F(n,['oh','shock','scared'])); lookUp(S.sinta,-10)
      show(S.ibu,7.4,0,3.2,-16,F(n,['oh','scared','oh'])); gest(S.ibu,-14)
      lake(1)
    }else if(k===20){put(S.kota,0,0,0); rain(0.4); put(S.signKetuk,-3.5,12.6,3)
      put(S.danau,0,16.5,-2.5,0,0.78); animGenangan(S.danau,16.5,0.3)
      put(S.siluet,1.5,12.7,2.8,8,1.05)
      show(S.mamad,-5.4,0,5.6,14,F(n,['oh','shock','scared'])); up(S.mamad,12)
      show(S.sinta,3.4,0,4.4,-14,F(n,['oh','shock','scared'])); lookUp(S.sinta,-12)
      lake(-1)
    }else if(k===21){put(S.kota,0,0,0); rain(0.35); put(S.signMamad,3.8,12.6,3)
      put(S.danau,0,16.5,-2.5,0,0.78); animGenangan(S.danau,16.5,0.3)
      put(S.siluet,1.5,12.5,2.8,8,1.12)
      show(S.mamad,-4.8,0,5.6,14,F(n,['oh','shock','scared'])); lookUp(S.mamad,12)
      show(S.sinta,3.6,0,4.4,-14,F(n,['oh','shock','scared'])); point(S.sinta,-22)
      lake(1)
    }else{put(S.kota,0,0,0); rain(0.3); put(S.signSendiri,0,12.6,3)
      put(S.danau,0,16.5,-2.5,0,0.78); animGenangan(S.danau,16.5,0.3)
      put(S.siluet,2.2,12.3,2.8,6,1.22)
      show(S.mamad,-4.2,0,5.6,14,F(n,['oh','shock','scared'])); shrug(S.mamad,12)
      show(S.sinta,4.4,0,4.2,-14,F(n,['oh','shock','oh'])); lookUp(S.sinta,-12)
      if(n>=1)d.closeUp(S.mamad,{side:-14,tight:1.15}); else lake(-1)
    }
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(((t+i*1.31)%3.7)<0.12)})
    S.mood('day',[0,0,-2])
    S.tone='warm'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'warm',amount:0.35}); captions(env)},
}
