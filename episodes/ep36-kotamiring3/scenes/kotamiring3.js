// Episode 36 "Yang Menarik Kota Ternyata..." Bagian 3 (final) — kota di punggung
// kura-kura raksasa yang bermimpi berenang; uap mie membangunkan, kota lurus lagi.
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

// ---------- KURA-KURA RAKSASA penopang kota ----------
function kuraRaksasa(){
  const g=new T.Group()
  const shell=new T.Mesh(new T.SphereGeometry(11.5,30,20),mat('#4e8a5a',0.55))
  shell.scale.set(1.25,0.58,0.92); shell.position.y=5.6; g.add(shell)
  const rim=new T.Mesh(new T.TorusGeometry(11.2,0.9,10,36),mat('#3d7048',0.6))
  rim.rotation.x=Math.PI/2; rim.scale.set(1.25,0.92,1); rim.position.y=4.6; g.add(rim)
  // lempeng tempurung terbaca di sisi depan
  for(let r=0;r<3;r++)for(let c=0;c<5;c++){
    const px=-9.5+c*4.6+(r%2)*2.2, py=7.6+r*2.1
    const plate=new T.Mesh(new T.CylinderGeometry(1.85,1.85,0.5,6),mat((r+c)%2?'#5da06a':'#6fb47c',0.5))
    plate.rotation.x=Math.PI/2-0.35-r*0.18; plate.position.set(px,py,10.3-r*1.9-Math.abs(c-2)*1.15); g.add(plate)}
  // kota mini di punggung
  const mini=new T.Group(); mini.position.y=11.4; g.add(mini)
  const mcols=['#e8a0a0','#a0c8e8','#f2d38a','#a8d8a8','#e8b8d8','#f2c14e']
  for(let i=0;i<6;i++){const bx=-11+i*4.4,bh=3.4+((i*13)%30)/10
    if(i===3)continue
    box(mini,3.6,bh,3.2,mcols[i],bx,bh/2,-1.5)
    box(mini,3.9,0.5,3.5,'#b03a2e',bx,bh+0.25,-1.5)
    for(let r=0;r<2;r++)for(let c=0;c<2;c++)box(mini,0.75,0.8,0.15,(r+c)%2?'#bfe0f4':'#ffe9a8',bx-0.85+c*1.7,1.3+r*1.5,0.18)}
  box(mini,2.6,8.6,2.6,'#e8c98a',2.2,4.3,-1.5)
  const mroof=new T.Mesh(new T.ConeGeometry(2.3,2.6,4),mat('#b03a2e')); mroof.position.set(2.2,9.9,-1.5); mroof.rotation.y=D(45); mini.add(mroof)
  const mface=new T.Mesh(new T.CylinderGeometry(1.05,1.05,0.25,20),mat('#ffffff')); mface.rotation.x=Math.PI/2; mface.position.set(2.2,7.2,-0.15); mini.add(mface)
  box(mini,0.16,0.85,0.12,'#22242c',2.2,7.45,0.02); box(mini,0.13,1.15,0.12,'#e8392c',2.45,7.2,0.05)
  for(let s=0;s<4;s++){const aw=box(mini,0.95,0.18,1.7,s%2?'#ffffff':'#e8392c',-12.6+s*0.98,2.5,1.4); aw.rotation.x=0.32}
  box(mini,4.0,2.4,2.6,'#ffe2a8',-11,1.2,0.6)
  // kepala raksasa kanan-depan
  const head=new T.Group(); head.position.set(14.6,5.2,3.4); g.add(head)
  const skull=new T.Mesh(new T.SphereGeometry(4.3,26,18),mat('#6fb47c',0.5)); skull.scale.set(1.15,0.92,0.95); head.add(skull)
  const snout=new T.Mesh(new T.SphereGeometry(2.5,20,14),mat('#84c48e',0.5)); snout.scale.set(1.1,0.72,0.9); snout.position.set(2.6,-1.1,1.6); head.add(snout)
  const nostrils=[]
  for(const dz of[0.9,2.6]){const no=new T.Mesh(new T.SphereGeometry(0.52,12,10),mat('#24402c')); no.position.set(4.9,-0.55,dz); head.add(no); nostrils.push(no)}
  const mouth=box(head,3.2,0.32,0.3,'#24402c',3.4,-2.15,3.15); mouth.rotation.z=0.12
  const cheek=new T.Mesh(new T.SphereGeometry(1.05,14,10),new T.MeshBasicMaterial({color:'#f2a0a0',transparent:true,opacity:0.75}))
  cheek.scale.set(1,0.7,0.35); cheek.position.set(0.4,-1.5,3.9); head.add(cheek)
  // mata raksasa menghadap kamera + kelopak
  const eye=new T.Group(); eye.position.set(0.9,1.55,3.55); head.add(eye)
  const eyeball=new T.Mesh(new T.SphereGeometry(2.05,24,18),mat('#ffffff',0.25)); eyeball.scale.z=0.62; eye.add(eyeball)
  const iris=new T.Mesh(new T.SphereGeometry(1.05,18,14),mat('#3d8bfd',0.3)); iris.scale.z=0.5; iris.position.z=1.05; eye.add(iris)
  const pupil=new T.Mesh(new T.SphereGeometry(0.58,14,10),mat('#14161c',0.3)); pupil.scale.z=0.5; pupil.position.z=1.5; eye.add(pupil)
  const glint=new T.Mesh(new T.SphereGeometry(0.3,10,8),new T.MeshBasicMaterial({color:'#ffffff'})); glint.position.set(-0.55,0.65,1.75); eye.add(glint)
  const lid=new T.Mesh(new T.SphereGeometry(2.22,24,14),mat('#5da06a',0.55)); lid.scale.set(1,1,0.68); lid.position.z=0.18; eye.add(lid)
  const brow=box(head,4.4,0.55,0.5,'#3d7048',0.9,3.95,3.3); brow.rotation.z=-0.08
  // kaki sirip pengayuh
  const flippers=[]
  for(const [fx,fz,ph] of [[-11.5,8.6,0],[10.5,8.8,Math.PI],[-12.5,-6.5,Math.PI],[9.5,-7.0,0]]){
    const f=new T.Group(); f.position.set(fx,3.4,fz); g.add(f)
    const fin=new T.Mesh(new T.SphereGeometry(3.4,18,12),mat('#5da06a',0.55)); fin.scale.set(1.25,0.42,0.8); fin.position.x=fx<0?-2.2:2.2; f.add(fin)
    for(let toe=0;toe<3;toe++){const tn=new T.Mesh(new T.ConeGeometry(0.42,1.3,8),mat('#e8e0c8')); tn.rotation.z=fx<0?Math.PI/2:-Math.PI/2; tn.position.set((fx<0?-6.2:6.2),-0.2,-1.3+toe*1.3); f.add(tn)}
    f.userData.ph=ph; flippers.push(f)}
  const tail=new T.Mesh(new T.ConeGeometry(1.7,4.6,12),mat('#5da06a',0.55)); tail.rotation.z=Math.PI/2.3; tail.position.set(-15.6,3.6,0); g.add(tail)
  g.userData={carried:true,head,eye,lid,pupil,iris,flippers,mini,nostrils,shell}
  texturize(g); return g
}
// ---------- SET BAWAH TANAH hangat terang ----------
function bawahSet(){
  const g=new T.Group()
  box(g,60,0.4,34,'#8a6a4a',0,-0.2,4)
  for(let i=0;i<26;i++){const px=-26+((i*37)%52),pz=-2+((i*23)%15)
    const rock=new T.Mesh(new T.SphereGeometry(0.7+((i*17)%60)/60,10,8),mat(i%2?'#9a7a56':'#7a5c3e'))
    rock.scale.y=0.55; rock.position.set(px,0.25,pz); g.add(rock)}
  box(g,62,30,4,'#a8763e',0,14,-13)
  for(let r=0;r<7;r++)box(g,62,0.5,0.3,r%2?'#96683a':'#b8874e',0,2.5+r*4.1,-10.85)
  for(let i=0;i<14;i++){const px=-27+i*4.1
    const st=new T.Mesh(new T.ConeGeometry(1.1+((i*29)%50)/50,4.5+((i*41)%40)/14,9),mat(i%2?'#96683a':'#b8874e'))
    st.rotation.x=Math.PI; st.position.set(px,27.5,-9.5-(i%3)); g.add(st)}
  // pilar fondasi penopang kota
  for(const px of[-20,-7.5,7.5,20]){
    box(g,3.4,17,3.4,'#c9b896',px,8.5,-8.6)
    box(g,4.6,1.3,4.6,'#a8946e',px,17.4,-8.6); box(g,4.6,1.3,4.6,'#a8946e',px,0.65,-8.6)
    for(let r=0;r<5;r++)box(g,3.5,0.28,0.2,'#a8946e',px,3+r*3.1,-6.85)}
  box(g,58,2.2,5,'#8a6a42',0,19.2,-8.6)
  // kristal bercahaya + lentera gantung
  const glows=[]
  for(let i=0;i<10;i++){const px=-24+i*5.3,pz=-4.5+(i%3)*2.2
    const cr=new T.Mesh(new T.ConeGeometry(0.85,2.6+((i*31)%30)/16,6),
      new T.MeshBasicMaterial({color:['#7fe0d4','#ffd98a','#f2a0c8'][i%3],transparent:true,opacity:0.9}))
    cr.position.set(px,1.4,pz); cr.rotation.z=Math.sin(i*2.2)*0.22; g.add(cr); glows.push(cr)}
  for(let i=0;i<5;i++){const px=-18+i*9
    box(g,0.14,4.2,0.14,'#5a4630',px,21.5,-5.5)
    const lamp=new T.Mesh(new T.SphereGeometry(0.95,16,12),new T.MeshBasicMaterial({color:'#ffe9a8'})); lamp.position.set(px,19.1,-5.5); g.add(lamp); glows.push(lamp)
    const halo=new T.Mesh(new T.SphereGeometry(2.7,16,12),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.2})); halo.position.copy(lamp.position); g.add(halo)}
  // tangga turun kiri
  for(let i=0;i<7;i++)box(g,5.2,0.55,1.7,'#c9b896',-19.5,6.4-i*0.95,3.5+i*1.55)
  box(g,0.35,7.5,0.35,'#7a5230',-16.6,3.6,7.5)
  const rail=box(g,0.28,0.28,12.5,'#7a5230',-16.6,5.6,7.6); rail.rotation.x=0.55
  g.userData={carried:true,glows}
  texturize(g); return g
}
// ---------- MIE INSTAN wangi ----------
function mieSet(){
  const g=new T.Group()
  box(g,5.6,3.2,4.6,'#31556e',0,1.6,0)
  box(g,5.9,0.5,4.9,'#22242c',0,3.45,0)
  const flames=[]
  for(let i=0;i<6;i++){const a=i/6*Math.PI*2
    const fl=new T.Mesh(new T.ConeGeometry(0.5,1.5,8),new T.MeshBasicMaterial({color:i%2?'#f28c28':'#ffd94a',transparent:true,opacity:0.92}))
    fl.position.set(Math.cos(a)*1.15,4.25,Math.sin(a)*1.15); g.add(fl); flames.push(fl)}
  const pot=new T.Mesh(new T.CylinderGeometry(2.35,2.05,2.3,24),mat('#cfd6dd',0.3)); pot.position.y=5.6; g.add(pot)
  const soup=new T.Mesh(new T.CylinderGeometry(2.15,2.15,0.3,24),mat('#e8a83c',0.35)); soup.position.y=6.8; g.add(soup)
  for(let i=0;i<5;i++){const nd=new T.Mesh(new T.TorusGeometry(0.95-i*0.1,0.17,8,22),mat('#f2d38a',0.4))
    nd.rotation.x=Math.PI/2; nd.position.set(Math.sin(i*2.4)*0.6,7.0+i*0.14,Math.cos(i*1.9)*0.6); g.add(nd)}
  const egg=new T.Mesh(new T.SphereGeometry(0.72,14,10),mat('#ffffff')); egg.scale.y=0.55; egg.position.set(1.15,7.15,0.7); g.add(egg)
  const yolk=new T.Mesh(new T.SphereGeometry(0.38,12,8),mat('#f28c28')); yolk.scale.y=0.55; yolk.position.set(1.15,7.42,0.7); g.add(yolk)
  for(let i=0;i<7;i++)box(g,0.5,0.14,0.28,'#57c96a',Math.sin(i*3.1)*1.4,7.08,Math.cos(i*2.3)*1.4)
  for(const dx of[-2.85,2.85]){const hd=new T.Mesh(new T.TorusGeometry(0.75,0.16,8,16),mat('#5a6472')); hd.position.set(dx,5.9,0); g.add(hd)}
  const steam=[]
  for(let i=0;i<9;i++){const s=new T.Mesh(new T.SphereGeometry(0.75+((i*23)%40)/55,14,10),
    new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.55}))
    s.userData.ph=i/9; g.add(s); steam.push(s)}
  const bowl=new T.Mesh(new T.CylinderGeometry(1.55,0.95,1.15,20),mat('#e8392c',0.4)); bowl.position.set(4.3,0.6,1.8); g.add(bowl)
  const bsoup=new T.Mesh(new T.CylinderGeometry(1.38,1.38,0.22,20),mat('#e8a83c')); bsoup.position.set(4.3,1.2,1.8); g.add(bsoup)
  g.userData={carried:true,steam,flames}
  texturize(g); return g
}
// rumah-rumah kecil yang meluncur pulang
function rumahGeser(){
  const g=new T.Group(); const items=[]
  const data=[['#f2d38a','#b03a2e',-8.5],['#a0c8e8','#31556e',0],['#e8b8d8','#7b2d8b',8.5]]
  for(const [col,roof,x] of data){const h=new T.Group(); h.position.x=x
    box(h,6.4,5.6,5.4,col,0,2.8,0)
    const rf=new T.Mesh(new T.ConeGeometry(5.0,3.0,4),mat(roof)); rf.position.y=7.1; rf.rotation.y=D(45); h.add(rf)
    box(h,1.7,3.2,0.25,'#7a5230',0,1.6,2.8)
    for(const dx of[-2,2])box(h,1.35,1.35,0.22,'#ffe9a8',dx,3.7,2.8)
    for(let i=0;i<4;i++){const wheel=new T.Mesh(new T.CylinderGeometry(0.62,0.62,0.4,14),mat('#1c1e26'))
      wheel.rotation.x=Math.PI/2; wheel.position.set(-2.2+i*1.5,0.62,2.85); h.add(wheel)}
    h.userData.baseX=x; g.add(h); items.push(h)}
  g.userData={carried:true,items}; texturize(g); return g
}
// gelembung mimpi berenang
function mimpiBerenang(){
  const g=new T.Group()
  const bub=new T.Mesh(new T.SphereGeometry(5.4,26,18),new T.MeshBasicMaterial({color:'#bfe8ff',transparent:true,opacity:0.3}))
  bub.scale.y=0.78; g.add(bub)
  const rim=new T.Mesh(new T.TorusGeometry(5.4,0.14,8,40),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.8}))
  rim.scale.y=0.78; g.add(rim)
  for(let r=0;r<3;r++)for(let i=0;i<5;i++){
    const wv=new T.Mesh(new T.TorusGeometry(0.85,0.2,8,16,Math.PI),mat('#3d8bfd',0.4))
    wv.position.set(-3.6+i*1.8,-2.2+r*1.7,1.6); g.add(wv)}
  const fish=new T.Group(); fish.position.set(1.6,1.9,1.8); g.add(fish)
  const fb=new T.Mesh(new T.SphereGeometry(1.15,16,12),mat('#f28c28')); fb.scale.set(1.5,0.8,0.55); fish.add(fb)
  const ft=new T.Mesh(new T.ConeGeometry(0.85,1.5,10),mat('#f06423')); ft.rotation.z=Math.PI/2; ft.position.x=-2.0; fish.add(ft)
  box(fish,0.22,0.3,0.15,'#14161c',1.25,0.3,0.62)
  for(let i=0;i<6;i++){const bb=new T.Mesh(new T.SphereGeometry(0.32+((i*19)%30)/70,10,8),
    new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.75}))
    bb.position.set(-3.4+i*1.35,2.6+((i*27)%20)/16,1.9); bb.userData.ph=i*1.1; g.add(bb)}
  for(let i=0;i<3;i++){const sm=new T.Mesh(new T.SphereGeometry(0.9-i*0.22,12,10),
    new T.MeshBasicMaterial({color:'#bfe8ff',transparent:true,opacity:0.45}))
    sm.position.set(-3.2-i*1.5,-4.6-i*1.25,0.6); g.add(sm)}
  g.userData={carried:true,fish}; texturize(g); return g
}
export default {
  async create({THREE,scene,render}){
    setThree(THREE); await loadFonts()
    await loadModels(['rumah_kampung','house_suburban','pagar_kebun','mailbox','flower_planter'])
    const w=world({kind:'suburb',theme:'day',seed:3636,clearStage:{x:0,z:0,rx:38,rz:30}})
    scene.add(w.root); w.root.visible=false; scene.fog=w.fog
    const S={mood:w.mood,mouth:await loadMouth(),world:w}
    const L=life(w,{people:0,cars:0,seed:363,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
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
    S.bawah=bawahSet(); scene.add(S.bawah)
    S.kura=kuraRaksasa(); scene.add(S.kura)
    S.angkot=angkot(); scene.add(S.angkot)
    S.motor=motor(); scene.add(S.motor)
    S.kucing=kucing(); scene.add(S.kucing)
    S.toples=toplesKerupuk(); scene.add(S.toples)
    S.mie=mieSet(); scene.add(S.mie)
    S.rumah=rumahGeser(); scene.add(S.rumah)
    S.mimpi=mimpiBerenang(); scene.add(S.mimpi)
    const key=new THREE.DirectionalLight(0xfff0d0,0.95); key.position.set(-14,24,14); scene.add(key)
    const fill=new THREE.DirectionalLight(0xffd9a0,0.5); fill.position.set(14,10,14); scene.add(fill)
    const rim=new THREE.DirectionalLight(0x8fb8e8,0.5); rim.position.set(0,18,-16); scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xcfe4ff,0x6a7a5a,0.65))
    const mkSign=(txt,bg,fg,w=9.6)=>{const s=sign(txt,w,2.0,bg,fg,165); s.userData.carried=true; scene.add(s); return s}
    S.signFondasi=mkSign('FONDASI KOTA','#7a5230','#ffe9a8')
    S.signZzz=mkSign('Z z z . . .','#31556e','#bfe8ff',8)
    S.signKura=mkSign('KURA-KURA RAKSASA!','#2e7d4f','#ffffff',12.5)
    S.signSejak=mkSign('TIDUR SEJAK KOTA BERDIRI','#31556e','#ffe9a8',13)
    S.signMimpi=mkSign('MIMPI BERENANG','#0e7c86','#ffffff')
    S.signAngin=mkSign('ANGIN DARI BAWAH!','#ef5da8','#ffffff',11)
    S.signMie=mkSign('MIE PALING WANGI','#e8392c','#ffffff',11)
    S.signMata=mkSign('MATA SEBESAR LAPANGAN','#2e7d4f','#ffe9a8',12.5)
    S.signLurus=mkSign('KOTA LURUS LAGI!','#2e7d4f','#ffffff',11)
    S.signMaaf=mkSign('MAAF...','#5da06a','#ffffff',7)
    S.signDengkur=mkSign('DENGKURNYA...','#31556e','#bfe8ff')
    S.props=[S.kota,S.bawah,S.kura,S.angkot,S.motor,S.kucing,S.toples,S.mie,S.rumah,S.mimpi,
      S.signFondasi,S.signZzz,S.signKura,S.signSejak,S.signMimpi,S.signAngin,S.signMie,S.signMata,S.signLurus,S.signMaaf,S.signDengkur]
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
    const acts=[['turun','fondasi'],['bawah','gelap'],['Dengkurnya','bergetar'],['punggung','raksasa'],['tidur','berdiri'],['miring','berenang'],['kayuhan','bergoyang'],['Warga','tahu'],['menahan','kaki'],['menyalahkan','angin'],['tega','teriakan'],['masak','wangi'],['Uapnya','bergerak'],['mata','lapangan'],['melihat','kotanya'],['punggungnya','lurus'],['meluncur','pulang'],['Warung','berhenti'],['parkir','tangan'],['berdentang','normal'],['maaf','kedipan'],['tidur','lurus'],['lurus','dengkurnya']]
    const n=d.cut(acts[k][0],acts[k][1])
    d.actionAt(acts[k][0],'a1x',()=>{}); d.actionAt(acts[k][1],'a2x',()=>{})
    const K=S.kota.userData
    K.clouds.forEach((cl,i)=>{cl.position.x=-21+i*8.4+Math.sin(t*0.25+i*1.7)*1.3})
    K.handM.rotation.z=-t*0.9; K.handH.rotation.z=-t*0.14
    K.bell.rotation.z=(k===19)?Math.sin(t*7)*0.3:Math.sin(t*1.5)*0.05
    K.tLights.green.material.color.set('#57d977')
    K.warungGlow.material.opacity=0.14+Math.sin(t*4)*0.04
    S.kucing.userData.tail.rotation.z=0.7+Math.sin(t*4.2)*0.22
    S.bawah.userData.glows.forEach((gl,i)=>{if(gl.material&&gl.material.opacity!==undefined&&gl.geometry.type==='ConeGeometry')gl.material.opacity=0.72+Math.sin(t*3+i*1.4)*0.22})
    // kura-kura: napas, kayuhan, kelopak, pupil
    const KU=S.kura.userData
    const paddle=(k<=7)?1:(k>=21?0.12:0.25)
    KU.flippers.forEach(f=>{f.rotation.z=Math.sin(t*1.7+f.userData.ph)*0.34*paddle; f.rotation.x=Math.cos(t*1.7+f.userData.ph)*0.18*paddle})
    KU.head.position.y=5.2+Math.sin(t*0.9)*0.22
    KU.head.rotation.z=Math.sin(t*0.9+0.6)*0.035
    const eyeOpen=(k>=13&&k<=20)?Math.min(1,bp*1.6+(k>13?1:0)):(k===21?(Math.sin(t*2.6)>0.55?0.12:1):0)
    KU.lid.position.y=eyeOpen*3.1; KU.lid.scale.y=1-eyeOpen*0.55
    const pupilLook=(k===14)?(n>=1?1.1:-0.9):(k===20?0.4:0)
    KU.pupil.position.x=pupilLook; KU.iris.position.x=pupilLook*0.85
    KU.nostrils.forEach((no,i)=>{const s=(k===12)?1+Math.max(0,Math.sin(t*5+i))*0.45:1; no.scale.setScalar(s)})
    // uap mie naik berputar
    S.mie.userData.steam.forEach(s=>{const u=(t*0.22+s.userData.ph)%1
      s.position.set(Math.sin(u*9+s.userData.ph*20)*1.15*(0.4+u),7.6+u*6.4,Math.cos(u*7+s.userData.ph*14)*0.7)
      s.scale.setScalar(0.65+u*1.25); s.material.opacity=0.6*(1-u*0.75)})
    S.mie.userData.flames.forEach((fl,i)=>{fl.scale.y=0.85+Math.sin(t*11+i*2.1)*0.28})
    S.mimpi.userData.fish.position.x=1.6+Math.sin(t*1.6)*1.5
    S.mimpi.userData.fish.rotation.y=Math.cos(t*1.6)*0.5
    const wide=(side=1)=>cam([side*(4.2-bp*1.0),7.4-bp*0.5,21.5-bp*1.6],[side*bp*0.5,5.6,-1.5],62)
    const mid=(side=1)=>cam([side*(5.8-bp*1.2),6.2-bp*0.4,16.5-bp*1.4],[0.2,5.2,-0.6],58)
    const sky=(side=1)=>cam([side*(3.5-bp*0.8),6.6,23-bp*1.6],[0,9.2,-2],64)
    const tiltKota=(amt)=>{put(S.kota,0,0,0); S.kota.rotation.z=amt}
    const miringChar=(c,amt)=>{c.root.rotation.z=amt*0.35; c.root.position.y+=0.06}

    if(k===0){put(S.signFondasi,-1.2,15.2,-6); tiltKota(-0.055)
      show(S.mamad,-5.4+bp*3.2,0,5.6,48,F(n,['determined','oh','determined'])); S.mamad.walk(t*6.8,32); breathe(S.mamad,3); miringChar(S.mamad,-0.055)
      put(S.kucing,3.8,0,3.8,-14,0.95); S.kucing.rotation.z=-0.055
      show(S.budi,9.2,0,3.2,-16,F(n,['oh','shock','oh'])); gest(S.budi,-12); miringChar(S.budi,-0.055)
      cam([-4+bp*1.6,6.4,20.5-bp*1.8],[-0.5,5.6,0],60)
    }else if(k===1){put(S.bawah,0,0,0)
      show(S.mamad,-2.6,0,5.6,16,F(n,['oh','shock','scared'])); lookUp(S.mamad,14)
      put(S.kucing,3.0,0,4.2,-18,0.95)
      cam([-3.5+bp*1.5,7.6,21-bp*1.8],[0.5,8.6,-2],62)
    }else if(k===2){put(S.bawah,0,0,0); put(S.signZzz,4.5,16.8,-5)
      put(S.kura,-8.0,-1.10,-7.5,0,0.588); S.kura.rotation.z=Math.sin(t*2.6)*0.012
      show(S.mamad,-5.2,0,5.6,18,F(n,['oh','shock','scared'])); S.mamad.pose({armL:[128,38],armR:[128,38],head:[6,16,sway(1,3)],torso:[5,0,0]}); breathe(S.mamad,2)
      cam([-4+bp*1.4,7.4,22-bp*1.8],[0,8.2,-2],62)
    }else if(k===3){put(S.bawah,0,0,0); put(S.signKura,0,22.8,-6)
      put(S.kura,-4.0,-0.30,-5.5,0,0.639); S.kura.rotation.z=-0.045
      show(S.mamad,-3.9,0,7.0,20,F(n,['oh','shock','oh'])); point(S.mamad,26)
      cam([-2.4+bp*1.0,7.8,24.5-bp*1.8],[0.5,7.8,-2],64)
    }else if(k===4){put(S.bawah,0,0,0); put(S.signSejak,-0.5,22.8,-6); put(S.signZzz,6.0,15.8,-3)
      put(S.kura,-4.0,-0.30,-5.5,0,0.639); S.kura.rotation.z=-0.045+Math.sin(t*0.9)*0.012
      show(S.mamad,-3.9,0,7.0,18,F(n,['oh','sad','oh'])); shy(S.mamad,16)
      cam([2.2-bp*0.8,7.8,24-bp*1.8],[0,7.8,-2],64)
    }else if(k===5){put(S.bawah,0,0,0); put(S.signMimpi,-2.2,22.4,-6)
      put(S.kura,-4.5,-0.50,-5.5,0,0.639); S.kura.rotation.z=-0.085+Math.sin(t*1.7)*0.03
      put(S.mimpi,4.0,15.6,-2.5,0,0.8); S.mimpi.position.y+=Math.sin(t*1.6)*0.35
      show(S.mamad,-3.9,0,7.0,20,F(n,['oh','shock','smile'])); point(S.mamad,28)
      cam([-2.4+bp*1.0,8.0,24.5-bp*1.8],[0.5,8.2,-2],64)
    }else if(k===6){const amt=-0.07+Math.sin(t*1.7)*0.045; tiltKota(amt)
      show(S.mamad,-3.6,0,5.2,14,F(n,['oh','shock','scared'])); up(S.mamad,12); miringChar(S.mamad,amt)
      show(S.sinta,2.6,0,3.8,-14,F(n,['oh','shock','oh'])); gest(S.sinta,-12); miringChar(S.sinta,amt)
      show(S.budi,7.0,0,3.2,-16,F(n,['oh','shock','happy'])); up(S.budi,-14); miringChar(S.budi,amt)
      put(S.angkot,-11.5,0,8.8,0,0.88); S.angkot.rotation.z=amt; S.angkot.userData.wheels.forEach(w=>w.rotation.z=-t*2.2)
      wide(-1)
    }else if(k===7){tiltKota(-0.06)
      show(S.mamad,-3.8,0,5.2,12,F(n,['oh','smirk','oh'])); shrug(S.mamad,10); miringChar(S.mamad,-0.06)
      show(S.ibu,0.6,0,3.6,-12,F(n,['smile','oh','smile'])); gest(S.ibu,-10); miringChar(S.ibu,-0.06)
      show(S.satpam,5.4,0,3.0,-16,F(n,['oh','smile','oh'])); gest(S.satpam,-14); miringChar(S.satpam,-0.06)
      put(S.motor,-11.8,0,9.0,0,0.88); S.motor.rotation.z=-0.06; S.motor.userData.wheels.forEach(w=>w.rotation.z=-t*3)
      wide(1)
    }else if(k===8){tiltKota(-0.065)
      put(S.toples,-4.0,0,1.6,0,1.0); S.toples.rotation.z=-0.1
      show(S.tini,-7.0,0,4.8,20,F(n,['determined','oh','determined']))
      S.tini.pose({armL:[58+sway(1,4),28],armR:[58-sway(1,4),28],legR:[38,0],head:[10,18,sway(2,3)],torso:[6,0,-6]}); breathe(S.tini,1); miringChar(S.tini,-0.065)
      show(S.mamad,-0.8,0,5.4,-16,F(n,['oh','shock','oh'])); point(S.mamad,-26); miringChar(S.mamad,-0.065)
      cam([-5+bp*1.4,6.8,20.5-bp*1.8],[-4,6.4,0],60)
    }else if(k===9){put(S.signAngin,2.8,15.2,-5); tiltKota(-0.06)
      show(S.sinta,1.8,0,3.8,-10,F(n,['determined','oh','determined'])); point(S.sinta,-30); miringChar(S.sinta,-0.06)
      show(S.mamad,-4.2,0,5.4,16,F(n,['oh','smirk','oh'])); shrug(S.mamad,14); miringChar(S.mamad,-0.06)
      put(S.kucing,8.8,0,4.2,-16,0.95); S.kucing.rotation.z=-0.06
      mid(-1)
    }else if(k===10){put(S.bawah,0,0,0); put(S.signZzz,6.0,15.8,-3)
      put(S.kura,-3.0,-0.40,-5.5,0,0.639); S.kura.rotation.z=-0.07
      show(S.mamad,-3.9,0,7.0,20,F(n,['sad','oh','sad'])); shy(S.mamad,18)
      cam([-2.4+bp*1.0,7.8,24-bp*1.8],[0,7.8,-2],64)
    }else if(k===11){put(S.bawah,0,0,0); put(S.signMie,-2.0,16.2,-5)
      put(S.kura,3.0,-0.80,-7.0,0,0.575); S.kura.rotation.z=-0.06
      put(S.mie,-5.5,0,2.2,0,1.05)
      show(S.mamad,0.6,0,5.8,-18,F(n,['determined','oh','smile'])); gest(S.mamad,-18)
      cam([-3+bp*1.4,7.6,22-bp*1.8],[-1,7.6,0],62)
    }else if(k===12){put(S.bawah,0,0,0)
      put(S.kura,-1.5,-0.45,-5.0,0,0.652); S.kura.rotation.z=-0.055+bp*0.02
      put(S.mie,-7.8,0,2.6,0,1.0)
      show(S.mamad,-1.8,0,6.0,18,F(n,['oh','shock','oh'])); point(S.mamad,30)
      cam([-3.5+bp*1.5,8.2,23.5-bp*1.8],[1.5,9.0,-2],64)
    }else if(k===13){put(S.bawah,0,0,0); put(S.signMata,-0.8,22.6,-6)
      put(S.kura,-3.0,-0.35,-4.6,0,0.671); S.kura.rotation.z=-0.04+bp*0.02
      show(S.mamad,-3.9,0,7.2,22,F(n,['oh','shock','scared'])); up(S.mamad,24)
      cam([2.2-bp*0.8,7.8,24-bp*2.0],[0.5,7.8,-2],64)
    }else if(k===14){put(S.bawah,0,0,0)
      put(S.kura,-3.0,-0.35,-4.6,0,0.671); S.kura.rotation.z=-0.02
      show(S.mamad,-3.9,0,7.2,22,F(n,['oh','shock','smile'])); gest(S.mamad,20)
      cam([-2.4+bp*1.0,7.8,23.5-bp*1.8],[0.5,7.8,-2],64)
    }else if(k===15){put(S.bawah,0,0,0); put(S.signLurus,-0.8,22.6,-6)
      put(S.kura,-4.0,-0.30,-5.2,0,0.652); S.kura.rotation.z=-0.075*(1-bp)
      show(S.mamad,-3.9,0,7.2,20,F(n,['oh','shock','happy'])); up(S.mamad,18)
      cam([-2.4+bp*1.0,7.8,24.5-bp*1.8],[0,8.0,-2],64)
    }else if(k===16){tiltKota(-0.05*(1-bp))
      put(S.rumah,0,0,0.4,0,0.66)
      S.rumah.userData.items.forEach((h,i)=>{h.position.x=h.userData.baseX+(1-bp)*(i-1)*3.4; h.rotation.z=-0.05*(1-bp)})
      show(S.mamad,-3.6,0,8.4,10,F(n,['oh','shock','happy'])); point(S.mamad,18)
      cam([-3+bp*1.5,7.8,23-bp*1.8],[0,7.2,0],62)
    }else if(k===17){tiltKota(-0.012*(1-bp))
      put(S.toples,-10.8,0,1.8,0,0.95)
      show(S.tini,-6.8,0,4.0,16,F(n,['oh','shock','happy'])); up(S.tini,14)
      show(S.mamad,-0.6,0,5.6,-14,F(n,['oh','smile','happy'])); gest(S.mamad,-12)
      show(S.sinta,5.0,0,3.6,-14,F(n,['oh','smile','happy'])); gest(S.sinta,-12)
      cam([-4+bp*1.4,6.8,20.5-bp*1.8],[-3.5,6.4,0],60)
    }else if(k===18){tiltKota(0)
      put(S.angkot,-2.0,0,7.6,0,0.85)
      show(S.budi,3.4,0,4.6,-12,F(n,['happy','smile','happy'])); clap(S.budi,-10)
      show(S.ibu,6.8,0,3.6,-16,F(n,['happy','smile','happy'])); clap(S.ibu,-14)
      show(S.mamad,-7.6,0,4.2,18,F(n,['oh','smile','happy'])); gest(S.mamad,16)
      cam([1.2-bp*0.6,7.2,22.5-bp*1.5],[0,5.8,0],62)
    }else if(k===19){tiltKota(0)
      show(S.mamad,-3.4,0,5.4,12,F(n,['oh','smile','happy'])); lookUp(S.mamad,10)
      show(S.sinta,1.0,0,3.8,-12,F(n,['happy','smile','happy'])); up(S.sinta,-10)
      show(S.satpam,5.6,0,3.0,-16,F(n,['happy','smile','happy'])); clap(S.satpam,-14)
      put(S.kucing,-9.2,0,4.0,10,0.95)
      sky(-1)
    }else if(k===20){put(S.bawah,0,0,0); put(S.signMaaf,6.8,17.6,-3)
      put(S.kura,-3.5,-0.35,-4.8,0,0.658); S.kura.rotation.z=0
      show(S.mamad,-3.9,0,7.2,20,F(n,['oh','smile','happy'])); gest(S.mamad,18)
      cam([2.2-bp*0.8,7.8,23.5-bp*1.8],[0.5,7.8,-2],64)
    }else if(k===21){put(S.bawah,0,0,0); put(S.signZzz,6.0,15.8,-3)
      put(S.kura,-4.0,-0.30,-5.2,0,0.652); S.kura.rotation.z=Math.sin(t*0.9)*0.008
      show(S.mamad,-3.9,0,7.2,18,F(n,['oh','smile','oh'])); shy(S.mamad,16)
      cam([-2.4+bp*1.0,7.8,24-bp*1.8],[0,8.0,-2],64)
    }else{put(S.signDengkur,-1,16.2,-5); tiltKota(0)
      show(S.mamad,-2.6,0,5.2,14,F(n,['oh','smirk','smile'])); shrug(S.mamad,12)
      put(S.kucing,-8.2,0,3.8,8,0.95)
      show(S.sinta,6.8,0,3.4,-16,F(n,['smile','oh','happy'])); gest(S.sinta,-12)
      if(n>=1)d.closeUp(S.mamad,{side:-14,tight:1.05}); else mid(-1)
    }
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(((t+i*1.31)%3.7)<0.12)})
    S.mood('day',[0,0,-2])
    S.tone='warm'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'warm',amount:0.35}); captions(env)},
}
