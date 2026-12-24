// Episode 28 "Pasar Ini Jualan Hari Besok" Bagian 1 — pasar pagi jualan hari besok:
// cuaca kemasan, alasan telat, janji toplesan, semangat Senin botol, tidur siang besok.
// Deadpan, lofi cerah, Visual QC + referensi visual zaylento.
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
  box(g,4.6,1.1,1.3,'#e8392c',0,1.7,0); box(g,2.2,0.7,1.2,'#22242c',-0.7,2.5,0)
  box(g,1.5,1.6,1.25,'#31556e',1.9,2.5,0)
  const lamp=new T.Mesh(new T.SphereGeometry(0.5,14,10),new T.MeshBasicMaterial({color:'#ffe9a8'})); lamp.position.set(2.75,2.8,0); g.add(lamp)
  const wheels=[]
  for(const dx of[-1.9,1.9]){
    const w=new T.Mesh(new T.CylinderGeometry(0.95,0.95,0.45,18),mat('#1c1e26')); w.rotation.x=Math.PI/2; w.position.set(dx,0.95,0); g.add(w); wheels.push(w)
    const hub=new T.Mesh(new T.CylinderGeometry(0.4,0.4,0.5,12),mat('#cfd6dd')); hub.rotation.x=Math.PI/2; hub.position.set(dx,0.95,0); g.add(hub); wheels.push(hub)}
  g.userData={carried:true,wheels}; texturize(g); return g
}
function kemasanCuaca(){
  const g=new T.Group()
  const shell=new T.Mesh(new T.BoxGeometry(5.6,7.2,3.4),new T.MeshBasicMaterial({color:'#bfe0f4',transparent:true,opacity:0.32}))
  shell.position.y=4.2; g.add(shell)
  box(g,5.8,0.5,3.6,'#3d8bfd',0,7.95,0); box(g,5.8,0.5,3.6,'#3d8bfd',0,0.45,0)
  box(g,4.4,1.3,0.25,'#ffffff',0,6.9,1.78)
  box(g,3.4,0.45,0.2,'#e8392c',0,6.9,1.95)
  // awan kecil + matahari di dalam kemasan
  const cloud=new T.Group(); cloud.position.set(-0.7,4.6,0.6); g.add(cloud)
  for(const [dx,dy,r] of [[0,0,1.55],[1.5,0.3,1.05],[-1.5,0.2,0.95]]){
    const s=new T.Mesh(new T.SphereGeometry(r,14,10),mat('#ffffff')); s.position.set(dx,dy,0); s.scale.y=0.62; cloud.add(s)}
  const sun=new T.Mesh(new T.SphereGeometry(1.05,16,12),new T.MeshBasicMaterial({color:'#ffd94a'})); sun.position.set(1.7,5.9,0.6); g.add(sun)
  for(let i=0;i<6;i++){const a=i/6*Math.PI*2; const ray=box(g,0.22,0.85,0.22,'#f2c14e',1.7+Math.cos(a)*1.45,5.9+Math.sin(a)*1.45,0.6); ray.rotation.z=a+Math.PI/2}
  for(let i=0;i<5;i++){const r=box(g,0.16,1.1,0.16,'#7ab8e8',-2.1+i*0.95,2.4,0.9); r.rotation.z=0.18}
  box(g,4.6,0.9,2.6,'#57c96a',0,1.15,0)
  g.userData={carried:true,cloud,sun}; texturize(g); return g
}
function toplesJanji(){
  const g=new T.Group()
  const jars=[]
  for(const [dx,dz,s,col] of [[0,0,1.25,'#ef5da8'],[-3.1,0.4,0.9,'#f2c14e'],[3.1,0.4,0.95,'#57d977']]){
    const j=new T.Group(); j.position.set(dx,0,dz); j.scale.setScalar(s); g.add(j); jars.push(j)
    const body=new T.Mesh(new T.CylinderGeometry(1.65,1.65,4.4,20),new T.MeshBasicMaterial({color:'#dff2ff',transparent:true,opacity:0.4}))
    body.position.y=2.2; j.add(body)
    const lid=new T.Mesh(new T.CylinderGeometry(1.8,1.8,0.65,20),mat('#e8392c')); lid.position.y=4.7; j.add(lid)
    for(let i=0;i<9;i++){const a=i*2.4, rr=0.55+(i%3)*0.42
      const orb=new T.Mesh(new T.SphereGeometry(0.52,12,10),new T.MeshBasicMaterial({color:i%2?col:'#ffe9a8'}))
      orb.position.set(Math.cos(a)*rr,0.85+(i%4)*0.95,Math.sin(a)*rr); j.add(orb)}
    box(j,2.1,1.05,0.18,'#ffffff',0,2.5,1.66)
    box(j,1.5,0.38,0.2,col,0,2.5,1.8)}
  g.userData={carried:true,jars}; texturize(g); return g
}
function botolSemangat(){
  const g=new T.Group()
  for(const [dx,s,col] of [[0,1.2,'#f06423'],[-2.9,0.9,'#3d8bfd'],[2.9,0.95,'#57c96a']]){
    const b=new T.Group(); b.position.x=dx; b.scale.setScalar(s); g.add(b)
    const body=new T.Mesh(new T.CylinderGeometry(1.35,1.5,5.2,18),mat(col)); body.position.y=2.6; b.add(body)
    const neck=new T.Mesh(new T.CylinderGeometry(0.62,1.0,1.5,16),mat(col)); neck.position.y=5.9; b.add(neck)
    const cap=new T.Mesh(new T.CylinderGeometry(0.72,0.72,0.7,16),mat('#f2c14e')); cap.position.y=6.95; b.add(cap)
    box(b,2.0,1.9,0.2,'#ffffff',0,2.9,1.42)
    const bolt=box(b,0.55,1.5,0.22,'#ffd94a',0,2.9,1.58); bolt.rotation.z=0.35
    const shine=box(b,0.4,3.6,0.15,'#ffffff',-0.85,3.0,1.25); shine.rotation.z=0.08}
  g.userData={carried:true}; texturize(g); return g
}
function bantalAlarm(){
  const g=new T.Group()
  const pillow=box(g,7.2,2.4,4.4,'#a8d8f0',0,1.5,0); pillow.rotation.z=0.05
  box(g,7.5,0.7,4.7,'#ffffff',0,2.85,0)
  for(const [dx,dz] of [[-3.6,-2.2],[3.6,-2.2],[-3.6,2.2],[3.6,2.2]]){
    const c=new T.Mesh(new T.SphereGeometry(0.75,12,10),mat('#7ab8e8')); c.position.set(dx,1.6,dz); g.add(c)}
  const zzz=box(g,1.3,0.4,0.2,'#31556e',-1.8,4.6,1.2); zzz.rotation.z=0.3
  const zzz2=box(g,1.7,0.5,0.2,'#31556e',-0.2,5.6,1.2); zzz2.rotation.z=0.3
  // jam alarm
  const clock=new T.Group(); clock.position.set(5.2,0,1.4); g.add(clock)
  const face=new T.Mesh(new T.CylinderGeometry(1.9,1.9,0.7,24),mat('#ffffff')); face.rotation.x=Math.PI/2; face.position.y=2.6; clock.add(face)
  const ring=new T.Mesh(new T.TorusGeometry(1.95,0.3,10,28),mat('#e8392c')); ring.position.set(0,2.6,0.35); clock.add(ring)
  for(const dx of[-1.5,1.5]){const bell=new T.Mesh(new T.SphereGeometry(0.85,14,10),mat('#c9a24a')); bell.scale.y=0.7; bell.position.set(dx,4.8,0); clock.add(bell)}
  const handH=box(clock,0.26,1.15,0.16,'#22242c',0,3.1,0.45)
  const handM=box(clock,0.2,1.55,0.16,'#e8392c',0.35,2.95,0.5); handM.rotation.z=-0.7
  for(const dx of[-1.2,1.2]){const leg=box(clock,0.3,1.3,0.3,'#31556e',dx,0.65,0); leg.rotation.z=dx>0?-0.35:0.35}
  g.userData={carried:true,clock}; texturize(g); return g
}
function kantongBesok(){
  const g=new T.Group()
  box(g,4.6,5.4,3.2,'#d9a84e',0,2.7,0)
  box(g,4.8,0.9,3.4,'#b8863a',0,5.7,0)
  const glow=new T.Mesh(new T.SphereGeometry(2.9,18,12),new T.MeshBasicMaterial({color:'#ffe98a',transparent:true,opacity:0.35}))
  glow.position.set(0,6.6,0); g.add(glow)
  const orb=new T.Mesh(new T.SphereGeometry(1.35,18,14),new T.MeshBasicMaterial({color:'#ffd94a'})); orb.position.set(0,6.7,0); g.add(orb)
  box(g,3.2,1.7,0.2,'#ffffff',0,3.2,1.66)
  box(g,2.4,0.5,0.22,'#e8392c',0,3.55,1.8)
  box(g,1.8,0.42,0.22,'#31556e',0,2.8,1.8)
  for(const dx of[-1.5,1.5]){const h=new T.Mesh(new T.TorusGeometry(0.85,0.16,8,20),mat('#7a5230')); h.position.set(dx,6.3,0); g.add(h)}
  g.userData={carried:true,glow,orb}; texturize(g); return g
}
function kalenderKemarin(){
  const g=new T.Group()
  for(let i=0;i<3;i++){
    const c=new T.Group(); c.position.set(-2.6+i*2.6,0,(i%2)*0.5); c.rotation.y=(i-1)*0.14; g.add(c)
    box(c,2.3,3.1,0.32,'#ffffff',0,1.9,0)
    box(c,2.3,0.85,0.4,'#e8392c',0,3.15,0.05)
    for(let r=0;r<3;r++)for(let cc=0;cc<4;cc++)
      box(c,0.38,0.38,0.14,(r+cc+i)%3?'#bfe0f4':'#f2c14e',-0.75+cc*0.5,2.25-r*0.62,0.22)
    const x1=box(c,1.9,0.3,0.16,'#e8392c',0,1.6,0.3); x1.rotation.z=0.55
    const x2=box(c,1.9,0.3,0.16,'#e8392c',0,1.6,0.3); x2.rotation.z=-0.55}
  g.userData={carried:true}; texturize(g); return g
}
function cabaiRaksasa(){
  const g=new T.Group()
  for(let i=0;i<14;i++){
    const a=i*2.4, rr=1.1+(i%4)*0.85
    const chili=new T.Mesh(new T.ConeGeometry(0.62,3.6,12),mat(i%3?'#e8392c':'#c92a1e'))
    chili.position.set(Math.cos(a)*rr,1.15+(i%3)*0.55,Math.sin(a)*rr*0.7)
    chili.rotation.set(Math.PI/2.3,0,a); g.add(chili)
    const stem=new T.Mesh(new T.CylinderGeometry(0.16,0.22,0.9,8),mat('#2e7d4f'))
    stem.position.set(Math.cos(a)*rr,2.5+(i%3)*0.55,Math.sin(a)*rr*0.7); stem.rotation.z=0.5; g.add(stem)}
  const basket=new T.Mesh(new T.CylinderGeometry(3.6,2.7,1.7,18),mat('#a8763e')); basket.position.y=0.85; g.add(basket)
  for(let i=0;i<3;i++){const band=new T.Mesh(new T.TorusGeometry(3.15+i*0.22,0.14,8,24),mat('#7a5230'))
    band.rotation.x=Math.PI/2; band.position.y=0.45+i*0.55; g.add(band)}
  const flame=new T.Mesh(new T.ConeGeometry(1.15,3.0,14),new T.MeshBasicMaterial({color:'#f06423',transparent:true,opacity:0.85}))
  flame.position.set(0,4.6,0); g.add(flame)
  const flame2=new T.Mesh(new T.ConeGeometry(0.65,2.0,12),new T.MeshBasicMaterial({color:'#ffd94a',transparent:true,opacity:0.9}))
  flame2.position.set(0.5,4.3,0.3); g.add(flame2)
  g.userData={carried:true,flame,flame2}; texturize(g); return g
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

// ---------- SET: pasar pagi padat cerah berlapis ----------
function pasarSet(){
  const g=new T.Group()
  box(g,56,0.3,30,'#8a7a68',0,-0.15,4)
  for(let i=-9;i<=9;i++) box(g,0.18,0.34,26,'#77685a',i*2.9,-0.1,3)
  for(let i=-4;i<=4;i++) box(g,52,0.34,0.18,'#77685a',0,-0.1,-4+i*3.4)
  box(g,56,0.42,5.2,'#b8bcc4',0,0.05,10.6)
  for(let i=-5;i<=5;i++) box(g,2.8,0.48,0.55,'#ffffff',i*4.6,0.08,10.6)
  // gedung latar berlapis
  const cols=['#e8a0a0','#a0c8e8','#f2d38a','#a8d8a8','#e8b8d8']
  const brick=['#c96a5a','#6a9ac9','#d9a84e','#6ab87a','#c97ab8']
  for(let i=0;i<5;i++){
    const bx=-21+i*10.5, bh=16+((i*7)%8)
    box(g,9,bh,7,cols[i],bx,bh/2,-14.5)
    box(g,9.6,1.1,7.6,brick[i],bx,bh+0.55,-14.5)
    for(let r=0;r<Math.floor(bh/3.2);r++)for(let c=0;c<3;c++)
      box(g,1.7,1.5,0.22,(r+c+i)%3?'#bfe0f4':'#ffe9a8',bx-2.7+c*2.7,4.5+r*3.2,-10.9)
    for(let r=0;r<Math.floor(bh/2.2);r++) box(g,9.1,0.16,0.14,brick[i],bx,2.4+r*2.2,-10.92)}
  // deretan lapak awning garis warna-warni
  const awnCols=[['#e8392c','#ffffff'],['#2e7d4f','#ffffff'],['#f2c14e','#e8392c'],['#3d8bfd','#ffffff'],['#ef5da8','#ffffff']]
  const vegCols=['#e8392c','#f06423','#57c96a','#f2c14e','#7b2d8b','#2e7d4f']
  for(let i=0;i<5;i++){
    const sx=-19+i*9.5
    for(const dx of[-4.1,4.1])for(const dz of[-2.2,2.2]) box(g,0.34,7.6,0.34,'#7a5230',sx+dx,3.8,-6.4+dz)
    for(let s=0;s<6;s++){const aw=box(g,1.55,0.3,5.6,awnCols[i][s%2],sx-3.9+s*1.56,7.7,-6.4); aw.rotation.x=0.24}
    box(g,8.8,0.5,4.6,'#a8763e',sx,2.5,-5.6)
    box(g,8.8,2.2,0.35,'#8a6a42',sx,1.25,-3.45)
    for(let p=0;p<4;p++){
      const px=sx-3.1+p*2.05
      const basket=new T.Mesh(new T.CylinderGeometry(1.05,0.8,0.8,14),mat('#c98d5f')); basket.position.set(px,3.15,-5.2); g.add(basket)
      for(let v=0;v<7;v++){const a=v*2.4
        const veg=new T.Mesh(new T.SphereGeometry(0.42,10,8),mat(vegCols[(i+p+v)%6]))
        veg.position.set(px+Math.cos(a)*0.5,3.75+(v%2)*0.3,-5.2+Math.sin(a)*0.4); g.add(veg)}
      const board=box(g,1.25,0.95,0.14,'#ffffff',px,4.55,-4.15); board.rotation.x=-0.18
      box(g,0.85,0.3,0.16,'#e8392c',px,4.62,-4.05)}
    // karung + keranjang di samping lapak
    const sack=new T.Mesh(new T.SphereGeometry(1.25,12,10),mat('#e8d8b0')); sack.scale.y=0.85; sack.position.set(sx+3.6,1.0,-2.9); g.add(sack)
    const crate=box(g,1.9,1.3,1.9,'#3d8bfd',sx-3.7,0.65,-2.9); crate.rotation.y=0.3}
  // timbangan gantung tengah-kiri + papan pasar
  box(g,0.35,9.5,0.35,'#5a4632',-11.5,4.75,-1.6)
  box(g,4.6,0.3,0.3,'#5a4632',-11.5,9.4,-1.6)
  for(const dx of[-1.9,1.9]){
    box(g,0.1,2.4,0.1,'#3c4656',-11.5+dx,8.1,-1.6)
    const pan=new T.Mesh(new T.CylinderGeometry(1.25,0.7,0.45,16),mat('#c9a24a')); pan.position.set(-11.5+dx,6.8,-1.6); g.add(pan)}
  const fruit=new T.Mesh(new T.SphereGeometry(0.8,12,10),mat('#f06423')); fruit.position.set(-13.4,7.5,-1.6); g.add(fruit)
  // gerbang pasar kanan
  for(const gx of[12.5,20.5]) box(g,0.6,11.5,0.6,'#b03a2e',gx,5.75,-3.2)
  box(g,9.6,1.7,0.6,'#b03a2e',16.5,11.4,-3.2)
  box(g,8.8,1.15,0.3,'#ffe9a8',16.5,11.4,-2.85)
  for(let i=0;i<6;i++){const lamp=new T.Mesh(new T.SphereGeometry(0.42,12,10),new T.MeshBasicMaterial({color:['#e8392c','#f2c14e','#57d977'][i%3]}))
    lamp.position.set(13.2+i*1.35,10.15,-2.9); g.add(lamp)}
  // payung pasar + pohon + lampu
  for(const [ux,uz,col] of [[-16.5,2.8,'#ef5da8'],[16.8,3.4,'#3d8bfd']]){
    box(g,0.28,8.6,0.28,'#5a4632',ux,4.3,uz)
    const um=new T.Mesh(new T.ConeGeometry(4.4,1.9,10),mat(col)); um.position.set(ux,9.2,uz); g.add(um)
    const um2=new T.Mesh(new T.ConeGeometry(4.45,0.7,10),mat('#ffffff')); um2.position.set(ux,8.75,uz); g.add(um2)}
  for(const px of[-23,23]){box(g,0.55,4.4,0.55,'#7a5230',px,2.2,-1.4)
    const leaf=new T.Mesh(new T.SphereGeometry(2.5,14,10),mat('#3e9e4f')); leaf.position.set(px,6.5,-1.4); g.add(leaf)
    const leaf2=new T.Mesh(new T.SphereGeometry(1.65,14,10),mat('#57c96a')); leaf2.position.set(px+1.2,7.6,-1.4); g.add(leaf2)}
  const bulbs=[]
  for(const lx of[-8.8,7]){
    box(g,0.32,10.5,0.32,'#3c4656',lx,5.25,0.6); box(g,2.4,0.28,0.28,'#3c4656',lx+(lx<0?1:-1),10.4,0.6)
    const bulb=new T.Mesh(new T.SphereGeometry(0.55,14,10),new T.MeshBasicMaterial({color:'#fff3cf'})); bulb.position.set(lx+(lx<0?2.1:-2.1),10.1,0.6); g.add(bulb); bulbs.push(bulb)}
  const sun=new T.Mesh(new T.SphereGeometry(2.7,20,14),new T.MeshBasicMaterial({color:'#ffd94a'})); sun.position.set(18,28,-17); g.add(sun)
  const sunGlow=new T.Mesh(new T.SphereGeometry(5.2,18,12),new T.MeshBasicMaterial({color:'#ffe98a',transparent:true,opacity:0.25})); sunGlow.position.copy(sun.position); g.add(sunGlow)
  const clouds=[]
  for(let i=0;i<6;i++){const cl=new T.Group()
    for(const [dx,dy,r] of [[0,0,2.1],[2.2,0.4,1.45],[-2.2,0.3,1.35]]){
      const s=new T.Mesh(new T.SphereGeometry(r,14,10),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.95}))
      s.position.set(dx,dy,0); s.scale.y=0.5; cl.add(s)}
    cl.position.set(-21+i*8.4,26+((i*37)%50)/10,-16); g.add(cl); clouds.push(cl)}
  // bendera segitiga festif di atas lapak
  const flags=[]
  for(let i=0;i<14;i++){const f=box(g,1.15,1.5,0.1,['#e8392c','#f2c14e','#57d977','#3d8bfd','#ef5da8'][i%5],-20+i*3.05,12.6-Math.sin(i/13*Math.PI)*1.1,-3.6)
    f.rotation.z=0.12; flags.push(f)}
  g.userData={carried:true,bulbs,clouds,sun,flags}
  texturize(g); return g
}

export default {
  async create({THREE,scene,render}){
    setThree(THREE); await loadFonts()
    await loadModels(['rumah_kampung','house_suburban','pagar_kebun','mailbox','flower_planter'])
    const w=world({kind:'suburb',theme:'day',seed:2828,clearStage:{x:0,z:0,rx:38,rz:30}})
    scene.add(w.root); w.root.visible=false; scene.fog=w.fog
    const S={mood:w.mood,mouth:await loadMouth(),world:w}
    const L=life(w,{people:0,cars:0,seed:282,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
    const C=(o)=>{const c=Classic(o); scene.add(c.root); return c}
    S.mamad=C({name:'mamad',skin:'#c98d5f',top:{kind:'hoodie',color:'#f06423'},pants:{kind:'jeans',color:'#2b3a55',shoes:'#f2f2f2',sole:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:0.95,seed:11})
    S.tini=C({name:'bu-tini',skin:'#d3ab88',top:{kind:'pedagang',color:'#3e9e4f'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'bob',color:'#2a1c14'},scale:0.92,seed:61})
    S.sinta=C({name:'sinta',skin:'#d3ab88',top:{kind:'tee',color:'#ef5da8'},pants:{kind:'skirt',color:'#7b2d8b',shoes:'#ffffff',sole:'#e8392c'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.95,seed:23})
    S.ibu=C({name:'ibu',skin:'#d3ab88',top:{kind:'pedagang',color:'#31556e'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'none'},scale:0.92,seed:91})
    S.ibu.wear('hijab','#7b8ba0')
    S.satpam=C({name:'satpam',skin:'#b98b68',top:{kind:'batik',color:'#31556e'},pants:{kind:'sarung',color:'#22242c'},hair:{style:'none'},body:'elder',scale:0.98,seed:43})
    S.satpam.wear('peci'); S.satpam.wear('glasses')
    S.budi=C({name:'budi',skin:'#c98d5f',top:{kind:'tee',color:'#3d8bfd'},pants:{kind:'jeans',color:'#3a3f4a',shoes:'#ffffff'},hair:{style:'messy',color:'#1d1a1c'},scale:0.94,seed:37})
    S.all=[S.mamad,S.tini,S.sinta,S.ibu,S.satpam,S.budi,...L.people]
    S.pasar=pasarSet(); scene.add(S.pasar)
    S.angkot=angkot(); scene.add(S.angkot)
    S.motor=motor(); scene.add(S.motor)
    S.cuaca=kemasanCuaca(); scene.add(S.cuaca)
    S.toples=toplesJanji(); scene.add(S.toples)
    S.botol=botolSemangat(); scene.add(S.botol)
    S.bantal=bantalAlarm(); scene.add(S.bantal)
    S.kantong=kantongBesok(); scene.add(S.kantong)
    S.kalender=kalenderKemarin(); scene.add(S.kalender)
    S.cabai=cabaiRaksasa(); scene.add(S.cabai)
    S.kucing=kucing(); scene.add(S.kucing)
    const key=new THREE.DirectionalLight(0xfff0d0,0.9); key.position.set(-14,24,14); scene.add(key)
    const fill=new THREE.DirectionalLight(0xffd9a0,0.45); fill.position.set(14,10,14); scene.add(fill)
    const rim=new THREE.DirectionalLight(0x8fb8e8,0.5); rim.position.set(0,18,-16); scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xcfe4ff,0x6a7a5a,0.65))
    const mkSign=(txt,bg,fg,w=9.6)=>{const s=sign(txt,w,2.0,bg,fg,165); s.userData.carried=true; scene.add(s); return s}
    S.signPasar=mkSign('PASAR BESOK','#b03a2e','#ffffff')
    S.signBesok=mkSign('JUALAN HARI BESOK!','#f06423','#ffffff',11)
    S.signCuaca=mkSign('CUACA BESOK','#3d8bfd','#ffffff')
    S.signAlasan=mkSign('ALASAN TELAT','#31556e','#ffe9a8')
    S.signKemarin=mkSign('KEMARIN NAIK!','#e8392c','#ffffff')
    S.signJanji=mkSign('JANJI TOPLESAN','#ef5da8','#ffffff')
    S.signSemangat=mkSign('SEMANGAT SENIN','#f06423','#ffffff')
    S.signTidur=mkSign('TIDUR SIANG BESOK','#31556e','#ffe9a8',11)
    S.signPaket=mkSign('PAKET BESOK!','#2e7d4f','#ffffff')
    S.signHabis=mkSign('CEPAT HABIS!','#e8392c','#ffffff')
    S.signPedas=mkSign('CABAI BESOK PEDAS!','#e8392c','#ffffff',11.5)
    S.signLabel=mkSign('BESOK TAK DIRENCANAKAN','#14161c','#ffe9a8',13)
    S.props=[S.pasar,S.angkot,S.motor,S.cuaca,S.toples,S.botol,S.bantal,S.kantong,S.kalender,S.cabai,S.kucing,
      S.signPasar,S.signBesok,S.signCuaca,S.signAlasan,S.signKemarin,S.signJanji,S.signSemangat,S.signTidur,S.signPaket,S.signHabis,S.signPedas,S.signLabel]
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
    const up=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[118+a,22],armR:[118-a,22],head:[-14+sway(1,2),ry,sway(2,2)],torso:[-3,sway(3,2),0]});breathe(c,ry)}
    const point=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[14+a,8],armR:[96+sway(1,5),-4],head:[-7+sway(2,2),ry,0],torso:[3,sway(3,3),0]});breathe(c,ry)}
    const pointL=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[96+sway(1,5),-4],armR:[14+a,8],head:[-7+sway(2,2),ry,0],torso:[3,sway(3,3),0]});breathe(c,ry)}
    const warn=(c,ry)=>{const a=Math.sin(t*3.4)*7;c.pose({armL:[16,9],armR:[104+a,-2],head:[2,ry,Math.sin(t*3.4)*3],torso:[4,0,0]});breathe(c,ry)}
    const shrug=(c,ry)=>{const a=sway(ry,5);c.pose({armL:[62+a,42],armR:[62-a,42],head:[4,ry,sway(1,4)],torso:[2,0,sway(2,2)]});breathe(c,ry)}
    const gest=(c,ry)=>{const a=sway(ry,6);c.pose({armL:[48+a,26],armR:[48-a,26],head:[-4+sway(1,3),ry,sway(2,3)],torso:[2,sway(3,3),0]});breathe(c,ry)}
    const acts=[['pasar','sayur'],['dijual','besok'],['Pagi','cabai'],['cuaca','plastik'],['awan','cerah'],['alasan','telat'],['macet','ketiduran'],['menawar','kemarin'],['kemarin','naik'],['janji','toplesan'],['bergetar','janji'],['semangat','botol'],['cium','kopi'],['tidur','siang'],['Bantalnya','alarmnya'],['Penjual','paket'],['bagus','habis'],['tanya','cabainya'],['jawab','pedas'],['beli','penasaran'],['tiga','janji'],['Kantongnya','buka'],['Labelnya','direncanakan']]
    const n=d.cut(acts[k][0],acts[k][1])
    d.actionAt(acts[k][0],'a1x',()=>{}); d.actionAt(acts[k][1],'a2x',()=>{})
    put(S.pasar,0,0,0)
    const K=S.pasar.userData
    K.clouds.forEach((cl,i)=>{cl.position.x=-21+i*8.4+Math.sin(t*0.25+i*1.7)*1.3})
    K.flags.forEach((f,i)=>{f.rotation.z=0.12+Math.sin(t*3+i*0.9)*0.14})
    S.kucing.userData.tail.rotation.z=0.7+Math.sin(t*4.2)*0.22
    S.cuaca.userData.cloud.position.x=-0.7+Math.sin(t*1.6)*0.35
    S.cabai.userData.flame.scale.set(1,1+Math.sin(t*9)*0.18,1)
    S.cabai.userData.flame2.scale.set(1,1+Math.cos(t*11)*0.2,1)
    S.kantong.userData.glow.material.opacity=0.28+Math.sin(t*4)*0.1
    const wide=(side=1)=>cam([side*(4.2-bp*1.0),7.4-bp*0.5,21.5-bp*1.6],[side*bp*0.5,5.6,-1.5],62)
    const mid=(side=1)=>cam([side*(5.8-bp*1.2),6.2-bp*0.4,16.5-bp*1.4],[0.2,5.2,-0.6],58)
    const crowdWalk=(faces)=>{const cs=[S.sinta,S.ibu,S.budi]; const xs=[-9.5,10.5,0.5]
      cs.forEach((c,i)=>{const drift=bp*3.2*(i===1?-1:1);
        show(c,xs[i]+drift,0,1.6,(i===1?-95:95),F(n,faces[i])); c.walk(t*6.4+i*2.1,30); breathe(c,i)})}

    if(k===0){put(S.signPasar,0,15.8,-6)
      show(S.mamad,-2.8,0,4.6,14,F(n,['determined','oh','determined'])); gest(S.mamad,10)
      show(S.tini,-9.6,0,1.8,18,F(n,['smile','oh','smile'])); gest(S.tini,12)
      show(S.ibu,6.2,0,2.4,-16,F(n,['neutral','oh','smile'])); gest(S.ibu,-10)
      put(S.kucing,3.4,0,5.6,0,0.9)
      wide(-1)
    }else if(k===1){put(S.signBesok,0,15.8,-6)
      put(S.cuaca,7.2,0,3.2,-8,0.95)
      put(S.kantong,-8.6,0,3.4,8,0.9)
      show(S.mamad,-2.6,0,4.6,16,F(n,['oh','shock','oh'])); up(S.mamad,12)
      show(S.sinta,2.8,0,2.2,-14,F(n,['smile','oh','happy'])); gest(S.sinta,-10)
      wide(1)
    }else if(k===2){
      show(S.mamad,-6+bp*4,0,4.6,80,F(n,['neutral','oh','smile'])); S.mamad.walk(t*6.4,30); breathe(S.mamad,1)
      show(S.tini,8.6,0,1.8,-18,F(n,['smile','happy','smile'])); gest(S.tini,-12)
      put(S.cabai,11.5,0,4.2,0,0.85)
      crowdWalk([['smile','oh','smile'],['oh','smile','happy'],['neutral','oh','smile']]); S.budi.root.visible=false; S.ibu.root.visible=false
      wide(-1)
    }else if(k===3){put(S.signCuaca,2,15.8,-6)
      put(S.cuaca,6.8,0,3.4,-8,1.05)
      show(S.budi,-9.6,0,1.8,18,F(n,['smile','happy','smile'])); point(S.budi,26)
      show(S.mamad,-3.2,0,4.6,18,F(n,['oh','shock','oh'])); point(S.mamad,26)
      wide(1)
    }else if(k===4){
      put(S.cuaca,4.6,0,3.6,-6,1.15)
      show(S.mamad,-3.6,0,4.6,16,F(n,['oh','smile','happy'])); up(S.mamad,14)
      show(S.budi,-9.4,0,2.0,18,F(n,['smile','oh','happy'])); gest(S.budi,12)
      cam([-4+bp*2,6.8,20-bp*2],[0,5.6,0],60)
    }else if(k===5){put(S.signAlasan,0,15.8,-6)
      put(S.motor,7.4,0,4.6,0,0.95)
      put(S.kalender,-8.8,0,3.6,6,0.95)
      show(S.mamad,-2.8,0,4.6,14,F(n,['oh','shock','oh'])); gest(S.mamad,12)
      show(S.satpam,2.6,0,2.2,-14,F(n,['smile','oh','happy'])); gest(S.satpam,-10)
      wide(-1)
    }else if(k===6){
      put(S.angkot,-10+bp*5,0,8.8,0,0.9); S.angkot.userData.wheels.forEach(w=>w.rotation.z-=0.2)
      put(S.motor,8.2-bp*3,0,7.6,180,0.9)
      put(S.bantal,10.8,0,2.6,-10,0.8)
      show(S.mamad,-2.8,0,4.2,14,F(n,['oh','shock','smile'])); point(S.mamad,22)
      show(S.ibu,-8.8,0,2.2,18,F(n,['oh','shock','oh'])); gest(S.ibu,12)
      wide(1)
    }else if(k===7){
      put(S.kalender,6.8,0,3.6,-6,1.05)
      show(S.ibu,-3.4,0,4.6,18,F(n,['determined','oh','determined'])); warn(S.ibu,22)
      show(S.budi,-9.6,0,1.8,20,F(n,['oh','shock','oh'])); shrug(S.budi,14)
      show(S.mamad,1.8,0,4.4,-12,F(n,['oh','smile','oh'])); gest(S.mamad,-8)
      wide(-1)
    }else if(k===8){put(S.signKemarin,0,15.8,-6)
      put(S.kalender,7.6,0,3.8,-8,1.15)
      show(S.budi,-8.8,0,1.9,18,F(n,['smile','happy','smile'])); up(S.budi,16)
      show(S.ibu,-3.2,0,4.6,14,F(n,['oh','shock','scared'])); gest(S.ibu,10)
      show(S.mamad,2.2,0,4.4,-14,F(n,['oh','shock','oh'])); shrug(S.mamad,-10)
      wide(1)
    }else if(k===9){put(S.signJanji,2,15.8,-6)
      put(S.toples,6.6,0,3.4,0,1.05)
      show(S.sinta,-9.4,0,1.9,18,F(n,['smile','happy','smile'])); point(S.sinta,26)
      show(S.mamad,-3.2,0,4.6,16,F(n,['oh','shock','oh'])); point(S.mamad,24)
      wide(-1)
    }else if(k===10){
      put(S.toples,5.6+Math.sin(t*22)*0.09,0,3.8,0,1.15)
      show(S.mamad,-3.8,0,4.6,16,F(n,['oh','shock','scared'])); gest(S.mamad,12)
      show(S.sinta,-9.6,0,2.0,18,F(n,['oh','smile','happy'])); gest(S.sinta,12)
      cam([-4+bp*2,6.8,20-bp*2],[0,5.4,0.5],60)
    }else if(k===11){put(S.signSemangat,0,15.8,-6)
      put(S.botol,6.8,0,3.4,0,1.05)
      show(S.satpam,-9.4,0,1.9,18,F(n,['smile','oh','happy'])); point(S.satpam,24)
      show(S.mamad,-3.2,0,4.6,16,F(n,['oh','shock','smile'])); point(S.mamad,24)
      wide(1)
    }else if(k===12){
      put(S.botol,3.2,0,4.2,0,0.85)
      show(S.mamad,-2.6,0,4.8,18,F(n,['oh','smile','happy'])); gest(S.mamad,20)
      show(S.sinta,-8.8,0,2.2,16,F(n,['smile','oh','happy'])); gest(S.sinta,10)
      put(S.kucing,7.8,0,5.4,180,0.9)
      mid(-1)
    }else if(k===13){put(S.signTidur,0,15.8,-6)
      put(S.bantal,6.4,0,3.6,-8,1.0)
      show(S.ibu,-9.4,0,1.9,18,F(n,['smile','happy','smile'])); point(S.ibu,24)
      show(S.mamad,-3.4,0,4.6,14,F(n,['oh','smile','happy'])); gest(S.mamad,12)
      wide(-1)
    }else if(k===14){
      put(S.bantal,5.2,0,3.8,-6,1.1)
      S.bantal.userData.clock.rotation.z=Math.sin(t*18)*0.05
      show(S.mamad,-4.0,0,4.6,16,F(n,['smile','oh','shock'])); point(S.mamad,24)
      show(S.ibu,-9.6,0,2.0,18,F(n,['smile','oh','happy'])); shrug(S.ibu,12)
      cam([-4+bp*2,6.8,20.5-bp*2],[0,5.2,0.5],60)
    }else if(k===15){put(S.signPaket,-4,15.8,-6)
      put(S.cabai,-11.2,0,3.8,0,0.9)
      put(S.kantong,7.4,0,3.6,-8,1.0)
      show(S.tini,-6.8,0,1.8,18,F(n,['smile','happy','smile'])); point(S.tini,28)
      show(S.mamad,-1.8,0,4.6,14,F(n,['oh','shock','oh'])); gest(S.mamad,12)
      wide(-1)
    }else if(k===16){put(S.signHabis,0,15.8,-6)
      put(S.kantong,7.6,0,3.6,-8,0.95)
      put(S.cuaca,-9.2,0,3.2,8,0.8)
      show(S.tini,-4.6,0,2.2,16,F(n,['determined','oh','determined'])); warn(S.tini,20)
      show(S.mamad,0.6,0,4.6,-10,F(n,['oh','shock','oh'])); shrug(S.mamad,-8)
      wide(1)
    }else if(k===17){
      put(S.cabai,9.8,0,4.0,0,0.8)
      show(S.mamad,-2.8,0,4.6,16,F(n,['oh','determined','oh'])); shrug(S.mamad,18)
      show(S.tini,-8.8,0,2.0,18,F(n,['smile','oh','smile'])); gest(S.tini,12)
      mid(-1)
    }else if(k===18){put(S.signPedas,0,15.8,-6)
      put(S.cabai,6.6,0,3.8,0,1.1)
      show(S.tini,-8.8,0,1.9,18,F(n,['smile','happy','smile'])); point(S.tini,28)
      show(S.mamad,-2.8,0,4.6,16,F(n,['oh','shock','scared'])); gest(S.mamad,12)
      wide(1)
    }else if(k===19){
      put(S.kantong,5.8,0,4.0,-6,1.0)
      put(S.kalender,-9.4,0,3.6,8,0.85)
      show(S.mamad,-2.4,0,4.6,16,F(n,['determined','oh','smile'])); point(S.mamad,24)
      show(S.tini,-5.6,0,2.0,16,F(n,['smile','happy','smile'])); gest(S.tini,12)
      wide(-1)
    }else if(k===20){
      put(S.kalender,-7.6,0,3.8,6,1.05)
      put(S.toples,8.2,0,3.8,0,0.75)
      show(S.mamad,-1.6,0,4.6,14,F(n,['oh','smile','oh'])); gest(S.mamad,10)
      show(S.tini,3.4,0,2.2,-16,F(n,['smile','oh','happy'])); gest(S.tini,-10)
      wide(1)
    }else if(k===21){
      put(S.kantong,4.8,0,4.2,-6,1.1)
      show(S.mamad,-2.8,0,4.6,16,F(n,['oh','shock','oh'])); gest(S.mamad,18)
      show(S.tini,-8.8,0,2.0,18,F(n,['smile','oh','smile'])); gest(S.tini,12)
      show(S.sinta,9.6,0,2.4,-18,F(n,['oh','shock','oh'])); gest(S.sinta,-12)
      cam([-3+bp*2,6.6,19.5-bp*2],[0.5,5.4,1],60)
    }else{put(S.signLabel,0,16.0,-6)
      put(S.kantong,5.6,0,4.2,-6,1.05)
      show(S.mamad,-2.6,0,4.6,14,F(n,['oh','shock','smirk'])); shrug(S.mamad,14)
      show(S.tini,-8.8,0,2.0,18,F(n,['oh','shock','smile'])); gest(S.tini,12)
      show(S.ibu,10.2,0,2.4,-18,F(n,['oh','shock','oh'])); gest(S.ibu,-12)
      if(n>=1)d.closeUp(S.mamad,{side:-14,tight:1.05}); else wide(-1)
    }
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(((t+i*1.31)%3.7)<0.12)})
    S.mood('day',[0,0,-2])
    S.tone='warm'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'warm',amount:0.35}); captions(env)},
}
