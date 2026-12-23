// Episode 27 "Kota Pulang Bawa Oleh-oleh" Bagian 3 (final) — kota pulang liburan:
// magnet kulkas raksasa, gedung berkacamata, gantungan kunci sebesar angkot, warung buka,
// Mamad cuti lima menit lalu seluruh kota menoleh. Deadpan, lofi cerah, Visual QC + zaylento.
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
function magnetRaksasa(){
  const g=new T.Group()
  // magnet tapal kuda merah raksasa + ujung perak + lingkaran magnet kulkas
  box(g,1.9,7.5,1.9,'#e8392c',-2.6,3.75,0); box(g,1.9,7.5,1.9,'#e8392c',2.6,3.75,0)
  box(g,7.1,2.2,1.9,'#e8392c',0,7.6,0)
  box(g,2.0,1.7,2.0,'#cfd6dd',-2.6,0.85,0); box(g,2.0,1.7,2.0,'#cfd6dd',2.6,0.85,0)
  const disc=new T.Mesh(new T.CylinderGeometry(1.7,1.7,0.7,24),mat('#f2c14e')); disc.rotation.x=Math.PI/2; disc.position.set(0,7.6,1.2); g.add(disc)
  const disc2=new T.Mesh(new T.CylinderGeometry(1.05,1.05,0.8,24),mat('#3d8bfd')); disc2.rotation.x=Math.PI/2; disc2.position.set(0,7.6,1.35); g.add(disc2)
  for(const [dx,dy,col] of [[-2.6,5.6,'#57d977'],[2.6,5.6,'#ef5da8'],[-2.6,3.4,'#3d8bfd'],[2.6,3.4,'#f2c14e']]){
    const d=new T.Mesh(new T.CylinderGeometry(0.62,0.62,0.5,18),mat(col)); d.rotation.x=Math.PI/2; d.position.set(dx,dy,1.1); g.add(d)}
  const glow=new T.Mesh(new T.SphereGeometry(5.4,18,12),new T.MeshBasicMaterial({color:'#ff9a8a',transparent:true,opacity:0.13}))
  glow.position.set(0,4.4,1.4); g.add(glow)
  g.userData={carried:true,glow}; texturize(g); return g
}
function gantunganKunci(){
  const g=new T.Group()
  const ring=new T.Mesh(new T.TorusGeometry(2.6,0.42,12,36),mat('#c9a24a')); ring.position.set(0,7.6,0); g.add(ring)
  const ring2=new T.Mesh(new T.TorusGeometry(1.5,0.3,10,28),mat('#cfd6dd')); ring2.position.set(2.9,5.6,0); ring2.rotation.z=0.5; g.add(ring2)
  // kunci raksasa
  const key=new T.Group(); key.position.set(-1.6,5.0,0); key.rotation.z=0.35; g.add(key)
  const bow=new T.Mesh(new T.TorusGeometry(1.15,0.34,10,26),mat('#e8c95a')); bow.position.y=0; key.add(bow)
  box(key,0.62,4.6,0.62,'#e8c95a',0,-3.2,0)
  box(key,1.5,0.6,0.62,'#e8c95a',0.75,-4.6,0); box(key,1.15,0.6,0.62,'#e8c95a',0.58,-5.5,0)
  // charm rumah mini + magnet oleh-oleh
  box(g,2.4,2.0,0.7,'#ef5da8',3.4,2.6,0)
  const roof=new T.Mesh(new T.ConeGeometry(2.0,1.5,4),mat('#b03a2e')); roof.position.set(3.4,4.35,0); roof.rotation.y=D(45); g.add(roof)
  box(g,0.8,1.2,0.8,'#7a5230',3.4,2.2,0.1)
  const disc=new T.Mesh(new T.CylinderGeometry(0.95,0.95,0.55,20),mat('#57d977')); disc.rotation.x=Math.PI/2; disc.position.set(-3.6,2.4,0); g.add(disc)
  g.userData={carried:true,ring,key}; texturize(g); return g
}
function formulirRaksasa(){
  const g=new T.Group()
  const board=box(g,17,11,0.5,'#ffffff',0,5.5,0); board.rotation.x=-0.06
  box(g,17.4,1.6,0.6,'#3d8bfd',0,10.4,0.1)
  for(let r=0;r<6;r++) box(g,13.5-(r%3)*2.2,0.42,0.2,'#9aa4ae',-1.2+(r%3)*1.1,8.6-r*1.25,0.42)
  for(let r=0;r<3;r++){box(g,1.1,1.1,0.22,'#ffffff',-7.2,7.4-r*2.2,0.42);
    box(g,1.3,0.28,0.26,'#22242c',-7.2,7.4-r*2.2,0.5)}
  // kotak tanda tangan + coretan tolak merah
  box(g,6.4,2.6,0.22,'#ffe9a8',4.6,1.9,0.42)
  const x1=box(g,7.6,0.85,0.3,'#e8392c',4.6,1.9,0.62); x1.rotation.z=0.42
  const x2=box(g,7.6,0.85,0.3,'#e8392c',4.6,1.9,0.62); x2.rotation.z=-0.42
  g.userData={carried:true}; texturize(g); return g
}
function penaRaksasa(){
  const g=new T.Group()
  const body=new T.Mesh(new T.CylinderGeometry(0.85,0.85,13,16),mat('#31556e')); body.position.y=6.5; g.add(body)
  const tip=new T.Mesh(new T.ConeGeometry(0.85,2.6,16),mat('#c9a24a')); tip.position.y=-1.2; tip.rotation.x=Math.PI; g.add(tip)
  const cap=new T.Mesh(new T.CylinderGeometry(0.95,0.95,2.2,16),mat('#e8392c')); cap.position.y=13.6; g.add(cap)
  box(g,0.35,4.5,0.35,'#cfd6dd',1.05,11.4,0)
  g.userData={carried:true}; texturize(g); return g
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

export default {
  async create({THREE,scene,render}){
    setThree(THREE); await loadFonts()
    await loadModels(['rumah_kampung','house_suburban','pagar_kebun','mailbox','flower_planter'])
    const w=world({kind:'suburb',theme:'day',seed:2727,clearStage:{x:0,z:0,rx:38,rz:30}})
    scene.add(w.root); w.root.visible=false; scene.fog=w.fog
    const S={mood:w.mood,mouth:await loadMouth(),world:w}
    const L=life(w,{people:0,cars:0,seed:272,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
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
    S.kota=kotaSet(); scene.add(S.kota)
    S.angkot=angkot(); scene.add(S.angkot)
    S.magnet=magnetRaksasa(); scene.add(S.magnet)
    S.kunci=gantunganKunci(); scene.add(S.kunci)
    S.formulir=formulirRaksasa(); scene.add(S.formulir)
    S.pena=penaRaksasa(); scene.add(S.pena)
    S.motor=motor(); scene.add(S.motor)
    S.kucing=kucing(); scene.add(S.kucing)
    const key=new THREE.DirectionalLight(0xfff0d0,0.9); key.position.set(-14,24,14); scene.add(key)
    const fill=new THREE.DirectionalLight(0xffd9a0,0.45); fill.position.set(14,10,14); scene.add(fill)
    const rim=new THREE.DirectionalLight(0x8fb8e8,0.5); rim.position.set(0,18,-16); scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xcfe4ff,0x6a7a5a,0.65))
    const mkSign=(txt,bg,fg,w=9.6)=>{const s=sign(txt,w,2.0,bg,fg,165); s.userData.carried=true; scene.add(s); return s}
    S.signTolak=mkSign('CUTI DITOLAK!','#e8392c','#ffffff')
    S.signPulang=mkSign('KOTA PULANG!','#f06423','#ffffff')
    S.signMagnet=mkSign('MAGNET RAKSASA!','#e8392c','#ffffff')
    S.signKacamata=mkSign('GEDUNG BERKACAMATA','#14161c','#ffe9a8')
    S.signKunci=mkSign('GANTUNGAN SEBESAR ANGKOT','#c9a24a','#ffffff',11.5)
    S.signWarung=mkSign('WARUNG BUKA LAGI!','#2e7d4f','#ffffff')
    S.signMenu=mkSign('MENU: SISA LIBURAN','#b03a2e','#ffffff',10.5)
    S.signCuti=mkSign('CUTI 5 MENIT!','#2e7d4f','#ffffff')
    S.signMenoleh=mkSign('SEMUA MENOLEH...','#31556e','#ffe9a8')
    S.signUmum=mkSign('PENGUMUMAN KOTA','#e8392c','#ffffff')
    S.props=[S.kota,S.angkot,S.magnet,S.kunci,S.formulir,S.pena,S.motor,S.kucing,
      S.signTolak,S.signPulang,S.signMagnet,S.signKacamata,S.signKunci,S.signWarung,S.signMenu,S.signCuti,S.signMenoleh,S.signUmum]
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
    const acts=[['tolak','tanda'],['sebesar','penanya'],['diam','klakson'],['pulang','oleh-oleh'],['menyeret','magnet'],['nempel','motor'],['Gedung-gedung','kacamata'],['gedung','topi'],['Angkot','gantungan'],['sebesar','kring-kring'],['buka','menyala'],['Menunya','sisa'],['antre','tas'],['merah','menguap'],['Awan','hujannya'],['berdentang','normal'],['ramai','penuh'],['pengumuman','papan'],['cuti','sekarang'],['duduk','teh'],['menit','berbunyi'],['menoleh','bersamaan'],['selesai','ditinggal']]
    const n=d.cut(acts[k][0],acts[k][1])
    d.actionAt(acts[k][0],'a1x',()=>{}); d.actionAt(acts[k][1],'a2x',()=>{})
    put(S.kota,0,0,0)
    const K=S.kota.userData
    K.clouds.forEach((cl,i)=>{cl.position.x=-21+i*8.4+Math.sin(t*0.25+i*1.7)*1.3})
    K.handM.rotation.z=-t*0.9; K.handH.rotation.z=-t*0.14
    K.bell.rotation.z=(k===15||k===20)?Math.sin(t*7)*0.3:Math.sin(t*1.5)*0.05
    K.rain.forEach((r,i)=>{r.visible=(k===14); r.position.y=17-(((i*53)%160)/10+t*5.5)%17; r.rotation.z=0.1})
    K.shades.forEach(sg=>{sg.visible=(k>=6)})
    if(K.topi)K.topi.visible=(k>=7)
    K.tLights.red.material.color.set(k===13?'#ff5a4a':'#e8392c')
    K.tLights.green.material.color.set(k>=13?'#57d977':'#2e6b3e')
    K.warungGlow.material.opacity=k>=10?0.22+Math.sin(t*4)*0.05:0.06
    S.kucing.userData.tail.rotation.z=0.7+Math.sin(t*4.2)*0.22
    const wide=(side=1)=>cam([side*(4.2-bp*1.0),7.4-bp*0.5,21.5-bp*1.6],[side*bp*0.5,5.6,-1.5],62)
    const mid=(side=1)=>cam([side*(5.8-bp*1.2),6.2-bp*0.4,16.5-bp*1.4],[0.2,5.2,-0.6],58)
    const crowdWalk=(faces)=>{const cs=[S.sinta,S.ibu,S.budi]; const xs=[-9.5,10.5,0.5]
      cs.forEach((c,i)=>{const drift=bp*3.2*(i===1?-1:1);
        show(c,xs[i]+drift,0,1.6,(i===1?-95:95),F(n,faces[i])); c.walk(t*6.4+i*2.1,30); breathe(c,i)})}

    if(k===0){put(S.signTolak,0,15.8,-6)
      put(S.formulir,5.5,0,-4.5,-6,0.95)
      show(S.mamad,-3.6,0,4.6,16,F(n,['determined','oh','determined'])); warn(S.mamad,10)
      show(S.satpam,-9.6,0,2.6,20,F(n,['oh','shock','oh'])); gest(S.satpam,14)
      mid(-1)
    }else if(k===1){
      put(S.formulir,-4.5,0,-5,-4,1.15)
      put(S.pena,10.5,0.4,-2.5,0,1.0); S.pena.rotation.z=0.12
      show(S.mamad,2.8,0,4.8,-10,F(n,['oh','shock','oh'])); up(S.mamad,-8)
      cam([5-bp*3,7.6,24-bp*2],[0,6.4,-3],62)
    }else if(k===2){
      show(S.mamad,-3.4,0,4.6,14,F(n,['neutral','oh','shock'])); gest(S.mamad,10)
      show(S.tini,-9.7,0,2.5,18,F(n,['neutral','oh','shock'])); gest(S.tini,12)
      show(S.sinta,6.5,0,2.2,-16,F(n,['neutral','oh','shock'])); gest(S.sinta,-10)
      put(S.angkot,17-bp*4,0,8.5,180,0.9)
      wide(-1)
    }else if(k===3){put(S.signPulang,0,15.8,-6)
      put(S.angkot,-9+bp*6,0,8.2,0,0.92); S.angkot.userData.wheels.forEach(w=>w.rotation.z-=0.25)
      put(S.magnet,8.5-bp*2,0,5.5,14,0.9)
      put(S.kunci,10.2,2.5,-1.5,0,0.75); S.kunci.rotation.z=Math.sin(t*2.2)*0.07
      show(S.mamad,-2.8,0,4.4,14,F(n,['oh','shock','smile'])); up(S.mamad,12)
      crowdWalk([['smile','happy','smile'],['oh','smile','happy'],['neutral','oh','smile']]); S.budi.root.visible=false
      wide(1)
    }else if(k===4){put(S.signMagnet,0,15.8,-6)
      put(S.magnet,7-bp*4.5,0,5.2,16,1.12)
      show(S.mamad,-3.6,0,4.6,18,F(n,['oh','shock','scared'])); point(S.mamad,26)
      show(S.budi,-9.6,0,2.6,20,F(n,['oh','shock','oh'])); gest(S.budi,14)
      cam([-5+bp*2,7.0,24-bp*1.5],[0.5,5.4,1],62)
    }else if(k===5){
      put(S.magnet,-7.6,0,4.6,14,0.95)
      put(S.motor,-3.6+bp*1.4,0,5.3,0,0.95); S.motor.rotation.z=bp*0.1
      show(S.mamad,0.8,0,4.8,-14,F(n,['oh','shock','oh'])); pointL(S.mamad,-24)
      show(S.sinta,6.2,0,2.4,-18,F(n,['oh','shock','smile'])); gest(S.sinta,-12)
      cam([2.5-bp*1.5,6.6,19.5-bp*1.5],[-2.5,5.0,1.5],60)
    }else if(k===6){put(S.signKacamata,0,16.2,-6)
      show(S.mamad,-3.4,0,4.6,14,F(n,['oh','shock','smile'])); up(S.mamad,10)
      show(S.ibu,5.8,0,2.6,-16,F(n,['oh','smile','happy'])); gest(S.ibu,-10)
      cam([-3+bp*2,7.2+bp*3.2,23-bp*2],[0,8+bp*5,-6],62)
    }else if(k===7){
      show(S.mamad,1.5,0,4.6,-12,F(n,['oh','smile','happy'])); point(S.mamad,8)
      show(S.sinta,-6.5,0,2.6,16,F(n,['smile','oh','happy'])); gest(S.sinta,10)
      cam([1-bp*1.5,7.4+bp*2.2,24-bp*1.5],[2,7.5+bp*3.5,-5],62)
    }else if(k===8){
      put(S.angkot,-10+bp*6,0,8.4,0,0.95); S.angkot.userData.wheels.forEach(w=>w.rotation.z-=0.3)
      put(S.kunci,9.5,3.2,2.2,0,0.85); S.kunci.rotation.z=Math.sin(t*2.6)*0.08
      show(S.mamad,1.8,0,4.2,14,F(n,['oh','shock','smile'])); point(S.mamad,24)
      cam([-4+bp*4,7.0,23.5-bp*2],[1,5.8,2],62)
    }else if(k===9){put(S.signKunci,0,16.4,-6)
      put(S.angkot,-8.5,0,8.6,0,0.92)
      put(S.kunci,5.5,2.2,4.6,0,1.05); S.kunci.rotation.z=Math.sin(t*3.2)*0.1
      show(S.mamad,-2.2,0,4.4,16,F(n,['oh','shock','oh'])); up(S.mamad,12)
      cam([0,7.2,24.5-bp*2.5],[0.5,6.2,2],62)
    }else if(k===10){put(S.signWarung,-7,15.2,-6)
      show(S.tini,-9.6,0,1.8,14,F(n,['smile','happy','smile'])); up(S.tini,10)
      show(S.mamad,-4.4,0,4.6,16,F(n,['oh','smile','happy'])); gest(S.mamad,12)
      show(S.sinta,4.5,0,2.4,-16,F(n,['oh','smile','happy'])); gest(S.sinta,-10)
      cam([-6+bp*2,6.8,21.5-bp*2],[-6,5.4,-2],60)
    }else if(k===11){put(S.signMenu,-3.5,15.2,-6)
      show(S.tini,-9.5,0,1.9,16,F(n,['smile','oh','happy'])); point(S.tini,22)
      show(S.mamad,-3.2,0,4.6,16,F(n,['oh','shock','oh'])); shrug(S.mamad,12)
      show(S.ibu,3.5,0,2.4,-16,F(n,['oh','smile','oh'])); gest(S.ibu,-10)
      mid(-1)
    }else if(k===12){
      show(S.tini,-9.8,0,0.8,18,F(n,['smile','happy','smile'])); gest(S.tini,14)
      const q=[[S.sinta,-5.8,3.4,70], [S.ibu,-1.6,4.6,70], [S.budi,2.8,5.4,70]]
      q.forEach(([c,x,z,ry],i)=>{show(c,x-bp*1.2,0,z,ry,F(n,[['smile','happy','smile'],['oh','smile','happy'],['neutral','oh','smile']][i]));
        c.walk(t*5.2+i*2.0,24); breathe(c,i)})
      show(S.mamad,7.5,0,4.2,-18,F(n,['oh','smile','oh'])); gest(S.mamad,-12)
      wide(-1)
    }else if(k===13){
      show(S.mamad,5.8,0,4.6,-14,F(n,['oh','smile','happy'])); point(S.mamad,16)
      show(S.satpam,-4.5,0,3.4,16,F(n,['neutral','oh','smile'])); gest(S.satpam,12)
      put(S.angkot,-13+bp*6,0,8.6,0,0.9); S.angkot.userData.wheels.forEach(w=>w.rotation.z-=0.22)
      cam([5-bp*1.5,7.2+bp*2.2,20-bp*1.5],[5.5,7+bp*3.5,0],60)
    }else if(k===14){
      show(S.mamad,-3.4,0,4.6,14,F(n,['oh','smile','happy'])); up(S.mamad,10)
      put(S.kucing,3.5+bp*5,0,3.4,0,0.9); S.kucing.position.y=Math.abs(Math.sin(t*7))*0.09
      crowdWalk([['smile','oh','smile'],['oh','smile','happy'],['neutral','oh','smile']]); S.budi.root.visible=false
      cam([-3+bp*1.5,7.4+bp*1.8,24-bp*1.5],[-0.5,7+bp*3.2,-4],62)
    }else if(k===15){
      show(S.mamad,-3.6,0,4.6,14,F(n,['oh','smile','happy'])); point(S.mamad,14)
      show(S.satpam,5.6,0,3.2,-16,F(n,['smile','oh','happy'])); gest(S.satpam,-12)
      cam([-3+bp*2,7.2+bp*2.8,24-bp*2],[ -0.5,7.5+bp*5,-5],62)
    }else if(k===16){
      put(S.angkot,-11+bp*12,0,8.8,0,0.92); S.angkot.userData.wheels.forEach(w=>w.rotation.z-=0.3)
      put(S.magnet,13.5,0,4.8,-6,0.8)
      show(S.mamad,-3.8,0,4.4,14,F(n,['smile','happy','smile'])); gest(S.mamad,12)
      crowdWalk([['smile','happy','smile'],['smile','oh','happy'],['neutral','smile','happy']])
      wide(1)
    }else if(k===17){put(S.signUmum,8,16.2,-6)
      show(S.mamad,6.5,0,4.6,-16,F(n,['oh','shock','smile'])); point(S.mamad,20)
      show(S.sinta,-3.5,0,3.0,16,F(n,['oh','shock','smile'])); gest(S.sinta,12)
      cam([7-bp*1.5,7.2+bp*2.2,20-bp*1.5],[8.5,7.5+bp*3,-3],60)
    }else if(k===18){put(S.signCuti,4,16.2,-6)
      show(S.mamad,-2.8,0,4.6,14,F(n,['oh','shock','happy'])); up(S.mamad,12)
      show(S.tini,-9.6,0,2.5,18,F(n,['smile','happy','smile'])); gest(S.tini,14)
      show(S.sinta,6.2,0,2.6,-16,F(n,['smile','oh','happy'])); gest(S.sinta,-12)
      show(S.satpam,11.5,0,3.6,-20,F(n,['smile','happy','smile'])); gest(S.satpam,-14)
      mid(-1)
    }else if(k===19){
      d.sit(S.mamad,-6.5,3.15,-1.4,8,F(n,['smile','happy','smile'])); breathe(S.mamad,2)
      gest(S.mamad,6)
      put(S.kucing,-1.5,0,2.6,0,0.9)
      show(S.ibu,5.5,0,2.8,-16,F(n,['smile','oh','smile'])); gest(S.ibu,-10)
      cam([-6+bp*1.5,5.6,17.5-bp*2],[-4.5,4.6,-0.5],56)
    }else if(k===20){
      d.sit(S.mamad,-6.5,3.15,-1.4,8,F(n,['smile','oh','shock'])); breathe(S.mamad,2)
      gest(S.mamad,6)
      show(S.sinta,3.5,0,3.0,-16,F(n,['oh','shock','oh'])); gest(S.sinta,-12)
      cam([-5+bp*3,6.2+bp*3.4,19-bp*2],[-1,7+bp*7,-5],60)
    }else if(k===21){put(S.signMenoleh,0,16.2,-6)
      d.sit(S.mamad,-6.5,3.15,-1.4,20,F(n,['oh','shock','scared'])); breathe(S.mamad,2)
      shrug(S.mamad,18)
      // seluruh kota menoleh ke Mamad (kiri)
      const turners=[[S.tini,-10.6,7.1], [S.sinta,2.5,2.6], [S.ibu,7.5,3.4], [S.satpam,12,2.2], [S.budi,-1.5,5.6]]
      turners.forEach(([c,x,z],i)=>{show(c,x,0,z,-70,F(n,[['oh','shock','oh'],['oh','shock','oh'],['neutral','oh','shock'],['smile','oh','neutral'],['oh','shock','oh']][i]));
        gest(c,-40); breathe(c,i)})
      put(S.angkot,10.5,0,9.0,180,0.9)
      put(S.magnet,-16,0,5.4,4,0.75)
      wide(-1)
    }else{
      d.sit(S.mamad,-6.5,3.15,-1.4,14,F(n,['oh','smirk','smile'])); breathe(S.mamad,2)
      shrug(S.mamad,14)
      const turners=[[S.tini,-10.6,7.1], [S.sinta,2.5,2.6], [S.ibu,7.5,3.4], [S.satpam,12,2.2]]
      turners.forEach(([c,x,z],i)=>{show(c,x,0,z,-70,F(n,[['smile','oh','smile'],['oh','smile','happy'],['neutral','oh','smile'],['smile','happy','smile']][i]));
        gest(c,-40); breathe(c,i)})
      put(S.kucing,-2.2,0,3.2,0,0.9)
      if(n>=1)d.closeUp(S.mamad,{side:-14,tight:1.05}); else mid(-1)
    }
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(((t+i*1.31)%3.7)<0.12)})
    S.mood('day',[0,0,-2])
    S.tone='warm'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'warm',amount:0.35}); captions(env)},
}
