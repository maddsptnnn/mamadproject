// Episode 38 "Suara Siang Datang Tengah Malam!" Bagian 2 — suara kota telat
// berjam-jam, pasar siang ghost tengah malam, dentang menara selalu tepat,
// awan ribuan suara tertahan. Deadpan, lofi, Visual QC + zaylento (malam, wajah terang).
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
  const cols=['#8a6a7a','#5a7a9a','#a88a5a','#5a8a6a','#7a6a8a']
  const brick=['#c96a5a','#6a9ac9','#d9a84e','#6ab87a','#c97ab8']
  for(let i=0;i<5;i++){
    const bx=-21+i*10.5, bh=15+((i*7)%9)
    if(i===2) continue // tengah: jam kota
    box(g,9,bh,7,cols[i],bx,bh/2,-11.5)
    box(g,9.6,1.1,7.6,brick[i],bx,bh+0.55,-11.5)
    for(let r=0;r<Math.floor(bh/3.2);r++)for(let c=0;c<3;c++)
      box(g,1.7,1.5,0.22,(r+c+i)%3?'#ffe9a8':'#ffd98a',bx-2.7+c*2.7,3.2+r*3.2,-7.9)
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
  const sun=new T.Mesh(new T.SphereGeometry(2.7,20,14),new T.MeshBasicMaterial({color:'#f4f0dc'})); sun.position.set(18,28,-17); g.add(sun)
  const sunGlow=new T.Mesh(new T.SphereGeometry(5.2,18,12),new T.MeshBasicMaterial({color:'#bfe0ff',transparent:true,opacity:0.22})); sunGlow.position.copy(sun.position); g.add(sunGlow)
  const clouds=[]
  for(let i=0;i<6;i++){const cl=new T.Group();
    for(const [dx,dy,r] of [[0,0,2.1],[2.2,0.4,1.45],[-2.2,0.3,1.35]]){
      const s=new T.Mesh(new T.SphereGeometry(r,14,10),new T.MeshBasicMaterial({color:'#aebfe0',transparent:true,opacity:0.9}))
      s.position.set(dx,dy,0); s.scale.y=0.5; cl.add(s)}
    cl.position.set(-21+i*8.4,26+((i*37)%50)/10,-16); g.add(cl); clouds.push(cl)}
  g.userData={carried:true,bulbs,handH,handM,bell,clouds,sun,tLights,warungGlow}
  texturize(g); return g
}

// ---------- PROPS EP38 ----------
function soundRings(col='#ffd94a',n=4){
  const g=new T.Group(); const rings=[]
  for(let i=0;i<n;i++){const r=new T.Mesh(new T.TorusGeometry(1.1+i*0.95,0.13,8,36),
    new T.MeshBasicMaterial({color:col,transparent:true,opacity:0.9-i*0.16}))
    r.userData.ph=i/n; g.add(r); rings.push(r)}
  const core=new T.Mesh(new T.SphereGeometry(0.55,14,10),new T.MeshBasicMaterial({color:col})); g.add(core)
  g.userData={carried:true,rings}; texturize(g); return g
}
function ghostPasar(){
  const g=new T.Group()
  const bub=new T.Mesh(new T.SphereGeometry(10.5,30,20),new T.MeshBasicMaterial({color:'#ffe9a8',transparent:true,opacity:0.16}))
  bub.scale.set(1.25,0.72,0.62); bub.position.y=6.2; g.add(bub)
  const rim=new T.Mesh(new T.TorusGeometry(10.5,0.18,8,48),new T.MeshBasicMaterial({color:'#ffd94a',transparent:true,opacity:0.75}))
  rim.scale.set(1.25,0.72,1); rim.position.y=6.2; g.add(rim)
  // lapak pasar siang di dalam gelembung
  for(let s=0;s<3;s++){const sx=-7.5+s*7.5
    box(g,6.4,2.6,3.4,'#c98d5f',sx,1.5,0)
    for(let a=0;a<5;a++){const aw=box(g,1.35,0.22,4.4,a%2?'#ffffff':['#e8392c','#2e7d4f','#3d8bfd'][s],sx-2.7+a*1.35,5.6,0.4); aw.rotation.x=0.34}
    for(const dx of[-2.9,2.9])box(g,0.3,3.4,0.3,'#7a5230',sx+dx,3.9,1.7)
    for(let i=0;i<6;i++){const v=new T.Mesh(new T.SphereGeometry(0.62,12,10),mat(['#e8392c','#57c96a','#f28c28','#f2d38a','#ef5da8','#3d8bfd'][i]))
      v.position.set(sx-2.3+(i%3)*2.3,3.35,0.9-Math.floor(i/3)*1.7); g.add(v)}
    for(let i=0;i<3;i++)box(g,1.5,1.1,1.5,'#a8763e',sx-2.2+i*2.2,0.55,3.1)}
  const sun=new T.Mesh(new T.SphereGeometry(1.7,18,12),new T.MeshBasicMaterial({color:'#ffd94a'})); sun.position.set(9.5,11.5,-1); g.add(sun)
  const s=sign('PASAR SIANG?!',8.6,1.8,'#e8392c','#ffffff',165); s.position.set(0,12.6,2.5); g.add(s)
  g.userData={carried:true,bub,rim,sun}; texturize(g); return g
}
function ayam(){
  const g=new T.Group()
  const body=new T.Mesh(new T.SphereGeometry(1.9,18,14),mat('#ffffff')); body.scale.set(1.15,0.95,0.85); body.position.y=2.2; g.add(body)
  const head=new T.Mesh(new T.SphereGeometry(1.05,16,12),mat('#ffffff')); head.position.set(1.9,3.7,0); g.add(head)
  for(let i=0;i<3;i++){const c=new T.Mesh(new T.SphereGeometry(0.42,10,8),mat('#e8392c')); c.position.set(1.55+i*0.42,4.75,0); g.add(c)}
  const beak=new T.Mesh(new T.ConeGeometry(0.45,1.15,10),mat('#f28c28')); beak.rotation.z=-Math.PI/2; beak.position.set(3.15,3.6,0); g.add(beak)
  const wattle=new T.Mesh(new T.SphereGeometry(0.45,10,8),mat('#e8392c')); wattle.scale.y=1.35; wattle.position.set(2.55,2.75,0); g.add(wattle)
  for(const dz of[-0.62,0.62])box(g,0.2,0.32,0.14,'#14161c',2.55,3.95,dz)
  for(let i=0;i<4;i++){const tf=box(g,2.3,0.5,0.28,i%2?'#3d8bfd':'#2e7d4f',-2.3,3.3+i*0.35,-0.55+i*0.37); tf.rotation.z=0.85}
  for(const dz of[-0.7,0.7]){const wing=new T.Mesh(new T.SphereGeometry(1.25,14,10),mat('#f2e8d8')); wing.scale.set(1.1,0.75,0.32); wing.position.set(-0.2,2.3,dz*1.55); g.add(wing)}
  for(const dz of[-0.55,0.55]){box(g,0.22,1.5,0.22,'#f28c28',0.3,0.75,dz)
    for(let toe=0;toe<3;toe++)box(g,0.85,0.16,0.2,'#f28c28',0.75,0.08,dz-0.3+toe*0.3)}
  g.userData={carried:true,head}; texturize(g); return g
}
function donat(){
  const g=new T.Group()
  const d=new T.Mesh(new T.TorusGeometry(1.05,0.55,14,26),mat('#e8b96a',0.45)); g.add(d)
  const top=new T.Mesh(new T.TorusGeometry(1.05,0.42,14,26),mat('#ef5da8',0.4)); top.position.z=0.28; g.add(top)
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2; box(g,0.34,0.13,0.13,['#ffffff','#ffd94a','#57d977','#3d8bfd'][i%4],Math.cos(a)*1.05,Math.sin(a)*1.05,0.72)}
  g.userData={carried:true}; texturize(g); return g
}
function earmuff(){
  const g=new T.Group()
  const band=new T.Mesh(new T.TorusGeometry(1.55,0.2,10,28,Math.PI),mat('#3d8bfd')); g.add(band)
  for(const dx of[-1.55,1.55]){const cup=new T.Mesh(new T.CylinderGeometry(0.95,0.95,0.55,18),mat('#e8392c',0.4))
    cup.rotation.z=Math.PI/2; cup.position.set(dx,-0.15,0); g.add(cup)}
  g.userData={carried:true}; texturize(g); return g
}
function notebook(){
  const g=new T.Group()
  box(g,3.1,4.1,0.35,'#ffffff',0,0,0)
  box(g,3.3,0.5,0.42,'#e8392c',0,1.9,0)
  for(let i=0;i<5;i++)box(g,2.4,0.16,0.1,'#31556e',0,1.25-i*0.62,0.24)
  for(let i=0;i<3;i++)box(g,0.5,0.5,0.1,'#f28c28',-1.05,1.25-i*1.24,0.26)
  const pencil=box(g,0.32,3.4,0.32,'#ffd94a',2.15,0.2,0.3); pencil.rotation.z=0.5
  const tip=new T.Mesh(new T.ConeGeometry(0.24,0.7,10),mat('#f2d38a')); tip.rotation.z=0.5+Math.PI; tip.position.set(2.95,-1.35,0.3); g.add(tip)
  g.userData={carried:true}; texturize(g); return g
}
function rainGhost(){
  const g=new T.Group()
  for(const [dx,dy,r] of [[0,0,3.0],[2.9,0.5,2.1],[-2.9,0.4,2.0],[1.2,1.3,2.2]]){
    const s=new T.Mesh(new T.SphereGeometry(r,16,12),new T.MeshBasicMaterial({color:'#bfe8ff',transparent:true,opacity:0.82}))
    s.scale.y=0.55; s.position.set(dx,dy,0); g.add(s)}
  const drops=[]
  for(let i=0;i<22;i++){const dr=box(g,0.13,1.15,0.13,'#7fc8f8',-4.2+((i*37)%84)/10,-2.2-((i*23)%30)/10,0.6)
    dr.rotation.z=0.18; dr.userData.ph=(i*0.37)%1; drops.push(dr)}
  g.userData={carried:true,drops}; texturize(g); return g
}
function dapurSet(){
  const g=new T.Group()
  box(g,52,0.4,28,'#c9a87a',0,-0.2,3)
  for(let i=-6;i<=6;i++)box(g,0.18,0.45,26,'#a8845c',i*3.8,-0.15,3)
  box(g,54,26,3,'#f2d8b8',0,12,-9.5)
  for(let r=0;r<6;r++)box(g,54,0.35,0.2,'#e0c096',0,2.5+r*4,-7.9)
  // kabinet + kompor kiri
  box(g,13,5.2,4.6,'#2e7d4f',-13,2.6,-5.5); box(g,13.6,0.6,5.2,'#e8e0c8',-13,5.5,-5.5)
  for(let i=0;i<4;i++)box(g,2.6,4.2,0.22,'#256b42',-17.8+i*3.2,2.6,-3.1)
  box(g,5.6,4.6,4.8,'#cfd6dd',-4.5,2.3,-5.5)
  for(const dx of[-1.3,1.3])for(const dz of[-1.1,1.1]){
    const ring=new T.Mesh(new T.CylinderGeometry(0.95,0.95,0.22,18),mat('#22242c')); ring.position.set(-4.5+dx,4.75,-5.5+dz); g.add(ring)}
  const pot=new T.Mesh(new T.CylinderGeometry(1.55,1.35,1.7,20),mat('#e8392c',0.35)); pot.position.set(-5.8,5.75,-6.6); g.add(pot)
  box(g,4.4,3.4,0.25,'#22242c',-4.5,2.4,-3.05)
  // kulkas + rak piring
  box(g,5.2,11,4.6,'#bfe0f4',15.5,5.5,-5.8); box(g,5.4,0.35,4.8,'#8fb8d8',15.5,8.2,-5.8)
  box(g,0.3,3.2,0.3,'#5a6472',13.3,6.6,-3.3)
  for(let i=0;i<5;i++)box(g,0.85,1.1,0.15,['#e8392c','#ffd94a','#57d977','#3d8bfd','#ef5da8'][i],14.2+(i%3)*1.35,9.6-Math.floor(i/3)*1.7,-3.42)
  box(g,11,0.45,3.2,'#a8763e',5.5,11.6,-6.2)
  for(let i=0;i<5;i++){const plate=new T.Mesh(new T.CylinderGeometry(0.95,0.7,0.3,16),mat(['#ffffff','#ffe9a8','#bfe0f4','#f2d8e8','#d8f2d8'][i]))
    plate.rotation.x=Math.PI/2-0.25; plate.position.set(1.8+i*1.9,12.9,-6.0); g.add(plate)}
  // TV besar GOL
  box(g,12.5,7.4,0.7,'#14161c',5.5,15.8,-7.6)
  box(g,11.5,6.4,0.3,'#2e7d4f',5.5,15.8,-7.15)
  for(let i=0;i<6;i++)box(g,11.5,0.28,0.12,'#ffffff',5.5,13.2+i*1.05,-6.95)
  const gs=sign('GOL!!!',8.5,2.4,'#ffffff','#e8392c',190); gs.position.set(5.5,15.9,-6.7); g.add(gs)
  // meja makan + bola
  box(g,10,0.55,5.4,'#a8763e',-2,3.6,2.5)
  for(const dx of[-4.4,4.4])for(const dz of[-2.1,2.1])box(g,0.55,3.6,0.55,'#7a5230',-2+dx,1.8,2.5+dz)
  const ball=new T.Mesh(new T.SphereGeometry(1.45,20,14),mat('#ffffff',0.35)); ball.position.set(6.8,1.45,4.6); g.add(ball)
  for(let i=0;i<6;i++){const a=i/6*Math.PI*2; const patch=new T.Mesh(new T.SphereGeometry(0.5,10,8),mat('#14161c'))
    patch.position.set(6.8+Math.cos(a)*1.25,1.45+Math.sin(a)*1.05,4.6+0.75); g.add(patch)}
  // jendela malam + lampu gantung
  box(g,7.5,8.5,0.3,'#1f3a5f',-15,15.5,-7.85)
  const moon=new T.Mesh(new T.SphereGeometry(1.25,16,12),new T.MeshBasicMaterial({color:'#f4f0dc'})); moon.position.set(-16.8,17.8,-7.5); g.add(moon)
  for(let i=0;i<10;i++){const st=new T.Mesh(new T.SphereGeometry(0.16,8,6),new T.MeshBasicMaterial({color:'#ffffff'}))
    st.position.set(-18+((i*31)%60)/10,13+((i*43)%50)/10,-7.55); g.add(st)}
  box(g,0.35,8.5,0.35,'#7a5230',-15,15.5,-7.6); box(g,7.5,0.35,0.35,'#7a5230',-15,15.5,-7.6)
  const glows=[]
  for(const lx of[-8,4]){
    box(g,0.16,4.6,0.16,'#5a4630',lx,22.5,-2.5)
    const lamp=new T.Mesh(new T.SphereGeometry(1.05,16,12),new T.MeshBasicMaterial({color:'#ffe9a8'})); lamp.position.set(lx,19.9,-2.5); g.add(lamp); glows.push(lamp)
    const halo=new T.Mesh(new T.SphereGeometry(3.1,16,12),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.2})); halo.position.copy(lamp.position); g.add(halo)}
  g.userData={carried:true,glows,ball}; texturize(g); return g
}
function menaraDalam(){
  const g=new T.Group()
  box(g,44,0.4,26,'#8a6a4a',0,-0.2,3)
  box(g,46,32,3,'#c9a87a',0,15,-8.5)
  for(let r=0;r<9;r++)box(g,46,0.4,0.2,r%2?'#b8946a':'#dcbc8e',0,2+r*3.5,-6.9)
  for(let i=0;i<12;i++)box(g,0.35,32,0.2,'#b8946a',-20+i*3.7,15,-6.92)
  box(g,3,32,20,'#b8946a',-17.5,15,0); box(g,3,32,20,'#b8946a',17.5,15,0)
  // tangga kayu naik kiri->kanan
  const steps=[]
  for(let i=0;i<11;i++){const st=box(g,4.6,0.55,3.6,i%2?'#a8763e':'#96683a',-13.5+i*2.75,1.1+i*1.55,1.5); steps.push(st)
    box(g,0.4,1.1+i*1.55,0.4,'#7a5230',-13.5+i*2.75,(1.1+i*1.55)/2,3.0)}
  const rail=box(g,31,0.32,0.32,'#7a5230',0.2,11.6,3.25); rail.rotation.z=0.512
  for(let i=0;i<6;i++)box(g,0.28,3.6,0.28,'#7a5230',-12.5+i*5.2,4.4+i*2.95,3.25)
  // roda gigi jam raksasa
  const gears=[]
  for(const [gx,gy,gr,col] of [[-9,22,4.6,'#c9a24a'],[0.5,24.5,3.4,'#b08a3a'],[8.5,21.5,4.0,'#c9a24a']]){
    const gear=new T.Group(); gear.position.set(gx,gy,-5.6); g.add(gear)
    const disc=new T.Mesh(new T.CylinderGeometry(gr,gr,0.7,28),mat(col,0.35)); disc.rotation.x=Math.PI/2; gear.add(disc)
    for(let i=0;i<10;i++){const a=i/10*Math.PI*2; const tooth=box(gear,0.95,1.5,0.7,col,Math.cos(a)*(gr+0.45),Math.sin(a)*(gr+0.45),0); tooth.rotation.z=a}
    const hub=new T.Mesh(new T.CylinderGeometry(1.0,1.0,1.0,16),mat('#7a5230')); hub.rotation.x=Math.PI/2; gear.add(hub)
    for(let i=0;i<4;i++){const spoke=box(gear,gr*1.7,0.55,0.8,'#7a5230',0,0,0.1); spoke.rotation.z=i*Math.PI/4}
    gears.push(gear)}
  // jendela bulan + lentera
  box(g,6.5,9,0.3,'#1f3a5f',13.5,15,-6.8)
  const moon=new T.Mesh(new T.SphereGeometry(1.5,16,12),new T.MeshBasicMaterial({color:'#f4f0dc'})); moon.position.set(14.8,17.6,-6.4); g.add(moon)
  box(g,0.32,9,0.32,'#7a5230',13.5,15,-6.55); box(g,6.5,0.32,0.32,'#7a5230',13.5,15,-6.55)
  const glows=[]
  for(const lx of[-11,0,11]){
    box(g,0.15,4.2,0.15,'#5a4630',lx,27.5,-2)
    const lamp=new T.Mesh(new T.SphereGeometry(0.95,16,12),new T.MeshBasicMaterial({color:'#ffe9a8'})); lamp.position.set(lx,25,-2); g.add(lamp); glows.push(lamp)
    const halo=new T.Mesh(new T.SphereGeometry(2.8,16,12),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.2})); halo.position.copy(lamp.position); g.add(halo)}
  // peti + tali + lonceng kecil
  box(g,4.4,3.2,3.4,'#96683a',-13,1.6,5.5); box(g,4.6,0.5,3.6,'#7a5230',-13,3.4,5.5)
  const bell=new T.Mesh(new T.SphereGeometry(1.7,18,12),mat('#c9a24a',0.3)); bell.scale.y=1.15; bell.position.set(13.5,23.5,-3); g.add(bell)
  box(g,0.18,5.5,0.18,'#5a4630',13.5,27.8,-3)
  g.userData={carried:true,gears,glows,bell,steps}; texturize(g); return g
}
function awanSuara(){
  const g=new T.Group(); const bubbles=[]
  for(const [dx,dy,r] of [[0,0,5.2],[5.2,0.8,3.9],[-5.2,0.7,3.8],[2.6,2.4,3.4],[-2.8,2.2,3.2],[8.6,-0.6,2.7],[-8.6,-0.5,2.6]]){
    const s=new T.Mesh(new T.SphereGeometry(r,20,14),new T.MeshBasicMaterial({color:'#d8e4ff',transparent:true,opacity:0.92}))
    s.scale.y=0.55; s.position.set(dx,dy,0); g.add(s)}
  const cols=['#ffd94a','#ef5da8','#57d977','#3d8bfd','#f28c28','#bfe8ff']
  for(let i=0;i<26;i++){
    const a=i/26*Math.PI*2, rad=6.5+((i*29)%40)/9
    const b=new T.Group(); b.position.set(Math.cos(a)*rad,Math.sin(a)*rad*0.42+1.2,2.2+((i*17)%20)/12)
    const body=new T.Mesh(new T.SphereGeometry(1.05+((i*13)%30)/45,14,10),
      new T.MeshBasicMaterial({color:cols[i%6],transparent:true,opacity:0.95}))
    body.scale.set(1.35,0.85,0.5); b.add(body)
    const tail=new T.Mesh(new T.ConeGeometry(0.42,1.0,8),new T.MeshBasicMaterial({color:cols[i%6]}))
    tail.rotation.z=2.5; tail.position.set(-0.9,-0.85,0); b.add(tail)
    for(let dI=0;dI<3;dI++){const dot=new T.Mesh(new T.SphereGeometry(0.17,8,6),new T.MeshBasicMaterial({color:'#ffffff'}))
      dot.position.set(-0.55+dI*0.55,0,0.62); b.add(dot)}
    b.userData={a,rad,ph:i*0.9}; g.add(b); bubbles.push(b)}
  const rings=[]
  for(let i=0;i<3;i++){const r=new T.Mesh(new T.TorusGeometry(8.5+i*2.6,0.16,8,52),
    new T.MeshBasicMaterial({color:'#ffd94a',transparent:true,opacity:0.55-i*0.14}))
    r.scale.y=0.5; r.position.y=1.0; g.add(r); rings.push(r)}
  g.userData={carried:true,bubbles,rings}; texturize(g); return g
}
function platformPuncak(){
  const g=new T.Group()
  box(g,13,1.0,9,'#c9b896',0,-0.5,0)
  box(g,13.6,0.5,9.6,'#a8946e',0,-1.2,0)
  for(let i=0;i<7;i++)box(g,0.3,3.0,0.3,'#7a5230',-6+i*2,1.5,4.1)
  box(g,13,0.32,0.32,'#7a5230',0,3.0,4.1); box(g,13,0.28,0.28,'#7a5230',0,1.6,4.1)
  const bell=new T.Mesh(new T.SphereGeometry(2.0,20,14),mat('#c9a24a',0.3)); bell.scale.y=1.15; bell.position.set(4.6,4.6,-2.2); g.add(bell)
  box(g,0.35,7.5,0.35,'#7a5230',2.6,3.4,-2.2); box(g,0.35,7.5,0.35,'#7a5230',6.6,3.4,-2.2)
  box(g,4.8,0.4,0.4,'#7a5230',4.6,7.2,-2.2)
  const lamp=new T.Mesh(new T.SphereGeometry(0.8,14,10),new T.MeshBasicMaterial({color:'#ffe9a8'})); lamp.position.set(-5.4,4.4,2.5); g.add(lamp)
  box(g,0.28,4.4,0.28,'#3c4656',-5.4,2.2,2.5)
  const halo=new T.Mesh(new T.SphereGeometry(2.4,16,12),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.2})); halo.position.copy(lamp.position); g.add(halo)
  g.userData={carried:true,bell}; texturize(g); return g
}
function sayurCrates(){
  const g=new T.Group()
  for(let c=0;c<3;c++){const cx=-4.6+c*4.6
    box(g,4.0,1.7,3.2,'#a8763e',cx,0.85,0)
    for(let i=0;i<6;i++){const v=new T.Mesh(new T.SphereGeometry(0.68,12,10),mat(['#e8392c','#57c96a','#f28c28','#f2d38a','#ef5da8','#3d8bfd'][(i+c)%6]))
      v.position.set(cx-1.25+(i%3)*1.25,2.05,0.75-Math.floor(i/3)*1.5); g.add(v)}}
  g.userData={carried:true}; texturize(g); return g
}
export default {
  async create({THREE,scene,render}){
    setThree(THREE); await loadFonts()
    await loadModels(['rumah_kampung','house_suburban','pagar_kebun','mailbox','flower_planter'])
    const w=world({kind:'suburb',theme:'day',seed:3838,clearStage:{x:0,z:0,rx:38,rz:30}})
    scene.add(w.root); w.root.visible=false; scene.fog=w.fog
    const S={mood:w.mood,mouth:await loadMouth(),world:w}
    const L=life(w,{people:0,cars:0,seed:383,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
    const C=(o)=>{const c=Classic(o); scene.add(c.root); return c}
    S.mamad=C({name:'mamad',skin:'#c98d5f',top:{kind:'hoodie',color:'#f06423'},pants:{kind:'jeans',color:'#2b3a55',shoes:'#f2f2f2',sole:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:0.95,seed:11})
    S.mamad2=C({name:'mamad-besok',skin:'#e0aa7a',top:{kind:'hoodie',color:'#ffd94a'},pants:{kind:'jeans',color:'#31556e',shoes:'#ffffff',sole:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:0.95,seed:12})
    S.tini=C({name:'bu-tini',skin:'#d3ab88',top:{kind:'pedagang',color:'#3e9e4f'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'bob',color:'#2a1c14'},scale:0.92,seed:61})
    S.sinta=C({name:'sinta',skin:'#d3ab88',top:{kind:'tee',color:'#ef5da8'},pants:{kind:'skirt',color:'#7b2d8b',shoes:'#ffffff',sole:'#e8392c'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.95,seed:23})
    S.ibu=C({name:'ibu',skin:'#d3ab88',top:{kind:'pedagang',color:'#31556e'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'none'},scale:0.92,seed:91})
    S.ibu.wear('hijab','#7b8ba0')
    S.budi=C({name:'budi',skin:'#c98d5f',top:{kind:'tee',color:'#3d8bfd'},pants:{kind:'jeans',color:'#3a3f4a',shoes:'#ffffff'},hair:{style:'messy',color:'#1d1a1c'},scale:0.94,seed:37})
    S.satpam=C({name:'pak-satpam',skin:'#b98b68',top:{kind:'ojek',color:'#1f3a5f'},pants:{kind:'jeans',color:'#22242c',shoes:'#14161c',sole:'#ffffff'},hair:{style:'none'},scale:1.0,seed:47})
    S.satpam.wear('cap','#1f3a5f')
    S.all=[S.mamad,S.mamad2,S.tini,S.sinta,S.ibu,S.budi,S.satpam,...L.people]
    S.kota=kotaSet(); scene.add(S.kota)
    S.angkot=angkot(); scene.add(S.angkot)
    S.motor=motor(); scene.add(S.motor)
    S.kucing=kucing(); scene.add(S.kucing)
    S.ghost=ghostPasar(); scene.add(S.ghost)
    S.rings=soundRings('#ffd94a',4); scene.add(S.rings)
    S.rings2=soundRings('#7fc8f8',3); scene.add(S.rings2)
    S.ayam=ayam(); scene.add(S.ayam)
    S.donatL=donat(); scene.add(S.donatL)
    S.donatR=donat(); scene.add(S.donatR)
    S.earmuff=earmuff(); scene.add(S.earmuff)
    S.note=notebook(); scene.add(S.note)
    S.rain=rainGhost(); scene.add(S.rain)
    S.dapur=dapurSet(); scene.add(S.dapur)
    S.menara=menaraDalam(); scene.add(S.menara)
    S.awan=awanSuara(); scene.add(S.awan)
    S.platform=platformPuncak(); scene.add(S.platform)
    S.crates=sayurCrates(); scene.add(S.crates)
    const key=new THREE.DirectionalLight(0xfff0d0,1.05); key.position.set(-14,24,16); scene.add(key)
    const fill=new THREE.DirectionalLight(0xffd9a0,0.62); fill.position.set(14,10,16); scene.add(fill)
    const rim=new THREE.DirectionalLight(0x8fb8e8,0.65); rim.position.set(0,18,-16); scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xbcd2ff,0x4a4238,0.72))
    const mkSign=(txt,bg,fg,w=10.5)=>{const s=sign(txt,w,2.0,bg,fg,165); s.userData.carried=true; scene.add(s); return s}
    S.signTelat=mkSign('TELAT BERJAM-JAM!','#1f3a5f','#ffd94a',12)
    S.signMalam=mkSign('TENGAH MALAM','#1f3a5f','#bfe8ff',10.5)
    S.signZzz=mkSign('Z z z . . .','#31556e','#bfe8ff',8)
    S.signAyam=mkSign('PAGI KEMARIN?!','#e8392c','#ffffff',11)
    S.signTelinga=mkSign('PENUTUP TELINGA','#3d8bfd','#ffffff',11.5)
    S.signDonat=mkSign('DONAT COKELAT','#ef5da8','#ffffff',10.5)
    S.signRonda=mkSign('RONDA NGANTUK','#1f3a5f','#ffe9a8',11)
    S.signCatat=mkSign('CATATAN SUARA TELAT','#e8392c','#ffffff',13)
    S.signCerah=mkSign('LANGIT CERAH','#0e7c86','#ffffff',10.5)
    S.signDentang=mkSign('DENTANG TEPAT!','#c9a24a','#1f3a5f',11.5)
    S.signTidak=mkSign('TIDAK PERNAH TELAT','#2e7d4f','#ffffff',13)
    S.signSumber=mkSign('SUMBERNYA DI MENARA','#e8392c','#ffffff',13.5)
    S.signNaik=mkSign('NAIK MENARA JAM','#31556e','#ffe9a8',11.5)
    S.signSusul=mkSign('SUARANYA MENYUSUL','#7b2d8b','#ffffff',12.5)
    S.signDua=mkSign('TERDENGAR DUA KALI','#7b2d8b','#ffd94a',13)
    S.signAwan=mkSign('RIBUAN SUARA TERTAHAN','#1f3a5f','#ffd94a',14)
    S.signIsi=mkSign('TAWA - TANGIS - JANJI','#ef5da8','#ffffff',13.5)
    S.signGiliran=mkSign('MENUNGGU GILIRAN JATUH','#e8392c','#ffffff',14.5)
    S.signBesok=mkSign('SUARA DARI BESOK','#ffd94a','#1f3a5f',12)
    S.props=[S.kota,S.angkot,S.motor,S.kucing,S.ghost,S.rings,S.rings2,S.ayam,S.donatL,S.donatR,S.earmuff,S.note,S.rain,S.dapur,S.menara,S.awan,S.platform,S.crates,
      S.signTelat,S.signMalam,S.signZzz,S.signAyam,S.signTelinga,S.signDonat,S.signRonda,S.signCatat,S.signCerah,S.signDentang,S.signTidak,S.signSumber,S.signNaik,S.signSusul,S.signDua,S.signAwan,S.signIsi,S.signGiliran,S.signBesok]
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
    const point=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[14+a,8],armR:[112+sway(1,5),-4],head:[-13+sway(2,2),ry*0.35,0],torso:[3,sway(3,3),0]});breathe(c,ry)}
    const shrug=(c,ry)=>{const a=sway(ry,5);c.pose({armL:[62+a,42],armR:[62-a,42],head:[4,ry*0.35,sway(1,4)],torso:[2,0,sway(2,2)]});breathe(c,ry)}
    const gest=(c,ry)=>{const a=sway(ry,6);c.pose({armL:[48+a,26],armR:[48-a,26],head:[-4+sway(1,3),ry*0.35,sway(2,3)],torso:[2,sway(3,3),0]});breathe(c,ry)}
    const coverEars=(c,ry)=>{const a=sway(ry,3);c.pose({armL:[132+a,22],armR:[132-a,22],head:[8+sway(1,2),ry,sway(2,3)],torso:[5,0,0]});breathe(c,ry)}
    const rubEyes=(c,ry)=>{const a=Math.sin(t*7+ry)*10;c.pose({armL:[124+a,16],armR:[124-a,16],head:[12,ry,sway(1,3)],torso:[6,0,0]});breathe(c,ry)}
    const acts=[['Kemarin','berjam-jam'],['Tengah','pasar'],['tawar-menawar','kosong'],['Klakson','tidur'],['Ayam','kemarin'],['Warga','mengucek'],['tidur','telinga'],['menyumpal','donat'],['ronda','mengantuk'],['mencatat','terlambat'],['hujan','cerah'],['gol','dapur'],['dentang','tepat'],['tepat','telat'],['sumber','menara'],['naik','malam'],['berderit','menyusul'],['langkah','kali'],['Sekali','bawah'],['puncak','awan'],['tawa','klakson'],['menunggu','jatuh'],['besok','memanggil']]
    const n=d.cut(acts[k][0],acts[k][1])
    d.actionAt(acts[k][0],'a1x',()=>{}); d.actionAt(acts[k][1],'a2x',()=>{})
    const K=S.kota.userData
    K.clouds.forEach((cl,i)=>{cl.position.x=-21+i*8.4+Math.sin(t*0.25+i*1.7)*1.3})
    K.handM.rotation.z=-t*0.9; K.handH.rotation.z=-t*0.14
    K.bell.rotation.z=(k===12||k===13)?Math.sin(t*7)*0.32:Math.sin(t*1.5)*0.05
    K.tLights.red.material.color.set('#e8392c'); K.tLights.green.material.color.set('#1d4a2e')
    K.warungGlow.material.opacity=0.16+Math.sin(t*4)*0.05
    S.kucing.userData.tail.rotation.z=0.7+Math.sin(t*4.2)*0.22
    for(const R of [S.rings,S.rings2]) R.userData.rings.forEach((r,i)=>{
      const u=(t*0.55+r.userData.ph)%1; r.scale.setScalar(0.75+u*0.85); r.material.opacity=(0.95-i*0.16)*(1-u*0.55)})
    S.ghost.userData.bub.material.opacity=0.13+Math.sin(t*2.2)*0.035
    S.ghost.userData.rim.rotation.z=Math.sin(t*0.8)*0.03
    S.rain.userData.drops.forEach(dr=>{const u=(t*0.9+dr.userData.ph)%1; dr.position.y=-1.6-u*4.6; dr.material?.dispose})
    S.menara.userData.gears.forEach((g,i)=>{g.rotation.z=t*(i%2?-0.35:0.28)*(1+i*0.25)})
    S.menara.userData.bell.rotation.z=Math.sin(t*1.8)*0.08
    S.awan.userData.bubbles.forEach(b=>{const a=b.userData.a+t*0.22
      b.position.x=Math.cos(a)*b.userData.rad; b.position.y=Math.sin(a)*b.userData.rad*0.42+1.2+Math.sin(t*2+b.userData.ph)*0.22})
    S.awan.userData.rings.forEach((r,i)=>{const u=(t*0.4+i/3)%1; r.scale.set(0.9+u*0.35,0.45+u*0.18,1); r.material.opacity=0.6*(1-u*0.6)})
    S.platform.userData.bell.rotation.z=(k>=19)?Math.sin(t*3.2)*0.14:0
    S.ayam.userData.head.rotation.z=Math.sin(t*5)*0.14
    const wide=(side=1)=>cam([side*(4.2-bp*1.0),7.4-bp*0.5,21.5-bp*1.6],[side*bp*0.5,5.6,-1.5],62)
    const mid=(side=1)=>cam([side*(5.8-bp*1.2),6.2-bp*0.4,16.5-bp*1.4],[0.2,5.2,-0.6],58)
    const sky=(side=1)=>cam([side*(3.5-bp*0.8),6.6,23-bp*1.6],[0,9.2,-2],64)

    if(k===0){put(S.kota,0,0,0); put(S.signTelat,-1,16.4,-5); put(S.rings,5.5,8.5,1.5,0,1.15); put(S.rings2,-7.5,10.5,0.5,0,0.95)
      show(S.mamad,-2.8,0,5.4,14,F(n,['oh','shock','scared'])); gest(S.mamad,12)
      show(S.ibu,3.4,0,3.8,-14,F(n,['oh','shock','oh'])); coverEars(S.ibu,-12)
      show(S.budi,8.6,0,2.2,-16,F(n,['oh','shock','oh'])); shrug(S.budi,-14)
      put(S.kucing,-8.6,0,4.0,10,0.95)
      wide(-1)
    }else if(k===1){put(S.kota,0,0,0); put(S.signMalam,-4.5,17.0,-5); put(S.ghost,1.5,4.4,-3.5,0,0.88); put(S.rings,7.8,12.5,2.5,0,0.9)
      show(S.mamad,-4.6,0,6.2,18,F(n,['oh','shock','scared'])); point(S.mamad,28)
      show(S.sinta,4.8,0,5.6,-14,F(n,['oh','shock','oh'])); coverEars(S.sinta,-12)
      cam([-3.5+bp*1.4,7.8,23-bp*1.8],[0.5,8.6,-2],64)
    }else if(k===2){put(S.kota,0,0,0); put(S.crates,0,0,0.8,0,1.0); put(S.ghost,-1,7.5,-6.5,0,0.62); put(S.rings2,6.8,9.5,1.5,0,0.85)
      show(S.ibu,-3.4,0,4.6,22,F(n,['determined','oh','determined'])); gest(S.ibu,24)
      show(S.sinta,2.7,0,4.4,-20,F(n,['oh','determined','oh'])); gest(S.sinta,-22)
      show(S.mamad,8.2,0,5.2,-14,F(n,['oh','smirk','oh'])); shrug(S.mamad,-14)
      mid(-1)
    }else if(k===3){put(S.kota,0,0,0); put(S.signZzz,3.5,12.8,-2); put(S.rings,-3.2,6.8,6.5,0,1.05)
      put(S.angkot,-3.2,0,7.4,0,0.88); S.angkot.rotation.z=Math.sin(t*1.4)*0.012
      show(S.mamad,4.6,0,5.6,-18,F(n,['oh','shock','oh'])); point(S.mamad,-28)
      show(S.budi,9.4,0,3.0,-16,F(n,['oh','shock','scared'])); coverEars(S.budi,-14)
      cam([2.5-bp*1.0,7.2,22-bp*1.6],[0,6.2,0],62)
    }else if(k===4){put(S.kota,0,0,0); put(S.signAyam,0.5,15.0,-5); put(S.rings,5.2,9.2,3.5,0,1.0)
      put(S.crates,-4.8,0,1.2,0,0.8); put(S.ayam,-2.6,3.1,3.6,-14,1.05)
      show(S.mamad,1.4,0,5.6,-14,F(n,['oh','shock','oh'])); point(S.mamad,-24)
      show(S.sinta,7.0,0,3.8,-16,F(n,['oh','shock','scared'])); coverEars(S.sinta,-14)
      mid(1)
    }else if(k===5){put(S.kota,0,0,0); put(S.signMalam,0,17.8,-5); put(S.rings2,-8.5,11,1,0,0.9)
      show(S.mamad,-8.1,0,5.2,14,F(n,['oh','smirk','oh'])); shrug(S.mamad,14)
      show(S.ibu,-2.7,0,4.2,8,F(n,['oh','shock','oh'])); rubEyes(S.ibu,8)
      show(S.budi,2.7,0,4.0,-10,F(n,['oh','shock','oh'])); rubEyes(S.budi,-10)
      show(S.sinta,8.1,0,3.2,-14,F(n,['oh','shock','scared'])); coverEars(S.sinta,-14)
      cam([3.5-bp*0.8,7.6,24.5-bp*1.6],[0,6.0,-1.5],64)
    }else if(k===6){put(S.kota,0,0,0); put(S.signTelinga,-1,15.0,-5)
      show(S.tini,-3.0,0,5.0,14,F(n,['oh','smile','happy'])); shy(S.tini,14)
      put(S.earmuff,-3.0,6.15,5.0,14,0.72); S.earmuff.rotation.y=D(14)
      show(S.mamad,2.6,0,5.4,-12,F(n,['oh','smirk','smile'])); gest(S.mamad,-10)
      put(S.kucing,8.0,0,4.0,-14,0.95); put(S.rings,7.5,10.5,1,0,0.8)
      mid(-1)
    }else if(k===7){put(S.kota,0,0,0); put(S.signDonat,1,15.0,-5)
      show(S.sinta,1.6,0,5.0,-12,F(n,['determined','oh','happy'])); coverEars(S.sinta,-10)
      put(S.donatL,0.15,5.95,5.15,0,0.72); put(S.donatR,3.05,5.95,5.15,0,0.72)
      show(S.mamad,-5.2,0,5.4,18,F(n,['oh','shock','smile'])); point(S.mamad,26)
      put(S.rings,-8,11,1,0,0.8)
      mid(1)
    }else if(k===8){put(S.kota,0,0,0); put(S.signRonda,-2,16.4,-5); put(S.signZzz,5.5,13.5,-3)
      show(S.satpam,-2.2+bp*3.4,0,4.8,42,F(n,['oh','sad','oh'])); S.satpam.walk(t*4.6,22); sad(S.satpam,18)
      show(S.mamad,4.8,0,5.4,-14,F(n,['oh','smirk','oh'])); shrug(S.mamad,-12)
      put(S.motor,-10.5,0,8.2,0,0.85)
      cam([-1+bp*0.8,7.2,23.5-bp*1.6],[0.5,6.0,-1.5],64)
    }else if(k===9){put(S.kota,0,0,0); put(S.signCatat,0,17.2,-5); put(S.rings,6.5,10,2,0,0.95); put(S.rings2,-7,12,1,0,0.85)
      show(S.mamad,-2.4,0,5.4,14,F(n,['determined','oh','determined'])); gest(S.mamad,12)
      put(S.note,0.1,5.1,5.9,-10,0.78); S.note.rotation.z=-0.1
      show(S.ibu,6.4,0,3.6,-16,F(n,['oh','shock','oh'])); gest(S.ibu,-14)
      mid(-1)
    }else if(k===10){put(S.kota,0,0,0); put(S.signCerah,5.5,17.6,-5); put(S.rain,-2.8,13.2,2.5,0,1.05); put(S.rings2,-2.8,8.8,4.5,0,0.8)
      show(S.mamad,-2.8,0,5.4,10,F(n,['oh','shock','oh'])); up(S.mamad,8)
      show(S.sinta,4.6,0,4.2,-14,F(n,['oh','shock','happy'])); gest(S.sinta,-12)
      sky(-1)
    }else if(k===11){put(S.dapur,0,0,0); put(S.rings,5.5,15.8,1.5,0,1.1)
      show(S.mamad,-4.2,0,6.4,16,F(n,['oh','shock','scared'])); up(S.mamad,14)
      show(S.budi,3.2,0,6.0,-14,F(n,['happy','shock','happy'])); up(S.budi,-12)
      show(S.sinta,7.6,0,4.6,-14,F(n,['oh','shock','happy'])); coverEars(S.sinta,-14)
      cam([-3+bp*1.4,7.6,22-bp*1.8],[0.5,8.2,-2],64)
    }else if(k===12){put(S.kota,0,0,0); put(S.signDentang,-4,17.4,-5); put(S.rings,0,24.5,1.5,0,1.25)
      show(S.mamad,-3.8,0,5.6,12,F(n,['oh','shock','oh'])); lookUp(S.mamad,10)
      show(S.satpam,3.2,0,4.2,-14,F(n,['oh','smile','oh'])); lookUp(S.satpam,-12)
      put(S.kucing,8.4,0,4.0,-14,0.95)
      sky(1)
    }else if(k===13){put(S.kota,0,0,0); put(S.signTidak,0,17.6,-5); put(S.rings,0,24.5,1.5,0,1.05)
      show(S.mamad,-3.4,0,5.6,14,F(n,['determined','oh','determined'])); point(S.mamad,22)
      show(S.ibu,3.6,0,4.0,-14,F(n,['oh','smile','oh'])); gest(S.ibu,-12)
      sky(-1)
    }else if(k===14){put(S.kota,0,0,0); put(S.signSumber,0,17.8,-5); put(S.rings,0,21.5,2.5,0,1.35); put(S.rings2,-7.5,10,2,0,0.85)
      show(S.mamad,-4.8,0,6.0,20,F(n,['oh','shock','determined'])); point(S.mamad,32)
      show(S.sinta,5.2,0,4.6,-16,F(n,['oh','shock','oh'])); lookUp(S.sinta,-14)
      cam([-3.5+bp*1.4,8.0,23.5-bp*1.8],[0,10.5,-2],64)
    }else if(k===15){put(S.menara,0,0,0); put(S.signNaik,-6,20.5,-4)
      const mx=-8.5+bp*6.5, my=3.85+bp*3.7
      show(S.mamad,mx,my,3.6,52,F(n,['determined','oh','determined'])); S.mamad.standOn=my; S.mamad.walk(t*5.4,30); breathe(S.mamad,3)
      put(S.kucing,-13.5,3.65,5.5,12,0.9)
      cam([-4+bp*2.0,9.0,23-bp*1.8],[-2.5,8.5,-2],64)
    }else if(k===16){put(S.menara,0,0,0); put(S.signSusul,4,21.5,-4); put(S.rings,-6.5,4.6,6.5,0,0.95)
      show(S.mamad,-1.5+bp*3.2,7.35+bp*1.8,3.6,48,F(n,['oh','shock','oh'])); S.mamad.standOn=7.35+bp*1.8; S.mamad.walk(t*5.0,28); breathe(S.mamad,2)
      cam([3-bp*1.2,11.5,23-bp*1.8],[0.5,11.5,-2],64)
    }else if(k===17){put(S.menara,0,0,0); put(S.signDua,0,22.5,-4); put(S.rings,4.5,12.5,6.5,0,0.9); put(S.rings2,-3.5,6.8,6.5,0,0.9)
      show(S.mamad,2.2+bp*3.0,9.45+bp*1.7,3.6,46,F(n,['oh','shock','scared'])); S.mamad.standOn=9.45+bp*1.7; S.mamad.walk(t*5.0,28); breathe(S.mamad,4)
      cam([-3+bp*1.6,12.5,23.5-bp*1.8],[1,12.5,-2],64)
    }else if(k===18){put(S.menara,0,0,0); put(S.signSusul,-5,22.5,-4); put(S.rings2,-1,7.5,6.5,0,1.0)
      show(S.mamad,4.6+bp*2.2,11.1+bp*1.25,3.6,38,F(n,['oh','shock','oh'])); S.mamad.standOn=11.1+bp*1.25
      S.mamad.pose({armL:[30,14],armR:[86,-6],head:[22,10,sway(1,3)],torso:[8,0,0]}); breathe(S.mamad,1)
      cam([1.5-bp*0.8,13.0,22.5-bp*1.8],[3.2,12.5,-2],64)
    }else if(k===19){put(S.kota,0,-7.5,-6,0,0.82); put(S.platform,-3.2,0,3.5,0,1.0); put(S.awan,2.5,15.5,-3,0,1.05); put(S.signAwan,-2,24.6,-5)
      show(S.mamad,-4.2,0,6.4,14,F(n,['oh','shock','scared'])); lookUp(S.mamad,12)
      cam([-3.5+bp*1.4,9.0,25-bp*1.8],[0.5,11.5,-2],66)
    }else if(k===20){put(S.kota,0,-7.5,-6,0,0.82); put(S.platform,-3.2,0,3.5,0,1.0); put(S.awan,2.0,14.8,-3,0,1.12); put(S.signIsi,0,24.8,-5); put(S.rings,8.5,12,3,0,0.9)
      show(S.mamad,-4.2,0,6.4,16,F(n,['oh','shock','oh'])); point(S.mamad,24)
      cam([3-bp*1.2,9.0,25-bp*1.8],[0,11.5,-2],66)
    }else if(k===21){put(S.kota,0,-7.5,-6,0,0.82); put(S.platform,-3.2,0,3.5,0,1.0); put(S.awan,1.5,13.2-bp*1.6,-3,0,1.12); put(S.signGiliran,0,24.8,-5)
      show(S.mamad,-4.2,0,6.4,12,F(n,['oh','shock','scared'])); up(S.mamad,10)
      cam([-3.5+bp*1.4,9.0,25-bp*1.8],[0,11.0,-2],66)
    }else{put(S.kota,0,-7.5,-6,0,0.82); put(S.platform,-3.6,0,3.5,0,1.0); put(S.awan,3.2,14.6,-3.5,0,1.02); put(S.signBesok,3.2,23.8,-5); put(S.rings,3.2,17.5,2.5,0,1.05)
      show(S.mamad,-5.0,0,5.4,18,F(n,['oh','shock','scared'])); gest(S.mamad,16)
      show(S.mamad2,3.2,15.6,1.8,-10,F(n,['smile','oh','smile'])); S.mamad2.standOn=15.6; gest(S.mamad2,-8)
      if(n>=1)d.closeUp(S.mamad,{side:-14,tight:1.05}); else cam([-2+bp*1.2,9.5,24.5-bp*1.8],[0,11.5,-2],66)
    }
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(((t+i*1.31)%3.7)<0.12)})
    S.mood('night',[0,0,-2])
    S.tone='warm'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'warm',amount:0.3}); captions(env)},
}
