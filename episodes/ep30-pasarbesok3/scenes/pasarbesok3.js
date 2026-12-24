// Episode 30 "Besoknya Datang Nagih Gue" Bagian 3 (final) — kurir Besok nagih struk,
// Mamad bayar pakai hari ini: tukar hari dengan tukang roti, kembalian lusa dalam amplop.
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

function strukRaksasa(){
  const g=new T.Group()
  const paper=box(g,5.6,15,0.35,'#ffffff',0,7.5,0); paper.rotation.x=-0.05
  box(g,5.6,1.7,0.45,'#e8392c',0,14.2,0.08)
  for(let r=0;r<8;r++) box(g,4.4-(r%3)*0.9,0.42,0.2,'#5a6472',-0.3+(r%3)*0.45,12.4-r*1.25,0.3)
  for(let r=0;r<3;r++) box(g,1.15,0.42,0.22,'#e8392c',1.95,10.2-r*2.5,0.32)
  box(g,5.6,1.5,0.45,'#f2c14e',0,1.5,0.08)
  for(let i=0;i<9;i++) box(g,0.22,0.95,0.2,'#22242c',-2.1+i*0.52,0.55,0.3)
  const curl=new T.Mesh(new T.CylinderGeometry(0.85,0.85,5.6,16),mat('#f4f0e2')); curl.rotation.z=Math.PI/2; curl.position.set(0,0.15,1.15); g.add(curl)
  g.userData={carried:true}; texturize(g); return g
}
function amplopLusa(){
  const g=new T.Group()
  box(g,5.2,3.4,0.4,'#ffe9a8',0,1.7,0)
  const flap=box(g,3.9,3.9,0.3,'#f2d38a',0,2.9,0.14); flap.rotation.z=D(45); flap.scale.y=0.62
  const seal=new T.Mesh(new T.CylinderGeometry(0.85,0.85,0.45,20),mat('#e8392c')); seal.rotation.x=Math.PI/2; seal.position.set(0,1.85,0.38); g.add(seal)
  const glow=new T.Mesh(new T.SphereGeometry(3.4,18,12),new T.MeshBasicMaterial({color:'#ffe98a',transparent:true,opacity:0.16})); glow.position.set(0,1.8,0.7); g.add(glow)
  g.userData={carried:true,glow}; texturize(g); return g
}
function sepedaRoti(){
  const g=new T.Group(); const wheels=[]
  for(const dx of[-4.4,4.4]){
    const w=new T.Mesh(new T.TorusGeometry(2.5,0.32,10,30),mat('#22242c')); w.position.set(dx,2.5,0); g.add(w); wheels.push(w)
    for(let s=0;s<4;s++){const sp=box(g,0.18,4.7,0.18,'#cfd6dd',dx,2.5,0); sp.rotation.z=s*Math.PI/4}
    const hub=new T.Mesh(new T.CylinderGeometry(0.42,0.42,0.6,12),mat('#c9a24a')); hub.rotation.x=Math.PI/2; hub.position.set(dx,2.5,0); g.add(hub)}
  const bar=(x,y,len,rz,col='#2e7d4f')=>{const b=box(g,len,0.42,0.42,col,x,y,0); b.rotation.z=rz; return b}
  bar(-2.2,4.6,5.4,0.72); bar(2.2,4.6,5.4,-0.72); bar(0,6.4,7.6,0.06); bar(0,3.1,5.6,1.35)
  box(g,0.4,2.6,0.4,'#5a4632',-3.6,7.6,0); box(g,2.4,0.55,1.5,'#7a5230',-3.6,9.05,0)
  box(g,0.4,3.0,0.4,'#5a4632',4.6,7.4,0); box(g,0.4,0.4,3.4,'#cfd6dd',4.6,9.0,0)
  // kotak roti besar di belakang
  box(g,5.6,4.6,4.2,'#d98a4e',-6.8,7.6,0); box(g,5.9,0.7,4.5,'#b03a2e',-6.8,10.15,0)
  for(let i=0;i<3;i++){const loaf=new T.Mesh(new T.SphereGeometry(1.05,14,10),mat('#e8b96a')); loaf.scale.set(1.5,0.75,0.85); loaf.position.set(-8.4+i*1.7,10.9,0.7); g.add(loaf)}
  box(g,4.6,1.5,0.25,'#fff3cf',-6.8,7.9,2.2)
  g.userData={carried:true,wheels}; texturize(g); return g
}
function sepatuRaksasa(){
  const g=new T.Group()
  for(const dx of[-3.4,3.4]){
    box(g,4.4,1.1,8.6,'#ffffff',dx,0.55,0.6)
    box(g,4.0,2.3,6.4,'#e8392c',dx,2.2,-0.2)
    const toe=new T.Mesh(new T.SphereGeometry(2.15,16,12),mat('#e8392c')); toe.scale.set(0.95,0.62,1.15); toe.position.set(dx,1.85,3.1); g.add(toe)
    box(g,3.4,1.7,2.4,'#b03a2e',dx,3.9,-2.7)
    for(let i=0;i<3;i++) box(g,3.2,0.42,0.5,'#ffffff',dx,3.45,0.9-i*1.25)}
  g.userData={carried:true}; texturize(g); return g
}
function kasur(){
  const g=new T.Group()
  box(g,9.5,1.5,5.2,'#3d8bfd',0,1.6,0); box(g,9.7,0.7,5.4,'#2b3a55',0,0.65,0)
  box(g,1.0,5.6,5.2,'#7a5230',-5.1,2.8,0)
  box(g,3.0,1.0,3.8,'#ffffff',-3.4,2.8,0)
  box(g,6.2,0.65,5.3,'#ef5da8',1.6,2.55,0)
  for(let i=0;i<4;i++) box(g,0.5,0.7,5.35,'#ffffff',-0.6+i*1.55,2.6,0)
  g.userData={carried:true}; texturize(g); return g
}
function hujanPribadi(){
  const g=new T.Group()
  for(const [dx,dy,r] of [[0,0,2.5],[2.5,0.35,1.7],[-2.5,0.3,1.6],[0.9,0.95,1.5]]){
    const s=new T.Mesh(new T.SphereGeometry(r,16,12),mat('#5a6b80')); s.position.set(dx,dy,0); s.scale.y=0.55; g.add(s)}
  const drops=[]
  for(let i=0;i<42;i++){const d=new T.Mesh(new T.CylinderGeometry(0.06,0.06,1.35,6),new T.MeshBasicMaterial({color:'#7ab8e8',transparent:true,opacity:0.9}))
    d.position.set(-2.9+((i*37)%58)/10,-2-((i*53)%70)/10,-1.4+((i*29)%28)/10); g.add(d); drops.push(d)}
  const puddle=new T.Mesh(new T.CircleGeometry(3.3,24),new T.MeshBasicMaterial({color:'#a8d4f0',transparent:true,opacity:0.4}))
  puddle.rotation.x=-Math.PI/2; puddle.position.y=-9.6; puddle.scale.y=0.55; g.add(puddle)
  g.userData={carried:true,drops}; texturize(g); return g
}
function dompetWaktu(){
  const g=new T.Group()
  const left=box(g,4.6,5.6,0.55,'#7a5230',-2.25,2.8,0); left.rotation.y=0.5
  const right=box(g,4.6,5.6,0.55,'#8a5f36',2.25,2.8,0); right.rotation.y=-0.5
  box(g,3.7,2.0,0.3,'#5a3d22',-2.5,4.1,0.55); box(g,3.7,2.0,0.3,'#5a3d22',2.5,4.1,0.55)
  const clock=new T.Mesh(new T.CylinderGeometry(1.35,1.35,0.35,22),mat('#ffffff')); clock.rotation.x=Math.PI/2; clock.position.set(0,2.3,0.75); g.add(clock)
  box(g,0.22,1.05,0.2,'#22242c',0,2.75,0.98); const mh=box(g,0.18,1.25,0.2,'#e8392c',0.35,2.45,0.98); mh.rotation.z=-0.9
  g.userData={carried:true}; texturize(g); return g
}
function alarmRaksasa(){
  const g=new T.Group()
  const face=new T.Mesh(new T.CylinderGeometry(3.6,3.6,1.1,28),mat('#ffffff')); face.rotation.x=Math.PI/2; face.position.y=4.6; g.add(face)
  const ring=new T.Mesh(new T.TorusGeometry(3.65,0.5,12,34),mat('#e8392c')); ring.position.set(0,4.6,0.45); g.add(ring)
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2; box(g,0.3,0.65,0.2,'#22242c',Math.sin(a)*2.75,4.6+Math.cos(a)*2.75,0.68)}
  const hh=box(g,0.42,1.9,0.25,'#22242c',-0.55,5.25,0.72); hh.rotation.z=0.65
  const mh=box(g,0.32,2.7,0.25,'#e8392c',0,5.95,0.74)
  for(const dx of[-2.9,2.9]){const bell=new T.Mesh(new T.SphereGeometry(1.45,16,12),mat('#c9a24a')); bell.scale.y=0.72; bell.position.set(dx,8.75,0); g.add(bell);
    const leg=box(g,0.5,2.2,0.5,'#5a6472',dx*0.72,0.75,0); leg.rotation.z=dx<0?0.4:-0.4}
  box(g,0.45,1.7,0.45,'#5a6472',0,9.35,0)
  const hammer=new T.Mesh(new T.SphereGeometry(0.62,14,10),mat('#e8392c')); hammer.position.set(0,10.35,0); g.add(hammer)
  g.userData={carried:true,hammer}; texturize(g); return g
}
function kotakRoti(){
  const g=new T.Group()
  box(g,5.4,3.6,3.8,'#d98a4e',0,1.8,0); box(g,5.7,0.6,4.1,'#b03a2e',0,3.85,0)
  for(let i=0;i<3;i++){const loaf=new T.Mesh(new T.SphereGeometry(0.95,14,10),mat('#e8b96a')); loaf.scale.set(1.5,0.75,0.85); loaf.position.set(-1.6+i*1.6,4.55,0.55); g.add(loaf)}
  box(g,4.2,1.3,0.22,'#fff3cf',0,2.1,1.98)
  g.userData={carried:true}; texturize(g); return g
}
function papanStempel(){
  const g=new T.Group()
  box(g,7.6,9.2,0.45,'#31556e',0,4.6,0); box(g,6.9,8.5,0.3,'#fff8e6',0,4.6,0.22)
  const cols=['#e8392c','#3d8bfd','#2e7d4f','#f2c14e','#ef5da8','#7b2d8b']
  for(let r=0;r<3;r++)for(let c=0;c<3;c++){
    const d=new T.Mesh(new T.CylinderGeometry(0.95,0.95,0.35,20),mat(cols[(r*3+c)%6]))
    d.rotation.x=Math.PI/2; d.position.set(-2.15+c*2.15,7.3-r*2.5,0.5); g.add(d)
    box(g,1.15,0.3,0.2,'#ffffff',-2.15+c*2.15,7.3-r*2.5,0.72)}
  g.userData={carried:true}; texturize(g); return g
}
function gelasTeh(){
  const g=new T.Group()
  box(g,4.8,0.45,3.2,'#a8763e',0,2.6,0)
  for(const dx of[-2.0,2.0]) box(g,0.4,2.6,2.6,'#8a6a42',dx,1.3,0)
  const cup=new T.Mesh(new T.CylinderGeometry(0.95,0.75,1.5,18),mat('#ffffff')); cup.position.set(-1.1,3.6,0.3); g.add(cup)
  const tea=new T.Mesh(new T.CylinderGeometry(0.82,0.82,0.22,18),mat('#c96a2e')); tea.position.set(-1.1,4.32,0.3); g.add(tea)
  const steam=[]; for(let i=0;i<3;i++){const s=new T.Mesh(new T.SphereGeometry(0.34,10,8),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.55})); s.position.set(-1.1+Math.sin(i*2.1)*0.3,5.0+i*0.62,0.3); g.add(s); steam.push(s)}
  box(g,2.6,1.7,0.3,'#31556e',1.15,3.7,0.75)
  g.userData={carried:true,steam}; texturize(g); return g
}
export default {
  async create({THREE,scene,render}){
    setThree(THREE); await loadFonts()
    await loadModels(['rumah_kampung','house_suburban','pagar_kebun','mailbox','flower_planter'])
    const w=world({kind:'suburb',theme:'day',seed:3030,clearStage:{x:0,z:0,rx:38,rz:30}})
    scene.add(w.root); w.root.visible=false; scene.fog=w.fog
    const S={mood:w.mood,mouth:await loadMouth(),world:w}
    const L=life(w,{people:0,cars:0,seed:303,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
    const C=(o)=>{const c=Classic(o); scene.add(c.root); return c}
    S.mamad=C({name:'mamad',skin:'#c98d5f',top:{kind:'hoodie',color:'#f06423'},pants:{kind:'jeans',color:'#2b3a55',shoes:'#f2f2f2',sole:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:0.95,seed:11})
    S.besok=C({name:'besok',skin:'#b98b68',top:{kind:'ojek',color:'#0e7c86'},pants:{kind:'jeans',color:'#22242c',shoes:'#e8392c',sole:'#ffffff'},hair:{style:'none'},scale:1.42,seed:71})
    S.besok.wear('cap','#e8392c'); S.besok.wear('backpack','#f2c14e')
    S.roti=C({name:'pak-roti',skin:'#c98d5f',top:{kind:'pedagang',color:'#d98a4e'},pants:{kind:'sarung',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'none'},scale:0.98,seed:83})
    S.roti.wear('peci')
    S.tini=C({name:'bu-tini',skin:'#d3ab88',top:{kind:'pedagang',color:'#3e9e4f'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'bob',color:'#2a1c14'},scale:0.92,seed:61})
    S.sinta=C({name:'sinta',skin:'#d3ab88',top:{kind:'tee',color:'#ef5da8'},pants:{kind:'skirt',color:'#7b2d8b',shoes:'#ffffff',sole:'#e8392c'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.95,seed:23})
    S.ibu=C({name:'ibu',skin:'#d3ab88',top:{kind:'pedagang',color:'#31556e'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'none'},scale:0.92,seed:91})
    S.ibu.wear('hijab','#7b8ba0')
    S.budi=C({name:'budi',skin:'#c98d5f',top:{kind:'tee',color:'#3d8bfd'},pants:{kind:'jeans',color:'#3a3f4a',shoes:'#ffffff'},hair:{style:'messy',color:'#1d1a1c'},scale:0.94,seed:37})
    S.all=[S.mamad,S.besok,S.roti,S.tini,S.sinta,S.ibu,S.budi,...L.people]
    S.kota=kotaSet(); scene.add(S.kota)
    S.angkot=angkot(); scene.add(S.angkot)
    S.motor=motor(); scene.add(S.motor)
    S.kucing=kucing(); scene.add(S.kucing)
    S.struk=strukRaksasa(); scene.add(S.struk)
    S.amplop=amplopLusa(); scene.add(S.amplop)
    S.sepeda=sepedaRoti(); scene.add(S.sepeda)
    S.sepatu=sepatuRaksasa(); scene.add(S.sepatu)
    S.kasur=kasur(); scene.add(S.kasur)
    S.hujan=hujanPribadi(); scene.add(S.hujan)
    S.dompet=dompetWaktu(); scene.add(S.dompet)
    S.alarm=alarmRaksasa(); scene.add(S.alarm)
    S.kotak=kotakRoti(); scene.add(S.kotak)
    S.stempel=papanStempel(); scene.add(S.stempel)
    S.teh=gelasTeh(); scene.add(S.teh)
    const key=new THREE.DirectionalLight(0xfff0d0,0.95); key.position.set(-14,24,14); scene.add(key)
    const fill=new THREE.DirectionalLight(0xffd9a0,0.45); fill.position.set(14,10,14); scene.add(fill)
    const rim=new THREE.DirectionalLight(0x8fb8e8,0.5); rim.position.set(0,18,-16); scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xcfe4ff,0x6a7a5a,0.65))
    const mkSign=(txt,bg,fg,w=9.6)=>{const s=sign(txt,w,2.0,bg,fg,165); s.userData.carried=true; scene.add(s); return s}
    S.signNagih=mkSign('BESOK NAGIH!','#e8392c','#ffffff')
    S.signBesok=mkSign('NAMANYA: BESOK','#0e7c86','#ffffff')
    S.signStruk=mkSign('STRUK SEPANJANG JALAN','#e8392c','#ffffff',11.5)
    S.signTotal=mkSign('TOTAL: 1 KEMARIN','#f2c14e','#22242c')
    S.signKosong=mkSign('KEMARIN KOSONG...','#31556e','#ffe9a8')
    S.signHariIni=mkSign('BAYAR: HARI INI','#0e7c86','#ffffff')
    S.signPakRoti=mkSign('PAK ROTI!','#d98a4e','#ffffff')
    S.signNama=mkSign('NAMA: MAMAD','#31556e','#ffe9a8')
    S.signLunas=mkSign('LUNAS!','#2e7d4f','#ffffff')
    S.signLusa=mkSign('KEMBALIAN: LUSA','#7b2d8b','#ffe9a8',11)
    S.props=[S.kota,S.angkot,S.motor,S.kucing,S.struk,S.amplop,S.sepeda,S.sepatu,S.kasur,S.hujan,S.dompet,S.alarm,S.kotak,S.stempel,S.teh,
      S.signNagih,S.signBesok,S.signStruk,S.signTotal,S.signKosong,S.signHariIni,S.signPakRoti,S.signNama,S.signLunas,S.signLusa]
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
    const acts=[['datang','nagih'],['kurir','rumah'],['Besok','stempel'],['struk','tanah'],['Isinya','kemarin'],['Alarm','bunyinya'],['Kucing','kasur'],['Hujan','kepala'],['tagihannya','penuh'],['dompet','kosong'],['menunjuk','ini'],['bayar','boleh'],['menjalani','roti'],['antar','sepeda'],['Sepatunya','jedug-jedug'],['manggil','jawab'],['menjalani','warung'],['Duduk','teh'],['nanya','persis'],['kucing','pangkuannya'],['lunas','sobek'],['kembalian','amplop'],['simpan','buka']]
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
    S.kucing.userData.tail.rotation.z=0.7+Math.sin(t*4.2)*0.22
    S.alarm.userData.hammer.position.x=Math.sin(t*16)*0.85
    S.hujan.userData.drops.forEach((dr,i)=>{dr.position.y=-1.6-(((i*53)%70)/10+t*6)%7.2})
    S.teh.userData.steam.forEach((s,i)=>{s.position.y=5.0+((t*0.9+i*0.62)%1.9); s.material.opacity=0.55-((t*0.9+i*0.62)%1.9)*0.22})
    S.amplop.userData.glow.material.opacity=0.14+Math.sin(t*3.5)*0.06
    const wide=(side=1)=>cam([side*(4.2-bp*1.0),7.4-bp*0.5,21.5-bp*1.6],[side*bp*0.5,5.6,-1.5],62)
    const mid=(side=1)=>cam([side*(5.8-bp*1.2),6.2-bp*0.4,16.5-bp*1.4],[0.2,5.2,-0.6],58)
    const crowdWalk=(faces)=>{const cs=[S.sinta,S.ibu,S.budi]; const xs=[-9.5,10.5,0.5]
      cs.forEach((c,i)=>{const drift=bp*3.2*(i===1?-1:1);
        show(c,xs[i]+drift,0,1.6,(i===1?-95:95),F(n,faces[i])); c.walk(t*6.4+i*2.1,30); breathe(c,i)})}

    if(k===0){put(S.signNagih,0,14.4,-6)
      show(S.besok,5.2,0,2.6,-16,F(n,['determined','oh','determined'])); warn(S.besok,-22)
      put(S.struk,10.6,0,0.6,-8,0.92)
      show(S.mamad,-3.8,0,4.6,16,F(n,['oh','shock','scared'])); up(S.mamad,18)
      cam([-4+bp*2,6.8,20.5-bp*1.8],[1,6.0,0],60)
    }else if(k===1){
      show(S.besok,2.6,0,2.2,-10,F(n,['neutral','determined','oh'])); gest(S.besok,-8)
      put(S.struk,8.8,0,-0.6,-6,0.85)
      show(S.mamad,-4.6,0,4.8,16,F(n,['oh','shock','oh'])); point(S.mamad,24)
      show(S.sinta,-10.2,0,2.4,18,F(n,['oh','shock','oh'])); gest(S.sinta,14)
      wide(-1)
    }else if(k===2){put(S.signBesok,0,14.4,-6)
      show(S.besok,-3.6,0,2.8,12,F(n,['smile','determined','smile'])); point(S.besok,20)
      put(S.stempel,5.6,0,0.4,-6,1.0)
      show(S.mamad,-10.4,0,4.4,18,F(n,['oh','shock','oh'])); gest(S.mamad,14)
      cam([-3+bp*2,7.0,20.5-bp*1.8],[0.5,6.2,-0.5],60)
    }else if(k===3){put(S.signStruk,0,14.6,-6)
      put(S.struk,4.6,0,1.2,-6,1.12)
      show(S.besok,-2.2,0,2.6,14,F(n,['determined','oh','determined'])); point(S.besok,26)
      show(S.mamad,-8.6,0,4.6,18,F(n,['oh','shock','scared'])); up(S.mamad,16)
      cam([-3+bp*2.5,7.4,22-bp*2],[0.5,6.6,0],62)
    }else if(k===4){
      put(S.struk,7.4,0,0.2,-6,1.0)
      show(S.mamad,-3.4,0,4.6,16,F(n,['oh','shock','oh'])); point(S.mamad,26)
      show(S.besok,1.4,0,2.4,-12,F(n,['neutral','determined','neutral'])); gest(S.besok,-8)
      show(S.budi,-9.8,0,2.6,18,F(n,['oh','shock','oh'])); gest(S.budi,14)
      mid(-1)
    }else if(k===5){
      put(S.alarm,4.6,0,1.4,0,0.9); S.alarm.rotation.z=Math.sin(t*16)*0.035
      show(S.roti,-0.8,0,3.0,-14,F(n,['oh','shock','oh'])); up(S.roti,-10)
      show(S.mamad,-5.6,0,4.6,16,F(n,['oh','shock','scared'])); up(S.mamad,12)
      cam([-3+bp*2,6.8,21.5-bp*1.8],[0.2,6.0,0.5],60)
    }else if(k===6){
      put(S.kasur,2.6,0,1.8,-8,0.95)
      put(S.kucing,4.0,3.0,2.4,180,1.15)
      show(S.mamad,-5.4,0,4.6,16,F(n,['oh','shock','oh'])); point(S.mamad,24)
      show(S.sinta,-11,0,2.6,18,F(n,['smile','oh','happy'])); gest(S.sinta,14)
      wide(-1)
    }else if(k===7){
      show(S.mamad,-2.6,0,4.4,12,F(n,['oh','shock','sad'])); shrug(S.mamad,8)
      put(S.hujan,-2.6,11.6,4.4,0,1.0)
      show(S.sinta,5.4,0,2.8,-16,F(n,['oh','smile','happy'])); gest(S.sinta,-12)
      show(S.budi,11,0,3.4,-20,F(n,['smile','oh','happy'])); gest(S.budi,-14)
      cam([-3+bp*1.5,7.2,20.5-bp*1.8],[-0.5,6.4,1],60)
    }else if(k===8){put(S.signTotal,0,14.4,-6)
      put(S.struk,8.2,0,0.2,-6,1.05)
      show(S.besok,1.8,0,2.6,-12,F(n,['determined','oh','determined'])); point(S.besok,22)
      show(S.mamad,-5.6,0,4.6,16,F(n,['oh','shock','scared'])); up(S.mamad,14)
      wide(1)
    }else if(k===9){put(S.signKosong,0,14.4,-6)
      put(S.dompet,3.6,1.0,2.2,10,0.95)
      show(S.mamad,-3.8,0,4.6,16,F(n,['oh','sad','shock'])); sad(S.mamad,12)
      show(S.besok,-10.2,0,2.4,16,F(n,['neutral','oh','neutral'])); gest(S.besok,12)
      mid(-1)
    }else if(k===10){
      show(S.besok,3.4,0,2.6,-14,F(n,['determined','oh','determined'])); pointL(S.besok,-26)
      show(S.mamad,-4.8,0,4.6,16,F(n,['oh','shock','oh'])); point(S.mamad,10)
      put(S.struk,10.4,0,-0.4,-6,0.85)
      crowdWalk([['oh','shock','oh'],['neutral','oh','smile'],['oh','smile','oh']]); S.budi.root.visible=false
      wide(-1)
    }else if(k===11){put(S.signHariIni,0,14.4,-6)
      show(S.besok,4.6,0,2.6,-14,F(n,['smile','determined','smile'])); gest(S.besok,-10)
      show(S.mamad,-3.6,0,4.6,16,F(n,['oh','shock','smile'])); shrug(S.mamad,12)
      show(S.roti,-10,0,3.0,18,F(n,['oh','smile','happy'])); gest(S.roti,14)
      mid(1)
    }else if(k===12){
      put(S.kotak,2.4,2.2,3.4,-8,0.8)
      show(S.roti,6.6,0,2.8,-16,F(n,['smile','oh','smile'])); gest(S.roti,-12)
      show(S.mamad,-3.2,0,4.6,16,F(n,['oh','shock','determined'])); point(S.mamad,22)
      show(S.besok,-10,0,2.4,16,F(n,['determined','smile','determined'])); gest(S.besok,12)
      wide(-1)
    }else if(k===13){
      put(S.sepeda,2.6+bp*4.5,0,3.4,0,0.8); S.sepeda.userData.wheels.forEach(w=>w.rotation.z-=0.3)
      show(S.mamad,-3.8+bp*4.5,0,7.4,35,F(n,['determined','oh','determined'])); S.mamad.walk(t*7.2,34); breathe(S.mamad,3)
      show(S.sinta,-8.8,0,6.6,14,F(n,['oh','smile','happy'])); gest(S.sinta,12)
      show(S.ibu,8.8,0,3.2,-14,F(n,['oh','smile','happy'])); gest(S.ibu,-14)
      cam([-1+bp*3,7.0,22.5-bp*2],[1.2+bp*1.8,6.0,2],62)
    }else if(k===14){
      put(S.sepatu,5.4,0,5.6,-30,0.85); S.sepatu.position.y=Math.abs(Math.sin(t*4.6))*0.35
      show(S.mamad,-3.6,0,4.4,16,F(n,['oh','shock','oh'])); point(S.mamad,24)
      show(S.sinta,-10,0,2.6,18,F(n,['oh','smile','happy'])); gest(S.sinta,14)
      cam([-3+bp*2,6.4,20-bp*1.8],[0.5,5.4,2],60)
    }else if(k===15){put(S.signPakRoti,0,14.4,-6)
      put(S.kotak,1.8,2.4,3.6,-8,0.95)
      show(S.mamad,-3.4,0,4.6,16,F(n,['oh','smile','happy'])); gest(S.mamad,12)
      show(S.ibu,6.4,0,2.8,-16,F(n,['smile','happy','smile'])); pointL(S.ibu,-24)
      show(S.sinta,11.4,0,3.6,-20,F(n,['smile','oh','happy'])); gest(S.sinta,-14)
      mid(-1)
    }else if(k===16){
      d.sit(S.roti,-6.5,3.15,-1.4,10,F(n,['smile','happy','smile'])); breathe(S.roti,2); gest(S.roti,8)
      show(S.tini,-10.4,0,3.4,16,F(n,['smile','oh','happy'])); gest(S.tini,12)
      put(S.teh,-2.2,0,1.6,0,0.95)
      show(S.budi,5.8,0,3.0,-16,F(n,['oh','smile','oh'])); gest(S.budi,-12)
      cam([-6+bp*2,6.4,19.5-bp*1.8],[-4,5.2,-0.5],60)
    }else if(k===17){put(S.signNama,0,14.4,-6)
      d.sit(S.roti,-6.5,3.15,-1.4,8,F(n,['smile','happy','smile'])); breathe(S.roti,2); gest(S.roti,6)
      put(S.teh,-1.6,0,1.8,0,1.05)
      show(S.sinta,5.6,0,2.8,-16,F(n,['oh','smile','happy'])); gest(S.sinta,-12)
      cam([-5+bp*1.5,6.0,18-bp*2],[-3.5,5.0,0],58)
    }else if(k===18){
      d.sit(S.roti,-6.5,3.15,-1.4,-18,F(n,['smile','oh','smile'])); breathe(S.roti,2); gest(S.roti,-14)
      show(S.tini,-10.6,0,3.6,22,F(n,['oh','smile','happy'])); point(S.tini,26)
      put(S.teh,-1.8,0,1.8,0,0.95)
      show(S.ibu,5.4,0,3.0,-16,F(n,['oh','smile','oh'])); gest(S.ibu,-12)
      wide(-1)
    }else if(k===19){
      d.sit(S.roti,-6.5,3.15,-1.4,10,F(n,['smile','happy','smile'])); breathe(S.roti,2); gest(S.roti,8)
      put(S.kucing,-3.4,3.3,0.6,180,1.1)
      show(S.tini,-10.6,0,3.6,18,F(n,['smile','oh','happy'])); gest(S.tini,14)
      show(S.sinta,4.8,0,3.0,-16,F(n,['oh','smile','happy'])); gest(S.sinta,-12)
      cam([-5+bp*1.5,6.2,19-bp*2],[-3.5,5.2,0],58)
    }else if(k===20){put(S.signLunas,-2,14.4,-6)
      put(S.struk,7.8,0,0.6,-14,1.0); S.struk.rotation.z=0.16
      show(S.besok,1.6,0,2.6,-12,F(n,['smile','determined','smile'])); up(S.besok,-8)
      show(S.mamad,-5.8,0,4.6,16,F(n,['oh','smile','happy'])); up(S.mamad,14)
      wide(1)
    }else if(k===21){put(S.signLusa,0,14.6,-6)
      put(S.amplop,0.4,4.0,3.8,-8,0.9); S.amplop.rotation.z=Math.sin(t*2.4)*0.06
      show(S.besok,4.8,0,2.6,-16,F(n,['smile','determined','smile'])); pointL(S.besok,-24)
      show(S.mamad,-4.2,0,4.6,16,F(n,['oh','shock','oh'])); point(S.mamad,24)
      cam([-3+bp*1.5,6.6,19-bp*1.8],[0.2,5.8,1],58)
    }else{
      put(S.amplop,2.4,3.4,4.2,-8,1.05)
      show(S.mamad,-2.8,0,4.6,14,F(n,['oh','smirk','smile'])); shrug(S.mamad,12)
      show(S.besok,8.6,0,2.2,-18,F(n,['smile','oh','smile'])); gest(S.besok,-14)
      put(S.kucing,-8.4,0,3.2,0,0.95)
      if(n>=1)d.closeUp(S.mamad,{side:-14,tight:1.05}); else mid(-1)
    }
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(((t+i*1.31)%3.7)<0.12)})
    S.mood('day',[0,0,-2])
    S.tone='warm'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'warm',amount:0.35}); captions(env)},
}
