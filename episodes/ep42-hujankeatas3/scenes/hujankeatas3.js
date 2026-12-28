// Episode 42 Yang Membalik Hujan Ternyata... Bagian 3 final — kota terbalik, payung raksasa, selokan dibersihkan.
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

// ---------- DANAU LANGIT + IKAN ----------
function ikan(col='#f28c28'){
  const g=new T.Group()
  const body=new T.Mesh(new T.SphereGeometry(1.15,16,12),mat(col,0.4)); body.scale.set(1.5,0.85,0.55); g.add(body)
  const tail=new T.Mesh(new T.ConeGeometry(0.85,1.5,10),mat(col,0.4)); tail.rotation.z=Math.PI/2; tail.position.x=-2.0; tail.scale.z=0.35; g.add(tail)
  const fin=new T.Mesh(new T.ConeGeometry(0.55,1.0,8),mat('#ffd94a',0.4)); fin.position.set(-0.1,1.0,0); fin.scale.z=0.35; g.add(fin)
  for(const dz of[-0.55,0.55]) box(g,0.22,0.3,0.14,'#14161c',1.15,0.3,dz)
  box(g,0.3,0.18,0.5,'#b03a2e',1.65,-0.25,0)
  g.userData={carried:true,tail}; texturize(g); return g
}
function danauLangit(){
  const g=new T.Group()
  const water=new T.Mesh(new T.CylinderGeometry(15,13.5,1.6,36),new T.MeshBasicMaterial({color:'#3d9be8',transparent:true,opacity:0.72}))
  g.add(water)
  const surf=new T.Mesh(new T.CylinderGeometry(14.6,14.6,0.35,36),new T.MeshBasicMaterial({color:'#a8dcff',transparent:true,opacity:0.85}))
  surf.position.y=0.85; g.add(surf)
  const rim=new T.Mesh(new T.TorusGeometry(15,0.55,10,44),new T.MeshBasicMaterial({color:'#dff4ff',transparent:true,opacity:0.9}))
  rim.rotation.x=Math.PI/2; rim.position.y=0.7; g.add(rim)
  const glow=new T.Mesh(new T.SphereGeometry(15.5,22,14),new T.MeshBasicMaterial({color:'#7fc4ff',transparent:true,opacity:0.13}))
  glow.scale.y=0.22; g.add(glow)
  const bubbles=[]
  for(let i=0;i<22;i++){const b=new T.Mesh(new T.SphereGeometry(0.32+((i*23)%30)/60,10,8),
      new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.75}))
    b.userData={a:i*2.4,r:3+((i*37)%105)/10,ph:i*0.7}; g.add(b); bubbles.push(b)}
  const fishes=[]
  for(const [col,r,sp,ph] of [['#f28c28',8.5,0.5,0],['#ef5da8',11,0.38,2.1],['#ffd94a',6,0.62,4.2],['#57d977',12.5,0.3,1.2]]){
    const f=ikan(col); f.userData.orbit={r,sp,ph}; g.add(f); fishes.push(f)}
  g.userData={carried:true,bubbles,fishes,water,surf,rim}
  return g
}
// ---------- PAYUNG RAKSASA (mangkuk ke atas menampung hujan) ----------
function payungRaksasa(){
  const g=new T.Group()
  const canopy=new T.Group(); g.add(canopy)
  const cols=['#e8392c','#ffffff']
  for(let i=0;i<12;i++){
    const seg=new T.Mesh(new T.ConeGeometry(11,5.2,4,1,true,i/12*Math.PI*2,Math.PI*2/12+0.02),
      new T.MeshStandardMaterial({color:cols[i%2],side:T.DoubleSide,roughness:0.55}))
    seg.rotation.z=Math.PI; canopy.add(seg)}
  const tip=new T.Mesh(new T.SphereGeometry(0.85,14,10),mat('#c9a24a',0.35)); tip.position.y=-3.0; canopy.add(tip)
  const rim=new T.Mesh(new T.TorusGeometry(11,0.32,8,44),mat('#b03a2e',0.5)); rim.rotation.x=Math.PI/2; rim.position.y=2.6; canopy.add(rim)
  const water=new T.Mesh(new T.CylinderGeometry(9.6,8.2,1.1,30),new T.MeshBasicMaterial({color:'#3d9be8',transparent:true,opacity:0.8}))
  water.position.y=2.0; canopy.add(water)
  const pole=new T.Mesh(new T.CylinderGeometry(0.55,0.55,15,12),mat('#7a5230',0.5)); pole.position.y=-9.5; g.add(pole)
  const hook=new T.Mesh(new T.TorusGeometry(1.7,0.42,10,22,Math.PI*1.35),mat('#c9a24a',0.4))
  hook.position.set(0,-17.6,0); hook.rotation.z=Math.PI*0.85; g.add(hook)
  const glow=new T.Mesh(new T.SphereGeometry(11.5,20,14),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.10}))
  glow.scale.y=0.4; g.add(glow)
  g.userData={carried:true,canopy,water}
  texturize(g); return g
}
function payungKecil(col='#3d8bfd'){
  const g=new T.Group()
  const canopy=new T.Mesh(new T.ConeGeometry(3.4,1.9,14,1,true),new T.MeshStandardMaterial({color:col,side:T.DoubleSide,roughness:0.55}))
  canopy.rotation.z=Math.PI; g.add(canopy)
  const pole=new T.Mesh(new T.CylinderGeometry(0.16,0.16,5.4,8),mat('#5a4630')); pole.position.y=-3.2; g.add(pole)
  g.userData={carried:true,canopy}; texturize(g); return g
}
// ---------- HUJAN (naik / turun) ----------
function hujan(){
  const g=new T.Group(); const drops=[]
  for(let i=0;i<46;i++){
    const d=new T.Mesh(new T.CylinderGeometry(0.09,0.09,1.5,6),new T.MeshBasicMaterial({color:'#a8dcff',transparent:true,opacity:0.85}))
    d.userData={x:-20+((i*53)%400)/10,z:-4+((i*31)%90)/10,ph:((i*41)%220)/10,sp:7+((i*17)%40)/10}
    g.add(d); drops.push(d)}
  g.userData={carried:true,drops}; return g
}
// ---------- SELOKAN ----------
function selokan(bersih=false){
  const g=new T.Group()
  box(g,40,0.5,5.2,'#9aa0aa',0,0.05,0)
  box(g,40,0.7,3.4,'#4a4f5a',0,0.18,0)
  const water=box(g,39,0.35,2.7,bersih?'#3d9be8':'#7a6a4a',0,0.42,0)
  for(let i=0;i<13;i++) box(g,0.5,0.5,3.6,'#6d7488',-19+i*3.1,0.55,0)
  const ripples=[]
  if(bersih) for(let i=0;i<7;i++){const r=new T.Mesh(new T.TorusGeometry(0.7,0.1,6,18),
      new T.MeshBasicMaterial({color:'#dff4ff',transparent:true,opacity:0.8}))
    r.rotation.x=Math.PI/2; r.position.set(-16+i*5.2,0.68,0); r.userData.ph=i*0.9; g.add(r); ripples.push(r)}
  g.userData={carried:true,water,ripples}; texturize(g); return g
}
function kantongSampah(){
  const g=new T.Group()
  const body=new T.Mesh(new T.SphereGeometry(1.85,16,12),mat('#2e333d',0.65)); body.scale.set(1,1.12,0.92); body.position.y=1.9; g.add(body)
  const knot=new T.Mesh(new T.ConeGeometry(0.7,1.2,10),mat('#22242c',0.65)); knot.position.y=4.3; g.add(knot)
  const band=new T.Mesh(new T.TorusGeometry(0.62,0.16,8,16),mat('#e8392c')); band.rotation.x=Math.PI/2; band.position.y=3.85; g.add(band)
  box(g,0.9,0.7,0.16,'#f2d38a',-0.8,2.2,1.62)
  g.userData={carried:true}; texturize(g); return g
}
function sapu(){
  const g=new T.Group()
  const stick=new T.Mesh(new T.CylinderGeometry(0.17,0.17,6.4,8),mat('#a8763e')); stick.position.y=3.6; g.add(stick)
  for(let i=0;i<7;i++){const br=box(g,0.32,2.0,0.5,i%2?'#e8c98a':'#d9a84e',-1.05+i*0.35,0.8,0); br.rotation.z=(i-3)*0.14}
  box(g,2.5,0.55,0.75,'#b03a2e',0,1.95,0)
  g.userData={carried:true}; texturize(g); return g
}
function selang(){
  const g=new T.Group()
  const hose=new T.Mesh(new T.TorusGeometry(2.2,0.34,10,26),mat('#2e7d4f',0.55)); hose.position.y=2.3; g.add(hose)
  const nozzle=new T.Mesh(new T.CylinderGeometry(0.3,0.55,1.7,10),mat('#c9a24a',0.4)); nozzle.rotation.z=-1.1; nozzle.position.set(2.6,3.6,0); g.add(nozzle)
  const spray=[]
  for(let i=0;i<16;i++){const s=new T.Mesh(new T.SphereGeometry(0.3,10,8),
      new T.MeshBasicMaterial({color:'#a8dcff',transparent:true,opacity:0.85}))
    s.userData.ph=i/16; g.add(s); spray.push(s)}
  g.userData={carried:true,spray}; texturize(g); return g
}
function awanBesar(){
  const g=new T.Group()
  for(const [dx,dy,r] of [[0,0,4.6],[4.6,0.7,3.3],[-4.6,0.6,3.1],[2.2,2.2,3.0],[-2.4,2.0,2.7],[7.6,-0.4,2.2],[-7.6,-0.4,2.1]]){
    const s=new T.Mesh(new T.SphereGeometry(r,16,12),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.97}))
    s.position.set(dx,dy,0); s.scale.y=0.58; g.add(s)}
  g.userData={carried:true}; return g
}
function sungai(){
  const g=new T.Group()
  box(g,42,0.45,6.4,'#8a6a42',0,0,0)
  const water=box(g,42,0.4,4.6,'#3d9be8',0,0.32,0)
  const ripples=[]
  for(let i=0;i<9;i++){const r=new T.Mesh(new T.TorusGeometry(0.85,0.11,6,18),
      new T.MeshBasicMaterial({color:'#dff4ff',transparent:true,opacity:0.85}))
    r.rotation.x=Math.PI/2; r.position.set(-18+i*4.6,0.6,((i*37)%30)/10-1.5); r.userData.ph=i*0.8; g.add(r); ripples.push(r)}
  for(let i=0;i<8;i++){const rock=new T.Mesh(new T.SphereGeometry(0.9+((i*29)%50)/60,12,9),mat('#9aa0aa',0.7))
    rock.position.set(-19+i*5.4,0.5,i%2?2.9:-2.9); rock.scale.y=0.65; g.add(rock)}
  g.userData={carried:true,water,ripples}; texturize(g); return g
}
function mejaReparasi(){
  const g=new T.Group()
  box(g,8.6,0.55,3.6,'#a8763e',0,3.5,0)
  for(const dx of[-3.8,3.8])for(const dz of[-1.4,1.4]) box(g,0.5,3.5,0.5,'#7a5230',dx,1.75,dz)
  for(const [dx,col] of [[-2.8,'#e8392c'],[0,'#3d8bfd'],[2.8,'#57d977']]){
    const um=new T.Mesh(new T.ConeGeometry(1.7,1.1,12,1,true),new T.MeshStandardMaterial({color:col,side:T.DoubleSide,roughness:0.55}))
    um.rotation.z=Math.PI; um.position.set(dx,4.6,0); g.add(um)
    const p=new T.Mesh(new T.CylinderGeometry(0.11,0.11,2.6,6),mat('#5a4630')); p.position.set(dx+1.1,4.0,0.9); p.rotation.z=1.25; g.add(p)}
  const lamp=new T.Mesh(new T.SphereGeometry(0.6,12,10),new T.MeshBasicMaterial({color:'#ffe9a8'})); lamp.position.set(0,6.6,-0.6); g.add(lamp)
  box(g,0.16,2.6,0.16,'#5a4630',0,5.2,-0.6)
  g.userData={carried:true}; texturize(g); return g
}
export default {
  async create({THREE,scene,render}){
    setThree(THREE); await loadFonts()
    await loadModels(['rumah_kampung','house_suburban','pagar_kebun','mailbox','flower_planter'])
    const w=world({kind:'suburb',theme:'day',seed:4242,clearStage:{x:0,z:0,rx:38,rz:30}})
    scene.add(w.root); w.root.visible=false; scene.fog=w.fog
    const S={mood:w.mood,mouth:await loadMouth(),world:w}
    const L=life(w,{people:0,cars:0,seed:424,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
    const C=(o)=>{const c=Classic(o); scene.add(c.root); return c}
    S.mamad=C({name:'mamad',skin:'#c98d5f',top:{kind:'hoodie',color:'#f06423'},pants:{kind:'jeans',color:'#2b3a55',shoes:'#f2f2f2',sole:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:0.95,seed:11})
    S.mamadLain=C({name:'mamad-lain',skin:'#c98d5f',top:{kind:'hoodie',color:'#3d8bfd'},pants:{kind:'jeans',color:'#2b3a55',shoes:'#f2f2f2',sole:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:0.95,seed:12})
    S.tukang=C({name:'tukang-payung',skin:'#d3ab88',body:'elder',top:{kind:'pedagang',color:'#0e7c86'},pants:{kind:'jeans',color:'#4a3a2e',shoes:'#3a2c20',sole:'#ffffff'},hair:{style:'short',color:'#e8e8e8'},scale:0.94,seed:88})
    S.tukang.wear('beard','#f2f2f2')
    S.tini=C({name:'bu-tini',skin:'#d3ab88',top:{kind:'pedagang',color:'#3e9e4f'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'bob',color:'#2a1c14'},scale:0.92,seed:61})
    S.sinta=C({name:'sinta',skin:'#d3ab88',top:{kind:'tee',color:'#ef5da8'},pants:{kind:'skirt',color:'#7b2d8b',shoes:'#ffffff',sole:'#e8392c'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.95,seed:23})
    S.ibu=C({name:'ibu',skin:'#d3ab88',top:{kind:'pedagang',color:'#31556e'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'none'},scale:0.92,seed:91})
    S.ibu.wear('hijab','#7b8ba0')
    S.budi=C({name:'budi',skin:'#c98d5f',top:{kind:'tee',color:'#3d8bfd'},pants:{kind:'jeans',color:'#3a3f4a',shoes:'#ffffff'},hair:{style:'messy',color:'#1d1a1c'},scale:0.94,seed:37})
    S.satpam=C({name:'pak-satpam',skin:'#b98b68',top:{kind:'ojek',color:'#1f3a5f'},pants:{kind:'jeans',color:'#22242c',shoes:'#14161c',sole:'#ffffff'},hair:{style:'none'},scale:1.0,seed:47})
    S.satpam.wear('cap','#1f3a5f')
    S.all=[S.mamad,S.mamadLain,S.tukang,S.tini,S.sinta,S.ibu,S.budi,S.satpam,...L.people]
    S.kota=kotaSet(); scene.add(S.kota)
    S.kotaAtas=kotaSet(); scene.add(S.kotaAtas)
    S.danau=danauLangit(); scene.add(S.danau)
    S.payung=payungRaksasa(); scene.add(S.payung)
    S.payungKecil=payungKecil(); scene.add(S.payungKecil)
    S.hujan=hujan(); scene.add(S.hujan)
    S.selokanKotor=selokan(false); scene.add(S.selokanKotor)
    S.selokanBersih=selokan(true); scene.add(S.selokanBersih)
    S.kantong1=kantongSampah(); scene.add(S.kantong1)
    S.kantong2=kantongSampah(); scene.add(S.kantong2)
    S.sapu=sapu(); scene.add(S.sapu)
    S.selang=selang(); scene.add(S.selang)
    S.awan=awanBesar(); scene.add(S.awan)
    S.sungai=sungai(); scene.add(S.sungai)
    S.meja=mejaReparasi(); scene.add(S.meja)
    S.ikan1=ikan('#f28c28'); scene.add(S.ikan1)
    S.ikan2=ikan('#ef5da8'); scene.add(S.ikan2)
    S.angkot=angkot(); scene.add(S.angkot)
    S.kucing=kucing(); scene.add(S.kucing)
    const drop=new T.Mesh(new T.SphereGeometry(0.55,12,10),new T.MeshBasicMaterial({color:'#a8dcff',transparent:true,opacity:0.95}))
    drop.scale.y=1.5; drop.userData={carried:true}; scene.add(drop); S.keringat=drop
    const key=new THREE.DirectionalLight(0xfff0d0,0.95); key.position.set(-14,24,14); scene.add(key)
    const fill=new THREE.DirectionalLight(0xffd9a0,0.5); fill.position.set(14,10,14); scene.add(fill)
    const rim=new THREE.DirectionalLight(0x8fb8e8,0.5); rim.position.set(0,18,-16); scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xcfe4ff,0x6a7a5a,0.65))
    const mkSign=(txt,bg,fg,w=10.5)=>{const s=sign(txt,w,2.0,bg,fg,165); s.userData.carried=true; scene.add(s); return s}
    S.signDanau=mkSign('DANAU LANGIT!','#0e7c86','#ffffff',10.5)
    S.signTerbalik=mkSign('KOTA TERBALIK!','#7b5ea7','#ffffff',11)
    S.signLangitLangit=mkSign('JALAN DI LANGIT-LANGIT','#7b5ea7','#ffe9a8',13)
    S.signMamadLain=mkSign('MAMAD LAIN?!','#3d8bfd','#ffffff',10)
    S.signPayung=mkSign('PAYUNG RAKSASA','#e8392c','#ffffff',11)
    S.signDitampung=mkSign('HUJAN DITAMPUNG','#0e7c86','#ffe9a8',11.5)
    S.signTukang=mkSign('TUKANG PAYUNG','#0e7c86','#ffffff',11)
    S.signDibalik=mkSign('DIBALIK DIA!','#e8392c','#ffe9a8',10)
    S.signMampet=mkSign('SELOKAN MAMPET','#7a5230','#ffe9a8',11.5)
    S.signBuang=mkSign('BUANG KE SELOKAN','#b03a2e','#ffffff',12)
    S.signHujanTerbalik=mkSign('HUJAN TERBALIK','#31556e','#bfe8ff',11.5)
    S.signNggakMarah=mkSign('NGGAK MARAH','#2e7d4f','#ffffff',10.5)
    S.signTurun=mkSign('TURUN LAGI','#31556e','#ffe9a8',9.5)
    S.signBersihkan=mkSign('BERSIHKAN!','#2e7d4f','#ffffff',10)
    S.signSemprot=mkSign('SEMPROT!','#0e7c86','#ffffff',9)
    S.signLega=mkSign('SELOKAN LEGA!','#2e7d4f','#ffe9a8',11)
    S.signPelan=mkSign('PELAN-PELAN...','#0e7c86','#ffffff',10)
    S.signNormal=mkSign('NORMAL LAGI!','#2e7d4f','#ffffff',10.5)
    S.signIkanPulang=mkSign('IKAN PULANG!','#0e7c86','#ffe9a8',10.5)
    S.signJadiAwan=mkSign('JADI AWAN','#31556e','#ffffff',9.5)
    S.signSampaiJumpa=mkSign('SAMPAI JUMPA!','#7b5ea7','#ffffff',11)
    S.signSatuNaik=mkSign('SATU MASIH NAIK','#31556e','#bfe8ff',11.5)
    S.signKeringat=mkSign('KERINGAT GUE...','#e8392c','#ffe9a8',11)
    S.props=[S.kota,S.kotaAtas,S.danau,S.payung,S.payungKecil,S.hujan,S.selokanKotor,S.selokanBersih,
      S.kantong1,S.kantong2,S.sapu,S.selang,S.awan,S.sungai,S.meja,S.ikan1,S.ikan2,S.angkot,S.kucing,S.keringat,
      S.signDanau,S.signTerbalik,S.signLangitLangit,S.signMamadLain,S.signPayung,S.signDitampung,S.signTukang,
      S.signDibalik,S.signMampet,S.signBuang,S.signHujanTerbalik,S.signNggakMarah,S.signTurun,S.signBersihkan,
      S.signSemprot,S.signLega,S.signPelan,S.signNormal,S.signIkanPulang,S.signJadiAwan,S.signSampaiJumpa,
      S.signSatuNaik,S.signKeringat]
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
    const wave=(c,ry)=>{const a=Math.sin(t*7+ry)*18;c.pose({armL:[16,10],armR:[150+a,14],head:[-6+sway(1,2),ry,sway(2,3)],torso:[2,0,sway(3,2)]});breathe(c,ry)}
    const acts=[['naik','danau'],['baliknya','terbalik'],['jalan','langit-langit'],['melambai','atap'],['payung','raksasa'],['menampung','hujan'],['duduk','tukang'],['membalik','kemarin'],['selokan','mampet'],['membuang','sampah'],['merasakan','terbalik'],['marah','mengangguk'],['turun','membersihkan'],['menyapu','mengangkat'],['menyemprot','mengalir'],['terangkat','lega'],['tersenyum','membalik'],['berhenti','normal'],['Ikan-ikan','sungai'],['menyusut','awan'],['melambai','hilang'],['cuma','atas'],['Keringat','mampet']]
    const n=d.cut(acts[k][0],acts[k][1])
    d.actionAt(acts[k][0],'a1x',()=>{}); d.actionAt(acts[k][1],'a2x',()=>{})
    for(const K of [S.kota.userData,S.kotaAtas.userData]){
      K.clouds.forEach((cl,i)=>{cl.position.x=-21+i*8.4+Math.sin(t*0.25+i*1.7)*1.3})
      K.tLights.green.material.color.set('#57d977')
      K.warungGlow.material.opacity=0.14+Math.sin(t*4)*0.04}
    S.kucing.userData.tail.rotation.z=0.7+Math.sin(t*4.2)*0.22
    // danau: ikan mengorbit, gelembung naik
    const DN=S.danau.userData
    DN.fishes.forEach(f=>{const o=f.userData.orbit,a=o.ph+t*o.sp
      f.position.set(Math.cos(a)*o.r,Math.sin(t*2+o.ph)*0.4,Math.sin(a)*o.r*0.42)
      f.rotation.y=-a+(Math.cos(a)>0?0:0); f.rotation.z=Math.sin(t*3+o.ph)*0.12
      f.userData.tail.rotation.y=Math.sin(t*8+o.ph)*0.4})
    DN.bubbles.forEach(b=>{const u=b.userData
      b.position.set(Math.cos(u.a)*u.r,-0.6+((t*0.55+u.ph)%1.6),Math.sin(u.a)*u.r*0.42)})
    // hujan naik (dir=1) / turun (dir=-1)
    const rainDir=(k>=17)?-1:1
    S.hujan.userData.drops.forEach(dr=>{const u=dr.userData
      const yy=((u.ph+t*u.sp*rainDir)%22+22)%22
      dr.position.set(u.x,yy,u.z); dr.rotation.z=rainDir>0?0.12:-0.12})
    S.selang.userData.spray.forEach(s=>{const u=(t*0.9+s.userData.ph)%1
      s.position.set(3.1+u*6.5,3.9+Math.sin(u*Math.PI)*1.6-u*3.4,Math.sin(u*9+s.userData.ph*20)*0.7)
      s.scale.setScalar(0.7+u*1.3); s.material.opacity=0.85*(1-u*0.55)})
    for(const grp of [S.selokanBersih,S.sungai]) grp.userData.ripples.forEach(r=>{
      const u=((t*0.5+r.userData.ph)%1); r.scale.setScalar(0.6+u*1.5); r.material.opacity=0.8*(1-u)})
    const wide=(side=1)=>cam([side*(4.2-bp*1.0),7.4-bp*0.5,21.5-bp*1.6],[side*bp*0.5,5.6,-1.5],62)
    const mid=(side=1)=>cam([side*(5.8-bp*1.2),6.2-bp*0.4,16.5-bp*1.4],[0.2,5.2,-0.6],58)
    const sky=(side=1)=>cam([side*(3.5-bp*0.8),7.2,24-bp*1.6],[0,10.5,-2],66)
    const kotaAtas=(s=0.8,y=40)=>{put(S.kotaAtas,0,y,-11,0,s); S.kotaAtas.rotation.z=Math.PI}
    const terbalik=(c,x,y,z,ry,face)=>{show(c,x,y,z,ry,face); c.root.rotation.z=Math.PI; c.airborne=true; c.touching=true}
    const payungAt=(x,z,s=1,flip=0)=>{put(S.payung,x,17.5*s,z,0,s)
      S.payung.userData.canopy.rotation.x=flip*Math.PI
      S.payung.userData.water.visible=flip<0.4}

    if(k===0){put(S.kota,0,0,0); put(S.signDanau,1.8,15.6,-6,0,0.9); put(S.danau,0,19.5,-5,0,0.95); put(S.hujan,0,0,3)
      show(S.mamad,-3.6,2.5+bp*8.5,5.6,14,F(n,['determined','oh','shock'])); up(S.mamad,12); S.mamad.airborne=true
      show(S.sinta,5.4,0,4.0,-14,F(n,['oh','shock','oh'])); point(S.sinta,-22)
      put(S.kucing,9.6,0,3.6,-14,0.95)
      sky(-1)
    }else if(k===1){put(S.kota,0,0,0); kotaAtas(0.8,37); put(S.signTerbalik,0,15.8,-4); put(S.danau,0,18.5,-6,0,0.62)
      show(S.mamad,-4.8,0,5.6,14,F(n,['oh','shock','scared'])); lookUp(S.mamad,12)
      terbalik(S.mamadLain,5.2,19.5,3.2,-14,F(n,['happy','smile','happy'])); wave(S.mamadLain,-12); S.mamadLain.root.rotation.z=Math.PI
      sky(1)
    }else if(k===2){put(S.kota,0,0,0); kotaAtas(); put(S.signLangitLangit,0,15.0,-4)
      terbalik(S.budi,-6.5+bp*5.5,19.5,3.4,10,F(n,['smile','happy','smile'])); S.budi.walk(t*6.5,26); S.budi.root.rotation.z=Math.PI
      terbalik(S.sinta,4.5-bp*4.5,19.5,1.6,-12,F(n,['happy','smile','happy'])); S.sinta.walk(t*6.5+2,26); S.sinta.root.rotation.z=Math.PI
      show(S.mamad,-0.5,0,6.2,10,F(n,['oh','shock','oh'])); lookUp(S.mamad,10)
      sky(-1)
    }else if(k===3){put(S.kota,0,0,0); kotaAtas(0.85,41); put(S.signMamadLain,0,16.2,-4)
      terbalik(S.mamadLain,3.4,19.5,4.2,-16,F(n,['happy','laugh','happy'])); wave(S.mamadLain,-14); S.mamadLain.root.rotation.z=Math.PI
      show(S.mamad,-4.6,0,5.6,16,F(n,['oh','shock','happy'])); wave(S.mamad,14)
      sky(1)
    }else if(k===4){put(S.kota,0,0,0); kotaAtas(0.72,42); put(S.signPayung,-4.5,16.0,-4); payungAt(5.6,-1,1.0)
      show(S.mamad,-5.4,0,5.8,18,F(n,['oh','shock','oh'])); point(S.mamad,26)
      show(S.tukang,-0.6,0,3.2,14,F(n,['oh','smile','oh'])); gest(S.tukang,12)
      sky(-1)
    }else if(k===5){put(S.kota,0,0,0); put(S.signDitampung,-1,16.0,-4); payungAt(5.6,-1,1.0); put(S.hujan,2,0,2)
      show(S.mamad,-4.2,0,5.8,18,F(n,['oh','shock','oh'])); lookUp(S.mamad,16)
      show(S.sinta,0.4,0,3.6,14,F(n,['oh','scared','oh'])); point(S.sinta,22)
      sky(1)
    }else if(k===6){put(S.kota,0,0,0); put(S.signTukang,-2.5,16.0,-5,0,0.85); payungAt(6.4,-2,0.95); put(S.meja,1.2,0,1.2)
      show(S.tukang,1.2,0,5.4,12,F(n,['oh','sad','oh'])); shy(S.tukang,10)
      show(S.mamad,-5.2,0,5.8,16,F(n,['oh','smile','oh'])); gest(S.mamad,14)
      wide(-1)
    }else if(k===7){put(S.kota,0,0,0); put(S.signDibalik,-2.5,16.0,-5,0,0.85); payungAt(7.0,-2,0.8,bp)
      show(S.tukang,0.2,0,4.6,16,F(n,['determined','oh','sad']))
      S.tukang.pose({armL:[96+sway(1,4),18],armR:[96-sway(1,4),18],head:[-12,16,sway(2,2)],torso:[4,0,0]}); breathe(S.tukang,3)
      show(S.mamad,-5.6,0,5.8,18,F(n,['oh','shock','scared'])); up(S.mamad,16)
      sky(1)
    }else if(k===8){put(S.kota,0,0,0); put(S.signMampet,0,15.2,-5); put(S.selokanKotor,0,0,8.6)
      put(S.kantong1,-3.4,0.4,8.4,20,1.0); put(S.kantong2,3.8,0.4,8.8,-15,0.9)
      show(S.mamad,-4.6,0,4.6,16,F(n,['oh','sad','oh'])); sad(S.mamad,14)
      show(S.tini,6.2,0,3.8,-14,F(n,['sad','oh','sad'])); shy(S.tini,-12)
      wide(1)
    }else if(k===9){put(S.kota,0,0,0); put(S.signBuang,0,15.2,-5); put(S.selokanKotor,0,0,8.6)
      put(S.kantong1,-1.5+bp*1.5,3.0+Math.sin(bp*Math.PI)*2.6,7.2,bp*160,0.72)
      put(S.kantong2,6.2,0.4,8.8,-15,0.9)
      show(S.budi,-5.4,0,4.4,18,F(n,['oh','smirk','oh'])); point(S.budi,24)
      show(S.ibu,1.2,0,3.6,-12,F(n,['oh','sad','oh'])); gest(S.ibu,-10)
      show(S.mamad,7.2,0,5.2,-16,F(n,['oh','shock','sad'])); shrug(S.mamad,-14)
      wide(-1)
    }else if(k===10){put(S.kota,0,0,0); put(S.signHujanTerbalik,0,16.0,-4); put(S.hujan,0,0,3)
      put(S.payungKecil,3.4,8.6,4.4,0,1.0)
      show(S.mamad,-4.8,0,5.6,14,F(n,['oh','shock','oh'])); lookUp(S.mamad,12)
      show(S.sinta,3.4,0,4.4,-12,F(n,['oh','scared','oh'])); up(S.sinta,-10)
      sky(1)
    }else if(k===11){put(S.kota,0,0,0); put(S.signNggakMarah,-2.5,16.0,-5,0,0.85); payungAt(7.2,-2,0.85)
      show(S.mamad,-4.4,0,5.8,16,F(n,['oh','smile','happy']))
      S.mamad.pose({armL:[44+sway(1,3),20],armR:[44-sway(1,3),20],head:[10+Math.sin(t*3.4)*7,16,0],torso:[8,0,0]}); breathe(S.mamad,2)
      show(S.tukang,0.8,0,4.4,14,F(n,['oh','shock','smile'])); shy(S.tukang,12)
      wide(-1)
    }else if(k===12){put(S.kota,0,0,0); put(S.signTurun,-3,16.0,-4); put(S.danau,0,20.5,-5,0,0.95); put(S.hujan,0,0,3)
      show(S.mamad,-3.6,10.5-bp*9.0,5.6,14,F(n,['determined','oh','smile'])); up(S.mamad,12); S.mamad.airborne=true
      show(S.tini,3.6,0,4.2,-14,F(n,['oh','shock','happy'])); wave(S.tini,-12)
      show(S.satpam,8.4,0,3.0,-16,F(n,['oh','smile','happy'])); gest(S.satpam,-14)
      sky(1)
    }else if(k===13){put(S.kota,0,0,0); put(S.signBersihkan,0,15.2,-5); put(S.selokanKotor,0,0,9.2)
      put(S.sapu,-3.2,0,6.4,0,1.0); S.sapu.rotation.z=0.35+Math.sin(t*4.5)*0.22
      show(S.tini,-5.2,0,4.8,18,F(n,['determined','oh','smile']))
      S.tini.pose({armL:[72+Math.sin(t*4.5)*14,24],armR:[72-Math.sin(t*4.5)*14,24],head:[12,16,sway(2,3)],torso:[12,0,sway(3,3)]}); breathe(S.tini,1)
      put(S.kantong1,2.2,2.2+bp*2.4,7.0,10,0.8)
      show(S.sinta,2.2,0,4.4,-14,F(n,['determined','oh','happy']))
      S.sinta.pose({armL:[118+sway(1,4),20],armR:[118-sway(1,4),20],head:[-8,-12,sway(2,2)],torso:[-3,0,0]}); breathe(S.sinta,2)
      show(S.mamad,6.8,0,5.0,-16,F(n,['oh','smile','happy'])); gest(S.mamad,-14)
      wide(-1)
    }else if(k===14){put(S.kota,0,0,0); put(S.signSemprot,-3,15.2,-5); put(S.selokanBersih,0,0,9.2)
      put(S.selang,-2.8,0,6.2,0,1.05)
      show(S.satpam,-5.6,0,4.6,18,F(n,['determined','oh','happy']))
      S.satpam.pose({armL:[82+sway(1,4),22],armR:[82-sway(1,4),22],head:[6,16,sway(2,2)],torso:[8,0,0]}); breathe(S.satpam,3)
      show(S.mamad,4.8,0,5.2,-14,F(n,['oh','shock','happy'])); point(S.mamad,-20)
      show(S.budi,8.6,0,3.8,-16,F(n,['oh','smile','happy'])); clap(S.budi,-14)
      wide(1)
    }else if(k===15){put(S.kota,0,0,0); put(S.signLega,-1,15.2,-5); put(S.selokanBersih,0,0,9.2)
      put(S.kantong1,1.8,5.5+bp*4.5,6.8,bp*120,0.75)
      show(S.mamad,-5.2,0,5.4,14,F(n,['oh','smile','happy'])); up(S.mamad,12)
      show(S.tini,0.4,0,4.2,-12,F(n,['happy','laugh','happy'])); clap(S.tini,-10)
      show(S.sinta,5.8,0,3.6,-14,F(n,['happy','smile','happy'])); clap(S.sinta,-12)
      wide(-1)
    }else if(k===16){put(S.kota,0,0,0); kotaAtas(0.72,42); put(S.signPelan,-2.5,16.0,-5,0,0.85); payungAt(7.0,-2,0.8,bp)
      show(S.tukang,0.2,0,4.6,16,F(n,['smile','happy','smile']))
      S.tukang.pose({armL:[96+sway(1,4),18],armR:[96-sway(1,4),18],head:[-12,16,sway(2,2)],torso:[4,0,0]}); breathe(S.tukang,3)
      show(S.mamad,-5.6,0,5.8,18,F(n,['oh','smile','happy'])); lookUp(S.mamad,16)
      sky(1)
    }else if(k===17){put(S.kota,0,0,0); put(S.signNormal,-1.5,16.0,-4); payungAt(7.0,-2,0.82,1); put(S.hujan,0,0,3)
      show(S.mamad,-4.8,0,5.6,12,F(n,['oh','smile','happy'])); up(S.mamad,10)
      show(S.sinta,0.6,0,4.2,-12,F(n,['happy','laugh','happy'])); clap(S.sinta,-10)
      show(S.tini,5.6,0,3.4,-14,F(n,['laugh','happy','laugh'])); clap(S.tini,-12)
      sky(-1)
    }else if(k===18){put(S.kota,0,0,0); put(S.signIkanPulang,0,16.0,-4); put(S.sungai,0,0,9.4); put(S.danau,0,20.5,-6,0,0.75)
      put(S.ikan1,-6+bp*7,15.5-bp*12.5,6.4,-18,1.15); S.ikan1.rotation.z=-0.5+bp*0.4; S.ikan1.userData.tail.rotation.y=Math.sin(t*9)*0.45
      put(S.ikan2,5-bp*4,17-bp*13.5,7.6,165,1.0); S.ikan2.rotation.z=0.5-bp*0.4; S.ikan2.userData.tail.rotation.y=Math.sin(t*9+2)*0.45
      show(S.mamad,-4.2,0,6.4,16,F(n,['oh','smile','happy'])); wave(S.mamad,14)
      cam([3.5-bp*0.8,7.6,23-bp*1.6],[-1,8.2,-1],64)
    }else if(k===19){put(S.kota,0,0,0); put(S.signJadiAwan,-3,16.0,-4)
      put(S.danau,2.5,20-bp*1.5,-5,0,0.95-bp*0.55)
      put(S.awan,2.5,20.5,-6.5,0,0.55+bp*0.5)
      show(S.mamad,-5.2,0,5.6,14,F(n,['oh','shock','smile'])); lookUp(S.mamad,12)
      show(S.sinta,0.2,0,4.0,-12,F(n,['oh','smile','happy'])); point(S.sinta,-20)
      sky(-1)
    }else if(k===20){put(S.kota,0,0,0); kotaAtas(0.8,40); put(S.signSampaiJumpa,0,15.6,-4)
      put(S.awan,0,21.5,-3.5,0,1.25)
      terbalik(S.mamadLain,6.4,18.5,4.6,-16,F(n,['happy','smile','happy'])); wave(S.mamadLain,-14); S.mamadLain.root.rotation.z=Math.PI
      show(S.mamad,-4.8,0,5.6,14,F(n,['oh','smile','happy'])); wave(S.mamad,12)
      sky(1)
    }else if(k===21){put(S.kota,0,0,0); put(S.signSatuNaik,0.5,15.0,-6,0,0.85); put(S.selokanBersih,0,0,9.6)
      put(S.keringat,-0.4,7.8+bp*3.6,6.8,0,1.0)
      show(S.mamad,-3.4,0,5.4,12,F(n,['oh','smirk','oh'])); shrug(S.mamad,10)
      show(S.sinta,3.2,0,3.8,-14,F(n,['oh','smile','oh'])); gest(S.sinta,-12)
      put(S.kucing,-9.0,0,4.0,8,0.95)
      mid(-1)
    }else{put(S.kota,0,0,0); put(S.signKeringat,-0.5,14.8,-5); put(S.selokanKotor,0,0,10.2)
      put(S.kantong1,5.6,0.4,9.8,-15,0.85)
      put(S.keringat,1.7,8.0+bp*4.2,7.4,0,1.2)
      show(S.mamad,-2.8,0,5.2,14,F(n,['oh','smirk','happy']))
      S.mamad.pose({armL:[44+sway(1,3),24],armR:[44-sway(1,3),24],head:[-10,12,sway(2,3)],torso:[5,0,0]}); breathe(S.mamad,2)
      show(S.sinta,6.8,0,3.6,-16,F(n,['smile','laugh','happy'])); gest(S.sinta,-12)
      if(n>=1)d.closeUp(S.mamad,{side:-14,tight:1.05}); else mid(-1)
    }
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(((t+i*1.31)%3.7)<0.12)})
    S.mood('day',[0,0,-2])
    S.tone='warm'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'warm',amount:0.35}); captions(env)},
}
