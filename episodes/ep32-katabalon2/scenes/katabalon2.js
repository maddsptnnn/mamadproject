// Episode 32 "Balon Kata Meletus!" Bagian 2 — balon meletus mengulang kata lebih keras,
// berbisik, GRATIS raksasa, tilang balon, balon pisang, balon utang berat, balon kosong.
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
  const shades=[]; let topi=null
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
    // kacamata hitam gedung (oleh-oleh) — toggle per beat
    const sg=new T.Group(); sg.position.set(bx,bh-3.4,-7.55); g.add(sg)
    box(sg,3.1,2.3,0.45,'#14161c',-2.0,0,0); box(sg,3.1,2.3,0.45,'#14161c',2.0,0,0)
    box(sg,1.4,0.5,0.45,'#14161c',0,0.55,0)
    box(sg,1.1,0.35,0.2,'#5a7a9a',-2.6,0.55,0.3); box(sg,1.1,0.35,0.2,'#5a7a9a',1.4,0.55,0.3)
    sg.visible=false; shades.push(sg)
    if(i===3){ // topi pantai miring di gedung kanan-tengah
      topi=new T.Group(); topi.position.set(bx+1.5,bh+1.6,-10.5); topi.rotation.z=0.28; g.add(topi)
      const brim=new T.Mesh(new T.CylinderGeometry(4.6,4.6,0.35,24),mat('#f2d38a')); topi.add(brim)
      const crown=new T.Mesh(new T.CylinderGeometry(2.4,2.8,2.0,20),mat('#e8c95a')); crown.position.y=1.05; topi.add(crown)
      const band=new T.Mesh(new T.CylinderGeometry(2.85,2.9,0.7,20),mat('#e8392c')); band.position.y=0.45; topi.add(band)
      topi.visible=false}
  }
  // warung Bu Tini kiri (buka lagi)
  box(g,9.0,6.6,5.8,'#ffe2a8',-15.5,3.3,-6.6)
  box(g,9.8,0.5,6.6,'#2e7d4f',-15.5,6.9,-6.6)
  const awn=box(g,9.6,0.3,3.6,'#e8392c',-15.5,5.8,-3.4); awn.rotation.x=0.32
  for(let s=0;s<6;s++){const st=box(g,1.55,0.34,3.6,s%2?'#ffffff':'#e8392c',-19.4+s*1.58,5.82,-3.4); st.rotation.x=0.32}
  box(g,7.2,3.6,0.25,'#fff3cf',-15.5,3.0,-3.65)
  for(let i=0;i<6;i++) box(g,0.95,1.2,0.2,['#c96a2e','#6aa84f','#e8a83c','#b03a2e','#d98a4e','#57d977'][i],-18.2+i*1.1,2.3,-3.45)
  for(let i=0;i<4;i++){const jar=new T.Mesh(new T.CylinderGeometry(0.5,0.5,1.1,12),mat(['#f2c14e','#ef5da8','#57d977','#3d8bfd'][i])); jar.position.set(-17.6+i*1.45,4.15,-3.5); g.add(jar)}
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
  // papan pengumuman kanan
  box(g,0.5,9.5,0.5,'#5a4632',13.8,4.75,-5.2); box(g,0.5,9.5,0.5,'#5a4632',19.8,4.75,-5.2)
  box(g,8.6,5.6,0.45,'#31556e',16.8,11.6,-5.2)
  box(g,8.0,5.0,0.25,'#fff8e6',16.8,11.6,-4.92)
  box(g,8.0,1.1,0.3,'#e8392c',16.8,13.6,-4.88)
  for(let r=0;r<3;r++) box(g,6.4-r*0.9,0.5,0.18,'#31556e',16.4,12.2-r*1.15,-4.78)
  // lampu jalan + lampu merah (menguap)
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
  // mata mengantuk di lampu merah
  box(traffic,0.55,0.16,0.15,'#ffffff',-0.42,14.62,0.92); box(traffic,0.55,0.16,0.15,'#ffffff',0.42,14.62,0.92)
  const yawn=new T.Mesh(new T.TorusGeometry(0.42,0.14,8,20),mat('#ffffff')); yawn.position.set(0,13.95,0.92); traffic.add(yawn)
  for(const px of[-11,11,-23,23]){box(g,0.55,4.4,0.55,'#7a5230',px,2.2,-1.4);
    const leaf=new T.Mesh(new T.SphereGeometry(2.4,14,10),mat('#3e9e4f')); leaf.position.set(px,6.4,-1.4); g.add(leaf);
    const leaf2=new T.Mesh(new T.SphereGeometry(1.6,14,10),mat('#57c96a')); leaf2.position.set(px+1.2,7.5,-1.4); g.add(leaf2)}
  // pagar besi (magnet nempel) + bangku santai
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
  const rain=[]
  for(let i=0;i<80;i++){const r=new T.Mesh(new T.CylinderGeometry(0.045,0.045,1.2,6),new T.MeshBasicMaterial({color:'#7ab8e8',transparent:true,opacity:0.8}))
    r.position.set(-23+((i*37)%46),((i*53)%160)/10,-3+((i*29)%120)/10); r.visible=false; g.add(r); rain.push(r)}
  for(const [sx,sz] of [[-14,5],[0,5.6],[13,5]]){
    const p=new T.Mesh(new T.CircleGeometry(2.8,22),new T.MeshBasicMaterial({color:'#a8d4f0',transparent:true,opacity:0.32}))
    p.rotation.x=-Math.PI/2; p.position.set(sx,0.06,sz); p.scale.y=0.5; g.add(p)}
  g.userData={carried:true,bulbs,rain,handH,handM,bell,clouds,sun,shades,topi,tLights,warungGlow}
  texturize(g); return g
}

function balonKata(txt,col,r=2.6,fg='#ffffff'){
  const g=new T.Group()
  const b=new T.Mesh(new T.SphereGeometry(r,24,18),mat(col)); b.scale.y=1.18; b.position.y=r*1.18; g.add(b)
  const hi=new T.Mesh(new T.SphereGeometry(r*0.34,14,10),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.55}))
  hi.position.set(-r*0.38,r*1.62,r*0.78); hi.scale.y=1.5; g.add(hi)
  const knot=new T.Mesh(new T.ConeGeometry(r*0.22,r*0.4,10),mat(col)); knot.rotation.x=Math.PI; knot.position.y=-r*0.12; g.add(knot)
  const str=new T.Mesh(new T.CylinderGeometry(0.045,0.045,r*1.7,6),mat('#5a6472')); str.position.y=-r*1.05; str.rotation.z=0.08; g.add(str)
  if(txt){const s=sign(txt,Math.max(3.2,r*1.72),Math.max(0.95,r*0.52),col,fg,190); s.position.set(0,r*1.18,r*0.92); s.userData.carried=true; g.add(s)}
  g.userData={carried:true,body:b}; texturize(g); return g
}
function ledakan(col='#ef5da8'){
  const g=new T.Group(); const cols=[col,'#f2c14e','#3d8bfd','#57d977','#ffffff']
  for(let i=0;i<16;i++){const a=i/16*Math.PI*2; const sh=box(g,1.7,0.5,0.16,cols[i%5],Math.cos(a)*2.6,Math.sin(a)*2.6,0); sh.rotation.z=a}
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2+0.3; const s=new T.Mesh(new T.SphereGeometry(0.34,10,8),new T.MeshBasicMaterial({color:cols[i%5]})); s.position.set(Math.cos(a)*3.7,Math.sin(a)*3.7,0.3); g.add(s)}
  const ring=new T.Mesh(new T.TorusGeometry(3.1,0.22,8,36),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.85})); g.add(ring)
  g.userData={carried:true}; return g
}
function lapak(col,goods){
  const g=new T.Group()
  box(g,8.6,3.4,4.4,'#a8763e',0,1.7,0); box(g,9.0,0.5,4.9,'#8a6a42',0,3.6,0)
  for(const dx of[-4.1,4.1]) box(g,0.4,8.6,0.4,'#7a5230',dx,4.3,1.9)
  for(let s=0;s<6;s++){const aw=box(g,1.55,0.3,4.6,s%2?'#ffffff':col,-3.9+s*1.56,8.7,0.6); aw.rotation.x=0.3}
  for(let r=0;r<2;r++)for(let i=0;i<5;i++){
    box(g,1.45,0.8,1.2,'#c98d5f',-3.2+i*1.6,4.25+r*1.15,1.15-r*1.5)
    const f=new T.Mesh(new T.SphereGeometry(0.52,12,9),mat(goods[(i+r)%goods.length])); f.position.set(-3.2+i*1.6,4.95+r*1.15,1.15-r*1.5); g.add(f)}
  for(let i=0;i<3;i++){const jar=new T.Mesh(new T.CylinderGeometry(0.48,0.48,1.15,12),mat(goods[i%goods.length])); jar.position.set(-2.6+i*2.6,4.45,-1.5); g.add(jar)}
  g.userData={carried:true}; texturize(g); return g
}
function toplesKerupuk(){
  const g=new T.Group()
  const jar=new T.Mesh(new T.CylinderGeometry(1.7,1.7,3.6,20),new T.MeshBasicMaterial({color:'#dff2ff',transparent:true,opacity:0.5})); jar.position.y=1.8; g.add(jar)
  for(let i=0;i<7;i++){const k=new T.Mesh(new T.TorusGeometry(0.62,0.24,8,18),mat('#f2d38a')); k.position.set(Math.sin(i*2.4)*0.8,0.8+(i%3)*0.95,Math.cos(i*1.7)*0.7); k.rotation.set(i,i*0.7,0); g.add(k)}
  const lid=new T.Mesh(new T.CylinderGeometry(1.85,1.85,0.5,20),mat('#e8392c')); lid.position.y=3.85; g.add(lid)
  g.userData={carried:true}; texturize(g); return g
}
function suratTilang(){
  const g=new T.Group()
  box(g,5.8,7.6,0.4,'#ffffff',0,3.8,0); box(g,5.8,1.6,0.5,'#e8392c',0,6.9,0.06)
  for(let r=0;r<5;r++) box(g,4.3-(r%2)*1.1,0.42,0.2,'#5a6472',-0.3+(r%2)*0.5,5.4-r*1.0,0.3)
  const seal=new T.Mesh(new T.CylinderGeometry(0.95,0.95,0.4,20),mat('#f2c14e')); seal.rotation.x=Math.PI/2; seal.position.set(1.7,0.95,0.35); g.add(seal)
  g.userData={carried:true}; texturize(g); return g
}
function peluit(){
  const g=new T.Group()
  const b=new T.Mesh(new T.SphereGeometry(0.85,16,12),mat('#cfd6dd')); b.scale.set(1.25,0.8,0.8); g.add(b)
  box(g,1.7,0.55,0.7,'#9aa0aa',1.35,0.18,0); box(g,0.5,0.35,0.5,'#22242c',0.15,0.72,0)
  const ring=new T.Mesh(new T.TorusGeometry(0.55,0.12,8,20),mat('#e8392c')); ring.position.set(-1.35,0,0); g.add(ring)
  g.userData={carried:true}; texturize(g); return g
}
function rumahMalam(){
  const g=new T.Group()
  box(g,13,8.5,6,'#31556e',0,4.25,-2)
  const roof=new T.Mesh(new T.ConeGeometry(9.2,4.6,4),mat('#7a3b2e')); roof.position.set(0,10.7,-2); roof.rotation.y=D(45); roof.scale.z=0.62; g.add(roof)
  box(g,2.6,4.6,0.35,'#5a3d22',-2.8,2.3,1.1)
  for(const dx of[2.2,5.0]){box(g,2.2,2.4,0.3,'#ffe9a8',dx,5.2,1.1); box(g,0.22,2.4,0.34,'#31556e',dx,5.2,1.14); box(g,2.2,0.22,0.34,'#31556e',dx,5.2,1.14)}
  const moon=new T.Mesh(new T.SphereGeometry(2.2,20,14),new T.MeshBasicMaterial({color:'#fff3cf'})); moon.position.set(11,16,-6); g.add(moon)
  const glow=new T.Mesh(new T.SphereGeometry(3.8,18,12),new T.MeshBasicMaterial({color:'#ffe98a',transparent:true,opacity:0.22})); glow.position.copy(moon.position); g.add(glow)
  for(let i=0;i<14;i++){const st=new T.Mesh(new T.SphereGeometry(0.22,8,6),new T.MeshBasicMaterial({color:'#ffffff'})); st.position.set(-13+((i*37)%26),12+((i*53)%70)/10,-7); g.add(st)}
  g.userData={carried:true}; texturize(g); return g
}
export default {
  async create({THREE,scene,render}){
    setThree(THREE); await loadFonts()
    await loadModels(['rumah_kampung','house_suburban','pagar_kebun','mailbox','flower_planter'])
    const w=world({kind:'suburb',theme:'day',seed:3232,clearStage:{x:0,z:0,rx:38,rz:30}})
    scene.add(w.root); w.root.visible=false; scene.fog=w.fog
    const S={mood:w.mood,mouth:await loadMouth(),world:w}
    const L=life(w,{people:0,cars:0,seed:323,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
    const C=(o)=>{const c=Classic(o); scene.add(c.root); return c}
    S.mamad=C({name:'mamad',skin:'#c98d5f',top:{kind:'hoodie',color:'#f06423'},pants:{kind:'jeans',color:'#2b3a55',shoes:'#f2f2f2',sole:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:0.95,seed:11})
    S.sinta=C({name:'sinta',skin:'#d3ab88',top:{kind:'tee',color:'#ef5da8'},pants:{kind:'skirt',color:'#7b2d8b',shoes:'#ffffff',sole:'#e8392c'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.95,seed:23})
    S.tini=C({name:'bu-tini',skin:'#d3ab88',top:{kind:'pedagang',color:'#3e9e4f'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'bob',color:'#2a1c14'},scale:0.92,seed:61})
    S.satpam=C({name:'satpam',skin:'#b98b68',top:{kind:'ojek',color:'#1d4e89'},pants:{kind:'jeans',color:'#22242c',shoes:'#14161c'},hair:{style:'none'},scale:1.0,seed:47})
    S.satpam.wear('cap','#1d4e89')
    S.penjual=C({name:'penjual',skin:'#c98d5f',top:{kind:'pedagang',color:'#d98a4e'},pants:{kind:'sarung',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'none'},scale:0.98,seed:83})
    S.penjual.wear('peci')
    S.ibu=C({name:'ibu',skin:'#d3ab88',top:{kind:'pedagang',color:'#31556e'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'none'},scale:0.92,seed:91})
    S.ibu.wear('hijab','#7b8ba0')
    S.budi=C({name:'budi',skin:'#c98d5f',top:{kind:'tee',color:'#3d8bfd'},pants:{kind:'jeans',color:'#3a3f4a',shoes:'#ffffff'},hair:{style:'messy',color:'#1d1a1c'},scale:0.94,seed:37})
    S.anak1=C({name:'anak1',skin:'#d3ab88',top:{kind:'tee',color:'#f2c14e'},pants:{kind:'jeans',color:'#2e7d4f',shoes:'#ffffff'},hair:{style:'messy',color:'#1d1a1c'},scale:0.66,seed:53})
    S.anak2=C({name:'anak2',skin:'#c98d5f',top:{kind:'tee',color:'#57d977'},pants:{kind:'jeans',color:'#7b2d8b',shoes:'#ffffff'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.64,seed:59})
    S.all=[S.mamad,S.sinta,S.tini,S.satpam,S.penjual,S.ibu,S.budi,S.anak1,S.anak2,...L.people]
    S.kota=kotaSet(); scene.add(S.kota)
    S.angkot=angkot(); scene.add(S.angkot)
    S.motor=motor(); scene.add(S.motor)
    S.bRahasia=balonKata('KERUPUK!','#ef5da8',2.9); scene.add(S.bRahasia)
    S.bBisik1=balonKata('ssst...','#3d8bfd',1.35); scene.add(S.bBisik1)
    S.bBisik2=balonKata('pelan...','#57d977',1.25); scene.add(S.bBisik2)
    S.bBisik3=balonKata('diam...','#f2c14e',1.3,'#22242c'); scene.add(S.bBisik3)
    S.bGratis=balonKata('GRATIS!','#e8392c',4.6); scene.add(S.bGratis)
    S.bUtang=balonKata('UTANG','#5a6472',3.1); scene.add(S.bUtang)
    S.bKosong=balonKata('','#ffffff',3.4); scene.add(S.bKosong)
    const glow=new T.Mesh(new T.SphereGeometry(5.6,20,14),new T.MeshBasicMaterial({color:'#ffe98a',transparent:true,opacity:0.2})); glow.position.y=4.0; S.bKosong.add(glow); S.bKosong.userData.glow=glow
    S.bParkir1=balonKata('HALO','#3d8bfd',1.9); scene.add(S.bParkir1)
    S.bParkir2=balonKata('MAMPIR','#f2c14e',1.8,'#22242c'); scene.add(S.bParkir2)
    S.bPisang=[]; const pcols=['#f2c14e','#ef5da8','#3d8bfd','#57d977','#e8392c','#7b2d8b']
    for(let i=0;i<12;i++){const b=balonKata(i%2?'PISANG':'pisang!',pcols[i%6],1.55,i%6===0?'#22242c':'#ffffff'); scene.add(b); S.bPisang.push(b)}
    S.ledak=ledakan(); scene.add(S.ledak)
    S.ledak2=ledakan('#e8392c'); scene.add(S.ledak2)
    S.lapak1=lapak('#e8392c',['#e8392c','#f2c14e','#57d977','#ef5da8']); scene.add(S.lapak1)
    S.lapak2=lapak('#3d8bfd',['#3d8bfd','#ffffff','#f2c14e','#57d977']); scene.add(S.lapak2)
    S.lapak3=lapak('#2e7d4f',['#57d977','#e8a83c','#e8392c','#f2d38a']); scene.add(S.lapak3)
    S.toples=toplesKerupuk(); scene.add(S.toples)
    S.tilang=suratTilang(); scene.add(S.tilang)
    S.peluit=peluit(); scene.add(S.peluit)
    S.rumah=rumahMalam(); scene.add(S.rumah)
    const key=new THREE.DirectionalLight(0xfff0d0,0.95); key.position.set(-14,24,14); scene.add(key)
    const fill=new THREE.DirectionalLight(0xffd9a0,0.45); fill.position.set(14,10,14); scene.add(fill)
    const rim=new THREE.DirectionalLight(0x8fb8e8,0.5); rim.position.set(0,18,-16); scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xcfe4ff,0x6a7a5a,0.65))
    const mkSign=(txt,bg,fg,w=9.6)=>{const s=sign(txt,w,2.0,bg,fg,165); s.userData.carried=true; scene.add(s); return s}
    S.signMeletus=mkSign('MELETUS!','#e8392c','#ffffff')
    S.signKeras=mkSign('LEBIH KERAS!','#ef5da8','#ffffff',11)
    S.signBisik=mkSign('BERBISIK SAJA...','#31556e','#ffe9a8',11.5)
    S.signGratis=mkSign('GRATIS?!','#e8392c','#ffffff')
    S.signTilang=mkSign('DITILANG!','#1d4e89','#ffffff')
    S.signPisang=mkSign('PISANG! PISANG!','#f2c14e','#22242c',11.5)
    S.signUtang=mkSign('UTANG...','#5a6472','#ffffff')
    S.signKosong=mkSign('SIAPA YANG BILANG?','#31556e','#ffe9a8',12)
    S.props=[S.kota,S.angkot,S.motor,S.bRahasia,S.bBisik1,S.bBisik2,S.bBisik3,S.bGratis,S.bUtang,S.bKosong,S.bParkir1,S.bParkir2,...S.bPisang,
      S.ledak,S.ledak2,S.lapak1,S.lapak2,S.lapak3,S.toples,S.tilang,S.peluit,S.rumah,
      S.signMeletus,S.signKeras,S.signBisik,S.signGratis,S.signTilang,S.signPisang,S.signUtang,S.signKosong]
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
    const sad=(c,ry)=>{const a=sway(ry,3);c.pose({armL:[8+a,10],armR:[8-a,10],head:[17+sway(1,2),ry,sway(2,2)],torso:[7,0,0]});breathe(c,ry)}
    const point=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[14+a,8],armR:[96+sway(1,5),-4],head:[-7+sway(2,2),ry,0],torso:[3,sway(3,3),0]});breathe(c,ry)}
    const pointL=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[96+sway(1,5),-4],armR:[14+a,8],head:[-7+sway(2,2),ry,0],torso:[3,sway(3,3),0]});breathe(c,ry)}
    const warn=(c,ry)=>{const a=Math.sin(t*3.4)*7;c.pose({armL:[16,9],armR:[104+a,-2],head:[2,ry,Math.sin(t*3.4)*3],torso:[4,0,0]});breathe(c,ry)}
    const shrug=(c,ry)=>{const a=sway(ry,5);c.pose({armL:[62+a,42],armR:[62-a,42],head:[4,ry,sway(1,4)],torso:[2,0,sway(2,2)]});breathe(c,ry)}
    const gest=(c,ry)=>{const a=sway(ry,6);c.pose({armL:[48+a,26],armR:[48-a,26],head:[-4+sway(1,3),ry,sway(2,3)],torso:[2,sway(3,3),0]});breathe(c,ry)}
    const whisper=(c,ry)=>{c.pose({armL:[30,14],armR:[88,-38],head:[6,ry,sway(1,3)],torso:[6,sway(2,3),0]});breathe(c,ry)}
    const acts=[['tertawa','rahasiaku'],['meletus','keras'],['terdengar','keras'],['warung','menoleh'],['menyembunyikan','kerupuknya'],['meletus','mengulang'],['orang','berbisik'],['bisikan','mungil'],['pasar','gratis'],['raksasa','lapak'],['meletus','pasar'],['berlari','lapak'],['sepi','menonton'],['Satpam','peluit'],['parkir','tilang'],['mengucapkan','pisang'],['Langit','pisang'],['meletus','bergantian'],['menatapku','utang'],['berat','menggelinding'],['berat','mengikutiku'],['berlari','belakang'],['kosong','mengaku']]
    const n=d.cut(acts[k][0],acts[k][1])
    d.actionAt(acts[k][0],'a1x',()=>{}); d.actionAt(acts[k][1],'a2x',()=>{})
    put(S.kota,0,0,0)
    const K=S.kota.userData
    K.clouds.forEach((cl,i)=>{cl.position.x=-21+i*8.4+Math.sin(t*0.25+i*1.7)*1.3})
    K.handM.rotation.z=-t*0.9; K.handH.rotation.z=-t*0.14
    K.bell.rotation.z=Math.sin(t*1.5)*0.05
    K.rain.forEach(r=>{r.visible=false})
    K.shades.forEach(sg=>{sg.visible=false})
    if(K.topi)K.topi.visible=false
    K.tLights.green.material.color.set('#57d977')
    K.warungGlow.material.opacity=0.14+Math.sin(t*4)*0.04
    const bob=(p,ph,amp=0.35)=>{p.position.y+=Math.sin(t*1.8+ph)*amp; p.rotation.z=Math.sin(t*1.4+ph)*0.05}
    const wide=(side=1)=>cam([side*(4.2-bp*1.0),7.4-bp*0.5,21.5-bp*1.6],[side*bp*0.5,5.6,-1.5],62)
    const mid=(side=1)=>cam([side*(5.8-bp*1.2),6.2-bp*0.4,16.5-bp*1.4],[0.2,5.2,-0.6],58)
    const pasar=()=>{put(S.lapak1,-11,0,-1.5,6,0.95); put(S.lapak2,0,0,-2.2,0,0.95); put(S.lapak3,11,0,-1.5,-6,0.95)}
    const pisangLangit=(cnt=12)=>{for(let i=0;i<cnt;i++){const x=-15+(i%6)*6+Math.sin(t*1.3+i)*0.5, y=10.5+Math.floor(i/6)*4.6+Math.sin(t*1.7+i*1.3)*0.4
      put(S.bPisang[i],x,y,-2.5-(i%3),0,0.92); bob(S.bPisang[i],i,0.25)}}

    if(k===0){
      show(S.sinta,3.4,0,3.2,-14,F(n,['smile','happy','happy'])); gest(S.sinta,-12)
      put(S.bRahasia,7.6,6.2,2.2,0,1.0); bob(S.bRahasia,1)
      show(S.mamad,-3.6,0,4.6,16,F(n,['oh','shock','scared'])); up(S.mamad,18)
      show(S.tini,-10,0,2.6,18,F(n,['neutral','oh','shock'])); gest(S.tini,14)
      wide(-1)
    }else if(k===1){put(S.signMeletus,0,15.2,-6)
      put(S.ledak,4.6,9.6,2.4,0,1.15); S.ledak.rotation.z=t*0.7
      show(S.sinta,0.6,0,3.4,-10,F(n,['happy','shock','oh'])); up(S.sinta,-8)
      show(S.mamad,-5.2,0,4.6,16,F(n,['shock','scared','shock'])); up(S.mamad,14)
      show(S.budi,8.8,0,2.8,-16,F(n,['oh','shock','oh'])); gest(S.budi,-12)
      cam([-3+bp*2,7.0,20.5-bp*1.8],[0.5,6.4,0],60)
    }else if(k===2){put(S.signKeras,0,15.4,-6)
      put(S.ledak,5.2,10.2,2.0,0,1.45); S.ledak.rotation.z=-t*0.9
      put(S.bRahasia,-6.4,8.6,1.6,0,0.8); bob(S.bRahasia,2,0.5)
      show(S.mamad,-2.8,0,4.6,14,F(n,['shock','scared','oh'])); shrug(S.mamad,10)
      show(S.sinta,9.6,0,3.0,-16,F(n,['oh','shock','oh'])); gest(S.sinta,-12)
      show(S.ibu,-10.4,0,2.6,18,F(n,['oh','shock','oh'])); gest(S.ibu,14)
      wide(1)
    }else if(k===3){
      show(S.mamad,-1.2,0,4.8,10,F(n,['oh','shock','scared'])); shrug(S.mamad,6)
      show(S.tini,-8.6,0,3.0,24,F(n,['oh','shock','determined'])); point(S.tini,28)
      show(S.sinta,5.8,0,3.2,-20,F(n,['smile','oh','happy'])); gest(S.sinta,-16)
      show(S.budi,11.2,0,3.6,-24,F(n,['oh','shock','oh'])); pointL(S.budi,-26)
      put(S.toples,-12.6,3.4,2.2,0,0.9)
      mid(-1)
    }else if(k===4){
      show(S.tini,3.2,0,3.4,-14,F(n,['determined','oh','determined'])); gest(S.tini,-10)
      put(S.toples,7.4,2.6+bp*1.2,2.6,0,1.05)
      show(S.mamad,-4.2,0,4.6,16,F(n,['oh','shock','sad'])); sad(S.mamad,12)
      show(S.sinta,-10.2,0,2.8,18,F(n,['smile','oh','happy'])); gest(S.sinta,14)
      cam([-3+bp*2,6.6,20-bp*1.8],[0.5,5.6,1],60)
    }else if(k===5){
      put(S.bBisik1,-6.8,8.2,2.0,0,1.0); bob(S.bBisik1,1,0.3)
      put(S.ledak,4.8,9.8,2.2,0,1.05); S.ledak.rotation.z=t*0.8
      show(S.mamad,-3.0,0,4.6,14,F(n,['oh','shock','oh'])); point(S.mamad,24)
      show(S.sinta,8.8,0,3.0,-16,F(n,['oh','smile','oh'])); gest(S.sinta,-12)
      show(S.budi,-10.4,0,2.8,18,F(n,['neutral','oh','smile'])); gest(S.budi,14)
      wide(-1)
    }else if(k===6){put(S.signBisik,0,15.2,-6)
      show(S.sinta,-6.4,0,3.6,18,F(n,['smile','oh','smile'])); whisper(S.sinta,20)
      show(S.budi,0.2,0,4.2,8,F(n,['neutral','oh','smile'])); whisper(S.budi,10)
      show(S.ibu,6.6,0,3.4,-16,F(n,['smile','oh','smile'])); whisper(S.ibu,-14)
      show(S.mamad,-11.2,0,4.4,16,F(n,['oh','shock','oh'])); gest(S.mamad,12)
      put(S.bBisik1,-6.0,8.6,2.6,0,0.8); bob(S.bBisik1,1,0.22)
      put(S.bBisik2,0.8,9.2,2.8,0,0.8); bob(S.bBisik2,2,0.22)
      put(S.bBisik3,7.0,8.6,2.4,0,0.8); bob(S.bBisik3,3,0.22)
      wide(1)
    }else if(k===7){
      show(S.sinta,-5.6,0,4.0,16,F(n,['smile','oh','happy'])); whisper(S.sinta,18)
      show(S.mamad,1.8,0,4.6,10,F(n,['oh','smile','oh'])); whisper(S.mamad,8)
      show(S.budi,8.6,0,3.6,-16,F(n,['smile','oh','happy'])); whisper(S.budi,-14)
      put(S.bBisik1,-5.2,8.8,3.0,0,0.95); bob(S.bBisik1,1,0.28)
      put(S.bBisik2,2.4,9.6,3.2,0,0.9); bob(S.bBisik2,2,0.28)
      put(S.bBisik3,9.0,8.8,2.8,0,0.95); bob(S.bBisik3,3,0.28)
      cam([-3+bp*1.5,7.2,20.5-bp*1.8],[0.5,6.6,1],60)
    }else if(k===8){pasar()
      show(S.penjual,0.4,0,3.6,-8,F(n,['smile','happy','determined'])); up(S.penjual,-6)
      put(S.bGratis,5.6,7.4,2.4,0,0.72); bob(S.bGratis,1,0.4)
      show(S.mamad,-6.8,0,5.2,16,F(n,['oh','shock','oh'])); gest(S.mamad,12)
      show(S.ibu,9.8,0,4.4,-16,F(n,['oh','smile','oh'])); gest(S.ibu,-12)
      cam([-3+bp*2,7.2,21.5-bp*1.8],[0.5,6.6,0],62)
    }else if(k===9){pasar()
      put(S.bGratis,0,8.2,0.6,0,1.18); bob(S.bGratis,1,0.3)
      show(S.mamad,-7.6,0,5.4,16,F(n,['oh','shock','scared'])); up(S.mamad,14)
      show(S.penjual,7.8,0,4.6,-16,F(n,['smile','oh','happy'])); gest(S.penjual,-12)
      show(S.sinta,12.4,0,5.6,-20,F(n,['oh','shock','oh'])); gest(S.sinta,-16)
      cam([0,7.8-bp*0.4,23-bp*2],[0,7.4,-0.5],62)
    }else if(k===10){pasar(); put(S.signGratis,-7.5,16.4,-6)
      put(S.ledak2,0,12.6,1.2,0,1.9); S.ledak2.rotation.z=t*0.6
      show(S.mamad,-7.6,0,5.4,16,F(n,['shock','scared','shock'])); up(S.mamad,14)
      show(S.penjual,6.8,0,4.6,-14,F(n,['oh','shock','oh'])); up(S.penjual,-10)
      show(S.ibu,11.8,0,5.4,-18,F(n,['oh','shock','happy'])); gest(S.ibu,-14)
      cam([0,7.6,22.5-bp*2],[0,7.2,0],62)
    }else if(k===11){pasar()
      const runners=[[S.sinta,-13,5.6], [S.budi,-10,7.0],[S.ibu,12.6,5.8],[S.anak1,9.6,7.2]]
      runners.forEach(([c,x0,z],i)=>{const dir=x0<0?1:-1; const x=x0+dir*bp*7.5
        show(c,x,0,z,dir>0?78:-78,F(n,['oh','happy','determined'])); c.walk(t*9+i*2.2,38); breathe(c,i)})
      show(S.penjual,0.4,0,3.8,-8,F(n,['smile','happy','happy'])); up(S.penjual,-6)
      show(S.mamad,-4.6,0,8.2,20,F(n,['oh','shock','oh'])); gest(S.mamad,16)
      cam([-2+bp*2,7.4,22.5-bp*2],[0.5,6.4,1],62)
    }else if(k===12){pasar()
      show(S.penjual,0.4,0,3.8,-8,F(n,['smile','happy','happy'])); gest(S.penjual,-6)
      show(S.sinta,-3.6,0,6.2,20,F(n,['smile','happy','smile'])); gest(S.sinta,16)
      show(S.budi,4.8,0,6.4,-18,F(n,['smile','oh','happy'])); gest(S.budi,-14)
      show(S.tini,-11.4,0,4.2,14,F(n,['sad','oh','sad'])); sad(S.tini,10)
      show(S.mamad,11.6,0,5.6,-18,F(n,['oh','smile','oh'])); shrug(S.mamad,-14)
      wide(-1)
    }else if(k===13){
      show(S.satpam,0.6,0,4.2,-8,F(n,['determined','oh','determined'])); warn(S.satpam,-10)
      put(S.peluit,3.4,7.6,5.2,-20,1.15)
      put(S.bParkir1,-7.2,8.6,1.8,0,1.0); bob(S.bParkir1,1,0.3)
      put(S.bParkir2,8.4,9.4,1.4,0,1.0); bob(S.bParkir2,2,0.3)
      show(S.mamad,-5.6,0,5.6,16,F(n,['oh','shock','oh'])); gest(S.mamad,12)
      put(S.angkot,-13.5,0,7.5,0,0.85)
      cam([-3+bp*2,7.0,21-bp*1.8],[0.5,6.4,1],60)
    }else if(k===14){put(S.signTilang,0,15.6,-6)
      show(S.satpam,-4.6,0,4.4,16,F(n,['determined','oh','determined'])); point(S.satpam,26)
      put(S.tilang,3.8,3.2,3.6,-8,1.05); S.tilang.rotation.z=Math.sin(t*2.2)*0.04
      put(S.bParkir1,9.2,9.8,1.6,0,0.95); bob(S.bParkir1,1,0.25)
      put(S.bParkir2,-10.6,10.4,1.2,0,0.9); bob(S.bParkir2,2,0.25)
      show(S.mamad,-10.2,0,5.8,18,F(n,['oh','shock','oh'])); gest(S.mamad,14)
      wide(1)
    }else if(k===15){put(S.signPisang,0,16.2,-6)
      show(S.anak1,-4.4,0,4.8,16,F(n,['smile','happy','happy'])); up(S.anak1,14)
      show(S.anak2,2.2,0,5.0,-12,F(n,['smile','happy','happy'])); up(S.anak2,-10)
      show(S.mamad,8.4,0,5.4,-16,F(n,['oh','shock','oh'])); gest(S.mamad,-12)
      pisangLangit(6)
      cam([-2+bp*2,7.4,21.5-bp*1.8],[0.5,7.0,0],62)
    }else if(k===16){
      pisangLangit(12)
      show(S.mamad,-4.8,0,5.6,16,F(n,['oh','shock','oh'])); up(S.mamad,14)
      show(S.anak1,3.4,0,5.8,-12,F(n,['smile','happy','happy'])); up(S.anak1,-10)
      show(S.anak2,8.8,0,5.2,-16,F(n,['smile','happy','smile'])); gest(S.anak2,-12)
      cam([0,8.0-bp*0.5,23.5-bp*2],[0,7.8,-1],62)
    }else if(k===17){
      pisangLangit(9)
      put(S.ledak,-8.5,12.8,0.5,0,1.15); S.ledak.rotation.z=t*0.9
      put(S.ledak2,7.5,14.6,0.2,0,1.25); S.ledak2.rotation.z=-t*0.8
      show(S.mamad,-3.6,0,5.6,14,F(n,['oh','shock','scared'])); up(S.mamad,12)
      show(S.anak1,4.6,0,5.8,-14,F(n,['happy','smile','happy'])); gest(S.anak1,-10)
      show(S.sinta,10.4,0,5.2,-18,F(n,['oh','smile','happy'])); gest(S.sinta,-14)
      cam([0,7.8,23-bp*2],[0,7.6,-0.5],62)
    }else if(k===18){put(S.signUtang,0,15.4,-6)
      show(S.tini,4.2,0,3.6,-16,F(n,['determined','oh','determined'])); pointL(S.tini,-26)
      put(S.bUtang,8.6,6.4,2.4,0,0.95); bob(S.bUtang,1,0.18)
      show(S.mamad,-4.0,0,5.0,16,F(n,['oh','shock','scared'])); up(S.mamad,14)
      show(S.sinta,-10.4,0,3.2,18,F(n,['oh','smile','oh'])); gest(S.sinta,14)
      wide(-1)
    }else if(k===19){
      put(S.bUtang,4.8-bp*1.5,-0.6,4.6,0,1.05); S.bUtang.rotation.z=-bp*1.4
      show(S.mamad,-4.6,0,5.2,16,F(n,['oh','shock','scared'])); point(S.mamad,24)
      show(S.tini,-10.6,0,3.4,18,F(n,['determined','smile','determined'])); gest(S.tini,14)
      show(S.budi,10.8,0,4.4,-18,F(n,['oh','shock','oh'])); gest(S.budi,-14)
      cam([-3+bp*2,6.4,20.5-bp*1.8],[0.5,5.2,1.5],60)
    }else if(k===20){
      show(S.mamad,-4.8+bp*3.2,0,5.6,55,F(n,['oh','shock','determined'])); S.mamad.walk(t*7.4,34); breathe(S.mamad,2)
      put(S.bUtang,-10.2+bp*3.2,-0.6,5.0,0,1.0); S.bUtang.rotation.z=-(0.6+bp*1.2)
      show(S.sinta,7.6,0,3.8,-16,F(n,['oh','smile','happy'])); gest(S.sinta,-12)
      show(S.ibu,12.2,0,4.8,-20,F(n,['oh','shock','oh'])); gest(S.ibu,-16)
      cam([-2+bp*2.5,6.8,21-bp*1.8],[0.5+bp*1.2,5.6,1.5],60)
    }else if(k===21){
      show(S.mamad,1.8+bp*4.2,0,6.0,72,F(n,['determined','shock','determined'])); S.mamad.walk(t*10.5,42); breathe(S.mamad,2)
      put(S.bUtang,-5.6+bp*4.2,-0.6,5.4,0,1.05); S.bUtang.rotation.z=-(1.2+bp*1.6)
      show(S.sinta,-11,0,4.0,18,F(n,['oh','smile','happy'])); gest(S.sinta,14)
      show(S.satpam,11.6,0,4.2,-18,F(n,['oh','determined','oh'])); warn(S.satpam,-16)
      cam([-1+bp*3,7.0,21.5-bp*2],[1+bp*1.6,5.8,2],62)
    }else{
      put(S.rumah,-3.5,0,-3.5,0,1.0)
      put(S.bKosong,1.6,9.2,2.6,0,1.05); bob(S.bKosong,1,0.22)
      S.bKosong.userData.glow.material.opacity=0.16+Math.sin(t*3.2)*0.07
      show(S.mamad,-5.2,0,5.6,16,F(n,['oh','shock','scared'])); point(S.mamad,24)
      show(S.sinta,6.8,0,4.6,-16,F(n,['oh','shock','oh'])); shrug(S.sinta,-12)
      show(S.tini,11.8,0,5.4,-20,F(n,['oh','shock','oh'])); gest(S.tini,-16)
      if(n>=1){put(S.signKosong,0,17.2,-6); cam([-3+bp*1.5,7.4,20.5-bp*1.8],[0.2,7.2,0],60)} else wide(-1)
    }
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(((t+i*1.31)%3.7)<0.12)})
    S.mood('day',[0,0,-2])
    S.tone='warm'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'warm',amount:0.35}); captions(env)},
}
