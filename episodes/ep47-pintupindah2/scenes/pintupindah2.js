// Episode 47 Pintu Kotaku Makin Ngaco Bagian 2 — kulkas perpus, kantor kolam, bus atap, bengkel kunci.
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

function pintuProp(col='#0e7c86',glowCol='#ffe9a8'){
  const g=new T.Group()
  box(g,6.8,10.4,0.9,'#7a5230',0,5.2,-0.7)
  box(g,5.6,9.2,0.5,'#5a3a20',0,4.8,-0.35)
  const glow=box(g,5.0,8.8,0.3,glowCol,0,4.6,-0.1); glow.material=new T.MeshBasicMaterial({color:glowCol})
  const door=new T.Group(); door.position.set(-2.5,0,0.25); g.add(door)
  box(door,5.0,9.0,0.55,col,2.5,4.6,0)
  for(let i=0;i<3;i++) box(door,4.2,2.2,0.65,'#ffffff',2.5,2.0+i*2.7,0.06)
  for(let i=0;i<3;i++) box(door,3.6,1.6,0.7,col,2.5,2.0+i*2.7,0.1)
  const knob=new T.Mesh(new T.SphereGeometry(0.55,14,10),mat('#f2c14e',0.3)); knob.position.set(4.35,4.6,0.75); door.add(knob)
  box(door,0.9,0.35,0.35,'#f2c14e',4.0,4.6,0.55)
  for(const hy of[1.6,4.6,7.6]) box(g,0.5,1.0,0.5,'#c9a24a',-2.85,hy,0.35)
  const feet=[]
  for(const dx of[-1.8,1.8]){const f=box(g,1.5,0.7,2.0,'#22242c',dx,0.35,0.9); feet.push(f)}
  g.userData={carried:true,door,feet,glow}; texturize(g); return g
}
function rakBuku(x,z,w=13){
  const g=new T.Group(); g.position.set(x,0,z)
  box(g,w,15,1.4,'#7a5230',0,7.5,0)
  const cols=['#e8392c','#3d8bfd','#57d977','#f2c14e','#ef5da8','#7b5ea7','#0e7c86','#f28c28']
  for(let r=0;r<4;r++){box(g,w-0.6,0.45,1.8,'#a8763e',0,2.2+r*3.6,0.55)
    for(let c=0;c<9;c++) box(g,0.95,2.5+((r+c)%3)*0.28,1.15,cols[(r*3+c)%8],-w/2+1.5+c*((w-3)/8),3.75+r*3.6,0.6)}
  g.userData={carried:true}; texturize(g); return g
}
function interiorWarung(){
  const g=new T.Group()
  box(g,54,0.4,32,'#c9a06a',0,-0.2,3)
  for(let i=-6;i<=6;i++) box(g,0.22,0.46,30,'#a87f4a',i*3.9,-0.16,3)
  box(g,54,30,1.2,'#f2d8a8',0,15,-9.5)
  for(let r=0;r<8;r++) box(g,54,0.3,0.25,r%2?'#e8c48a':'#f7e3bc',0,2+r*3.6,-8.85)
  const rak1=rakBuku(-14.5,-7.6,15); g.add(rak1)
  const rak2=rakBuku(15.5,-7.6,14); g.add(rak2)
  // kulkas besar tengah-kiri
  box(g,7.2,13.5,4.2,'#dff2ff',-5.2,6.75,-5.8)
  box(g,7.6,0.7,4.6,'#3d8bfd',-5.2,13.8,-5.8)
  box(g,6.2,5.2,0.35,'#bfe8ff',-5.2,10.6,-3.6)
  for(let i=0;i<4;i++){const bot=new T.Mesh(new T.CylinderGeometry(0.55,0.55,1.9,10),mat(['#ffffff','#ef5da8','#57d977','#f2c14e'][i])); bot.position.set(-7.2+i*1.35,9.9,-3.35); g.add(bot)}
  // meja warung kanan + toples + kerupuk gantung
  box(g,13,1.0,4.4,'#a8763e',11.5,3.4,-4.2)
  for(const dx of[-5.6,5.6]) box(g,0.8,3.4,3.8,'#7a5230',11.5+dx,1.7,-4.2)
  for(let i=0;i<5;i++){const jar=new T.Mesh(new T.CylinderGeometry(0.85,0.85,2.0,12),mat(['#f2c14e','#ef5da8','#57d977','#3d8bfd','#e8392c'][i])); jar.position.set(6.8+i*2.3,5.0,-4.4); g.add(jar)}
  for(let i=0;i<4;i++){const kr=new T.Mesh(new T.CylinderGeometry(1.25,1.25,0.32,16),mat('#f7e3bc')); kr.rotation.x=Math.PI/2; kr.position.set(7.5+i*2.8,11.6,-6.6); g.add(kr)
    box(g,0.14,3.4,0.14,'#5a4630',7.5+i*2.8,14.2,-6.6)}
  const lamps=[]
  for(const lx of[-11,0,11]){box(g,0.18,6.0,0.18,'#5a4630',lx,26,-3)
    const lamp=new T.Mesh(new T.SphereGeometry(1.05,16,12),new T.MeshBasicMaterial({color:'#ffe9a8'})); lamp.position.set(lx,22.7,-3); g.add(lamp); lamps.push(lamp)
    const glow=new T.Mesh(new T.SphereGeometry(3.6,18,12),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.15})); glow.position.copy(lamp.position); g.add(glow)}
  const ws=sign('WARUNG + PERPUS',13,2.0,'#2e7d4f','#ffffff',150); ws.position.set(0,19.6,-8.4); g.add(ws)
  g.userData={carried:true,lamps}; texturize(g); return g
}
function kantorKolam(){
  const g=new T.Group()
  box(g,54,0.4,32,'#b8c4d4',0,-0.2,3)
  for(let i=-6;i<=6;i++) box(g,0.2,0.46,30,'#93a5bc',i*3.9,-0.16,3)
  box(g,54,30,1.2,'#dfeaf6',0,15,-10)
  for(let i=0;i<5;i++){box(g,8.2,10.5,0.5,'#7a9cc9',-19+i*9.5,17.5,-9.3); box(g,7.2,9.5,0.55,'#bfe8ff',-19+i*9.5,17.5,-9.2);
    box(g,0.4,9.5,0.6,'#7a9cc9',-19+i*9.5,17.5,-9.1)}
  // meja kantor kiri-kanan + komputer + kertas
  for(const dx of[-15.5,15.5]){
    box(g,12,0.8,4.6,'#8a6a42',dx,3.5,-4.6)
    for(const lx of[-5,5]) box(g,0.8,3.5,4.0,'#6d5330',dx+lx,1.75,-4.6)
    for(let i=0;i<2;i++){box(g,3.4,2.6,0.4,'#22242c',dx-2.8+i*5.6,6.2,-5.4); box(g,3.0,2.2,0.45,'#7fc4ff',dx-2.8+i*5.6,6.2,-5.35);
      box(g,2.8,0.35,1.6,'#3c4656',dx-2.8+i*5.6,4.15,-4.2)}
    for(let i=0;i<3;i++) box(g,2.2,0.5+i*0.35,3.0,'#ffffff',dx-4+i*4,4.3,-3.4)}
  // kolam tengah-belakang
  box(g,24,1.1,9,'#ffffff',0,0.55,-4.4)
  const water=box(g,22.4,0.7,7.6,'#2ea8e0',0,1.05,-4.4); water.material=new T.MeshBasicMaterial({color:'#35b6f2'})
  for(let i=0;i<4;i++) box(g,22.4,0.78,0.42,'#ffffff',0,1.1,-7.2+i*1.9)
  for(let i=0;i<7;i++){const drop=new T.Mesh(new T.SphereGeometry(0.42,10,8),new T.MeshBasicMaterial({color:'#7fc4ff'}));
    drop.position.set(-9+i*3,3.2+((i*37)%20)/10,-4.6); drop.scale.y=1.7; g.add(drop)}
  const ring1=new T.Mesh(new T.TorusGeometry(1.7,0.55,12,24),mat('#e8392c')); ring1.rotation.x=Math.PI/2; ring1.position.set(-7.5,1.6,-4.2); g.add(ring1)
  const ring2=new T.Mesh(new T.TorusGeometry(1.7,0.55,12,24),mat('#f2c14e')); ring2.rotation.x=Math.PI/2; ring2.position.set(8,1.6,-5); g.add(ring2)
  const ks=sign('KANTOR',10,2.0,'#31556e','#ffe9a8',165); ks.position.set(-15.5,11.8,-8.6); g.add(ks)
  const ps=sign('KOLAM RENANG',12,2.0,'#0e7c86','#ffffff',150); ps.position.set(13.5,11.8,-8.6); g.add(ps)
  g.userData={carried:true,water}; texturize(g); return g
}
function atapSet(){
  const g=new T.Group()
  box(g,56,0.5,34,'#9aa0aa',0,-0.25,4)
  for(let i=-6;i<=6;i++) box(g,0.22,0.56,32,'#7d8494',i*4.0,-0.2,4)
  box(g,56,3.2,1.4,'#c96a5a',0,1.6,-8.5)
  for(let i=0;i<12;i++) box(g,0.3,3.3,0.3,'#a85040',-24+i*4.4,1.6,-7.75)
  const cols=['#e8a0a0','#a0c8e8','#f2d38a','#a8d8a8','#c9b8e8']
  for(let i=0;i<6;i++){const bx=-24+i*9.6,bh=13+((i*53)%11)
    box(g,8,bh,6,cols[i%5],bx,bh/2-2,-17)
    for(let r=0;r<4;r++)for(let c=0;c<3;c++) box(g,1.5,1.4,0.25,(r+c+i)%3?'#bfe0f4':'#ffe9a8',bx-2.4+c*2.4,2.5+r*3.1,-13.85)}
  // toren air + AC + antena
  const tank=new T.Mesh(new T.CylinderGeometry(3.4,3.4,6.5,18),mat('#3d8bfd')); tank.position.set(-17.5,8.6,-5.5); g.add(tank)
  const cone=new T.Mesh(new T.ConeGeometry(3.9,2.6,18),mat('#31556e')); cone.position.set(-17.5,13.2,-5.5); g.add(cone)
  for(const dx of[-2.6,2.6])for(const dz of[-2.6,2.6]) box(g,0.5,5.6,0.5,'#5a4630',-17.5+dx,2.8,-5.5+dz)
  for(const ax of[15.5,20.5]){box(g,4.6,3.4,3.6,'#cfd6dd',ax,1.7,-5.2)
    const fan=new T.Mesh(new T.CylinderGeometry(1.35,1.35,0.4,20),mat('#3c4656')); fan.rotation.x=Math.PI/2; fan.position.set(ax,1.9,-3.3); g.add(fan)}
  box(g,0.3,15,0.3,'#3c4656',23.5,7.5,-6.5)
  for(let i=0;i<4;i++) box(g,4.6-i*0.8,0.28,0.28,'#3c4656',23.5,10.5+i*1.6,-6.5)
  const sun=new T.Mesh(new T.SphereGeometry(2.7,20,14),new T.MeshBasicMaterial({color:'#ffd94a'})); sun.position.set(17,26,-18); g.add(sun)
  const clouds=[]
  for(let i=0;i<5;i++){const cl=new T.Group()
    for(const [dx,dy,r] of [[0,0,2.0],[2.1,0.4,1.4],[-2.1,0.3,1.3]]){
      const s=new T.Mesh(new T.SphereGeometry(r,14,10),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.95}))
      s.position.set(dx,dy,0); s.scale.y=0.5; cl.add(s)}
    cl.position.set(-20+i*9.5,24+((i*41)%45)/10,-17); g.add(cl); clouds.push(cl)}
  const as=sign('ATAP GEDUNG',11,2.0,'#31556e','#ffe9a8',155); as.position.set(0,17.5,-9.5); g.add(as)
  g.userData={carried:true,clouds}; texturize(g); return g
}
function busProp(){
  const g=new T.Group(); const col='#3d8bfd'
  box(g,13,5.2,5.2,col,0,4.2,0); box(g,13.3,0.7,5.5,'#31556e',0,7.1,0)
  box(g,12.2,2.2,5.3,'#bfe0f4',0,5.6,0)
  for(let i=0;i<6;i++) box(g,0.45,2.3,5.4,col,-5.2+i*2.1,5.6,0)
  box(g,13.2,1.1,5.3,'#f2c14e',0,2.1,0)
  const bs=sign('BUS KOTA',7,1.6,'#ffffff','#31556e',165); bs.position.set(0,3.3,2.75); g.add(bs)
  const wheels=[]
  for(const dx of[-4.4,4.4])for(const dz of[-2.7,2.7]){
    const w=new T.Mesh(new T.CylinderGeometry(1.45,1.45,0.7,20),mat('#1c1e26')); w.rotation.x=Math.PI/2; w.position.set(dx,1.45,dz); g.add(w); wheels.push(w)
    const hub=new T.Mesh(new T.CylinderGeometry(0.62,0.62,0.75,14),mat('#cfd6dd')); hub.rotation.x=Math.PI/2; hub.position.set(dx,1.45,dz); g.add(hub); wheels.push(hub)}
  g.userData={carried:true,wheels}; texturize(g); return g
}
function gangMalam(){
  const g=new T.Group()
  box(g,54,0.4,34,'#3a3f4a',0,-0.2,4)
  for(let i=-5;i<=5;i++) box(g,3.4,0.46,0.5,'#565e6e',i*4.8,-0.16,8.5)
  // dinding gang kiri-kanan bata
  for(const side of[-1,1]){
    box(g,15,27,1.6,side<0?'#8a5a4a':'#7a5a6a',side*18.5,13.5,-6)
    for(let r=0;r<9;r++) box(g,15,0.35,0.3,side<0?'#a86a52':'#94707e',side*18.5,2+r*3.0,-5.1)
    for(let i=0;i<3;i++){box(g,3.4,4.6,0.4,'#5a4630',side*(14.5+i*4.2),15.5,-5.05);
      const win=box(g,2.7,3.9,0.45,'#ffe9a8',side*(14.5+i*4.2),15.5,-5.0); win.material=new T.MeshBasicMaterial({color:i===1?'#ffe9a8':'#8fb8e8'})}
    box(g,15.6,1.0,2.4,'#5a3a2e',side*18.5,27.4,-6)}
  box(g,24,27,1.4,'#4a4258',0,13.5,-11)
  for(let r=0;r<8;r++) box(g,24,0.32,0.28,'#5d5470',0,2.4+r*3.2,-10.2)
  const moon=new T.Mesh(new T.SphereGeometry(2.3,18,14),new T.MeshBasicMaterial({color:'#fff3cf'})); moon.position.set(8.5,24.5,-10.2); g.add(moon)
  const lamps=[]
  for(const lx of[-9.5,9.5]){box(g,0.35,11.5,0.35,'#2c3242',lx,5.75,-1.5)
    box(g,2.6,0.3,0.3,'#2c3242',lx+(lx<0?1.1:-1.1),11.4,-1.5)
    const lamp=new T.Mesh(new T.SphereGeometry(0.85,16,12),new T.MeshBasicMaterial({color:'#ffd98a'})); lamp.position.set(lx+(lx<0?2.3:-2.3),11.0,-1.5); g.add(lamp); lamps.push(lamp)
    const glow=new T.Mesh(new T.SphereGeometry(4.2,18,12),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.17})); glow.position.copy(lamp.position); g.add(glow)}
  for(const [cx,cz] of [[-11.5,2.5],[11.8,1.8],[-12.4,-2.5]]){
    box(g,3.2,3.2,3.2,'#a8763e',cx,1.6,cz); box(g,3.4,0.4,3.4,'#8a5f33',cx,3.3,cz)}
  for(let i=0;i<5;i++){const pud=new T.Mesh(new T.CylinderGeometry(1.7+((i*31)%12)/10,1.7,0.14,18),new T.MeshBasicMaterial({color:'#31556e'}));
    pud.position.set(-8+i*4.2,0.08,7.5-((i*43)%30)/10); pud.scale.z=0.55; g.add(pud)}
  // kabel gantung
  for(let i=0;i<9;i++){const sag=Math.sin(i/8*Math.PI)*-1.8; box(g,2.9,0.16,0.16,'#14161c',-11+i*2.75,20.5+sag,-4.5)}
  g.userData={carried:true,lamps,moon}; texturize(g); return g
}
function bengkelSet(){
  const g=new T.Group()
  box(g,54,0.4,32,'#4a4a52',0,-0.2,4)
  for(let i=-6;i<=6;i++) box(g,0.22,0.46,30,'#3c3c44',i*3.9,-0.16,4)
  // fasad bengkel tua tengah
  box(g,27,21,2.0,'#a88a6a',0,10.5,-8.5)
  for(let r=0;r<7;r++) box(g,27,0.35,0.3,r%2?'#94765a':'#b89a78',0,2+r*3.0,-7.4)
  box(g,28.5,1.6,3.4,'#6d4a32',0,21.6,-8.3)
  const bs=sign('BENGKEL KUNCI',16,2.6,'#5a3a20','#ffd94a',150); bs.position.set(0,18.6,-7.2); g.add(bs)
  // jendela kaca bercahaya + kunci gantung di dalam
  box(g,10.5,9.5,0.5,'#5a4630',-7.2,9.8,-7.35)
  const winGlow=box(g,9.5,8.5,0.55,'#ffe9a8',-7.2,9.8,-7.3); winGlow.material=new T.MeshBasicMaterial({color:'#ffdf9a'})
  box(g,0.4,8.5,0.6,'#5a4630',-7.2,9.8,-7.2); box(g,9.5,0.4,0.6,'#5a4630',-7.2,9.8,-7.2)
  // rolling door kanan tertutup
  box(g,9.5,12.5,0.6,'#7d8494',7.6,6.25,-7.35)
  for(let r=0;r<9;r++) box(g,9.6,0.35,0.35,'#5d6474',7.6,1.2+r*1.4,-7.0)
  const ts=sign('TUTUP',6.5,1.9,'#b03a2e','#ffffff',180); ts.position.set(7.6,14.8,-7.1); g.add(ts)
  // bangunan tetangga gelap + lampu kuning
  for(const side of[-1,1]){box(g,13,24,2,'#5d5470',side*20.5,12,-9);
    for(let r=0;r<4;r++)for(let c=0;c<3;c++){const w2=box(g,2.2,2.8,0.3,'#8fb8e8',side*20.5-3.6+c*3.6,5+r*5,-7.85);
      w2.material=new T.MeshBasicMaterial({color:(r+c)%3?'#5d7a9e':'#ffe9a8'})}}
  const lamps=[]
  for(const lx of[-13.5,13.5]){box(g,0.35,12,0.35,'#2c3242',lx,6,-1.2)
    const lamp=new T.Mesh(new T.SphereGeometry(0.9,16,12),new T.MeshBasicMaterial({color:'#ffd98a'})); lamp.position.set(lx,12.2,-1.2); g.add(lamp); lamps.push(lamp)
    const glow=new T.Mesh(new T.SphereGeometry(4.4,18,12),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.16})); glow.position.copy(lamp.position); g.add(glow)}
  const moon=new T.Mesh(new T.SphereGeometry(2.2,18,14),new T.MeshBasicMaterial({color:'#fff3cf'})); moon.position.set(-19,25,-10); g.add(moon)
  for(const [cx,cz] of [[-12.5,2.2],[12.8,2.8]]){box(g,3.4,3.4,3.4,'#8a6a42',cx,1.7,cz); box(g,2.6,2.6,2.6,'#a8763e',cx+0.4,4.6,cz)}
  g.userData={carried:true,lamps,winGlow}; texturize(g); return g
}
function kunciProp(col='#f2c14e',s=1){
  const g=new T.Group()
  const ring=new T.Mesh(new T.TorusGeometry(1.15,0.34,12,24),mat(col,0.3)); ring.position.y=2.6; g.add(ring)
  box(g,0.62,3.4,0.62,col,0,0.4,0)
  box(g,1.5,0.62,0.62,col,0.75,-0.7,0)
  box(g,1.15,0.62,0.62,col,0.58,-1.75,0)
  g.scale.setScalar(s); g.userData={carried:true}; texturize(g); return g
}
function petaProp(){
  const g=new T.Group()
  box(g,5.6,4.2,0.3,'#ffffff',0,0,0)
  box(g,5.6,0.9,0.35,'#e8392c',0,1.65,0.05)
  for(let i=0;i<4;i++) box(g,4.6,0.32,0.36,'#7fc4ff',0,0.7-i*0.85,0.06)
  for(const [dx,dy] of [[-1.7,0.6],[0.4,-0.3],[1.8,0.9],[-0.8,-1.3]]){
    const dot=new T.Mesh(new T.SphereGeometry(0.42,12,10),new T.MeshBasicMaterial({color:'#e8392c'})); dot.position.set(dx,dy,0.35); g.add(dot)}
  const arrow=box(g,2.6,0.5,0.4,'#2e7d4f',0.3,0.15,0.3); arrow.rotation.z=0.5
  g.userData={carried:true,arrow}; texturize(g); return g
}
function papanProp(){
  const g=new T.Group()
  box(g,0.55,7.5,0.55,'#7a5230',0,3.75,0)
  const board=new T.Group(); board.position.set(0,8.2,0); g.add(board)
  box(board,8.6,3.6,0.5,'#f2c14e',0,0,0)
  box(board,8.6,0.7,0.55,'#b03a2e',0,1.45,0.05)
  const arrow=box(board,4.6,1.0,0.6,'#31556e',-0.6,-0.4,0.1)
  const tip=new T.Mesh(new T.ConeGeometry(1.05,2.0,4),mat('#31556e')); tip.rotation.z=-Math.PI/2; tip.position.set(2.9,-0.4,0.1); board.add(tip)
  g.userData={carried:true,board}; texturize(g); return g
}
function pelampungBebek(){
  const g=new T.Group()
  const ring=new T.Mesh(new T.TorusGeometry(2.35,0.95,14,28),mat('#ffd94a',0.5)); ring.rotation.x=Math.PI/2; g.add(ring)
  const head=new T.Mesh(new T.SphereGeometry(1.15,16,12),mat('#ffd94a',0.5)); head.position.set(0,1.5,2.5); g.add(head)
  const beak=new T.Mesh(new T.ConeGeometry(0.62,1.5,12),mat('#f28c28',0.5)); beak.rotation.x=Math.PI/2; beak.position.set(0,1.35,3.9); g.add(beak)
  for(const dx of[-0.48,0.48]){const eye=new T.Mesh(new T.SphereGeometry(0.2,10,8),new T.MeshBasicMaterial({color:'#14161c'})); eye.position.set(dx,1.85,3.45); g.add(eye)}
  g.userData={carried:true,head}; texturize(g); return g
}
function berkasProp(){
  const g=new T.Group()
  for(let i=0;i<4;i++){const sheet=box(g,3.6,0.32,4.6,i%2?'#dff2ff':'#ffffff',(i-1.5)*0.22,i*0.34,(i%2)*0.3); sheet.rotation.y=(i-1.5)*0.09}
  box(g,3.7,0.4,4.7,'#3d8bfd',0,-0.35,0)
  const drops=[]
  for(let i=0;i<6;i++){const d2=new T.Mesh(new T.SphereGeometry(0.3,10,8),new T.MeshBasicMaterial({color:'#7fc4ff'}));
    d2.position.set(-1.6+i*0.65,-0.9-((i*29)%10)/8,1.9); d2.scale.y=1.7; g.add(d2); drops.push(d2)}
  g.userData={carried:true,drops}; texturize(g); return g
}
function payungProp(col='#e8392c'){
  const g=new T.Group()
  const canopy=new T.Mesh(new T.ConeGeometry(3.6,1.7,10),mat(col,0.55)); canopy.position.y=4.6; g.add(canopy)
  box(g,0.28,5.2,0.28,'#5a4630',0,2.2,0)
  const knob=new T.Mesh(new T.SphereGeometry(0.4,12,10),mat('#f2c14e',0.4)); knob.position.y=5.7; g.add(knob)
  g.userData={carried:true}; texturize(g); return g
}
function jejakEmas(){
  const g=new T.Group(); const prints=[]
  for(let i=0;i<8;i++){
    const p=new T.Mesh(new T.CylinderGeometry(0.85,0.85,0.16,16),new T.MeshBasicMaterial({color:'#ffd94a'}));
    p.position.set(-8.5+i*2.45,0.12,(i%2?1.1:-1.1)); p.scale.z=1.55; g.add(p); prints.push(p)
    const spark=new T.Mesh(new T.SphereGeometry(0.3,10,8),new T.MeshBasicMaterial({color:'#fff3cf'}));
    spark.position.set(-8.5+i*2.45,0.85,(i%2?1.1:-1.1)); g.add(spark); prints.push(spark)}
  g.userData={carried:true,prints}; return g
}
function kerupukStack(){
  const g=new T.Group()
  box(g,5.6,0.5,4.6,'#a8763e',0,0.25,0)
  for(let i=0;i<5;i++){const kr=new T.Mesh(new T.CylinderGeometry(2.15-i*0.14,2.15-i*0.14,0.42,20),mat(i%2?'#f7e3bc':'#f2d8a8'));
    kr.position.set((i%2?0.35:-0.35),0.75+i*0.46,0); g.add(kr)}
  g.userData={carried:true}; texturize(g); return g
}
function susuProp(){
  const g=new T.Group()
  const bot=new T.Mesh(new T.CylinderGeometry(0.85,0.95,3.0,14),mat('#ffffff',0.4)); bot.position.y=1.5; g.add(bot)
  const cap=new T.Mesh(new T.CylinderGeometry(0.5,0.5,0.7,12),mat('#3d8bfd',0.4)); cap.position.y=3.3; g.add(cap)
  box(g,1.75,1.2,0.25,'#ef5da8',0,1.5,0.88)
  g.userData={carried:true}; texturize(g); return g
}
function dapurProp(){
  const g=new T.Group()
  box(g,7.5,4.6,4.2,'#cfd6dd',0,2.3,0)
  box(g,7.5,0.6,4.4,'#3c4656',0,4.9,0)
  for(const dx of[-1.9,1.9]){const burner=new T.Mesh(new T.CylinderGeometry(1.15,1.15,0.3,18),mat('#22242c')); burner.position.set(dx,5.35,0); g.add(burner)}
  const pot=new T.Mesh(new T.CylinderGeometry(1.55,1.35,1.9,18),mat('#e8392c',0.4)); pot.position.set(-1.9,6.4,0); g.add(pot)
  const steam=new T.Mesh(new T.SphereGeometry(0.85,14,10),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.75})); steam.position.set(-1.9,8.2,0); g.add(steam)
  box(g,5.6,2.8,0.35,'#22242c',0,2.2,2.15)
  g.userData={carried:true,steam}; texturize(g); return g
}
function pantaiProp(){
  const g=new T.Group()
  const sand=new T.Mesh(new T.CylinderGeometry(6.5,7.2,0.7,24),mat('#f2d38a')); sand.position.y=0.35; g.add(sand)
  const sea=box(g,15,0.55,5.5,'#35b6f2',0,0.5,-4.6); sea.material=new T.MeshBasicMaterial({color:'#35b6f2'})
  for(let i=0;i<4;i++) box(g,3.2,0.62,0.5,'#ffffff',-5.4+i*3.6,0.62,-2.6)
  const trunk=box(g,0.7,8.5,0.7,'#8a6a42',4.6,4.6,-1.6); trunk.rotation.z=-0.22
  for(let i=0;i<6;i++){const leaf=box(g,5.2,0.35,1.15,'#3e9e4f',4.6+Math.cos(i)*1.9,9.3,-1.6+Math.sin(i)*1.4); leaf.rotation.y=-i; leaf.rotation.z=0.35}
  const ball=new T.Mesh(new T.SphereGeometry(1.35,16,12),mat('#ef5da8',0.5)); ball.position.set(-3.6,1.55,1.6); g.add(ball)
  g.userData={carried:true,ball}; texturize(g); return g
}

export default {
  async create({THREE,scene,render}){
    setThree(THREE); await loadFonts()
    await loadModels(['rumah_kampung','house_suburban','pagar_kebun','mailbox','flower_planter'])
    const w=world({kind:'suburb',theme:'day',seed:4747,clearStage:{x:0,z:0,rx:38,rz:30}})
    scene.add(w.root); w.root.visible=false; scene.fog=w.fog
    const S={mood:w.mood,mouth:await loadMouth(),world:w,sceneRef:scene}
    const L=life(w,{people:0,cars:0,seed:474,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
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
    S.warung=interiorWarung(); scene.add(S.warung)
    S.kantor=kantorKolam(); scene.add(S.kantor)
    S.atap=atapSet(); scene.add(S.atap)
    S.gang=gangMalam(); scene.add(S.gang)
    S.bengkel=bengkelSet(); scene.add(S.bengkel)
    S.pintu1=pintuProp('#0e7c86'); scene.add(S.pintu1)
    S.pintu2=pintuProp('#e8392c','#bfe8ff'); scene.add(S.pintu2)
    S.pintuKecil=pintuProp('#7b5ea7','#ffd94a'); scene.add(S.pintuKecil)
    S.bus=busProp(); scene.add(S.bus)
    S.angkot=angkot(); scene.add(S.angkot)
    S.kucing=kucing(); scene.add(S.kucing)
    S.peta1=petaProp(); scene.add(S.peta1)
    S.peta2=petaProp(); scene.add(S.peta2)
    S.peta3=petaProp(); scene.add(S.peta3)
    S.papan=papanProp(); scene.add(S.papan)
    S.pelampung=pelampungBebek(); scene.add(S.pelampung)
    S.berkas=berkasProp(); scene.add(S.berkas)
    S.payung=payungProp('#e8392c'); scene.add(S.payung)
    S.payung2=payungProp('#f2c14e'); scene.add(S.payung2)
    S.jejak=jejakEmas(); scene.add(S.jejak)
    S.kerupuk=kerupukStack(); scene.add(S.kerupuk)
    S.susu=susuProp(); scene.add(S.susu)
    S.dapur=dapurProp(); scene.add(S.dapur)
    S.pantai=pantaiProp(); scene.add(S.pantai)
    S.kunci1=kunciProp('#f2c14e',1.15); scene.add(S.kunci1)
    S.kunci2=kunciProp('#cfd6dd',0.95); scene.add(S.kunci2)
    S.kunci3=kunciProp('#e8a83c',0.85); scene.add(S.kunci3)
    S.kunci4=kunciProp('#f2c14e',0.75); scene.add(S.kunci4)
    S.kunci5=kunciProp('#b8c4d4',0.8); scene.add(S.kunci5)
    const key=new THREE.DirectionalLight(0xfff0d0,0.95); key.position.set(-14,24,14); scene.add(key)
    const fill=new THREE.DirectionalLight(0xffd9a0,0.5); fill.position.set(14,10,14); scene.add(fill)
    const rim=new THREE.DirectionalLight(0x8fb8e8,0.5); rim.position.set(0,18,-16); scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xcfe4ff,0x6a7a5a,0.65))
    const mkSign=(txt,bg,fg,w=10.5)=>{const s=sign(txt,w,2.0,bg,fg,165); s.userData.carried=true; scene.add(s); return s}
    S.s0=mkSign('GESER SATU TEMPAT','#31556e','#ffe9a8',12)
    S.s1=mkSign('PINTUNYA JALAN SENDIRI!','#e8392c','#ffffff',13)
    S.s2=mkSign('KULKAS KE PERPUS?!','#0e7c86','#ffffff',12)
    S.s3=mkSign('SUSU DI RAK BUKU','#2e7d4f','#ffe9a8',11.5)
    S.s4=mkSign('KUCING DI KERUPUK','#ef5da8','#ffffff',11.5)
    S.s5=mkSign('KANTOR KE KOLAM!','#3d8bfd','#ffffff',11.5)
    S.s6=mkSign('BERKAS BASAH KUYUP','#31556e','#bfe8ff',12)
    S.s7=mkSign('PELAMPUNG BEBEK','#f2c14e','#5a3a20',11.5)
    S.s8=mkSign('BUS DI ATAP!','#e8392c','#ffe9a8',10.5)
    S.s9=mkSign('TIKET + PAYUNG','#31556e','#ffffff',11)
    S.s10=mkSign('ANTRE PETA PINTU','#2e7d4f','#ffffff',11.5)
    S.s11=mkSign('PETANYA BERUBAH!','#e8392c','#ffe9a8',11.5)
    S.s12=mkSign('PETUGAS PINTU DADAKAN','#f06423','#ffffff',13)
    S.s13=mkSign('PRIIIT! KE SANA!','#31556e','#ffe9a8',11)
    S.s14=mkSign('GANTI TERUS...','#7b5ea7','#ffffff',10.5)
    S.s15=mkSign('GERBANG KE DAPUR','#2e7d4f','#ffe9a8',11.5)
    S.s16=mkSign('PASAR KE PANTAI!','#0e7c86','#ffffff',11.5)
    S.s17=mkSign('JEJAK CAT EMAS','#5a3a20','#ffd94a',11.5)
    S.s18=mkSign('ENGSEL BERDERIT...','#31556e','#bfe8ff',11.5)
    S.s19=mkSign('BENGKEL KUNCI TUA','#5a3a20','#ffd94a',12)
    S.s20=mkSign('TUTUP 10 TAHUN','#b03a2e','#ffffff',11)
    S.s21=mkSign('RATUSAN KUNCI!','#7b5ea7','#ffd94a',11)
    S.s22=mkSign('PINTU TERAKHIR','#b03a2e','#ffd94a',11.5)
    S.props=[S.kota,S.warung,S.kantor,S.atap,S.gang,S.bengkel,S.pintu1,S.pintu2,S.pintuKecil,S.bus,S.angkot,S.kucing,
      S.peta1,S.peta2,S.peta3,S.papan,S.pelampung,S.berkas,S.payung,S.payung2,S.jejak,S.kerupuk,S.susu,S.dapur,S.pantai,
      S.kunci1,S.kunci2,S.kunci3,S.kunci4,S.kunci5,
      S.s0,S.s1,S.s2,S.s3,S.s4,S.s5,S.s6,S.s7,S.s8,S.s9,S.s10,S.s11,S.s12,S.s13,S.s14,S.s15,S.s16,S.s17,S.s18,S.s19,S.s20,S.s21,S.s22]
    if(render?.vivid||renderPreset().vivid) S.vividFx=vividize(scene,{world:w,cast:S.all.map(c=>c.root),night:false})
    return S
  },
  update(env){
    const {state:S,globalT:t,index:k,p:bp=0}=env
    const d=direct(env,S.all); const {show,cam}=d
    if(S.vividFx) updateVivid(S.vividFx,t,S.all.map(c=>c.root))
    for(const [pi,p] of S.props.entries()){p.visible=false;if(p.parent)p.parent.remove(p);p.position.set(300+pi*90,-80,300);p.rotation.set(0,0,0);p.scale.setScalar(1)}
    const F=(n,f)=>f[Math.min(n,f.length-1)]
    const put=(p,x,y,z,ry=0,s=1)=>{if(!p.parent)S.sceneRef.add(p);p.visible=true;p.position.set(x,y,z);p.rotation.y=D(ry);p.scale.setScalar(s)}
    const sway=(ph,amp=1)=>Math.sin(t*2.1+ph)*amp
    const breathe=(c,ph=0)=>{c.root.position.y+=0.035+Math.sin(t*1.9+ph)*0.035}
    const up=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[118+a,22],armR:[118-a,22],head:[-16+sway(1,2),ry,sway(2,2)],torso:[-3,sway(3,2),0]});breathe(c,ry)}
    const lookUp=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[30+a,16],armR:[30-a,16],head:[-20+sway(1,2),ry,sway(2,2)],torso:[-4,sway(3,2),0]});breathe(c,ry)}
    const point=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[14+a,8],armR:[112+sway(1,5),-4],head:[-13+sway(2,2),ry,0],torso:[3,sway(3,3),0]});breathe(c,ry)}
    const pointDown=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[14+a,8],armR:[58+sway(1,5),-4],head:[18+sway(2,2),ry,0],torso:[12,sway(3,3),0]});breathe(c,ry)}
    const shrug=(c,ry)=>{const a=sway(ry,5);c.pose({armL:[62+a,42],armR:[62-a,42],head:[4,ry,sway(1,4)],torso:[2,0,sway(2,2)]});breathe(c,ry)}
    const gest=(c,ry)=>{const a=sway(ry,6);c.pose({armL:[48+a,26],armR:[48-a,26],head:[-4+sway(1,3),ry,sway(2,3)],torso:[2,sway(3,3),0]});breathe(c,ry)}
    const clap=(c,ry)=>{const a=Math.sin(t*9+ry)*16;c.pose({armL:[86+a,20],armR:[86-a,20],head:[-8+sway(1,2),ry,0],torso:[2,0,0]});breathe(c,ry)}
    const wave=(c,ry)=>{const a=Math.sin(t*7+ry)*18;c.pose({armL:[16,10],armR:[150+a,14],head:[-6+sway(1,2),ry,sway(2,3)],torso:[2,0,sway(3,2)]});breathe(c,ry)}
    const hold=(c,ry)=>{const a=sway(ry,3);c.pose({armL:[72+a,24],armR:[72-a,24],head:[-6+sway(1,2),ry,sway(2,2)],torso:[4,sway(3,2),0]});breathe(c,ry)}
    const scared=(c,ry)=>{const a=sway(ry,5);c.pose({armL:[96+a,34],armR:[96-a,34],head:[-12+sway(1,3),ry,sway(2,4)],torso:[-6,0,sway(3,2)]});breathe(c,ry)}
    const acts=[['Kemarin','geser'],['Hari','jalan-jalan'],['kulkas','perpustakaan'],['susu','buku'],['Kucing','kerupuk'],['kantor','kolam'],['berkas','basah'],['pelampung','bebek'],['bus','atap'],['Penumpang','tiket'],['Warga','peta'],['berubah','jam'],['petugas','pintu'],['peluit','papan'],['papan','ganti'],['sekolah','dapur'],['pasar','pantai'],['jejak','emas'],['engsel','gang'],['Jejak','bengkel'],['tutup','sepuluh'],['ratusan','berdenting'],['kecil','terbuka']]
    const n=d.cut(acts[k][0],acts[k][1])
    d.actionAt(acts[k][0],'a1x',()=>{}); d.actionAt(acts[k][1],'a2x',()=>{})
    const K=S.kota.userData
    K.clouds.forEach((cl,i)=>{cl.position.x=-21+i*8.4+Math.sin(t*0.25+i*1.7)*1.3})
    K.warungGlow.material.opacity=0.14+Math.sin(t*4)*0.04
    S.atap.userData.clouds.forEach((cl,i)=>{cl.position.x=-20+i*9.5+Math.sin(t*0.22+i*1.9)*1.2})
    S.kucing.userData.tail.rotation.z=0.7+Math.sin(t*4.2)*0.22
    S.dapur.userData.steam.position.y=8.2+Math.sin(t*3.1)*0.35
    S.dapur.userData.steam.scale.setScalar(1+Math.sin(t*4.3)*0.18)
    S.pantai.userData.ball.position.y=1.55+Math.abs(Math.sin(t*3.4))*0.7
    S.jejak.userData.prints.forEach((p,i)=>{p.scale.setScalar(1+Math.sin(t*5+i*0.9)*0.16)})
    const wide=(side=1)=>cam([side*2.2-bp*0.6*side,7.4-bp*0.5,22-bp*1.6],[-0.8,5.8,-1.5],62)
    const mid=(side=1)=>cam([side*2.6-bp*0.8*side,6.6-bp*0.4,18-bp*1.4],[-0.6,5.6,-0.6],58)
    const sky=(side=1)=>cam([side*(3.5-bp*0.8),7.2,24-bp*1.6],[0,10.5,-2],66)
    const inCam=(side=1)=>cam([side*1.2-bp*0.5*side-1.2,7.0-bp*0.3,21-bp*1.3],[-1.6,6.6,-2],60)
    const signTop=(s)=>put(s,0,15.6,-4.5,0,0.95)

    if(k===0){put(S.kota,0,0,0); signTop(S.s0)
      put(S.pintu1,1.8+bp*2.6,0,0.6,0,1.02); S.pintu1.userData.door.rotation.y=-0.35-bp*0.5
      show(S.mamad,-4.6,0,6.0,18,F(n,['oh','determined','shock'])); point(S.mamad,24)
      show(S.sinta,8.4,0,4.2,-16,F(n,['oh','shock','oh'])); point(S.sinta,-22)
      put(S.kucing,-10.2,0,4.0,8,0.95); wide(-1)
    }else if(k===1){put(S.kota,0,0,0); signTop(S.s1)
      put(S.pintu1,-3.5+bp*8.5,Math.abs(Math.sin(t*7))*0.35,1.2,Math.sin(t*7)*4,1.05)
      S.pintu1.userData.door.rotation.y=-0.9+Math.sin(t*3.5)*0.35
      S.pintu1.userData.feet.forEach((f,i)=>{f.position.y=0.35+Math.max(0,Math.sin(t*7+i*Math.PI))*0.55})
      show(S.mamad,-6.8,0,6.4,20,F(n,['oh','shock','scared'])); scared(S.mamad,18)
      show(S.budi,9.2,0,4.6,-18,F(n,['oh','shock','oh'])); point(S.budi,-24)
      wide(1)
    }else if(k===2){put(S.warung,0,0,0); signTop(S.s2)
      put(S.pintu1,1.6,0,0.2,0,1.0); S.pintu1.userData.door.rotation.y=-bp*1.7
      show(S.tini,-5.4,0,6.2,16,F(n,['oh','shock','oh'])); point(S.tini,22)
      show(S.mamad,8.2,0,5.4,-16,F(n,['oh','shock','oh'])); gest(S.mamad,-14)
      inCam(-1)
    }else if(k===3){put(S.warung,0,0,0); signTop(S.s3)
      put(S.susu,-2.2,4.6,6.6,0,0.95)
      show(S.tini,-5.2,0,6.0,18,F(n,['oh','smile','happy'])); hold(S.tini,16)
      show(S.mamad,3.4,0,6.2,12,F(n,['oh','smirk','smile'])); gest(S.mamad,10)
      show(S.sinta,9.4,0,4.6,-16,F(n,['oh','smile','happy'])); clap(S.sinta,-14)
      inCam(1)
    }else if(k===4){put(S.warung,0,0,0); signTop(S.s4)
      put(S.kerupuk,1.2,0,6.8,0,1.05); put(S.kucing,1.2,3.15,6.8,6,0.95)
      show(S.mamad,-5.4,0,6.2,16,F(n,['oh','smile','laugh'])); gest(S.mamad,14)
      show(S.tini,8.0,0,5.2,-16,F(n,['oh','laugh','happy'])); clap(S.tini,-14)
      mid(-1)
    }else if(k===5){put(S.kantor,0,0,0); signTop(S.s5)
      put(S.pintu2,0.4,0,1.4,0,1.02); S.pintu2.userData.door.rotation.y=-bp*1.75
      show(S.mamad,-6.2,0,6.4,18,F(n,['oh','shock','oh'])); point(S.mamad,24)
      show(S.budi,7.6,0,5.4,-16,F(n,['oh','shock','oh'])); gest(S.budi,-14)
      inCam(1)
    }else if(k===6){put(S.kantor,0,0,0); signTop(S.s6)
      put(S.pintu2,-7.8,0,0.6,0,0.95); S.pintu2.userData.door.rotation.y=-1.6
      put(S.berkas,0.6,4.3,7.0,0,1.0)
      show(S.budi,-1.8,0,6.4,14,F(n,['oh','sad','shock'])); hold(S.budi,12)
      show(S.mamad,6.4,0,6.2,-14,F(n,['oh','smirk','smile'])); gest(S.mamad,-12)
      inCam(-1)
    }else if(k===7){put(S.kantor,0,0,0); signTop(S.s7)
      put(S.pelampung,-1.6,2.9,6.4,0,1.0); S.pelampung.userData.head.rotation.y=Math.sin(t*4)*0.3
      show(S.budi,-1.6,0,6.4,12,F(n,['oh','shock','sad'])); shrug(S.budi,10)
      show(S.mamad,5.8,0,6.4,-14,F(n,['oh','laugh','happy'])); gest(S.mamad,-12)
      show(S.tini,-8.6,0,5.0,18,F(n,['oh','laugh','happy'])); clap(S.tini,16)
      mid(1)
    }else if(k===8){put(S.atap,0,0,0); signTop(S.s8)
      put(S.bus,-4.6,0,-1.4,0,0.92)
      S.bus.userData.wheels.forEach(w2=>{w2.rotation.z=t*2.2})
      put(S.pintu2,7.4,0,1.6,0,1.0); S.pintu2.userData.door.rotation.y=-bp*1.6
      show(S.mamad,1.8,0,6.8,14,F(n,['oh','shock','oh'])); point(S.mamad,20)
      show(S.sinta,11.6,0,5.0,-18,F(n,['oh','shock','happy'])); wave(S.sinta,-16)
      wide(-1)
    }else if(k===9){put(S.atap,0,0,0); signTop(S.s9)
      put(S.bus,-8.6,0,-2.2,0,0.82)
      put(S.payung,2.6,5.6,6.2,0,0.95)
      put(S.peta1,5.6,4.4,6.8,0,0.62)
      show(S.sinta,1.2,0,6.4,14,F(n,['oh','smile','happy'])); hold(S.sinta,12)
      show(S.mamad,-4.8,0,6.6,16,F(n,['oh','smile','oh'])); gest(S.mamad,14)
      show(S.budi,8.6,0,5.2,-16,F(n,['oh','smile','happy'])); wave(S.budi,-14)
      mid(1)
    }else if(k===10){put(S.kota,0,0,0); signTop(S.s10)
      show(S.mamad,-9.6,0,6.4,18,F(n,['oh','determined','oh'])); gest(S.mamad,16)
      show(S.tini,-3.2,0,5.6,14,F(n,['oh','smile','oh'])); hold(S.tini,12); put(S.peta1,-3.2,4.5,6.9,0,0.85)
      show(S.sinta,3.2,0,5.6,10,F(n,['oh','smile','happy'])); hold(S.sinta,8); put(S.peta2,3.2,4.5,6.9,0,0.85)
      show(S.budi,9.6,0,5.6,-14,F(n,['oh','smile','oh'])); hold(S.budi,-12); put(S.peta3,9.6,4.5,6.9,0,0.85)
      sky(-1)
    }else if(k===11){put(S.kota,0,0,0); signTop(S.s11)
      put(S.peta1,0.4,6.4,3.4,0,1.9); S.peta1.userData.arrow.rotation.z=0.5+bp*2.4
      show(S.mamad,-6.4,0,6.6,18,F(n,['oh','shock','scared'])); point(S.mamad,24)
      show(S.tini,7.8,0,5.6,-16,F(n,['oh','shock','oh'])); scared(S.tini,-14)
      wide(1)
    }else if(k===12){put(S.kota,0,0,0); signTop(S.s12)
      put(S.papan,4.9,0,3.2,0,0.95)
      show(S.mamad,-1.6,0,6.2,14,F(n,['determined','oh','smile'])); up(S.mamad,12)
      show(S.sinta,-8.4,0,5.2,18,F(n,['oh','smile','happy'])); clap(S.sinta,16)
      show(S.budi,10.4,0,5.0,-18,F(n,['oh','smile','happy'])); wave(S.budi,-16)
      wide(-1)
    }else if(k===13){put(S.kota,0,0,0); signTop(S.s13)
      put(S.papan,-5.6,0,3.4,0,0.95)
      show(S.mamad,0.2,0,6.4,12,F(n,['determined','oh','determined']))
      S.mamad.pose({armL:[30+sway(1,3),14],armR:[148+Math.sin(t*6)*10,10],head:[-10,14,0],torso:[3,sway(3,3),0]}); breathe(S.mamad,2)
      show(S.tini,7.4,0,5.4,-16,F(n,['oh','shock','smile'])); point(S.tini,-22)
      show(S.ibu,-11.2,0,5.2,20,F(n,['oh','smile','oh'])); gest(S.ibu,18)
      mid(1)
    }else if(k===14){put(S.kota,0,0,0); signTop(S.s14)
      put(S.papan,1.4,0,3.2,0,1.0); S.papan.userData.board.rotation.y=Math.sin(bp*Math.PI*3)*1.15
      show(S.mamad,-5.2,0,6.4,16,F(n,['oh','sad','shock'])); shrug(S.mamad,14)
      show(S.sinta,8.2,0,5.4,-16,F(n,['oh','laugh','happy'])); point(S.sinta,-22)
      wide(-1)
    }else if(k===15){put(S.kota,0,0,0); signTop(S.s15)
      put(S.pintu1,-7.6,0,0.8,0,0.95); S.pintu1.userData.door.rotation.y=-1.5
      put(S.dapur,8.2,0,2.2,0,0.95)
      show(S.sinta,0.2+bp*2.4,Math.abs(Math.sin(t*7))*0.2,6.6,16,F(n,['oh','shock','happy'])); gest(S.sinta,14); S.sinta.airborne=true; S.sinta.touching=true
      show(S.mamad,-3.4,0,6.8,16,F(n,['oh','shock','smile'])); point(S.mamad,22)
      wide(1)
    }else if(k===16){put(S.kota,0,0,0); signTop(S.s16)
      put(S.pintu2,-8.2,0,0.8,0,0.95); S.pintu2.userData.door.rotation.y=-bp*1.6
      put(S.pantai,8.6,0,1.6,0,0.92); put(S.payung2,10.8,1.2,5.4,0,0.9)
      show(S.ibu,1.4,0,6.4,14,F(n,['oh','shock','happy'])); up(S.ibu,12)
      show(S.mamad,-3.6,0,6.8,16,F(n,['oh','shock','smile'])); gest(S.mamad,14)
      wide(-1)
    }else if(k===17){put(S.gang,0,0,0); signTop(S.s17)
      put(S.jejak,0,0,7.6,0,1.0)
      show(S.mamad,-3.8+bp*3.2,Math.abs(Math.sin(t*6))*0.18,5.4,18,F(n,['determined','oh','shock'])); pointDown(S.mamad,20); S.mamad.airborne=true; S.mamad.touching=true
      show(S.sinta,7.8,0,4.6,-16,F(n,['oh','shock','oh'])); pointDown(S.sinta,-20)
      put(S.kucing,-9.8,0,4.4,10,0.9)
      mid(1)
    }else if(k===18){put(S.gang,0,0,0); signTop(S.s18)
      put(S.pintu1,4.6,0,-1.6,0,1.02); S.pintu1.userData.door.rotation.y=-0.55+Math.sin(t*2.6)*0.42
      put(S.jejak,-2.5,0,7.8,0,0.85)
      show(S.mamad,-4.8,0,6.4,18,F(n,['oh','scared','shock'])); scared(S.mamad,16)
      show(S.budi,11.0,0,5.0,-18,F(n,['oh','scared','oh'])); point(S.budi,-24)
      mid(-1)
    }else if(k===19){put(S.bengkel,0,0,0); signTop(S.s19)
      put(S.jejak,-1.5,0,8.2,0,0.9)
      show(S.mamad,-4.6,0,6.6,16,F(n,['determined','oh','shock'])); point(S.mamad,22)
      show(S.satpam,7.2,0,5.4,-16,F(n,['oh','shock','oh'])); gest(S.satpam,-14)
      wide(1)
    }else if(k===20){put(S.bengkel,0,0,0); signTop(S.s20)
      show(S.mamad,-2.2,0,6.4,14,F(n,['oh','sad','oh'])); shrug(S.mamad,12)
      show(S.tini,5.6,0,5.6,-14,F(n,['oh','sad','shock'])); gest(S.tini,-12)
      put(S.kunci2,-8.6,3.4,3.2,0,0.9); S.kunci2.rotation.z=0.5
      mid(-1)
    }else if(k===21){put(S.bengkel,0,0,0); signTop(S.s21)
      const keys=[S.kunci1,S.kunci2,S.kunci3,S.kunci4,S.kunci5]
      keys.forEach((kk,i)=>{put(kk,-10.5+i*5.2,8.6+Math.sin(t*6+i*1.7)*0.55,-3.2,0,1.0); kk.rotation.z=Math.sin(t*7+i*2.1)*0.45})
      show(S.mamad,-3.4,0,6.6,16,F(n,['oh','shock','scared'])); scared(S.mamad,14)
      show(S.sinta,4.8,0,6.2,-14,F(n,['oh','shock','oh'])); point(S.sinta,-20)
      wide(1)
    }else{put(S.bengkel,0,0,0); signTop(S.s22)
      put(S.pintuKecil,2.6,0,0.6,0,0.82); S.pintuKecil.userData.door.rotation.y=-bp*1.9
      put(S.kunci1,-6.8,7.8+Math.sin(t*5)*0.4,-2.6,0,0.95); S.kunci1.rotation.z=Math.sin(t*6)*0.4
      put(S.kunci3,10.6,8.6+Math.cos(t*5.4)*0.4,-2.8,0,0.9); S.kunci3.rotation.z=Math.cos(t*6.2)*0.4
      show(S.mamad,-4.4,0,6.6,18,F(n,['oh','shock','scared'])); scared(S.mamad,16)
      show(S.sinta,9.4,0,5.6,-18,F(n,['oh','shock','scared'])); point(S.sinta,-24)
      mid(-1)
    }
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(((t+i*1.31)%3.7)<0.12)})
    S.mood('day',[0,0,-2])
    S.tone=k>=17?'cool':'warm'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'warm',amount:0.35}); captions(env)},
}
