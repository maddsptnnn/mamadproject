// Episode 46 Pintu Kamarku Pindah ke Warung! Bagian 1 — semua pintu kota bergeser.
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

// ---------- PINTU + INTERIOR ----------
function pintuBesar(col='#8a5a33',glowCol='#ffe9a8'){
  const g=new T.Group()
  box(g,7.2,10.6,1.0,'#6d4525',0,5.3,-0.7)
  box(g,7.8,0.9,1.5,'#54371e',0,10.9,-0.5)
  for(const dx of[-3.45,3.45]) box(g,0.85,10.6,1.35,'#7a5230',dx,5.3,-0.35)
  const glow=box(g,5.9,9.5,0.25,glowCol,0,4.85,-0.28)
  glow.material=new T.MeshBasicMaterial({color:glowCol,transparent:true,opacity:0.95})
  const door=new T.Group(); door.position.set(-2.85,0,0.25); g.add(door)
  box(door,5.7,9.5,0.6,col,2.85,4.85,0)
  for(const py of[2.6,6.9]) box(door,4.0,2.8,0.75,col==='#8a5a33'?'#a8763e':col,2.85,py,0.06)
  for(let i=0;i<4;i++) box(door,0.28,9.5,0.78,'#6d4525',0.7+i*1.45,4.85,0.08)
  const knob=new T.Mesh(new T.SphereGeometry(0.62,16,12),mat('#e8b93c',0.3)); knob.position.set(4.95,4.85,0.85); door.add(knob)
  const knobBase=new T.Mesh(new T.CylinderGeometry(0.5,0.5,0.35,14),mat('#c9a24a',0.35)); knobBase.rotation.x=Math.PI/2; knobBase.position.set(4.95,4.85,0.5); door.add(knobBase)
  for(const hy of[2.0,7.8]){const hinge=new T.Mesh(new T.CylinderGeometry(0.42,0.42,1.7,12),mat('#e8b93c',0.3)); hinge.position.set(0.05,hy,0.55); door.add(hinge)}
  const smear=new T.Mesh(new T.SphereGeometry(0.85,12,10),new T.MeshBasicMaterial({color:'#ffd94a',transparent:true,opacity:0.75}))
  smear.scale.set(1.25,0.7,0.35); smear.position.set(4.55,5.55,0.95); door.add(smear)
  g.userData={carried:true,door,glow,knob,smear}; texturize(g); return g
}
function interiorKamar(){
  const g=new T.Group()
  box(g,52,0.4,30,'#b08954',0,-0.2,2)
  for(let i=-6;i<=6;i++) box(g,0.22,0.46,28,'#97713f',i*3.8,-0.16,2)
  box(g,52,30,1.2,'#a8c8e0',0,15,-9)
  for(let r=0;r<8;r++) box(g,52,0.32,0.3,r%2?'#93b6d4':'#bcd6ec',0,2.2+r*3.4,-8.3)
  for(let c=0;c<10;c++) box(g,2.6,1.9,0.22,['#ef5da8','#ffd94a','#57d977','#f28c28'][c%4],-20+c*4.4,24.5,-8.25)
  // jendela + tirai + matahari pagi
  box(g,8.6,11,0.5,'#ffffff',-15.5,15.5,-8.2); box(g,7.4,9.8,0.55,'#cfeaff',-15.5,15.5,-8.1)
  box(g,0.45,9.8,0.6,'#ffffff',-15.5,15.5,-8.05); box(g,7.4,0.45,0.6,'#ffffff',-15.5,15.5,-8.05)
  for(const dx of[-4.6,4.6]) box(g,1.7,11.5,0.7,'#ef5da8',-15.5+dx,15.2,-7.9)
  const sun=new T.Mesh(new T.SphereGeometry(1.7,16,12),new T.MeshBasicMaterial({color:'#ffd94a'})); sun.position.set(-17.6,18.6,-7.85); g.add(sun)
  // tempat tidur
  box(g,13,1.6,6.4,'#7a5230',-13.5,1.5,-4.6); box(g,13.4,1.5,6.8,'#3d8bfd',-13.5,2.9,-4.6)
  box(g,8.2,1.1,6.9,'#57a8e8',-11.2,3.6,-4.6); box(g,3.6,1.5,4.6,'#ffffff',-17.6,4.1,-4.6)
  box(g,1.2,7.5,6.8,'#8a5a33',-20.2,3.9,-4.6)
  for(let i=0;i<4;i++) box(g,1.7,0.5,6.95,'#ffffff',-13.8+i*2.0,4.25,-4.6)
  // meja + kursi + lampu + buku
  box(g,9.5,0.6,4.2,'#a8763e',14.5,4.4,-6.2)
  for(const dx of[-4.2,4.2])for(const dz of[-1.7,1.7]) box(g,0.55,4.4,0.55,'#7a5230',14.5+dx,2.2,-6.2+dz)
  box(g,3.4,0.7,3.2,'#2e7d4f',11.6,5.1,-6.2); box(g,2.8,0.6,2.6,'#e8392c',11.8,5.75,-6.2)
  box(g,0.3,3.6,0.3,'#5a4630',18.2,6.5,-6.6)
  const shade=new T.Mesh(new T.ConeGeometry(1.7,2.0,16),mat('#ffd94a',0.5)); shade.position.set(18.2,8.7,-6.6); g.add(shade)
  const lampGlow=new T.Mesh(new T.SphereGeometry(2.9,16,12),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.18})); lampGlow.position.set(18.2,8.4,-6.4); g.add(lampGlow)
  box(g,3.6,0.6,3.4,'#7b5ea7',14.5,2.7,-2.6); box(g,3.6,4.6,0.6,'#6a4f96',14.5,5.0,-4.2)
  for(const dx of[-1.5,1.5])for(const dz of[-1.4,1.4]) box(g,0.4,2.7,0.4,'#5a4630',14.5+dx,1.35,-2.6+dz)
  // rak + jam dinding + karpet
  box(g,10,0.5,2.4,'#7a5230',13.5,12.6,-7.4); box(g,10,0.5,2.4,'#7a5230',13.5,16.2,-7.4)
  for(let i=0;i<6;i++) box(g,1.25,2.9,1.7,['#e8392c','#3d8bfd','#57d977','#f2c14e','#ef5da8','#7b5ea7'][i],9.6+i*1.6,14.4,-7.4)
  for(let i=0;i<4;i++){const jar=new T.Mesh(new T.CylinderGeometry(0.72,0.72,1.6,12),mat(['#f2c14e','#ef5da8','#57d977','#3d8bfd'][i])); jar.position.set(10.4+i*2.1,17.7,-7.4); g.add(jar)}
  const face=new T.Mesh(new T.CylinderGeometry(2.7,2.7,0.45,28),mat('#ffffff')); face.rotation.x=Math.PI/2; face.position.set(0,21.5,-8.0); g.add(face)
  const ring=new T.Mesh(new T.TorusGeometry(2.75,0.3,10,36),mat('#e8392c',0.45)); ring.position.set(0,21.5,-7.7); g.add(ring)
  box(g,0.34,1.9,0.25,'#22242c',0,22.15,-7.65); const min=box(g,0.26,2.3,0.25,'#22242c',0.75,21.9,-7.6); min.rotation.z=-0.7
  const rug=new T.Mesh(new T.CylinderGeometry(6.4,6.4,0.22,28),mat('#ef5da8',0.8)); rug.position.set(0,0.12,4.6); rug.scale.z=0.62; g.add(rug)
  const rug2=new T.Mesh(new T.CylinderGeometry(4.4,4.4,0.26,28),mat('#ffd94a',0.8)); rug2.position.set(0,0.14,4.6); rug2.scale.z=0.62; g.add(rug2)
  const lamps=[]
  for(const lx of[-8,8]){box(g,0.16,5.5,0.16,'#5a4630',lx,27,-3)
    const lamp=new T.Mesh(new T.SphereGeometry(1.0,16,12),new T.MeshBasicMaterial({color:'#ffe9a8'})); lamp.position.set(lx,24.2,-3); g.add(lamp); lamps.push(lamp)}
  g.userData={carried:true,lamps}; texturize(g); return g
}
function dapurWarung(){
  const g=new T.Group()
  box(g,52,0.4,30,'#c9b8a3',0,-0.2,2)
  for(let i=-6;i<=6;i++)for(let j=0;j<4;j++) box(g,3.5,0.46,3.5,(i+j)%2?'#d8c8b0':'#bfae94',i*3.8,-0.16,-3+j*3.8)
  box(g,52,30,1.2,'#ffe2a8',0,15,-9)
  for(let r=0;r<9;r++)for(let c=0;c<12;c++) box(g,3.9,2.9,0.28,(r+c)%2?'#fff3cf':'#f7d894',-22+c*4.0,2.4+r*3.1,-8.3)
  // kompor + panci mengepul
  box(g,12,4.6,5.4,'#3c4656',-13,2.3,-5.6); box(g,12.6,0.7,6.0,'#22242c',-13,4.9,-5.6)
  for(const dx of[-3.4,0.2,3.6]){const pot=new T.Mesh(new T.CylinderGeometry(1.85,1.65,2.2,18),mat('#9aa0aa',0.35)); pot.position.set(-13+dx,6.4,-5.6); g.add(pot)
    const lid=new T.Mesh(new T.CylinderGeometry(1.95,1.95,0.4,18),mat('#cfd6dd',0.3)); lid.position.set(-13+dx,7.7,-5.6); g.add(lid)}
  for(let i=0;i<4;i++) box(g,1.1,1.1,0.3,'#e8392c',-17.2+i*2.8,3.3,-2.82)
  const steams=[]
  for(let i=0;i<5;i++){const st=new T.Mesh(new T.SphereGeometry(0.85,12,10),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.55}))
    st.userData={x:-16.4+i*1.8,ph:i*1.3}; g.add(st); steams.push(st)}
  // rak bumbu + toples
  box(g,13,0.5,2.6,'#7a5230',13,9.2,-7.3); box(g,13,0.5,2.6,'#7a5230',13,13.4,-7.3); box(g,13,0.5,2.6,'#7a5230',13,17.6,-7.3)
  for(let r=0;r<3;r++)for(let i=0;i<6;i++){const jar=new T.Mesh(new T.CylinderGeometry(0.78,0.78,1.9,12),mat(['#e8392c','#f28c28','#57d977','#f2c14e','#ef5da8','#3d8bfd'][(i+r)%6])); jar.position.set(8.2+i*1.95,10.5+r*4.2,-7.3); g.add(jar)}
  // meja saji + etalase
  box(g,13,4.8,4.6,'#2e7d4f',12.5,2.4,-4.4); box(g,13.6,0.6,5.2,'#a8763e',12.5,5.1,-4.4)
  box(g,11.5,3.4,0.3,'#dff2ff',12.5,7.4,-6.4)
  for(let i=0;i<6;i++) box(g,1.5,1.5,1.5,['#c96a2e','#6aa84f','#e8a83c','#b03a2e','#d98a4e','#57d977'][i],7.8+i*1.9,6.2,-4.4)
  // panci gantung + jendela
  box(g,14,0.35,0.35,'#5a4630',-12,19.5,-7.2)
  for(let i=0;i<4;i++){box(g,0.16,2.4,0.16,'#5a4630',-17.5+i*3.6,18.2,-7.2)
    const pan=new T.Mesh(new T.CylinderGeometry(1.55,1.55,0.55,18),mat('#6d7488',0.35)); pan.rotation.x=Math.PI/2; pan.position.set(-17.5+i*3.6,15.6,-7.2); g.add(pan)}
  box(g,7.6,9.5,0.5,'#ffffff',0.5,16.5,-8.2); box(g,6.5,8.4,0.55,'#cfeaff',0.5,16.5,-8.1)
  box(g,0.4,8.4,0.6,'#ffffff',0.5,16.5,-8.05)
  const lamps=[]
  for(const lx of[-9,9]){box(g,0.16,5.5,0.16,'#5a4630',lx,27,-3)
    const lamp=new T.Mesh(new T.SphereGeometry(1.0,16,12),new T.MeshBasicMaterial({color:'#ffe9a8'})); lamp.position.set(lx,24.2,-3); g.add(lamp); lamps.push(lamp)
    const glow=new T.Mesh(new T.SphereGeometry(3.4,16,12),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.15})); glow.position.copy(lamp.position); g.add(glow)}
  g.userData={carried:true,steams,lamps}; texturize(g); return g
}
function kelasSet(){
  const g=new T.Group()
  box(g,52,0.4,30,'#b08954',0,-0.2,2)
  for(let i=-6;i<=6;i++) box(g,0.22,0.46,28,'#97713f',i*3.8,-0.16,2)
  box(g,52,30,1.2,'#d8ecd8',0,15,-9)
  for(let r=0;r<8;r++) box(g,52,0.32,0.3,r%2?'#c2dcC2'.toLowerCase():'#e8f4e8',0,2.2+r*3.4,-8.3)
  // papan tulis
  box(g,17,9.5,0.6,'#7a5230',-8,15.5,-8.15); box(g,15.8,8.4,0.65,'#24513c',-8,15.5,-8.05)
  for(let r=0;r<4;r++) box(g,9.5-r*1.4,0.42,0.2,'#ffffff',-10.2+r*0.7,18.2-r*1.8,-7.65)
  box(g,3.2,0.4,0.2,'#ffd94a',-3.6,12.4,-7.65)
  // jendela kanan
  for(const wx of[9.5,17.5]){box(g,6.4,10,0.5,'#ffffff',wx,15.5,-8.2); box(g,5.4,9,0.55,'#cfeaff',wx,15.5,-8.1)
    box(g,0.4,9,0.6,'#ffffff',wx,15.5,-8.05); box(g,5.4,0.4,0.6,'#ffffff',wx,15.5,-8.05)}
  // bendera hias + poster
  for(let i=0;i<11;i++){const f=box(g,1.7,2.4,0.15,['#e8392c','#ffd94a','#3d8bfd','#57d977','#ef5da8'][i%5],-20+i*4.0,24.6-Math.sin(i/10*Math.PI)*1.1,-8.0); f.rotation.z=(i-5)*0.06}
  for(let i=0;i<3;i++) box(g,4.4,5.6,0.22,['#ffd94a','#ef5da8','#57d977'][i],-18.5+i*5.2,7.6,-8.25)
  // meja murid + kursi
  for(const [dx,dz] of [[-15,-2.5],[-7.5,-2.5],[13,-2.5],[19,-2.5],[-11,2.8],[16,2.8]]){
    box(g,5.2,0.55,3.4,'#a8763e',dx,3.6,dz)
    for(const lx of[-2.3,2.3])for(const lz of[-1.4,1.4]) box(g,0.42,3.6,0.42,'#7a5230',dx+lx,1.8,dz+lz)
    box(g,2.2,0.5,1.7,['#e8392c','#3d8bfd','#57d977'][Math.abs(dx)%3],dx-0.8,4.15,dz)
    box(g,3.0,0.5,2.8,'#3d8bfd',dx,2.2,dz+3.1); box(g,3.0,3.8,0.5,'#2b6cb8',dx,4.2,dz+4.4)}
  const globe=new T.Mesh(new T.SphereGeometry(1.9,18,14),mat('#3d8bfd',0.5)); globe.position.set(4.8,6.6,-6.6); g.add(globe)
  box(g,0.4,3.4,0.4,'#7a5230',4.8,3.6,-6.6); box(g,3.2,0.5,3.2,'#7a5230',4.8,1.9,-6.6)
  const lamps=[]
  for(const lx of[-8,8]){box(g,0.16,5.5,0.16,'#5a4630',lx,27,-3)
    const lamp=new T.Mesh(new T.SphereGeometry(1.0,16,12),new T.MeshBasicMaterial({color:'#ffe9a8'})); lamp.position.set(lx,24.2,-3); g.add(lamp); lamps.push(lamp)}
  g.userData={carried:true,globe,lamps}; texturize(g); return g
}
function panci(){
  const g=new T.Group()
  const body=new T.Mesh(new T.CylinderGeometry(1.9,1.65,2.3,20),mat('#9aa0aa',0.35)); body.position.y=1.15; g.add(body)
  const rim=new T.Mesh(new T.TorusGeometry(1.9,0.22,10,24),mat('#cfd6dd',0.3)); rim.rotation.x=Math.PI/2; rim.position.y=2.3; g.add(rim)
  const soup=new T.Mesh(new T.CylinderGeometry(1.7,1.7,0.25,20),mat('#f28c28',0.6)); soup.position.y=2.25; g.add(soup)
  for(const dx of[-2.25,2.25]){const h=new T.Mesh(new T.TorusGeometry(0.62,0.17,8,16),mat('#5a4630',0.4)); h.position.set(dx,1.7,0); g.add(h)}
  g.userData={carried:true}; texturize(g); return g
}
function sikatGigi(){
  const g=new T.Group()
  const handle=box(g,0.55,4.6,0.55,'#3d8bfd',0,0,0); handle.rotation.z=0.5
  box(g,0.95,1.5,0.8,'#ffffff',1.35,2.35,0)
  for(let i=0;i<3;i++) box(g,0.85,0.34,0.95,'#7fc4ff',1.35,1.95+i*0.42,0.1)
  const foam=new T.Mesh(new T.SphereGeometry(0.72,12,10),new T.MeshBasicMaterial({color:'#ffffff'})); foam.position.set(1.5,3.25,0.2); g.add(foam)
  g.userData={carried:true}; texturize(g); return g
}
function piringSarapan(col='#ffd94a'){
  const g=new T.Group()
  const plate=new T.Mesh(new T.CylinderGeometry(1.9,1.35,0.45,20),mat('#ffffff',0.4)); plate.position.y=0.22; g.add(plate)
  const egg=new T.Mesh(new T.SphereGeometry(0.95,14,10),mat('#ffffff',0.6)); egg.scale.set(1.25,0.4,1); egg.position.set(-0.4,0.62,0); g.add(egg)
  const yolk=new T.Mesh(new T.SphereGeometry(0.52,12,10),mat(col,0.5)); yolk.scale.y=0.65; yolk.position.set(-0.4,0.85,0); g.add(yolk)
  box(g,1.7,0.55,1.3,'#d98a4e',1.05,0.72,0.25)
  g.userData={carried:true}; texturize(g); return g
}
function jejakEmas(){
  const g=new T.Group(); const prints=[]
  for(let i=0;i<9;i++){
    const p=new T.Mesh(new T.SphereGeometry(0.95,14,10),new T.MeshBasicMaterial({color:'#ffd94a',transparent:true,opacity:0.95}))
    p.scale.set(0.78,0.16,1.35); p.position.set(-15+i*3.7,0.22,(i%2?1.15:-1.15)); p.rotation.y=-0.25
    g.add(p); prints.push(p)
    const toe=new T.Mesh(new T.SphereGeometry(0.55,12,8),new T.MeshBasicMaterial({color:'#ffe98a',transparent:true,opacity:0.95}))
    toe.scale.set(1.1,0.16,0.7); toe.position.set(-15.7+i*3.7,0.22,(i%2?1.15:-1.15)); g.add(toe)}
  g.userData={carried:true,prints}; return g
}
function knockRings(){
  const g=new T.Group(); const rings=[]
  for(let i=0;i<3;i++){const r=new T.Mesh(new T.TorusGeometry(1.4+i*1.25,0.2,8,32),new T.MeshBasicMaterial({color:'#ffd94a',transparent:true,opacity:0.85-i*0.22}))
    r.userData={ph:i*0.33}; g.add(r); rings.push(r)}
  const core=new T.Mesh(new T.SphereGeometry(0.62,14,10),new T.MeshBasicMaterial({color:'#ffffff'})); g.add(core)
  g.userData={carried:true,rings,core}; return g
}
function sparkles(){
  const g=new T.Group(); const bits=[]
  for(let i=0;i<16;i++){const s=new T.Mesh(new T.SphereGeometry(0.34,10,8),new T.MeshBasicMaterial({color:i%2?'#ffd94a':'#ffffff'}))
    s.userData={a:i/16*Math.PI*2,r:2.6+((i*29)%20)/10,ph:i*0.7}; g.add(s); bits.push(s)}
  g.userData={carried:true,bits}; return g
}
export default {
  async create({THREE,scene,render}){
    setThree(THREE); await loadFonts()
    await loadModels(['rumah_kampung','house_suburban','pagar_kebun','mailbox','flower_planter'])
    const w=world({kind:'suburb',theme:'day',seed:4646,clearStage:{x:0,z:0,rx:38,rz:30}})
    scene.add(w.root); w.root.visible=false; scene.fog=w.fog
    const S={mood:w.mood,mouth:await loadMouth(),world:w}
    const L=life(w,{people:0,cars:0,seed:464,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
    const C=(o)=>{const c=Classic(o); scene.add(c.root); return c}
    S.mamad=C({name:'mamad',skin:'#c98d5f',top:{kind:'hoodie',color:'#f06423'},pants:{kind:'jeans',color:'#2b3a55',shoes:'#f2f2f2',sole:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:0.95,seed:11})
    S.tini=C({name:'bu-tini',skin:'#d3ab88',top:{kind:'pedagang',color:'#3e9e4f'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'bob',color:'#2a1c14'},scale:0.92,seed:61})
    S.sinta=C({name:'sinta',skin:'#d3ab88',top:{kind:'tee',color:'#ef5da8'},pants:{kind:'skirt',color:'#7b2d8b',shoes:'#ffffff',sole:'#e8392c'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.95,seed:23})
    S.ibu=C({name:'ibu',skin:'#d3ab88',top:{kind:'pedagang',color:'#31556e'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'none'},scale:0.92,seed:91})
    S.ibu.wear('hijab','#7b8ba0')
    S.budi=C({name:'budi',skin:'#c98d5f',top:{kind:'tee',color:'#3d8bfd'},pants:{kind:'jeans',color:'#3a3f4a',shoes:'#ffffff'},hair:{style:'messy',color:'#1d1a1c'},scale:0.94,seed:37})
    S.satpam=C({name:'pak-satpam',skin:'#b98b68',top:{kind:'ojek',color:'#1f3a5f'},pants:{kind:'jeans',color:'#22242c',shoes:'#14161c',sole:'#ffffff'},hair:{style:'none'},scale:1.0,seed:47})
    S.satpam.wear('cap','#1f3a5f')
    S.sopir=C({name:'sopir-angkot',skin:'#b98b68',top:{kind:'ojek',color:'#e8a83c'},pants:{kind:'jeans',color:'#3a3f4a',shoes:'#ffffff'},hair:{style:'none'},scale:0.96,seed:53})
    S.sopir.wear('cap','#b03a2e')
    S.guru=C({name:'bu-guru',skin:'#d3ab88',top:{kind:'pedagang',color:'#7b5ea7'},pants:{kind:'skirt',color:'#31556e',shoes:'#ffffff'},hair:{style:'none'},scale:0.93,seed:71})
    S.guru.wear('hijab','#4a3a6e')
    S.all=[S.mamad,S.tini,S.sinta,S.ibu,S.budi,S.satpam,S.sopir,S.guru,...L.people]
    S.kota=kotaSet(); scene.add(S.kota)
    S.kamar=interiorKamar(); scene.add(S.kamar)
    S.dapur=dapurWarung(); scene.add(S.dapur)
    S.kelas=kelasSet(); scene.add(S.kelas)
    S.pintu1=pintuBesar('#8a5a33','#ffe9a8'); scene.add(S.pintu1)
    S.pintu2=pintuBesar('#2e7d4f','#dff2ff'); scene.add(S.pintu2)
    S.pintu3=pintuBesar('#31556e','#ffe9a8'); scene.add(S.pintu3)
    S.pintuRumah=pintuBesar('#b03a2e','#ffd94a'); scene.add(S.pintuRumah)
    S.panci=panci(); scene.add(S.panci)
    S.sikat=sikatGigi(); scene.add(S.sikat)
    S.piring1=piringSarapan('#ffd94a'); scene.add(S.piring1)
    S.piring2=piringSarapan('#f28c28'); scene.add(S.piring2)
    S.jejak=jejakEmas(); scene.add(S.jejak)
    S.knock=knockRings(); scene.add(S.knock)
    S.spark=sparkles(); scene.add(S.spark)
    S.angkot=angkot(); scene.add(S.angkot)
    S.kucing=kucing(); scene.add(S.kucing)
    const key=new THREE.DirectionalLight(0xfff0d0,0.95); key.position.set(-14,24,14); scene.add(key)
    const fill=new THREE.DirectionalLight(0xffd9a0,0.5); fill.position.set(14,10,14); scene.add(fill)
    const rim=new THREE.DirectionalLight(0x8fb8e8,0.5); rim.position.set(0,18,-16); scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xcfe4ff,0x6a7a5a,0.65))
    const mkSign=(txt,bg,fg,w=10.5)=>{const s=sign(txt,w,2.0,bg,fg,165); s.userData.carried=true; scene.add(s); return s}
    S.s1=mkSign('SAMPAI WARUNG?!','#2e7d4f','#ffe9a8',11.5)
    S.s2=mkSign('PIYAMA?!','#ef5da8','#ffffff',9)
    S.s3=mkSign('PINTU BERGESER!','#b03a2e','#ffe9a8',11.5)
    S.s4=mkSign('POS SATPAM?!','#1f3a5f','#ffe9a8',11)
    S.s5=mkSign('SIKAT GIGI TERBANG','#3d8bfd','#ffffff',12)
    S.s6=mkSign('DAPUR WARUNG','#2e7d4f','#ffffff',11)
    S.s7=mkSign('SINTA BAWA PANCI','#ef5da8','#ffffff',11.5)
    S.s8=mkSign('RUANG KELAS?!','#31556e','#ffe9a8',11.5)
    S.s9=mkSign('TEPUK TANGAN!','#7b5ea7','#ffffff',11)
    S.s10=mkSign('KLAKSON!','#e8a83c','#22242c',9.5)
    S.s11=mkSign('SALING BERTEMU','#2e7d4f','#ffe9a8',11.5)
    S.s12=mkSign('TUKAR SARAPAN','#f28c28','#ffffff',11.5)
    S.s13=mkSign('ENGSEL HANGAT','#b03a2e','#ffe9a8',11)
    S.s14=mkSign('CAT EMAS!','#c9a24a','#22242c',9.5)
    S.s15=mkSign('JEJAK EMAS','#c9a24a','#22242c',10.5)
    S.s16=mkSign('IKUTI JEJAKNYA','#31556e','#ffe9a8',11.5)
    S.s17=mkSign('PINTU RUMAH GUE','#b03a2e','#ffe9a8',11.5)
    S.s18=mkSign('TANPA RUANGAN','#31556e','#ffffff',11.5)
    S.s19=mkSign('JANGAN DIBUKA...','#7b5ea7','#ffe9a8',11.5)
    S.s20=mkSign('TOK! TOK! TOK!','#b03a2e','#ffffff',11)
    S.s21=mkSign('SEMUA TERDIAM...','#31556e','#bfe8ff',11.5)
    S.s22=mkSign('DARI DALAM?!','#b03a2e','#ffe9a8',10.5)
    S.s23=mkSign('SIAPA DI DALAM?','#b03a2e','#ffffff',11.5)
    S.signs=[S.s1,S.s2,S.s3,S.s4,S.s5,S.s6,S.s7,S.s8,S.s9,S.s10,S.s11,S.s12,S.s13,S.s14,S.s15,S.s16,S.s17,S.s18,S.s19,S.s20,S.s21,S.s22,S.s23]
    S.props=[S.kota,S.kamar,S.dapur,S.kelas,S.pintu1,S.pintu2,S.pintu3,S.pintuRumah,S.panci,S.sikat,S.piring1,S.piring2,S.jejak,S.knock,S.spark,S.angkot,S.kucing,...S.signs]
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
    const point=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[14+a,8],armR:[112+sway(1,5),-4],head:[-13+sway(2,2),ry,0],torso:[3,sway(3,3),0]});breathe(c,ry)}
    const shrug=(c,ry)=>{const a=sway(ry,5);c.pose({armL:[62+a,42],armR:[62-a,42],head:[4,ry,sway(1,4)],torso:[2,0,sway(2,2)]});breathe(c,ry)}
    const gest=(c,ry)=>{const a=sway(ry,6);c.pose({armL:[48+a,26],armR:[48-a,26],head:[-4+sway(1,3),ry,sway(2,3)],torso:[2,sway(3,3),0]});breathe(c,ry)}
    const clap=(c,ry)=>{const a=Math.sin(t*9+ry)*16;c.pose({armL:[86+a,20],armR:[86-a,20],head:[-8+sway(1,2),ry,0],torso:[2,0,0]});breathe(c,ry)}
    const wave=(c,ry)=>{const a=Math.sin(t*7+ry)*18;c.pose({armL:[16,10],armR:[150+a,14],head:[-6+sway(1,2),ry,sway(2,3)],torso:[2,0,sway(3,2)]});breathe(c,ry)}
    const hold=(c,ry)=>{const a=sway(ry,3);c.pose({armL:[78+a,26],armR:[78-a,26],head:[8+sway(1,2),ry,0],torso:[6,0,0]});breathe(c,ry)}
    const acts=[['buka','warung'],['kaget','piyama'],['semalam','bergeser'],['mandi','satpam'],['Sikat','terbang'],['Sinta','dapur'],['panci','tertawa'],['angkot','kelas'],['Penumpang','tepuk'],['klakson','melambaikan'],['kebingungan','bertemu'],['bertukar','sarapan'],['periksa','hangat'],['gagangnya','emas'],['jejak','plaza'],['mengikuti','emas'],['plaza','pintu'],['sendirian','ruangan'],['berbisik','dibuka'],['celahnya','ketukan'],['terdiam','mengeong'],['dalam','ruangan'],['mengetuk','dalam']]
    const n=d.cut(acts[k][0],acts[k][1])
    d.actionAt(acts[k][0],'a1x',()=>{}); d.actionAt(acts[k][1],'a2x',()=>{})
    const K=S.kota.userData
    K.clouds.forEach((cl,i)=>{cl.position.x=-21+i*8.4+Math.sin(t*0.25+i*1.7)*1.3})
    K.tLights.green.material.color.set('#57d977')
    K.warungGlow.material.opacity=0.14+Math.sin(t*4)*0.04
    S.kucing.userData.tail.rotation.z=0.7+Math.sin(t*4.2)*0.22
    S.dapur.userData.steams.forEach(st=>{const u=st.userData; st.position.set(u.x+Math.sin(t*2+u.ph)*0.35,9.2+((t*1.15+u.ph)%3.2),-5.6); st.scale.setScalar(0.75+((t*1.15+u.ph)%3.2)*0.28)})
    S.knock.userData.rings.forEach(r=>{const u=r.userData,ph=((t*1.5+u.ph)%1); r.scale.setScalar(0.65+ph*0.85); r.material.opacity=0.9-ph*0.75})
    S.spark.userData.bits.forEach(s=>{const u=s.userData; s.position.set(Math.cos(u.a+t*1.6)*u.r,Math.sin(u.a*1.3+t*2.1)*1.9+Math.sin(t*3+u.ph)*0.4,0); s.scale.setScalar(0.75+0.5*Math.sin(t*6+u.ph))})
    S.jejak.userData.prints.forEach((p,i)=>{p.material.opacity=0.62+0.38*Math.sin(t*4.5-i*0.85)})
    for(const p of [S.pintu1,S.pintu2,S.pintu3,S.pintuRumah]){p.userData.door.rotation.y=0;p.userData.glow.material.opacity=0.9;p.userData.smear.material.opacity=0.55+Math.sin(t*5)*0.3}
    const wide=(side=1)=>cam([side*2.2-bp*0.6*side,7.4-bp*0.5,22-bp*1.6],[-0.8,5.8,-1.5],62)
    const mid=(side=1)=>cam([side*2.6-bp*0.8*side,6.6-bp*0.4,18-bp*1.4],[-0.6,5.6,-0.6],58)
    const sky=(side=1)=>cam([side*(3.5-bp*0.8),7.2,24-bp*1.6],[0,10.5,-2],66)
    const inCam=(side=1)=>cam([side*1.2-bp*0.5*side-1.2,7.0-bp*0.3,21-bp*1.3],[-1.6,6.6,-2],60)
    const signTop=(s,x=0,y=15.4)=>put(s,x,y,-4.6,0,0.94)

    if(k===0){put(S.kamar,0,0,0); signTop(S.s1,-1,16.4); put(S.pintu1,2.6,0,-1.6,0,1.08)
      S.pintu1.userData.door.rotation.y=-0.25-bp*1.55
      show(S.mamad,-3.6,0,5.8,18,F(n,['oh','determined','shock']))
      S.mamad.pose({armL:[20+sway(1,3),12],armR:[86+bp*34,10],head:[-6,16,sway(2,2)],torso:[6,sway(3,3),0]}); breathe(S.mamad,2)
      show(S.tini,8.4,0,3.2,-18,F(n,['oh','shock','oh'])); point(S.tini,-24)
      put(S.kucing,-9.6,0,3.6,8,0.95)
      inCam(-1)
    }else if(k===1){put(S.kota,0,0,0); signTop(S.s2,-3,15.2); put(S.pintu1,-9.5,0,-1.2,12,0.92)
      S.pintu1.userData.door.rotation.y=-1.5
      show(S.tini,3.4,0,5.0,-14,F(n,['shock','oh','laugh'])); point(S.tini,-24)
      show(S.mamad,-3.4,0,6.2,14,F(n,['oh','smirk','oh'])); shrug(S.mamad,12)
      show(S.sinta,9.6,0,3.4,-18,F(n,['oh','laugh','happy'])); gest(S.sinta,-14)
      mid(1)
    }else if(k===2){put(S.kota,0,0,0); signTop(S.s3,0,16.2)
      put(S.pintu1,-11.5,0,-0.6,10,0.95); S.pintu1.userData.door.rotation.y=-0.9-bp*0.5
      put(S.pintu2,0.5,0,-1.6,0,1.02); S.pintu2.userData.door.rotation.y=0.35+bp*0.7
      put(S.pintu3,11.8,0,-0.6,-10,0.95); S.pintu3.userData.door.rotation.y=-1.2+bp*0.4
      show(S.mamad,-5.6,0,6.4,16,F(n,['oh','shock','oh'])); gest(S.mamad,14)
      show(S.sinta,6.2,0,5.8,-16,F(n,['oh','shock','oh'])); shrug(S.sinta,-14)
      show(S.budi,-12.4,0,4.6,20,F(n,['oh','shock','oh'])); point(S.budi,24)
      sky(-1)
    }else if(k===3){put(S.kota,0,0,0); signTop(S.s4,3,15.6); put(S.pintu2,8.2,0,-0.4,0,1.02)
      S.pintu2.userData.door.rotation.y=-0.3-bp*1.35
      show(S.satpam,2.2,0,5.2,-12,F(n,['oh','shock','oh'])); gest(S.satpam,-10)
      show(S.mamad,-4.6,0,6.2,16,F(n,['oh','shock','oh'])); point(S.mamad,24)
      put(S.sikat,5.6,5.6+bp*2.2,4.2,20,0.85); S.sikat.rotation.z=bp*2.4
      wide(1)
    }else if(k===4){put(S.kota,0,0,0); signTop(S.s5,0,15.8); put(S.pintu2,9.8,0,-0.8,0,0.95)
      S.pintu2.userData.door.rotation.y=-1.65
      show(S.satpam,3.2,Math.abs(Math.sin(bp*Math.PI))*1.7,5.2,-14,F(n,['shock','oh','shock']))
      S.satpam.pose({armL:[132+sway(1,6),30],armR:[132-sway(1,6),30],head:[-18,-12,sway(2,4)],torso:[-6,0,0]}); S.satpam.airborne=true; S.satpam.touching=true
      put(S.sikat,-1.5+bp*7.5,7.2+Math.sin(bp*Math.PI)*3.4,5.4,30,1.05); S.sikat.rotation.z=t*5.5
      show(S.mamad,-5.2,0,6.4,16,F(n,['oh','shock','smirk'])); point(S.mamad,24)
      show(S.sinta,-11.4,0,4.4,18,F(n,['oh','laugh','happy'])); gest(S.sinta,16)
      wide(-1)
    }else if(k===5){put(S.dapur,0,0,0); signTop(S.s6,0,16.6); put(S.pintu3,3.2,0,-1.6,0,1.05)
      S.pintu3.userData.door.rotation.y=-0.25-bp*1.5
      show(S.sinta,-3.8,0,5.8,16,F(n,['oh','shock','oh'])); gest(S.sinta,14)
      show(S.tini,9.2,0,3.8,-18,F(n,['oh','shock','smile'])); point(S.tini,-24)
      inCam(1)
    }else if(k===6){put(S.dapur,0,0,0); signTop(S.s7,0,16.6); put(S.pintu3,-10.5,0,-1.4,10,0.92)
      S.pintu3.userData.door.rotation.y=-1.55
      show(S.sinta,-2.8,0,6.0,14,F(n,['oh','smile','happy'])); hold(S.sinta,12)
      put(S.panci,-2.8,3.15,7.35,0,0.92)
      show(S.tini,4.2,0,5.2,-14,F(n,['oh','laugh','happy'])); clap(S.tini,-12)
      show(S.mamad,10.4,0,4.2,-18,F(n,['oh','smile','happy'])); gest(S.mamad,-14)
      mid(-1)
    }else if(k===7){put(S.kelas,0,0,0); signTop(S.s8,-2,16.8); put(S.pintu1,-3.4,0,-1.4,0,1.05)
      S.pintu1.userData.door.rotation.y=-0.3-bp*1.45
      put(S.angkot,8.6,0,1.6,-8,0.88)
      show(S.sopir,3.8,0,5.6,-14,F(n,['oh','shock','oh'])); point(S.sopir,-22)
      show(S.guru,-10.2,0,4.4,18,F(n,['oh','shock','oh'])); gest(S.guru,16)
      inCam(-1)
    }else if(k===8){put(S.kelas,0,0,0); signTop(S.s9,0,16.8); put(S.pintu1,-11.8,0,-1.6,10,0.92)
      S.pintu1.userData.door.rotation.y=-1.6
      show(S.budi,-4.4,0,6.2,14,F(n,['oh','smile','happy'])); gest(S.budi,12)
      show(S.ibu,2.4,0,5.6,-12,F(n,['oh','smile','happy'])); wave(S.ibu,-10)
      show(S.sinta,8.8,0,5.0,-16,F(n,['happy','laugh','happy'])); clap(S.sinta,-14)
      show(S.guru,-10.6,0,3.6,18,F(n,['smile','happy','smile'])); clap(S.guru,16)
      wide(1)
    }else if(k===9){put(S.kota,0,0,0); signTop(S.s10,-3,15.8); put(S.angkot,-6.8,0,1.2,0,0.98)
      show(S.sopir,-1.2,0,6.0,14,F(n,['determined','oh','smile']))
      S.sopir.pose({armL:[72+Math.sin(t*8)*10,18],armR:[72-Math.sin(t*8)*10,18],head:[-8,12,0],torso:[8,0,0]}); breathe(S.sopir,2)
      show(S.guru,6.4,0,5.2,-16,F(n,['oh','smile','happy'])); wave(S.guru,-14)
      show(S.sinta,12.0,0,4.0,-18,F(n,['happy','smile','happy'])); clap(S.sinta,-16)
      wide(-1)
    }else if(k===10){put(S.kota,0,0,0); signTop(S.s11,0,16.0)
      put(S.pintu2,-12.2,0,-0.8,12,0.9); S.pintu2.userData.door.rotation.y=-1.3
      put(S.pintu3,12.4,0,-0.8,-12,0.9); S.pintu3.userData.door.rotation.y=-1.1
      show(S.mamad,-6.2,0,6.4,18,F(n,['oh','shock','smile'])); gest(S.mamad,16)
      show(S.tini,0.2,0,5.6,-8,F(n,['oh','smile','happy'])); wave(S.tini,-6)
      show(S.sinta,6.8,0,6.0,-18,F(n,['oh','smile','happy'])); wave(S.sinta,-16)
      show(S.budi,-12.0,0,4.4,20,F(n,['oh','smile','happy'])); gest(S.budi,18)
      show(S.ibu,12.2,0,4.4,-20,F(n,['smile','happy','smile'])); gest(S.ibu,-18)
      sky(1)
    }else if(k===11){put(S.kota,0,0,0); signTop(S.s12,0,15.8); put(S.pintu1,0.4,0,-1.8,0,1.0)
      S.pintu1.userData.door.rotation.y=-1.45
      show(S.tini,-4.8,0,6.0,18,F(n,['oh','smile','happy'])); hold(S.tini,16)
      put(S.piring1,-3.1+bp*2.6,3.5+Math.sin(bp*Math.PI)*0.9,7.3,0,0.95)
      show(S.ibu,4.6,0,6.0,-18,F(n,['oh','smile','happy'])); hold(S.ibu,-16)
      put(S.piring2,2.9-bp*2.6,3.5+Math.sin(bp*Math.PI)*0.9,7.3,0,0.95)
      show(S.mamad,-11.0,0,4.6,20,F(n,['oh','smile','happy'])); gest(S.mamad,18)
      mid(1)
    }else if(k===12){put(S.kota,0,0,0); signTop(S.s13,-2,15.6); put(S.pintu2,3.4,0,-0.8,0,1.18)
      S.pintu2.userData.door.rotation.y=-0.55
      put(S.spark,0.2,7.6,2.2,0,0.9)
      show(S.mamad,-3.8,0,6.2,18,F(n,['determined','oh','shock']))
      S.mamad.pose({armL:[18+sway(1,3),10],armR:[96+sway(2,5),-2],head:[6,20,sway(3,2)],torso:[9,sway(4,3),0]}); breathe(S.mamad,2)
      show(S.sinta,9.8,0,4.2,-18,F(n,['oh','shock','oh'])); point(S.sinta,-24)
      mid(-1)
    }else if(k===13){put(S.kota,0,0,0); signTop(S.s14,1,15.4); put(S.pintu2,2.2,0,-0.4,0,1.28)
      S.pintu2.userData.door.rotation.y=-0.32
      put(S.spark,6.9,6.6,2.6,0,1.15)
      show(S.mamad,-4.6,0,6.4,18,F(n,['oh','shock','determined'])); point(S.mamad,26)
      show(S.tini,-11.2,0,4.4,20,F(n,['oh','shock','oh'])); gest(S.tini,18)
      mid(1)
    }else if(k===14){put(S.kota,0,0,0); signTop(S.s15,0,16.0); put(S.jejak,0,0,4.6)
      put(S.pintu2,-14.6,0,-0.8,12,0.92); S.pintu2.userData.door.rotation.y=-1.2
      show(S.mamad,-6.4,0,7.0,20,F(n,['oh','shock','determined'])); point(S.mamad,28)
      show(S.sinta,6.6,0,6.2,-18,F(n,['oh','shock','oh'])); gest(S.sinta,-16)
      show(S.budi,12.2,0,4.6,-20,F(n,['oh','oh','smile'])); point(S.budi,-26)
      wide(1)
    }else if(k===15){put(S.kota,0,0,0); signTop(S.s16,0,16.0); put(S.jejak,0,0,3.8)
      show(S.mamad,-7.5+bp*5.5,Math.abs(Math.sin(t*6.5))*0.22,7.0,22,F(n,['determined','oh','determined'])); gest(S.mamad,20); S.mamad.airborne=true; S.mamad.touching=true
      show(S.tini,-12.6+bp*4.2,Math.abs(Math.sin(t*6.5+2))*0.22,5.4,20,F(n,['oh','smile','oh'])); gest(S.tini,18); S.tini.airborne=true; S.tini.touching=true
      show(S.sinta,7.8-bp*2.2,Math.abs(Math.sin(t*6.5+4))*0.22,5.8,-18,F(n,['oh','smile','oh'])); gest(S.sinta,-16); S.sinta.airborne=true; S.sinta.touching=true
      put(S.kucing,12.4,0,4.2,-14,0.95)
      wide(-1)
    }else if(k===16){put(S.kota,0,0,0); signTop(S.s17,0,17.0); put(S.pintuRumah,1.2,0,-0.6,0,1.22)
      S.pintuRumah.userData.door.rotation.y=-0.08
      put(S.jejak,-2,0,4.2,0,0.85)
      show(S.mamad,-6.2,0,6.6,18,F(n,['oh','shock','shock'])); point(S.mamad,26)
      show(S.tini,8.6,0,5.2,-18,F(n,['oh','shock','oh'])); gest(S.tini,-16)
      show(S.sinta,-12.2,0,4.6,20,F(n,['oh','shock','oh'])); shrug(S.sinta,18)
      sky(-1)
    }else if(k===17){put(S.kota,0,0,0); signTop(S.s18,0,17.2); put(S.pintuRumah,0.6,0,-0.8,0,1.3)
      S.pintuRumah.userData.door.rotation.y=-0.05
      show(S.mamad,-7.2,0,6.6,18,F(n,['oh','shock','oh'])); shrug(S.mamad,16)
      show(S.sinta,8.2,0,5.6,-18,F(n,['oh','shock','oh'])); gest(S.sinta,-16)
      show(S.budi,13.4,0,4.2,-20,F(n,['oh','oh','shock'])); point(S.budi,-26)
      put(S.kucing,-12.6,0,4.4,10,0.95)
      sky(1)
    }else if(k===18){put(S.kota,0,0,0); signTop(S.s19,0,16.8); put(S.pintuRumah,4.6,0,-0.6,0,1.18)
      show(S.tini,-2.6,0,6.2,16,F(n,['oh','determined','oh']))
      S.tini.pose({armL:[66+sway(1,3),28],armR:[96-sway(1,3),6],head:[4,18,sway(2,3)],torso:[7,sway(3,3),0]}); breathe(S.tini,2)
      show(S.mamad,-8.8,0,6.0,18,F(n,['oh','shock','oh'])); gest(S.mamad,16)
      show(S.sinta,11.4,0,4.4,-18,F(n,['oh','shock','oh'])); shrug(S.sinta,-16)
      mid(-1)
    }else if(k===19){put(S.kota,0,0,0); signTop(S.s20,0,17.0); put(S.pintuRumah,0.8,0,-0.6,0,1.26)
      S.pintuRumah.rotation.z=Math.sin(t*16)*0.012
      S.pintuRumah.userData.door.rotation.y=-0.06-Math.abs(Math.sin(t*8))*0.05
      S.pintuRumah.userData.glow.material.opacity=0.55+Math.abs(Math.sin(t*8))*0.45
      put(S.knock,3.4,6.4,2.4,0,1.1)
      show(S.mamad,-6.6,0,6.6,18,F(n,['oh','shock','scared'])); point(S.mamad,26)
      show(S.tini,8.4,0,5.4,-18,F(n,['shock','oh','scared'])); gest(S.tini,-16)
      sky(-1)
    }else if(k===20){put(S.kota,0,0,0); signTop(S.s21,0,17.0); put(S.pintuRumah,0.8,0,-0.8,0,1.22)
      S.pintuRumah.userData.glow.material.opacity=0.7+Math.sin(t*6)*0.25
      show(S.mamad,-6.6,0,6.6,16,F(n,['shock','oh','shock'])); shrug(S.mamad,14)
      show(S.tini,7.6,0,5.6,-16,F(n,['shock','oh','shock'])); gest(S.tini,-14)
      show(S.sinta,-12.4,0,4.8,20,F(n,['oh','shock','oh'])); gest(S.sinta,18)
      show(S.budi,13.2,0,4.6,-20,F(n,['oh','shock','oh'])); shrug(S.budi,-18)
      put(S.kucing,3.8,0,6.8,-8,1.0)
      sky(1)
    }else if(k===21){put(S.kota,0,0,0); signTop(S.s22,0,17.0); put(S.pintuRumah,0.4,0,-0.6,0,1.32)
      S.pintuRumah.rotation.z=Math.sin(t*14)*0.014
      S.pintuRumah.userData.door.rotation.y=-0.07-Math.abs(Math.sin(t*7))*0.06
      S.pintuRumah.userData.glow.material.opacity=0.5+Math.abs(Math.sin(t*7))*0.5
      put(S.knock,3.2,6.6,2.6,0,1.2)
      show(S.mamad,-7.0,0,6.8,18,F(n,['shock','scared','shock'])); point(S.mamad,26)
      show(S.tini,8.6,0,5.4,-18,F(n,['shock','oh','scared'])); gest(S.tini,-16)
      sky(-1)
    }else{put(S.kota,0,0,0); signTop(S.s23,0,17.2); put(S.pintuRumah,2.6,0,-0.6,0,1.3)
      S.pintuRumah.rotation.z=Math.sin(t*12)*0.01
      S.pintuRumah.userData.door.rotation.y=-0.1-bp*0.16
      S.pintuRumah.userData.glow.material.opacity=0.65+bp*0.35
      put(S.knock,5.2,6.6,2.6,0,1.05)
      show(S.mamad,-4.8,0,6.8,18,F(n,['oh','shock','scared'])); point(S.mamad,26)
      show(S.sinta,-11.6,0,5.0,20,F(n,['oh','shock','scared'])); gest(S.sinta,18)
      show(S.tini,10.6,0,4.8,-18,F(n,['shock','oh','scared'])); shrug(S.tini,-16)
      put(S.kucing,-8.2,0,7.4,8,0.95)
      mid(1)
    }
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(((t+i*1.31)%3.7)<0.12)})
    S.mood('day',[0,0,-2])
    S.tone='warm'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'warm',amount:0.35}); captions(env)},
}
