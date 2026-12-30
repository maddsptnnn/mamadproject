// Episode 48 Yang Memindah Pintu Ternyata... Bagian 3 final — Pak Kunci, bengkel kunci, pintu kembali.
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

// ---------- DANAU LANGIT + IKAN ----------
// ---------- INTERIOR MENARA JAM ----------
function confetti(){
  const g=new T.Group(); const bits=[]
  const cols=['#e8392c','#ffd94a','#3d8bfd','#57d977','#ef5da8','#f28c28']
  for(let i=0;i<42;i++){
    const b=box(g,0.55,0.8,0.1,cols[i%6],0,0,0)
    b.material=new T.MeshBasicMaterial({color:cols[i%6]})
    b.userData={x:-19+((i*53)%380)/10,z:-2+((i*31)%80)/10,ph:((i*41)%200)/10,sp:2.2+((i*17)%20)/10,rot:i*1.3}
    g.add(b); bits.push(b)}
  g.userData={carried:true,bits}; return g
}
// ---------- INTERIOR BENGKEL KUNCI ----------
function pintuMini(col='#a8763e'){
  const g=new T.Group()
  box(g,2.5,4.4,0.4,'#7a5230',0,0,-0.12)
  box(g,2.1,4.0,0.45,col,0,0,0)
  for(let i=0;i<3;i++) box(g,2.15,0.32,0.5,'rgba(0,0,0,0.18)',0,-1.3+i*1.3,0.03)
  box(g,1.5,0.62,0.16,'#fff3cf',0,1.35,0.32)
  const knob=new T.Mesh(new T.SphereGeometry(0.3,12,10),mat('#c9a24a',0.35)); knob.position.set(0.68,0,0.42); g.add(knob)
  box(g,0.12,1.6,0.12,'#5a4630',0,3.0,0)
  g.userData={carried:true}; texturize(g); return g
}
function kunciBesar(){
  const g=new T.Group()
  const ring=new T.Mesh(new T.TorusGeometry(1.25,0.34,12,28),mat('#c9a24a',0.35)); ring.position.y=2.6; g.add(ring)
  box(g,0.55,3.6,0.55,'#c9a24a',0,0.4,0)
  box(g,1.25,0.5,0.5,'#c9a24a',0.75,-0.9,0)
  box(g,0.95,0.5,0.5,'#c9a24a',0.6,-1.75,0)
  g.userData={carried:true}; texturize(g); return g
}
function interiorBengkel(){
  const g=new T.Group()
  box(g,52,0.4,30,'#8a6a42',0,-0.2,2)
  for(let i=-6;i<=6;i++) box(g,0.22,0.46,28,'#75562f',i*3.8,-0.16,2)
  box(g,52,30,1.2,'#d9a868',0,15,-9)
  for(let r=0;r<11;r++) box(g,52,0.35,0.3,r%2?'#c98f4e':'#e8bc7e',0,1.6+r*2.7,-8.3)
  for(let c=0;c<12;c++)for(let r=0;r<6;r++) box(g,0.3,2.2,0.28,'#b57f42',-23+c*4.2+(r%2)*2.1,2.8+r*4.6,-8.28)
  for(const wx of[-15.5,15.5]){
    box(g,6.6,9.6,0.5,'#7a5230',wx,16.5,-8.2)
    box(g,5.4,8.4,0.55,'#bfe8ff',wx,16.5,-8.1)
    box(g,0.45,8.4,0.6,'#7a5230',wx,16.5,-8.05); box(g,5.4,0.45,0.6,'#7a5230',wx,16.5,-8.05)
    box(g,7.2,0.6,1.4,'#7a5230',wx,11.5,-7.9)
    for(let i=0;i<3;i++){const pot=new T.Mesh(new T.CylinderGeometry(0.55,0.42,0.9,10),mat('#b03a2e')); pot.position.set(wx-2+i*2,12.25,-7.9); g.add(pot)
      const leaf=new T.Mesh(new T.SphereGeometry(0.75,12,10),mat('#3e9e4f')); leaf.position.set(wx-2+i*2,13.15,-7.9); g.add(leaf)}}
  // rak kunci kiri: papan + gantungan kunci kecil berjejer
  box(g,13,8.6,0.5,'#7a5230',-14.5,7.4,-8.0)
  box(g,12.2,7.8,0.55,'#a8763e',-14.5,7.4,-7.95)
  const keyCols=['#c9a24a','#cfd6dd','#e8a83c','#b08a3e']
  for(let r=0;r<3;r++)for(let c=0;c<6;c++){
    const kx=-19.3+c*1.95, ky=9.9-r*2.5
    const ring=new T.Mesh(new T.TorusGeometry(0.42,0.13,8,16),mat(keyCols[(r+c)%4],0.35)); ring.position.set(kx,ky,-7.55); g.add(ring)
    box(g,0.2,1.15,0.2,keyCols[(r+c)%4],kx,ky-0.85,-7.55)
    box(g,0.5,0.2,0.2,keyCols[(r+c)%4],kx+0.22,ky-1.25,-7.55)}
  // rak kanan: kaleng cat, botol, kotak perkakas
  box(g,11,0.5,2.6,'#7a5230',15.5,11.4,-7.2); box(g,11,0.5,2.6,'#7a5230',15.5,7.8,-7.2)
  for(let i=0;i<5;i++){const jar=new T.Mesh(new T.CylinderGeometry(0.8,0.8,1.8,12),mat(['#e8392c','#3d8bfd','#57d977','#f2c14e','#ef5da8'][i])); jar.position.set(11.6+i*1.95,12.55,-7.2); g.add(jar)}
  for(let i=0;i<4;i++) box(g,1.7,2.2,1.8,['#31556e','#b03a2e','#2e7d4f','#7b5ea7'][i],12.2+i*2.3,9.15,-7.2)
  // meja kerja kanan bawah
  box(g,10.5,0.6,3.6,'#a8763e',14.8,3.5,-6.2)
  for(const dx of[-4.6,4.6])for(const dz of[-1.4,1.4]) box(g,0.55,3.5,0.55,'#7a5230',14.8+dx,1.75,-6.2+dz)
  const teapot=new T.Mesh(new T.SphereGeometry(1.05,16,12),mat('#0e7c86',0.4)); teapot.scale.y=0.85; teapot.position.set(12.2,4.65,-6.2); g.add(teapot)
  box(g,2.6,0.35,1.6,'#8a5f33',16.8,4.0,-6.2)
  for(let i=0;i<3;i++){const kk=new T.Mesh(new T.TorusGeometry(0.5,0.16,8,16),mat('#c9a24a',0.35)); kk.rotation.x=Math.PI/2; kk.position.set(16.1+i*0.75,4.35,-6.2); g.add(kk)}
  // kursi kosong kiri bawah
  for(const cx of[-17.5,-13.5]){
    box(g,3.2,0.5,3.0,'#a8763e',cx,2.4,-5.6)
    box(g,3.2,3.6,0.45,'#8a5f33',cx,4.6,-7.0)
    for(const dx of[-1.3,1.3])for(const dz of[-1.2,1.2]) box(g,0.4,2.4,0.4,'#7a5230',cx+dx,1.2,-5.6+dz)}
  // lampu gantung hangat
  const lamps=[]
  for(const lx of[-10,10]){box(g,0.18,6.5,0.18,'#5a4630',lx,26.5,-4)
    const shade=new T.Mesh(new T.ConeGeometry(1.7,1.5,18),mat('#2e7d4f',0.5)); shade.position.set(lx,23.6,-4); g.add(shade)
    const lamp=new T.Mesh(new T.SphereGeometry(0.95,16,12),new T.MeshBasicMaterial({color:'#ffe9a8'})); lamp.position.set(lx,22.8,-4); g.add(lamp); lamps.push(lamp)
    const glow=new T.Mesh(new T.SphereGeometry(3.6,18,12),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.16})); glow.position.copy(lamp.position); g.add(glow)}
  // papan nama bengkel di dinding tengah atas
  const bs=sign('BENGKEL KUNCI',13,2.2,'#5a4630','#ffe9a8',150); bs.position.set(0,24.6,-8.1); g.add(bs)
  g.userData={carried:true,lamps}
  texturize(g); return g
}
function pintuBesar(col='#a8763e'){
  const g=new T.Group()
  box(g,7.2,11,1.0,'#7a5230',0,5.5,-0.7)
  box(g,5.6,9.6,0.4,'#ffe9a8',0,4.9,-0.25).material=new T.MeshBasicMaterial({color:'#ffe9a8'})
  const door=new T.Group(); door.position.set(-2.8,0,0); g.add(door)
  box(door,5.6,9.8,0.6,col,2.8,4.9,0)
  for(let i=0;i<4;i++) box(door,5.7,0.55,0.68,'#8a5f33',2.8,1.9+i*2.2,0.05)
  box(door,3.4,1.1,0.2,'#fff3cf',2.8,8.2,0.45)
  const knob=new T.Mesh(new T.SphereGeometry(0.58,14,10),mat('#c9a24a',0.3)); knob.position.set(4.8,4.9,0.8); door.add(knob)
  const plate=new T.Mesh(new T.CylinderGeometry(0.85,0.85,0.22,18),mat('#c9a24a',0.35)); plate.rotation.x=Math.PI/2; plate.position.set(4.8,4.9,0.42); door.add(plate)
  g.userData={carried:true,door,knob}; texturize(g); return g
}
function kalengCat(){
  const g=new T.Group()
  const can=new T.Mesh(new T.CylinderGeometry(1.15,1.15,1.9,18),mat('#c9a24a',0.35)); can.position.y=0.95; g.add(can)
  const paint=new T.Mesh(new T.CylinderGeometry(1.0,1.0,0.25,18),new T.MeshBasicMaterial({color:'#ffd94a'})); paint.position.y=1.95; g.add(paint)
  const brush=box(g,0.32,2.6,0.32,'#7a5230',1.1,2.2,0); brush.rotation.z=-0.5
  box(g,0.7,0.9,0.5,'#ffd94a',1.75,1.25,0)
  g.userData={carried:true}; texturize(g); return g
}
function nampanTeh(){
  const g=new T.Group()
  box(g,4.6,0.35,3.0,'#8a5f33',0,0,0)
  const teapot=new T.Mesh(new T.SphereGeometry(1.0,16,12),mat('#0e7c86',0.4)); teapot.scale.y=0.85; teapot.position.set(-1.1,0.95,0); g.add(teapot)
  const spout=box(g,1.3,0.35,0.35,'#0e7c86',-2.2,1.25,0); spout.rotation.z=0.45
  for(const dx of[0.9,2.0]){const cup=new T.Mesh(new T.CylinderGeometry(0.5,0.38,0.75,12),mat('#ffffff')); cup.position.set(dx,0.55,0.6); g.add(cup)
    const tea=new T.Mesh(new T.CylinderGeometry(0.42,0.42,0.12,12),mat('#a8763e')); tea.position.set(dx,0.9,0.6); g.add(tea)}
  g.userData={carried:true}; texturize(g); return g
}
function kotakMakanan(){
  const g=new T.Group()
  box(g,3.6,2.0,2.8,'#e8392c',0,1.0,0)
  box(g,3.9,0.55,3.1,'#f2c14e',0,2.25,0)
  box(g,0.5,1.1,0.5,'#7a5230',0,3.0,0)
  const steam=new T.Mesh(new T.SphereGeometry(0.55,12,10),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.75})); steam.position.set(0.8,3.4,0); steam.scale.y=1.5; g.add(steam)
  g.userData={carried:true,steam}; texturize(g); return g
}
function kueBesar(){
  const g=new T.Group()
  const base=new T.Mesh(new T.CylinderGeometry(2.0,2.0,1.3,22),mat('#fff3cf')); base.position.y=0.65; g.add(base)
  const mid=new T.Mesh(new T.CylinderGeometry(1.55,1.55,1.1,22),mat('#ef5da8')); mid.position.y=1.85; g.add(mid)
  const top=new T.Mesh(new T.CylinderGeometry(1.05,1.05,0.95,22),mat('#ffffff')); top.position.y=2.85; g.add(top)
  for(let i=0;i<6;i++){const a=i/6*Math.PI*2; const ch=new T.Mesh(new T.SphereGeometry(0.34,12,10),mat('#e8392c',0.4)); ch.position.set(Math.cos(a)*0.72,3.5,Math.sin(a)*0.72); g.add(ch)}
  box(g,4.8,0.35,4.8,'#cfd6dd',0,0.05,0)
  g.userData={carried:true}; texturize(g); return g
}
function sparkleBesar(){
  const g=new T.Group(); const parts=[]
  for(let i=0;i<16;i++){
    const a=i/16*Math.PI*2, r=3.4+((i*37)%20)/10
    const s=new T.Mesh(new T.SphereGeometry(0.4,10,8),new T.MeshBasicMaterial({color:i%2?'#ffd94a':'#fff3cf'}))
    s.userData={a,r,ph:i*0.7}; g.add(s); parts.push(s)}
  const core=new T.Mesh(new T.SphereGeometry(0.9,14,10),new T.MeshBasicMaterial({color:'#ffffff'})); g.add(core)
  const glow=new T.Mesh(new T.SphereGeometry(4.6,18,12),new T.MeshBasicMaterial({color:'#ffd94a',transparent:true,opacity:0.15})); g.add(glow)
  g.userData={carried:true,parts,core}; return g
}
export default {
  async create({THREE,scene,render}){
    setThree(THREE); await loadFonts()
    await loadModels(['rumah_kampung','house_suburban','pagar_kebun','mailbox','flower_planter'])
    const w=world({kind:'suburb',theme:'day',seed:4848,clearStage:{x:0,z:0,rx:38,rz:30}})
    scene.add(w.root); w.root.visible=false; scene.fog=w.fog
    const S={mood:w.mood,mouth:await loadMouth(),world:w}
    const L=life(w,{people:0,cars:0,seed:484,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
    const C=(o)=>{const c=Classic(o); scene.add(c.root); return c}
    S.mamad=C({name:'mamad',skin:'#c98d5f',top:{kind:'hoodie',color:'#f06423'},pants:{kind:'jeans',color:'#2b3a55',shoes:'#f2f2f2',sole:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:0.95,seed:11})
    S.pakkunci=C({name:'pak-kunci',skin:'#d3ab88',body:'elder',top:{kind:'pedagang',color:'#8a5a2e'},pants:{kind:'jeans',color:'#4a3a2e',shoes:'#3a2c20',sole:'#ffffff'},hair:{style:'short',color:'#e8e8e8'},scale:0.94,seed:88})
    S.pakkunci.wear('beard','#f2f2f2')
    S.tini=C({name:'bu-tini',skin:'#d3ab88',top:{kind:'pedagang',color:'#3e9e4f'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'bob',color:'#2a1c14'},scale:0.92,seed:61})
    S.sinta=C({name:'sinta',skin:'#d3ab88',top:{kind:'tee',color:'#ef5da8'},pants:{kind:'skirt',color:'#7b2d8b',shoes:'#ffffff',sole:'#e8392c'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.95,seed:23})
    S.ibu=C({name:'ibu',skin:'#d3ab88',top:{kind:'pedagang',color:'#31556e'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'none'},scale:0.92,seed:91})
    S.ibu.wear('hijab','#7b8ba0')
    S.budi=C({name:'budi',skin:'#c98d5f',top:{kind:'tee',color:'#3d8bfd'},pants:{kind:'jeans',color:'#3a3f4a',shoes:'#ffffff'},hair:{style:'messy',color:'#1d1a1c'},scale:0.94,seed:37})
    S.satpam=C({name:'pak-satpam',skin:'#b98b68',top:{kind:'ojek',color:'#1f3a5f'},pants:{kind:'jeans',color:'#22242c',shoes:'#14161c',sole:'#ffffff'},hair:{style:'none'},scale:1.0,seed:47})
    S.satpam.wear('cap','#1f3a5f')
    S.all=[S.mamad,S.pakkunci,S.tini,S.sinta,S.ibu,S.budi,S.satpam,...L.people]
    S.kota=kotaSet(); scene.add(S.kota)
    S.interior=interiorBengkel(); scene.add(S.interior)
    const doorCols=['#e8392c','#3d8bfd','#57d977','#f2c14e','#ef5da8','#f28c28','#2e7d4f','#7b5ea7','#0e7c86','#b03a2e','#31556e','#a8763e']
    S.minis=doorCols.map(c=>{const m=pintuMini(c); scene.add(m); return m})
    S.pintu=pintuBesar(); scene.add(S.pintu)
    S.pintu2=pintuBesar('#3d8bfd'); scene.add(S.pintu2)
    S.kunci=kunciBesar(); scene.add(S.kunci)
    S.cat=kalengCat(); scene.add(S.cat)
    S.teh=nampanTeh(); scene.add(S.teh)
    S.makanan=kotakMakanan(); scene.add(S.makanan)
    S.kue=kueBesar(); scene.add(S.kue)
    S.spark=sparkleBesar(); scene.add(S.spark)
    S.confetti=confetti(); scene.add(S.confetti)
    S.angkot=angkot(); scene.add(S.angkot)
    S.kucing=kucing(); scene.add(S.kucing)
    const tear=new T.Mesh(new T.SphereGeometry(0.42,12,10),new T.MeshBasicMaterial({color:'#7fc4ff',transparent:true,opacity:0.95}))
    tear.scale.y=1.6; tear.userData={carried:true}; scene.add(tear); S.airmata=tear
    const key=new THREE.DirectionalLight(0xfff0d0,0.95); key.position.set(-14,24,14); scene.add(key)
    const fill=new THREE.DirectionalLight(0xffd9a0,0.5); fill.position.set(14,10,14); scene.add(fill)
    const rim=new THREE.DirectionalLight(0x8fb8e8,0.5); rim.position.set(0,18,-16); scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xcfe4ff,0x6a7a5a,0.65))
    const mkSign=(txt,bg,fg,w=10.5)=>{const s=sign(txt,w,2.0,bg,fg,165); s.userData.carried=true; scene.add(s); return s}
    S.signTerakhir=mkSign('PINTU TERAKHIR','#b03a2e','#ffe9a8',11)
    S.signSemua=mkSign('SEMUA PINTU KOTA!','#31556e','#ffe9a8',12)
    S.signLabel=mkSign('BERLABEL NAMA WARGA','#2e7d4f','#ffffff',12.5)
    S.signTukang=mkSign('TUKANG KUNCI TUA','#8a5a2e','#ffe9a8',11.5)
    S.signEmas=mkSign('CAT EMAS!','#c9a24a','#5a4630',9.5)
    S.signKenapa=mkSign('KENAPA DIPINDAH?','#31556e','#ffe9a8',11.5)
    S.signMenunduk=mkSign('DIA MENUNDUK...','#7b5ea7','#ffffff',11)
    S.signTolong=mkSign('MINTA TOLONG','#2e7d4f','#ffe9a8',11)
    S.signMacet=mkSign('PINTU MACET, KUNCI HILANG','#b03a2e','#ffffff',13)
    S.signSibuk=mkSign('KOTA MAKIN SIBUK','#e8392c','#ffffff',11.5)
    S.signTakDatang=mkSign('TAK ADA YANG DATANG','#31556e','#bfe8ff',12.5)
    S.signSepi=mkSign('SEPI 10 TAHUN','#31556e','#ffffff',10.5)
    S.signMemindah=mkSign('MEMINDAH PINTU','#8a5a2e','#ffe9a8',11.5)
    S.signSaling=mkSign('SALING MENGETUK','#2e7d4f','#ffffff',11.5)
    S.signNggakMarah=mkSign('NGGAK MARAH','#2e7d4f','#ffffff',10.5)
    S.signTeh=mkSign('BAWA TEH HANGAT','#0e7c86','#ffffff',11.5)
    S.signMakanan=mkSign('MAKANAN + KUE','#ef5da8','#ffffff',11)
    S.signAntre=mkSign('ANTRE MENGETUK','#31556e','#ffe9a8',11.5)
    S.signBahagia=mkSign('MENANGIS BAHAGIA','#ef5da8','#ffffff',12)
    S.signBukaLagi=mkSign('BUKA LAGI!','#2e7d4f','#ffe9a8',9.5)
    S.signKembali=mkSign('PINTU KEMBALI!','#31556e','#ffe9a8',11)
    S.signKamar=mkSign('KAMAR GUE?!','#b03a2e','#ffe9a8',10)
    S.signKos=mkSign('UANG KOS!','#e8392c','#ffffff',9.5)
    S.props=[S.kota,S.interior,...S.minis,S.pintu,S.pintu2,S.kunci,S.cat,S.teh,S.makanan,S.kue,S.spark,
      S.confetti,S.angkot,S.kucing,S.airmata,
      S.signTerakhir,S.signSemua,S.signLabel,S.signTukang,S.signEmas,S.signKenapa,S.signMenunduk,S.signTolong,
      S.signMacet,S.signSibuk,S.signTakDatang,S.signSepi,S.signMemindah,S.signSaling,S.signNggakMarah,S.signTeh,
      S.signMakanan,S.signAntre,S.signBahagia,S.signBukaLagi,S.signKembali,S.signKamar,S.signKos]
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
    const knock=(c,ry,ph=0)=>{const a=Math.abs(Math.sin(t*7+ph))*38;c.pose({armL:[18,10],armR:[78+a,8],head:[-4+sway(1,2),ry,0],torso:[6,0,0]});breathe(c,ry)}
    const polish=(c,ry)=>{const a=Math.sin(t*6.5)*30,b=Math.cos(t*6.5)*16
      c.pose({armL:[52+b,20],armR:[84+a,14],head:[12+sway(1,2),ry,sway(2,3)],torso:[12,sway(3,4),0]});breathe(c,ry)}
    const carry=(c,ry)=>{const a=sway(ry,2);c.pose({armL:[66+a,24],armR:[66-a,24],head:[-4+sway(1,2),ry,sway(2,2)],torso:[3,0,0]});breathe(c,ry)}
    const acts=[['masuk','bengkel'],['pintu','dalamnya'],['miniatur','berlabel'],['memoles','gagang'],['berkilau','emas'],['tanya','dipindah'],['berhenti','menunduk'],['mengetuk','tolong'],['macet','hilang'],['sibuk','buru-buru'],['lagi','mengetuk'],['sepi','sepuluh'],['memindah','bertemu'],['terpaksa','mengetuk'],['marah','mengangguk'],['ajak','teh'],['makanan','kue'],['antre','mengetuk'],['membuka','menangis'],['buka','ramai'],['kembali','tempatnya'],['kamar','warung'],['menagih','kos']]
    const n=d.cut(acts[k][0],acts[k][1])
    d.actionAt(acts[k][0],'a1x',()=>{}); d.actionAt(acts[k][1],'a2x',()=>{})
    const K=S.kota.userData
    K.clouds.forEach((cl,i)=>{cl.position.x=-21+i*8.4+Math.sin(t*0.25+i*1.7)*1.3})
    K.tLights.green.material.color.set('#57d977')
    K.warungGlow.material.opacity=0.14+Math.sin(t*4)*0.04
    S.kucing.userData.tail.rotation.z=0.7+Math.sin(t*4.2)*0.22
    S.spark.userData.parts.forEach(s=>{const u=s.userData,rr=u.r*(0.82+0.18*Math.sin(t*3.4+u.ph))
      s.position.set(Math.cos(u.a)*rr,Math.sin(u.a)*rr,0); s.scale.setScalar(0.8+0.4*Math.sin(t*6+u.ph))})
    S.spark.userData.core.scale.setScalar(1+Math.sin(t*5)*0.22)
    S.confetti.userData.bits.forEach(b=>{const u=b.userData
      b.position.set(u.x+Math.sin(t*1.4+u.ph)*0.8,20-((u.ph+t*u.sp)%19),u.z)
      b.rotation.set(t*2.2+u.rot,t*1.7+u.rot,u.rot)})
    S.makanan.userData.steam.position.y=3.4+Math.sin(t*3)*0.25
    const wide=(side=1)=>cam([side*2.2-bp*0.6*side,7.4-bp*0.5,22-bp*1.6],[-0.8,5.8,-1.5],62)
    const mid=(side=1)=>cam([side*2.6-bp*0.8*side,6.6-bp*0.4,18-bp*1.4],[-0.6,5.6,-0.6],58)
    const sky=(side=1)=>cam([side*(3.5-bp*0.8),7.2,24-bp*1.6],[0,10.5,-2],66)
    const inCam=(side=1)=>cam([side*1.0-bp*0.5*side-0.8,7.6-bp*0.3,24.5-bp*1.3],[-0.9,7.0,-2],62)
    // barisan pintu miniatur tergantung di dinding belakang (2 baris x 6)
    const miniRows=(dy=0,spread=1)=>{S.minis.forEach((m,i)=>{
      const row=i<6?0:1, col=i%6
      put(m,(-13.75+col*5.5)*spread,18.4-row*7.0+dy+Math.sin(t*1.8+i*1.3)*0.22,-6.4,0,1.32)
      m.rotation.z=Math.sin(t*1.6+i*1.1)*0.045})}
    const interior=(s1)=>{put(S.interior,0,0,0); miniRows(); if(s1)put(s1,-1.2,13.7,-4.5,0,0.92)}

    if(k===0){put(S.interior,0,0,0); miniRows(); put(S.signTerakhir,-2.5,13.7,-4.5,0,0.92)
      put(S.pintu,3.4,0,0.6,0,1.0); S.pintu.userData.door.rotation.y=-0.5-bp*1.25
      show(S.mamad,-3.8,0,6.2,18,F(n,['oh','determined','shock']))
      S.mamad.pose({armL:[20+sway(1,3),12],armR:[86+bp*30,10],head:[-6,16,sway(2,2)],torso:[6,sway(3,3),0]}); breathe(S.mamad,2)
      show(S.pakkunci,9.6,0,3.4,-16,F(n,['oh','shock','oh'])); gest(S.pakkunci,-14)
      inCam(-1)
    }else if(k===1){interior(S.signSemua)
      show(S.mamad,-3.6,0,6.6,16,F(n,['oh','shock','oh'])); lookUp(S.mamad,14)
      show(S.pakkunci,2.2,0,4.6,14,F(n,['oh','smile','oh'])); gest(S.pakkunci,12)
      put(S.kucing,9.2,0,4.4,-12,0.95)
      inCam(1)
    }else if(k===2){interior(S.signLabel)
      show(S.mamad,-3.6,0,6.2,16,F(n,['oh','shock','oh'])); point(S.mamad,24)
      show(S.sinta,2.6,0,4.8,-14,F(n,['oh','smile','happy'])); lookUp(S.sinta,-12)
      put(S.kunci,7.4,4.6,1.6,0,1.0); S.kunci.rotation.z=0.35+Math.sin(t*2)*0.06
      inCam(-1)
    }else if(k===3){interior(S.signTukang); put(S.pintu,7.6,0,0.2,0,0.95); S.pintu.userData.door.rotation.y=-0.25
      put(S.cat,4.4,0,3.0,0,1.0)
      show(S.pakkunci,2.0,0,5.2,18,F(n,['determined','oh','determined'])); polish(S.pakkunci,16)
      show(S.mamad,-3.6,0,6.0,16,F(n,['oh','shock','oh'])); gest(S.mamad,14)
      inCam(1)
    }else if(k===4){interior(S.signEmas); put(S.pintu,5.4,0,0.8,0,1.05); S.pintu.userData.door.rotation.y=-0.18
      put(S.spark,7.6,5.2,2.6,0,0.95); put(S.cat,1.8,0,3.4,0,1.05)
      show(S.pakkunci,-1.6,0,5.6,16,F(n,['smile','happy','smile'])); polish(S.pakkunci,14)
      show(S.mamad,-5.6,0,6.2,14,F(n,['oh','shock','oh'])); lookUp(S.mamad,12)
      inCam(-1)
    }else if(k===5){interior(S.signKenapa)
      show(S.mamad,-3.6,0,6.0,16,F(n,['oh','determined','oh'])); point(S.mamad,24)
      show(S.pakkunci,2.0,0,4.8,12,F(n,['oh','shock','sad'])); shy(S.pakkunci,10)
      inCam(1)
    }else if(k===6){interior(S.signMenunduk)
      show(S.pakkunci,2.0,0,5.4,12,F(n,['oh','sad','sad'])); shy(S.pakkunci,10)
      show(S.mamad,-3.6,0,6.0,14,F(n,['oh','smile','oh'])); gest(S.mamad,12)
      inCam(-1)
    }else if(k===7){interior(S.signTolong); put(S.pintu,8.8,0,0.2,0,0.95); S.pintu.userData.door.rotation.y=-0.7-bp*0.5
      show(S.tini,-6.2,0,5.6,18,F(n,['oh','smile','happy'])); knock(S.tini,16,0)
      show(S.sinta,-1.4,0,6.4,14,F(n,['oh','smile','happy'])); knock(S.sinta,12,2.1)
      show(S.pakkunci,2.2,0,4.6,12,F(n,['smile','happy','laugh'])); gest(S.pakkunci,10)
      inCam(1)
    }else if(k===8){interior(S.signMacet); put(S.pintu2,-9.4,0,0.6,-8,0.92); S.pintu2.userData.door.rotation.y=-0.12
      put(S.kunci,7.8,4.4,1.8,0,0.95); S.kunci.rotation.z=-0.5+Math.sin(t*2.4)*0.08
      show(S.budi,-3.4,0,6.0,16,F(n,['oh','determined','oh'])); knock(S.budi,14,1.2)
      show(S.pakkunci,2.0,0,5.0,14,F(n,['smile','happy','smile'])); gest(S.pakkunci,12)
      show(S.ibu,6.6,0,6.2,-14,F(n,['oh','smile','happy'])); gest(S.ibu,-12)
      inCam(-1)
    }else if(k===9){put(S.kota,0,0,0); put(S.signSibuk,0,15.6,-4)
      put(S.angkot,-15+bp*30,0,0.8,0,0.82)
      S.angkot.userData.wheels.forEach(w=>{w.rotation.z=-t*6})
      show(S.budi,-6.4+bp*3.4,Math.abs(Math.sin(t*9))*0.3,5.4,20,F(n,['determined','oh','determined'])); gest(S.budi,18); S.budi.airborne=true; S.budi.touching=true
      show(S.sinta,5.8-bp*2.6,Math.abs(Math.sin(t*9+2))*0.3,4.8,-18,F(n,['oh','determined','oh'])); gest(S.sinta,-16); S.sinta.airborne=true; S.sinta.touching=true
      show(S.mamad,-0.4,0,7.0,10,F(n,['oh','shock','oh'])); shrug(S.mamad,8)
      wide(1)
    }else if(k===10){interior(S.signTakDatang); put(S.pintu,8.8,0,0.2,0,0.95); S.pintu.userData.door.rotation.y=-0.08
      show(S.pakkunci,2.0,0,5.4,12,F(n,['sad','oh','sad'])); sad(S.pakkunci,10)
      show(S.mamad,-3.6,0,6.2,14,F(n,['oh','sad','oh'])); gest(S.mamad,12)
      put(S.kucing,-9.8,0,4.6,10,0.95)
      inCam(-1)
    }else if(k===11){interior(S.signSepi)
      show(S.pakkunci,0.6,0,5.6,10,F(n,['sad','oh','sad'])); sad(S.pakkunci,8)
      show(S.mamad,-4.8,0,6.4,16,F(n,['oh','sad','oh'])); gest(S.mamad,14)
      put(S.kunci,6.2,3.4,2.2,0,0.9); S.kunci.rotation.z=0.3
      inCam(1)
    }else if(k===12){put(S.interior,0,0,0); miniRows(bp*2.2,1+bp*0.14); put(S.signMemindah,-1.2,13.7,-4.5,0,0.92)
      put(S.spark,0,19.5,-3.6,0,1.1)
      show(S.pakkunci,2.0,0,5.2,14,F(n,['determined','smile','happy'])); up(S.pakkunci,12)
      show(S.mamad,-3.6,0,6.2,16,F(n,['oh','shock','oh'])); lookUp(S.mamad,14)
      inCam(-1)
    }else if(k===13){put(S.kota,0,0,0); put(S.signSaling,0,15.6,-4)
      put(S.pintu,-6.2,0,0.4,10,0.9); S.pintu.userData.door.rotation.y=-0.4-bp*0.7
      put(S.pintu2,6.2,0,0.4,-10,0.9); S.pintu2.userData.door.rotation.y=-0.4-bp*0.7
      show(S.tini,-10.2,0,5.4,20,F(n,['oh','smile','happy'])); knock(S.tini,18,0)
      show(S.sinta,10.2,0,5.4,-20,F(n,['oh','smile','happy'])); knock(S.sinta,-18,2.4)
      show(S.mamad,0,0,7.2,8,F(n,['oh','smile','happy'])); gest(S.mamad,6)
      wide(-1)
    }else if(k===14){interior(S.signNggakMarah)
      show(S.mamad,-3.6,0,6.0,16,F(n,['oh','smile','happy']))
      S.mamad.pose({armL:[44+sway(1,3),20],armR:[44-sway(1,3),20],head:[10+Math.sin(t*3.4)*7,16,0],torso:[8,0,0]}); breathe(S.mamad,2)
      show(S.pakkunci,2.0,0,4.8,14,F(n,['oh','shock','smile'])); shy(S.pakkunci,12)
      inCam(1)
    }else if(k===15){put(S.kota,0,0,0); put(S.signTeh,0,15.6,-4)
      show(S.mamad,-4.6,0,6.4,16,F(n,['determined','oh','smile'])); point(S.mamad,24)
      show(S.sinta,1.2,0,5.6,-10,F(n,['oh','smile','happy'])); carry(S.sinta,-8)
      put(S.teh,1.2,2.95,6.9,0,0.68)
      show(S.budi,6.8,0,4.8,-16,F(n,['smile','happy','smile'])); gest(S.budi,-14)
      wide(1)
    }else if(k===16){put(S.kota,0,0,0); put(S.signMakanan,0,15.6,-4)
      show(S.tini,-5.0,0,5.8,16,F(n,['happy','smile','happy'])); carry(S.tini,14)
      put(S.makanan,-5.0,3.0,7.0,0,0.68)
      show(S.sinta,1.8,0,5.4,-12,F(n,['happy','laugh','happy'])); carry(S.sinta,-10)
      put(S.kue,1.8,2.95,6.8,0,0.6)
      show(S.mamad,7.4,0,6.4,-16,F(n,['oh','smile','happy'])); gest(S.mamad,-14)
      wide(-1)
    }else if(k===17){put(S.interior,0,0,0); miniRows(); put(S.signAntre,-1.2,13.7,-4.5,0,0.92)
      put(S.pintu,8.4,0,0.2,0,0.98); S.pintu.userData.door.rotation.y=-0.15-bp*0.35
      show(S.tini,3.8,0,6.0,16,F(n,['happy','smile','happy'])); knock(S.tini,14,0)
      show(S.sinta,-0.9,0,6.8,14,F(n,['oh','smile','happy'])); gest(S.sinta,12)
      show(S.budi,-5.6,0,6.0,16,F(n,['smile','happy','smile'])); gest(S.budi,14)
      show(S.mamad,-10.3,0,6.6,18,F(n,['oh','smile','happy'])); gest(S.mamad,16)
      inCam(1)
    }else if(k===18){put(S.interior,0,0,0); miniRows(); put(S.signBahagia,-1.2,13.7,-4.5,0,0.92)
      put(S.pintu,4.2,0,0.2,0,0.98); S.pintu.userData.door.rotation.y=-0.4-bp*1.35
      show(S.pakkunci,0.4,0,5.6,12,F(n,['laugh','happy','laugh'])); clap(S.pakkunci,10)
      put(S.airmata,1.8,6.4-bp*1.8,6.9,0,1.15)
      show(S.mamad,-4.8,0,6.4,16,F(n,['oh','smile','happy'])); gest(S.mamad,14)
      show(S.tini,6.2,0,5.2,-16,F(n,['laugh','happy','laugh'])); clap(S.tini,-14)
      inCam(-1)
    }else if(k===19){put(S.kota,0,0,0); put(S.signBukaLagi,0,15.8,-4); put(S.confetti,0,0,4.5)
      put(S.pintu,-0.6,0,-1.8,0,0.92); S.pintu.userData.door.rotation.y=-1.5
      put(S.kunci,6.8,11.2,0.4,0,1.0); S.kunci.rotation.z=Math.sin(t*2.2)*0.1
      show(S.pakkunci,-5.6,0,6.2,16,F(n,['happy','laugh','happy'])); up(S.pakkunci,14)
      show(S.mamad,4.8,0,6.4,-14,F(n,['happy','laugh','happy'])); clap(S.mamad,-12)
      show(S.sinta,-10.4,0,5.0,18,F(n,['happy','smile','happy'])); clap(S.sinta,16)
      show(S.budi,10.0,0,5.0,-18,F(n,['smile','happy','smile'])); gest(S.budi,-16)
      wide(1)
    }else if(k===20){put(S.kota,0,0,0); put(S.signKembali,0,15.6,-4)
      S.minis.forEach((m,i)=>{const row=i<6?0:1,col=i%6
        put(m,-15.5+col*6.2,16.8-row*5.6+Math.sin(t*2.2+i)*0.5+bp*1.6,-2.6-row*1.6,Math.sin(t*1.5+i)*14,0.85)})
      show(S.mamad,-4.6,0,7.0,16,F(n,['oh','smile','happy'])); lookUp(S.mamad,14)
      show(S.pakkunci,2.6,0,5.8,-12,F(n,['smile','happy','smile'])); up(S.pakkunci,-10)
      wide(-1)
    }else if(k===21){put(S.kota,0,0,0); put(S.signKamar,-2.2,14.8,-4.5,0,0.92)
      put(S.pintu,-8.2,0,1.6,6,0.95); S.pintu.userData.door.rotation.y=-0.6-bp*0.9
      show(S.mamad,-2.8,0,6.6,18,F(n,['oh','shock','scared'])); up(S.mamad,16)
      show(S.tini,2.6,0,5.2,-14,F(n,['oh','smirk','smile'])); point(S.tini,-22)
      put(S.kucing,9.4,0,4.6,-10,0.95)
      mid(1)
    }else{put(S.kota,0,0,0); put(S.signKos,1.7,13.6,-5,0,0.9); put(S.confetti,0,0,4.5)
      put(S.pintu,-10.4,0,1.4,6,0.95); S.pintu.userData.door.rotation.y=-1.35
      show(S.tini,1.9,0,5.6,-14,F(n,['smirk','smile','smirk'])); point(S.tini,-22)
      show(S.mamad,-3.4,0,6.4,16,F(n,['oh','smirk','happy'])); shrug(S.mamad,14)
      show(S.sinta,7.0,0,4.6,-16,F(n,['smile','laugh','happy'])); gest(S.sinta,-12)
      put(S.kucing,-8.6,0,5.2,8,0.95)
      mid(-1)
    }
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(((t+i*1.31)%3.7)<0.12)})
    S.mood('day',[0,0,-2])
    S.tone='warm'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'warm',amount:0.35}); captions(env)},
}
