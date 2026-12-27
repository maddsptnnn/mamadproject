// Episode 39 "Yang Menahan Suara Kota Ternyata..." Bagian 3 (final) — penjaga tua
// menahan suara kota di kantong bercahaya; bisikan terima kasih, suara pulang satu-satu.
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

// ---------- INTERIOR MENARA JAM: roda gigi, pendulum, lentera ----------
function gear(r,col,teeth){
  const g=new T.Group()
  const ring=new T.Mesh(new T.TorusGeometry(r,r*0.16,10,36),mat(col,0.45)); g.add(ring)
  const hub=new T.Mesh(new T.CylinderGeometry(r*0.3,r*0.3,0.7,18),mat('#7a5230',0.5)); hub.rotation.x=Math.PI/2; g.add(hub)
  for(let i=0;i<6;i++){const sp=box(g,r*1.85,r*0.17,0.45,col,0,0,0); sp.rotation.z=i*Math.PI/6*2}
  for(let i=0;i<teeth;i++){const a=i/teeth*Math.PI*2
    const th=box(g,r*0.34,r*0.3,0.6,col,Math.cos(a)*r*1.13,Math.sin(a)*r*1.13,0); th.rotation.z=a}
  const jewel=new T.Mesh(new T.SphereGeometry(r*0.17,12,10),new T.MeshBasicMaterial({color:'#ffd94a'})); jewel.position.z=0.5; g.add(jewel)
  g.userData={carried:true}; return g
}
function menaraSet(){
  const g=new T.Group()
  box(g,58,0.4,32,'#8a6a42',0,-0.2,3)
  for(let i=0;i<12;i++) box(g,58,0.46,0.28,i%2?'#96683a':'#7a5c3e',0,-0.16,-9+i*2.4)
  const rug=new T.Mesh(new T.CylinderGeometry(7.5,7.5,0.22,28),mat('#b03a2e')); rug.position.set(0,0.11,4); rug.scale.z=0.62; g.add(rug)
  const rug2=new T.Mesh(new T.CylinderGeometry(5.6,5.6,0.26,28),mat('#e8c98a')); rug2.position.set(0,0.13,4); rug2.scale.z=0.62; g.add(rug2)
  box(g,60,32,3.5,'#c9a06a',0,15,-12)
  for(let r=0;r<9;r++) box(g,60,0.42,0.3,r%2?'#b8874e':'#d9b47e',0,2.2+r*3.4,-10.15)
  for(let c=0;c<11;c++) box(g,0.42,32,0.3,'#b8874e',-26+c*5.2,15,-10.18)
  // jendela lengkung bercahaya pagi
  for(const wx of[-17,0,17]){
    box(g,6.4,11,0.4,'#7a5230',wx,17.5,-10.0)
    box(g,5.4,10,0.45,'#bfe8ff',wx,17.5,-9.95)
    const arch=new T.Mesh(new T.CylinderGeometry(2.7,2.7,0.45,20),new T.MeshBasicMaterial({color:'#dff4ff'}))
    arch.rotation.x=Math.PI/2; arch.position.set(wx,22.5,-9.95); g.add(arch)
    box(g,0.35,10,0.5,'#7a5230',wx,17.5,-9.9); box(g,5.4,0.35,0.5,'#7a5230',wx,17.5,-9.9)
    const glow=new T.Mesh(new T.SphereGeometry(4.6,16,12),new T.MeshBasicMaterial({color:'#ffe9a8',transparent:true,opacity:0.16}))
    glow.position.set(wx,18,-8.6); g.add(glow)}
  // balok kayu + atap
  for(const bx of[-20,-10,0,10,20]) box(g,1.1,30,1.1,'#7a5230',bx,15,-9.2)
  box(g,60,1.6,2.2,'#7a5230',0,27.5,-9.2); box(g,60,1.4,2.0,'#7a5230',0,11.2,-9.4)
  // roda gigi besar kiri-kanan
  const gears=[]
  for(const [gx,gy,r,col,teeth] of [[-12.5,15.5,5.2,'#c9a24a',14],[12.5,16.5,4.4,'#b8874e',12],[-19.5,8.5,3.2,'#a8763e',10],[19.5,9,3.6,'#c9a24a',11],[0,23.5,3.0,'#d9b47e',10]]){
    const gr=gear(r,col,teeth); gr.position.set(gx,gy,-8.4); g.add(gr); gears.push(gr)}
  // pendulum tengah
  const pendulum=new T.Group(); pendulum.position.set(0,24,-8.8); g.add(pendulum)
  box(pendulum,0.4,13,0.4,'#7a5230',0,-6.5,0)
  const bob=new T.Mesh(new T.CylinderGeometry(2.3,2.3,0.7,24),mat('#c9a24a',0.35)); bob.rotation.x=Math.PI/2; bob.position.y=-13.4; pendulum.add(bob)
  const bobIn=new T.Mesh(new T.CylinderGeometry(1.5,1.5,0.8,20),new T.MeshBasicMaterial({color:'#ffe9a8'})); bobIn.rotation.x=Math.PI/2; bobIn.position.y=-13.4; pendulum.add(bobIn)
  // tangga spiral kiri
  for(let i=0;i<8;i++) box(g,5.4,0.55,2.0,'#a8763e',-16.5,0.8+i*1.35,7.5-i*1.9)
  box(g,0.4,12,0.4,'#7a5230',-13.6,5.5,1.5)
  const rail=box(g,0.3,0.3,15,'#7a5230',-13.6,8.2,0.8); rail.rotation.x=0.62
  // lentera gantung
  const lanterns=[]
  for(const lx of[-9,-3,3,9]){
    box(g,0.14,5.5,0.14,'#5a4630',lx,24.6,-5.5)
    const lamp=new T.Mesh(new T.SphereGeometry(1.05,16,12),new T.MeshBasicMaterial({color:'#ffe9a8'})); lamp.position.set(lx,21.4,-5.5); g.add(lamp); lanterns.push(lamp)
    const halo=new T.Mesh(new T.SphereGeometry(3.0,16,12),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.18})); halo.position.copy(lamp.position); g.add(halo)
    const cap=new T.Mesh(new T.ConeGeometry(1.35,1.0,12),mat('#b03a2e')); cap.position.set(lx,22.7,-5.5); g.add(cap)}
  // peti, gulungan, jam kecil, tanaman
  for(const [px,pz,col] of [[-21,2,'#a8763e'],[-20,5.5,'#8a6a42'],[21,3,'#a8763e']]){
    box(g,4.6,3.4,4.2,col,px,1.7,pz); box(g,4.8,0.5,4.4,'#7a5230',px,3.6,pz); box(g,0.6,3.4,4.35,'#5a4630',px,1.7,pz)}
  for(let i=0;i<4;i++){const roll=new T.Mesh(new T.CylinderGeometry(0.55,0.55,5.2,12),mat('#f2e2c0'))
    roll.rotation.z=Math.PI/2; roll.position.set(20.5,4.6+i*0.95,-2.5); g.add(roll)}
  for(const px of[-23.5,23.5]){const pot=new T.Mesh(new T.CylinderGeometry(1.5,1.1,2.2,14),mat('#b03a2e')); pot.position.set(px,1.1,6); g.add(pot)
    const leaf=new T.Mesh(new T.SphereGeometry(2.0,14,10),mat('#3e9e4f')); leaf.position.set(px,4.2,6); g.add(leaf)
    const leaf2=new T.Mesh(new T.SphereGeometry(1.35,14,10),mat('#57c96a')); leaf2.position.set(px+1.1,5.3,6); g.add(leaf2)}
  g.userData={carried:true,gears,pendulum,lanterns}
  texturize(g); return g
}
// ---------- KANTONG SUARA bercahaya ----------
function kantongSuara(){
  const g=new T.Group()
  const body=new T.Mesh(new T.SphereGeometry(4.6,26,20),mat('#7b5ea7',0.5)); body.scale.set(1,1.08,0.92); body.position.y=4.6; g.add(body)
  for(let i=0;i<9;i++){const a=i/9*Math.PI*2
    const bulge=new T.Mesh(new T.SphereGeometry(1.55+((i*29)%40)/45,16,12),mat(i%2?'#8a6cb8':'#6d5296',0.5))
    bulge.position.set(Math.cos(a)*3.6,3.4+((i*37)%36)/12,Math.sin(a)*3.3); g.add(bulge)}
  const patch=box(g,2.6,2.6,0.3,'#e8c98a',-1.6,3.6,4.15); patch.rotation.z=0.2
  const patch2=box(g,2.0,2.0,0.3,'#ef5da8',2.1,6.1,3.85); patch2.rotation.z=-0.25
  const neck=new T.Mesh(new T.CylinderGeometry(1.55,2.5,2.6,18),mat('#6d5296',0.5)); neck.position.y=9.6; g.add(neck)
  const rope=new T.Mesh(new T.TorusGeometry(1.75,0.34,10,22),mat('#c9a24a',0.4)); rope.rotation.x=Math.PI/2; rope.position.y=9.0; g.add(rope)
  const mouth=new T.Mesh(new T.CylinderGeometry(1.5,1.5,0.35,18),new T.MeshBasicMaterial({color:'#fff3cf'})); mouth.position.y=10.95; g.add(mouth)
  const halo=new T.Mesh(new T.SphereGeometry(6.6,20,14),new T.MeshBasicMaterial({color:'#c9a8ff',transparent:true,opacity:0.16})); halo.position.y=5.2; g.add(halo)
  const orbs=[], cols=['#ffd94a','#7fe0d4','#f2a0c8','#a8d8ff','#ffb37f','#b8f2a0']
  for(let i=0;i<16;i++){const orb=new T.Mesh(new T.SphereGeometry(0.62+((i*23)%35)/55,14,10),
      new T.MeshBasicMaterial({color:cols[i%6],transparent:true,opacity:0.95}))
    orb.userData={a:i/16*Math.PI*2,r:5.3+((i*31)%30)/22,h:2.2+((i*41)%70)/11,sp:0.7+((i*17)%40)/55}
    g.add(orb); orbs.push(orb)}
  const rings=[]
  for(let i=0;i<3;i++){const ring=new T.Mesh(new T.TorusGeometry(5.9+i*0.85,0.13,8,44),
      new T.MeshBasicMaterial({color:cols[i*2],transparent:true,opacity:0.75}))
    ring.position.y=5.4; ring.rotation.x=Math.PI/2-0.35+i*0.3; g.add(ring); rings.push(ring)}
  g.userData={carried:true,orbs,rings,halo,mouth,body}
  texturize(g); return g
}
// ---------- AWAN SUARA berputar di atas menara ----------
function awanSuara(){
  const g=new T.Group(); const orbs=[], cols=['#ffd94a','#7fe0d4','#f2a0c8','#a8d8ff','#ffb37f','#b8f2a0','#ffffff']
  for(let i=0;i<30;i++){const orb=new T.Mesh(new T.SphereGeometry(0.55+((i*27)%45)/50,14,10),
      new T.MeshBasicMaterial({color:cols[i%7],transparent:true,opacity:0.95}))
    orb.userData={a:i/30*Math.PI*2,r:5.5+((i*37)%65)/10,h:Math.sin(i*2.3)*2.4,sp:0.55+((i*19)%40)/70}
    g.add(orb); orbs.push(orb)}
  const rings=[]
  for(let i=0;i<3;i++){const ring=new T.Mesh(new T.TorusGeometry(7.5+i*2.1,0.16,8,52),
      new T.MeshBasicMaterial({color:cols[i*2],transparent:true,opacity:0.55}))
    ring.rotation.x=Math.PI/2-0.28+i*0.24; g.add(ring); rings.push(ring)}
  const core=new T.Mesh(new T.SphereGeometry(2.6,18,14),new T.MeshBasicMaterial({color:'#fff3cf',transparent:true,opacity:0.5})); g.add(core)
  g.userData={carried:true,orbs,rings,core}
  return g
}
// jejak orb suara pulang (busur)
function jejakSuara(){
  const g=new T.Group(); const orbs=[], cols=['#ffd94a','#7fe0d4','#f2a0c8','#a8d8ff','#ffb37f']
  for(let i=0;i<9;i++){const u=i/8
    const orb=new T.Mesh(new T.SphereGeometry(0.95-u*0.45,14,10),new T.MeshBasicMaterial({color:cols[i%5],transparent:true,opacity:0.95}))
    orb.position.set(-7+u*14,Math.sin(u*Math.PI)*4.2,0); orb.userData.ph=i*0.8; g.add(orb); orbs.push(orb)}
  g.userData={carried:true,orbs}; return g
}
function ayam(){
  const g=new T.Group(); const col='#ffffff'
  const body=new T.Mesh(new T.SphereGeometry(1.9,18,14),mat(col,0.5)); body.scale.set(1.15,0.95,0.85); body.position.y=2.3; g.add(body)
  const head=new T.Group(); head.position.set(1.9,4.1,0); g.add(head)
  const skull=new T.Mesh(new T.SphereGeometry(1.05,16,12),mat(col,0.5)); head.add(skull)
  for(let i=0;i<3;i++){const comb=new T.Mesh(new T.SphereGeometry(0.42,10,8),mat('#e8392c')); comb.position.set(-0.45+i*0.45,1.05,0); head.add(comb)}
  const beak=new T.Mesh(new T.ConeGeometry(0.45,1.3,10),mat('#f28c28')); beak.rotation.z=-Math.PI/2; beak.position.set(1.35,-0.15,0); head.add(beak)
  const wattle=new T.Mesh(new T.SphereGeometry(0.42,10,8),mat('#e8392c')); wattle.scale.y=1.4; wattle.position.set(0.75,-1.0,0); head.add(wattle)
  for(const dz of[-0.72,0.72]) box(head,0.2,0.28,0.14,'#14161c',0.72,0.35,dz)
  for(let i=0;i<4;i++){const tail=box(g,2.4,0.5,0.28,i%2?'#e8a83c':'#c96a2e',-2.2,3.9,-0.75+i*0.5); tail.rotation.z=0.85-i*0.12}
  const wing=new T.Mesh(new T.SphereGeometry(1.25,14,10),mat('#f2e2c0',0.55)); wing.scale.set(1.25,0.8,0.35); wing.position.set(-0.2,2.5,1.45); g.add(wing)
  for(const dz of[-0.55,0.55]){box(g,0.22,1.5,0.22,'#f28c28',0.3,0.75,dz)
    for(let toe=0;toe<3;toe++){const t=box(g,0.95,0.16,0.18,'#f28c28',0.72,0.08,dz-0.3+toe*0.3); t.rotation.y=-0.5+toe*0.5}}
  g.userData={carried:true,head,wing}; texturize(g); return g
}
function sepeda(){
  const g=new T.Group(); const wheels=[]
  for(const dx of[-2.7,2.7]){
    const w=new T.Mesh(new T.TorusGeometry(1.65,0.2,10,28),mat('#22242c',0.5)); w.position.set(dx,1.65,0); g.add(w); wheels.push(w)
    for(let i=0;i<4;i++){const sp=box(g,3.1,0.13,0.13,'#cfd6dd',dx,1.65,0); sp.rotation.z=i*Math.PI/4}
    const hub=new T.Mesh(new T.SphereGeometry(0.34,10,8),mat('#c9a24a')); hub.position.set(dx,1.65,0); g.add(hub)}
  const bar=(x,y,len,rot,col='#e8392c')=>{const b=box(g,len,0.3,0.3,col,x,y,0); b.rotation.z=rot; return b}
  bar(0,3.6,5.6,0.06); bar(-1.5,2.7,3.6,0.85); bar(1.6,2.8,3.4,-0.95); bar(-2.7,3.1,3.0,1.35)
  box(g,1.7,0.45,0.9,'#7a5230',-2.9,4.85,0)
  bar(3.15,4.4,2.4,1.15,'#5a6472'); box(g,0.3,0.3,2.4,'#5a6472',3.85,5.35,0)
  const bell=new T.Mesh(new T.SphereGeometry(0.55,14,10),mat('#ffd94a',0.3)); bell.scale.y=0.7; bell.position.set(3.85,5.75,0.8); g.add(bell)
  box(g,2.2,1.7,1.9,'#c9a06a',4.6,3.9,0)
  for(let i=0;i<3;i++) box(g,2.3,0.22,2.0,'#a8763e',4.6,3.35+i*0.6,0)
  g.userData={carried:true,wheels,bell}; texturize(g); return g
}
function mangkok(){
  const g=new T.Group()
  const bowl=new T.Mesh(new T.CylinderGeometry(2.5,1.4,1.9,22),mat('#e8392c',0.4)); bowl.position.y=1.0; g.add(bowl)
  const soup=new T.Mesh(new T.CylinderGeometry(2.28,2.28,0.3,22),mat('#e8a83c',0.35)); soup.position.y=1.95; g.add(soup)
  for(let i=0;i<4;i++){const nd=new T.Mesh(new T.TorusGeometry(1.15-i*0.16,0.2,8,22),mat('#f2d38a',0.4))
    nd.rotation.x=Math.PI/2; nd.position.set(Math.sin(i*2.4)*0.55,2.18+i*0.16,Math.cos(i*1.9)*0.55); g.add(nd)}
  const egg=new T.Mesh(new T.SphereGeometry(0.8,14,10),mat('#ffffff')); egg.scale.y=0.55; egg.position.set(1.25,2.3,0.7); g.add(egg)
  const yolk=new T.Mesh(new T.SphereGeometry(0.42,12,8),mat('#f28c28')); yolk.scale.y=0.55; yolk.position.set(1.25,2.6,0.7); g.add(yolk)
  const steam=[]
  for(let i=0;i<6;i++){const s=new T.Mesh(new T.SphereGeometry(0.6,12,10),
    new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.5}))
    s.userData.ph=i/6; g.add(s); steam.push(s)}
  g.userData={carried:true,steam}; texturize(g); return g
}
export default {
  async create({THREE,scene,render}){
    setThree(THREE); await loadFonts()
    await loadModels(['rumah_kampung','house_suburban','pagar_kebun','mailbox','flower_planter'])
    const w=world({kind:'suburb',theme:'day',seed:3939,clearStage:{x:0,z:0,rx:38,rz:30}})
    scene.add(w.root); w.root.visible=false; scene.fog=w.fog
    const S={mood:w.mood,mouth:await loadMouth(),world:w}
    const L=life(w,{people:0,cars:0,seed:393,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
    const C=(o)=>{const c=Classic(o); scene.add(c.root); return c}
    S.mamad=C({name:'mamad',skin:'#c98d5f',top:{kind:'hoodie',color:'#f06423'},pants:{kind:'jeans',color:'#2b3a55',shoes:'#f2f2f2',sole:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:0.95,seed:11})
    S.penjaga=C({name:'penjaga-tua',skin:'#d3ab88',body:'elder',top:{kind:'pedagang',color:'#6d5296'},pants:{kind:'jeans',color:'#4a3a2e',shoes:'#3a2c20',sole:'#ffffff'},hair:{style:'short',color:'#e8e8e8'},scale:0.94,seed:99})
    S.penjaga.wear('beard','#f2f2f2'); S.penjaga.wear('glasses')
    S.tini=C({name:'bu-tini',skin:'#d3ab88',top:{kind:'pedagang',color:'#3e9e4f'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'bob',color:'#2a1c14'},scale:0.92,seed:61})
    S.sinta=C({name:'sinta',skin:'#d3ab88',top:{kind:'tee',color:'#ef5da8'},pants:{kind:'skirt',color:'#7b2d8b',shoes:'#ffffff',sole:'#e8392c'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.95,seed:23})
    S.ibu=C({name:'ibu',skin:'#d3ab88',top:{kind:'pedagang',color:'#31556e'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'none'},scale:0.92,seed:91})
    S.ibu.wear('hijab','#7b8ba0')
    S.budi=C({name:'budi',skin:'#c98d5f',top:{kind:'tee',color:'#3d8bfd'},pants:{kind:'jeans',color:'#3a3f4a',shoes:'#ffffff'},hair:{style:'messy',color:'#1d1a1c'},scale:0.94,seed:37})
    S.satpam=C({name:'pak-satpam',skin:'#b98b68',top:{kind:'ojek',color:'#1f3a5f'},pants:{kind:'jeans',color:'#22242c',shoes:'#14161c',sole:'#ffffff'},hair:{style:'none'},scale:1.0,seed:47})
    S.satpam.wear('cap','#1f3a5f')
    S.all=[S.mamad,S.penjaga,S.tini,S.sinta,S.ibu,S.budi,S.satpam,...L.people]
    S.kota=kotaSet(); scene.add(S.kota)
    S.menara=menaraSet(); scene.add(S.menara)
    S.kantong=kantongSuara(); scene.add(S.kantong)
    S.awan=awanSuara(); scene.add(S.awan)
    S.jejak=jejakSuara(); scene.add(S.jejak)
    S.angkot=angkot(); scene.add(S.angkot)
    S.motor=motor(); scene.add(S.motor)
    S.kucing=kucing(); scene.add(S.kucing)
    S.toples=toplesKerupuk(); scene.add(S.toples)
    S.ayam=ayam(); scene.add(S.ayam)
    S.sepeda=sepeda(); scene.add(S.sepeda)
    S.mangkok=mangkok(); scene.add(S.mangkok)
    const key=new THREE.DirectionalLight(0xfff0d0,0.95); key.position.set(-14,24,14); scene.add(key)
    const fill=new THREE.DirectionalLight(0xffd9a0,0.5); fill.position.set(14,10,14); scene.add(fill)
    const rim=new THREE.DirectionalLight(0x8fb8e8,0.5); rim.position.set(0,18,-16); scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xcfe4ff,0x6a7a5a,0.65))
    const mkSign=(txt,bg,fg,w=10.5)=>{const s=sign(txt,w,2.0,bg,fg,165); s.userData.carried=true; scene.add(s); return s}
    S.signBesok=mkSign('SUARA BESOK?!','#7b5ea7','#ffffff',10)
    S.signRibuan=mkSign('RIBUAN SUARA!','#7b5ea7','#ffe9a8',10.5)
    S.signGigi=mkSign('RODA GIGI BERHENTI','#7a5230','#ffe9a8',12)
    S.signPenjaga=mkSign('PENJAGA TUA','#6d5296','#ffffff',10)
    S.signMeletus=mkSign('MAU MELETUS!','#b03a2e','#ffffff',10)
    S.signKemarin=mkSign('SEJAK KEMARIN','#31556e','#ffe9a8',10.5)
    S.signBerisik=mkSign('TERLALU BERISIK','#b03a2e','#ffe9a8',11.5)
    S.signTenang=mkSign('SATU HARI TENANG','#0e7c86','#ffffff',11.5)
    S.signPenuh=mkSign('KEPENUHAN!','#b03a2e','#ffffff',9.5)
    S.signKlakson=mkSign('KLAKSON!','#f2c14e','#22242c',8)
    S.signHaha=mkSign('HA HA HA!','#ef5da8','#ffffff',8)
    S.signKukuruyuk=mkSign('KUKURUYUK!','#f28c28','#ffffff',9)
    S.signTanpa=mkSign('TANPA TERIAKAN','#31556e','#ffffff',11)
    S.signTerima=mkSign('TERIMA KASIH','#e8392c','#ffffff',10.5)
    S.signPelan=mkSign('PELAN-PELAN...','#0e7c86','#ffffff',10)
    S.signPulang=mkSign('SUARANYA PULANG!','#2e7d4f','#ffffff',11.5)
    S.signSinkron=mkSign('SINKRON LAGI!','#2e7d4f','#ffe9a8',10.5)
    S.signTepat=mkSign('TEPAT WAKTU!','#2e7d4f','#ffffff',10)
    S.signTidur=mkSign('TENANG...','#31556e','#bfe8ff',8.5)
    S.signTelat=mkSign('SATU MASIH TELAT','#7b5ea7','#ffffff',11)
    S.signKenyang=mkSign('KENYANG DULU...','#e8392c','#ffe9a8',10.5)
    S.props=[S.kota,S.menara,S.kantong,S.awan,S.jejak,S.angkot,S.motor,S.kucing,S.toples,S.ayam,S.sepeda,S.mangkok,
      S.signBesok,S.signRibuan,S.signGigi,S.signPenjaga,S.signMeletus,S.signKemarin,S.signBerisik,S.signTenang,S.signPenuh,
      S.signKlakson,S.signHaha,S.signKukuruyuk,S.signTanpa,S.signTerima,S.signPelan,S.signPulang,S.signSinkron,S.signTepat,
      S.signTidur,S.signTelat,S.signKenyang]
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
    const hug=(c,ry)=>{const a=sway(ry,3);c.pose({armL:[74+a,34],armR:[74-a,34],head:[8+sway(1,2),ry,sway(2,2)],torso:[9,0,0]});breathe(c,ry)}
    const acts=[['naik','besok'],['Ribuan','berputar'],['dalam','berdetak'],['penjaga','kantong'],['bercahaya','meletus'],['menahan','kemarin'],['berisik','pelan'],['ingin','tenang'],['kantong','kepenuhan'],['Klakson','berebut'],['membujuknya','teriakan'],['membisikkan','terima'],['menatap','tersenyum'],['membuka','pelan-pelan'],['pertama','klakson'],['Tawa','warungnya'],['Kokok','terbit'],['Peluit','kembali'],['Satu','sinkron'],['berdentang','waktunya'],['tidur','tenang'],['cuma','telat'],['perut','kenyang']]
    const n=d.cut(acts[k][0],acts[k][1])
    d.actionAt(acts[k][0],'a1x',()=>{}); d.actionAt(acts[k][1],'a2x',()=>{})
    const K=S.kota.userData
    K.clouds.forEach((cl,i)=>{cl.position.x=-21+i*8.4+Math.sin(t*0.25+i*1.7)*1.3})
    K.handM.rotation.z=(k>=19)?-t*0.9:-0.8+Math.sin(t*0.7)*0.05; K.handH.rotation.z=(k>=19)?-t*0.14:-0.2
    K.bell.rotation.z=(k===19)?Math.sin(t*7)*0.32:Math.sin(t*1.5)*0.04
    K.tLights.green.material.color.set('#57d977')
    K.warungGlow.material.opacity=0.14+Math.sin(t*4)*0.04
    S.kucing.userData.tail.rotation.z=0.7+Math.sin(t*4.2)*0.22
    // interior: roda gigi, pendulum, lentera
    const MN=S.menara.userData
    const gearSpeed=(k===2)?0.03:(k<14?0.16:0.55)
    MN.gears.forEach((gr,i)=>{gr.rotation.z=t*gearSpeed*(i%2?-1:1)*(1+i*0.22)})
    MN.pendulum.rotation.z=Math.sin(t*1.4)*((k===2)?0.015:(k>=19?0.34:0.11))
    MN.lanterns.forEach((lamp,i)=>{lamp.position.x=[-9,-3,3,9][i]+Math.sin(t*1.3+i*1.6)*0.22})
    // kantong: orb mengorbit, cincin berputar, getar sesuai beat
    const KT=S.kantong.userData
    KT.orbs.forEach(orb=>{const u=orb.userData,a=u.a+t*u.sp
      orb.position.set(Math.cos(a)*u.r,u.h+Math.sin(t*2.2+u.a*3)*0.35,Math.sin(a)*u.r*0.9)
      orb.scale.setScalar(1+Math.sin(t*4+u.a*5)*0.22)})
    KT.rings.forEach((ring,i)=>{ring.rotation.z=t*(0.5+i*0.3); ring.scale.setScalar(1+Math.sin(t*3+i)*0.045)})
    KT.halo.material.opacity=0.12+Math.sin(t*3.4)*0.05
    // awan suara mengorbit
    const AW=S.awan.userData
    AW.orbs.forEach(orb=>{const u=orb.userData,a=u.a+t*u.sp
      orb.position.set(Math.cos(a)*u.r,u.h+Math.sin(t*1.8+u.a*4)*0.5,Math.sin(a)*u.r*0.55)
      orb.scale.setScalar(1+Math.sin(t*4.4+u.a*6)*0.25)})
    AW.rings.forEach((ring,i)=>{ring.rotation.z=t*(0.35+i*0.22)})
    AW.core.scale.setScalar(1+Math.sin(t*3)*0.14)
    S.jejak.userData.orbs.forEach(orb=>{orb.scale.setScalar(1+Math.sin(t*5+orb.userData.ph)*0.3)})
    S.ayam.userData.head.rotation.z=Math.sin(t*3.2)*0.14
    S.ayam.userData.wing.rotation.z=Math.sin(t*5)*0.1
    S.mangkok.userData.steam.forEach(s=>{const u=(t*0.24+s.userData.ph)%1
      s.position.set(Math.sin(u*8+s.userData.ph*20)*0.8,3.0+u*3.6,Math.cos(u*6+s.userData.ph*14)*0.5)
      s.scale.setScalar(0.6+u*1.1); s.material.opacity=0.5*(1-u*0.7)})
    const wide=(side=1)=>cam([side*(4.2-bp*1.0),7.4-bp*0.5,21.5-bp*1.6],[side*bp*0.5,5.6,-1.5],62)
    const mid=(side=1)=>cam([side*(5.8-bp*1.2),6.2-bp*0.4,16.5-bp*1.4],[0.2,5.2,-0.6],58)
    const sky=(side=1)=>cam([side*(3.5-bp*0.8),6.6,23-bp*1.6],[0,9.2,-2],64)
    const dalam=(side=1)=>cam([side*(3.6-bp*0.9),7.8-bp*0.4,22.5-bp*1.7],[0.4,7.4,-2],62)
    const kantongAt=(x,z,s,shake=0)=>{put(S.kantong,x+Math.sin(t*26)*shake,0,z,0,s)
      S.kantong.rotation.z=Math.sin(t*22)*shake*0.35}
    const penjagaKantong=(face)=>{show(S.penjaga,1.8,0,4.6,18,face); hug(S.penjaga,20)}

    if(k===0){put(S.kota,0,0,0); put(S.signBesok,-4.5,16.5,-5); put(S.awan,0,27,-9,0,0.85)
      show(S.mamad,-5.6+bp*3.4,0,5.4,48,F(n,['determined','oh','determined'])); S.mamad.walk(t*6.8,32); breathe(S.mamad,3)
      put(S.kucing,4.2,0,3.8,-14,0.95)
      show(S.budi,9.4,0,3.0,-16,F(n,['oh','shock','oh'])); lookUp(S.budi,-12)
      cam([-4+bp*1.6,6.6,20.5-bp*1.8],[-0.5,6.2,0],60)
    }else if(k===1){put(S.kota,0,0,0); put(S.signRibuan,0,15.8,-5); put(S.awan,0,25.5,-7,0,1.05)
      show(S.mamad,-4.6,0,5.6,14,F(n,['oh','shock','scared'])); lookUp(S.mamad,12)
      show(S.sinta,1.2,0,4.0,-12,F(n,['oh','shock','oh'])); point(S.sinta,-24)
      show(S.ibu,6.8,0,2.6,-16,F(n,['oh','scared','oh'])); gest(S.ibu,-14)
      sky(-1)
    }else if(k===2){put(S.menara,0,0,0); put(S.signGigi,-2.5,17.8,-5)
      show(S.mamad,-4.4,0,5.6,16,F(n,['oh','shock','scared'])); lookUp(S.mamad,14)
      put(S.kucing,3.4,0,4.4,-18,0.95)
      dalam(-1)
    }else if(k===3){put(S.menara,0,0,0); put(S.signPenjaga,-4.5,17.2,-5)
      kantongAt(7.6,1.2,1.0,0.03)
      penjagaKantong(F(n,['oh','sad','oh']))
      show(S.mamad,-4.8,0,5.8,18,F(n,['oh','shock','oh'])); point(S.mamad,26)
      dalam(1)
    }else if(k===4){put(S.menara,0,0,0); put(S.signMeletus,-3.5,17.6,-5)
      kantongAt(5.6,1.6,1.18,0.14)
      show(S.penjaga,-0.6,0,4.8,16,F(n,['scared','shock','scared'])); hug(S.penjaga,18)
      show(S.mamad,-6.4,0,5.8,18,F(n,['oh','shock','scared'])); up(S.mamad,16)
      dalam(-1)
    }else if(k===5){put(S.menara,0,0,0); put(S.signKemarin,-4.5,17.2,-5)
      kantongAt(7.6,1.2,1.02,0.04)
      penjagaKantong(F(n,['sad','oh','sad']))
      show(S.mamad,-4.8,0,5.8,16,F(n,['oh','shock','oh'])); gest(S.mamad,14)
      dalam(1)
    }else if(k===6){put(S.menara,0,0,0); put(S.signBerisik,-3.5,17.6,-5)
      put(S.signKlakson,-9.5,12.6,-3,0,0.85); put(S.signHaha,10.5,13.4,-3,0,0.85); put(S.signKukuruyuk,0.5,20.6,-4,0,0.85)
      kantongAt(7.8,0.8,0.92,0.05)
      penjagaKantong(F(n,['sad','scared','sad']))
      show(S.mamad,-5.2,0,5.8,16,F(n,['oh','sad','oh'])); shy(S.mamad,14)
      dalam(-1)
    }else if(k===7){put(S.menara,0,0,0); put(S.signTenang,-3.5,17.2,-5)
      kantongAt(7.6,1.2,0.95,0.015)
      penjagaKantong(F(n,['sad','oh','smile']))
      show(S.mamad,-4.8,0,5.8,14,F(n,['oh','sad','smile'])); shy(S.mamad,12)
      dalam(1)
    }else if(k===8){put(S.menara,0,0,0); put(S.signPenuh,-4,17.8,-5)
      kantongAt(6.2,1.0,1.38,0.2)
      show(S.penjaga,-0.2,0,5.0,18,F(n,['scared','shock','scared'])); hug(S.penjaga,20)
      show(S.mamad,-6.6,0,5.8,18,F(n,['oh','shock','scared'])); up(S.mamad,16)
      dalam(-1)
    }else if(k===9){put(S.menara,0,0,0)
      put(S.signKlakson,-8.5,15.6,-3); put(S.signHaha,0,19.4,-4); put(S.signKukuruyuk,9.5,15.8,-3)
      kantongAt(5.8,1.2,1.25,0.24)
      show(S.penjaga,-0.8,0,5.0,16,F(n,['shock','scared','shock'])); hug(S.penjaga,18)
      put(S.ayam,-7.2,0,4.6,-18,0.95)
      show(S.mamad,-3.4,0,7.2,12,F(n,['oh','shock','oh'])); point(S.mamad,24)
      dalam(1)
    }else if(k===10){put(S.menara,0,0,0); put(S.signTanpa,-3.5,17.2,-5)
      kantongAt(7.6,1.2,1.05,0.05)
      penjagaKantong(F(n,['oh','scared','oh']))
      show(S.mamad,-4.8,0,5.8,14,F(n,['determined','oh','smile'])); shrug(S.mamad,12)
      dalam(-1)
    }else if(k===11){put(S.menara,0,0,0); put(S.signTerima,-1.5,17.6,-5)
      kantongAt(8.2,0.8,1.0,0.02)
      penjagaKantong(F(n,['oh','shock','smile']))
      show(S.mamad,-3.2,0,6.2,20,F(n,['smile','oh','happy']))
      S.mamad.pose({armL:[58+sway(1,3),20],armR:[58-sway(1,3),20],head:[6,22,sway(2,3)],torso:[11,0,0]}); breathe(S.mamad,2)
      put(S.jejak,2.2,10.5,2.5,0,0.7)
      dalam(1)
    }else if(k===12){put(S.menara,0,0,0)
      kantongAt(7.6,1.2,1.0,0.02)
      penjagaKantong(F(n,['oh','smile','happy']))
      show(S.mamad,-4.6,0,5.8,16,F(n,['oh','smile','happy'])); gest(S.mamad,14)
      dalam(-1)
    }else if(k===13){put(S.menara,0,0,0); put(S.signPelan,-4,17.6,-5)
      kantongAt(6.4,1.2,1.22-bp*0.42,0.05*(1-bp))
      show(S.penjaga,0.2,0,5.0,18,F(n,['determined','oh','smile']))
      S.penjaga.pose({armL:[96+sway(1,4),18],armR:[96-sway(1,4),18],head:[-10,20,sway(2,2)],torso:[4,0,0]}); breathe(S.penjaga,3)
      put(S.jejak,6.4,11.5+bp*3.5,1.5,0,0.85)
      show(S.mamad,-5.6,0,5.8,16,F(n,['oh','shock','happy'])); lookUp(S.mamad,14)
      dalam(1)
    }else if(k===14){put(S.kota,0,0,0); put(S.signPulang,-3,16.2,-5)
      put(S.angkot,-1.5,0,7.8,0,0.88); S.angkot.userData.wheels.forEach(w=>w.rotation.z=-t*2.4)
      put(S.jejak,-4.5,9.5,4.5,-14,0.9)
      show(S.budi,4.6,0,5.2,-14,F(n,['oh','shock','happy'])); point(S.budi,-24)
      show(S.mamad,-8.4,0,4.4,18,F(n,['oh','smile','happy'])); gest(S.mamad,16)
      wide(1)
    }else if(k===15){put(S.kota,0,0,0)
      put(S.toples,-10.6,0,1.8,0,0.95)
      put(S.jejak,-6.5,9.8,3.5,-18,0.85)
      show(S.tini,-6.6,0,4.2,16,F(n,['oh','laugh','happy']))
      S.tini.pose({armL:[66+sway(1,5),30],armR:[66-sway(1,5),30],head:[-8,14,sway(2,4)],torso:[3,0,sway(3,3)]}); breathe(S.tini,1)
      show(S.mamad,-0.4,0,5.6,-14,F(n,['oh','smile','happy'])); gest(S.mamad,-12)
      show(S.sinta,5.2,0,3.6,-14,F(n,['oh','laugh','happy'])); clap(S.sinta,-12)
      cam([-4+bp*1.4,6.8,20.5-bp*1.8],[-3.5,6.4,0],60)
    }else if(k===16){put(S.kota,0,0,0); put(S.signKukuruyuk,3.5,16.4,-5)
      put(S.ayam,1.8,0,5.6,-24,1.25)
      put(S.jejak,-2.5,10.2,4,-10,0.85)
      show(S.mamad,-5.4,0,5.2,16,F(n,['oh','shock','happy'])); point(S.mamad,24)
      show(S.ibu,8.2,0,3.2,-16,F(n,['oh','smile','happy'])); gest(S.ibu,-14)
      wide(-1)
    }else if(k===17){put(S.kota,0,0,0)
      put(S.sepeda,3.2,0,6.4,0,0.95); S.sepeda.userData.bell.scale.setScalar(1+Math.max(0,Math.sin(t*9))*0.35)
      put(S.jejak,0,10.4,4,0,0.9)
      show(S.satpam,-3.4,0,4.8,14,F(n,['oh','shock','happy'])); point(S.satpam,22)
      show(S.mamad,-8.6,0,4.2,18,F(n,['oh','smile','happy'])); gest(S.mamad,16)
      show(S.budi,9.6,0,2.8,-16,F(n,['oh','smile','happy'])); clap(S.budi,-14)
      wide(1)
    }else if(k===18){put(S.kota,0,0,0); put(S.signSinkron,0,16.4,-5)
      put(S.awan,0,24.5,-8,0,0.7)
      show(S.mamad,-5.2,0,5.4,12,F(n,['oh','smile','happy'])); gest(S.mamad,10)
      show(S.sinta,0.2,0,4.2,-12,F(n,['happy','smile','happy'])); clap(S.sinta,-10)
      show(S.tini,5.6,0,3.4,-14,F(n,['laugh','happy','laugh'])); clap(S.tini,-12)
      put(S.angkot,-12.5,0,9.2,0,0.85)
      wide(-1)
    }else if(k===19){put(S.kota,0,0,0); put(S.signTepat,0,16.8,-5)
      show(S.mamad,-4.8,0,5.6,12,F(n,['oh','smile','happy'])); lookUp(S.mamad,10)
      show(S.sinta,0.8,0,4.4,-12,F(n,['happy','smile','happy'])); up(S.sinta,-10)
      show(S.satpam,6.2,0,2.4,-16,F(n,['happy','smile','happy'])); clap(S.satpam,-14)
      put(S.kucing,-9.4,0,4.0,10,0.95)
      sky(-1)
    }else if(k===20){put(S.menara,0,0,0); put(S.signTidur,3.5,16.8,-5)
      kantongAt(8.6,0.8,0.55,0); S.kantong.scale.y=0.42
      show(S.penjaga,1.6,0,4.8,14,F(n,['sleepy','content','sleepy']))
      S.penjaga.pose({armL:[30+sway(1,2),16],armR:[30-sway(1,2),16],head:[20+sway(1,2),12,sway(2,3)],torso:[10,0,0]}); breathe(S.penjaga,4)
      show(S.mamad,-4.8,0,5.8,14,F(n,['oh','smile','content'])); shy(S.mamad,12)
      dalam(1)
    }else if(k===21){put(S.kota,0,0,0); put(S.signTelat,-1,16.2,-5)
      show(S.mamad,-3.4,0,5.4,12,F(n,['oh','smirk','oh'])); shrug(S.mamad,10)
      show(S.sinta,3.2,0,3.8,-14,F(n,['oh','smile','oh'])); gest(S.sinta,-12)
      put(S.kucing,-9.0,0,4.0,8,0.95)
      mid(-1)
    }else{put(S.kota,0,0,0); put(S.signKenyang,-1,15.8,-5)
      put(S.mangkok,2.8,0,5.8,0,1.05)
      show(S.mamad,-2.8,0,5.2,14,F(n,['oh','smirk','happy']))
      S.mamad.pose({armL:[44+sway(1,3),24],armR:[44-sway(1,3),24],head:[4,12,sway(2,3)],torso:[5,0,0]}); breathe(S.mamad,2)
      show(S.sinta,7.4,0,3.4,-16,F(n,['smile','laugh','happy'])); gest(S.sinta,-12)
      if(n>=1)d.closeUp(S.mamad,{side:-14,tight:1.05}); else mid(-1)
    }
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(((t+i*1.31)%3.7)<0.12)})
    S.mood('day',[0,0,-2])
    S.tone='warm'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'warm',amount:0.35}); captions(env)},
}
