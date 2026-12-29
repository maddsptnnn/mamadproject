// Episode 45 Yang Memutar Jam Kota Ternyata... Bagian 3 final — penjaga jam, hitung mundur, kembang api.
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
function gear(r=4,col='#c9a24a'){
  const g=new T.Group()
  const disc=new T.Mesh(new T.CylinderGeometry(r,r,0.7,28),mat(col,0.4)); disc.rotation.x=Math.PI/2; g.add(disc)
  const hole=new T.Mesh(new T.CylinderGeometry(r*0.62,r*0.62,0.85,24),mat('#7a5a28',0.5)); hole.rotation.x=Math.PI/2; g.add(hole)
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2; const tooth=box(g,r*0.34,r*0.42,0.7,col,Math.cos(a)*(r+r*0.16),Math.sin(a)*(r+r*0.16),0); tooth.rotation.z=a}
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2; const spoke=box(g,r*0.18,r*1.15,0.9,'#a87f34',Math.cos(a)*r*0.32,Math.sin(a)*r*0.32,0.1); spoke.rotation.z=a+Math.PI/2}
  const hub=new T.Mesh(new T.CylinderGeometry(r*0.24,r*0.24,1.1,16),mat('#5a4630',0.4)); hub.rotation.x=Math.PI/2; g.add(hub)
  g.userData={carried:true}; texturize(g); return g
}
function engkol(){
  const g=new T.Group()
  box(g,1.2,6.4,1.2,'#5a4630',0,3.2,-0.8)
  const wheel=new T.Group(); wheel.position.set(0,6.4,0.4); g.add(wheel)
  const rim=new T.Mesh(new T.TorusGeometry(3.1,0.42,12,36),mat('#b03a2e',0.45)); wheel.add(rim)
  for(let i=0;i<4;i++){const sp=box(wheel,0.42,6.0,0.42,'#8a2a20',0,0,0); sp.rotation.z=i*Math.PI/4}
  const hub=new T.Mesh(new T.CylinderGeometry(0.8,0.8,1.2,16),mat('#c9a24a',0.4)); hub.rotation.x=Math.PI/2; wheel.add(hub)
  const handle=new T.Mesh(new T.CylinderGeometry(0.34,0.34,2.2,12),mat('#f2c14e',0.4)); handle.rotation.x=Math.PI/2; handle.position.set(3.1,0,1.1); wheel.add(handle)
  const knob=new T.Mesh(new T.SphereGeometry(0.62,14,10),mat('#f2c14e',0.4)); knob.position.set(3.1,0,2.2); wheel.add(knob)
  g.userData={carried:true,wheel}; texturize(g); return g
}
function interiorMenara(){
  const g=new T.Group()
  box(g,52,0.4,30,'#8a6a42',0,-0.2,2)
  for(let i=-6;i<=6;i++) box(g,0.22,0.46,28,'#75562f',i*3.8,-0.16,2)
  box(g,52,30,1.2,'#c98a5a',0,15,-9)
  for(let r=0;r<11;r++) box(g,52,0.35,0.3,r%2?'#b5764a':'#d99a68',0,1.6+r*2.7,-8.3)
  for(let c=0;c<12;c++)for(let r=0;r<6;r++) box(g,0.3,2.2,0.28,'#a86a42',-23+c*4.2+(r%2)*2.1,2.8+r*4.6,-8.28)
  for(const wx of[-17,17]){
    box(g,7.4,11,0.5,'#7a5230',wx,15.5,-8.2)
    box(g,6.2,9.8,0.55,'#bfe8ff',wx,15.5,-8.1)
    box(g,0.45,9.8,0.6,'#7a5230',wx,15.5,-8.05); box(g,6.2,0.45,0.6,'#7a5230',wx,15.5,-8.05)
    const arch=new T.Mesh(new T.CylinderGeometry(3.7,3.7,0.5,20,1,false,0,Math.PI),mat('#7a5230')); arch.rotation.x=Math.PI/2; arch.rotation.z=0; arch.position.set(wx,21,-8.2); g.add(arch)}
  const moon=new T.Mesh(new T.SphereGeometry(1.5,16,12),new T.MeshBasicMaterial({color:'#fff3cf'})); moon.position.set(18.6,18.6,-7.9); g.add(moon)
  // jam besar di dinding tengah
  const face=new T.Mesh(new T.CylinderGeometry(5.4,5.4,0.6,36),mat('#ffffff')); face.rotation.x=Math.PI/2; face.position.set(0,19.5,-8.0); g.add(face)
  const ring=new T.Mesh(new T.TorusGeometry(5.45,0.5,12,44),mat('#c9a24a',0.4)); ring.position.set(0,19.5,-7.7); g.add(ring)
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2; box(g,0.4,0.95,0.3,'#22242c',Math.sin(a)*4.35,19.5+Math.cos(a)*4.35,-7.6)}
  const handH=new T.Group(); handH.position.set(0,19.5,-7.5); g.add(handH); box(handH,0.55,3.2,0.3,'#22242c',0,1.4,0)
  const handM=new T.Group(); handM.position.set(0,19.5,-7.4); g.add(handM); box(handM,0.42,4.6,0.3,'#e8392c',0,2.0,0)
  const bell=new T.Mesh(new T.SphereGeometry(1.7,18,14),mat('#c9a24a',0.35)); bell.scale.y=1.18; bell.position.set(0,27.6,-7.6); g.add(bell)
  // rak + perkakas + lampu gantung
  box(g,11,0.5,2.6,'#7a5230',-17,7.6,-7.2); box(g,11,0.5,2.6,'#7a5230',-17,11.2,-7.2)
  for(let i=0;i<5;i++){const jar=new T.Mesh(new T.CylinderGeometry(0.75,0.75,1.7,12),mat(['#e8392c','#3d8bfd','#57d977','#f2c14e','#ef5da8'][i])); jar.position.set(-20.6+i*1.9,8.7,-7.2); g.add(jar)}
  for(let i=0;i<4;i++) box(g,1.3,2.3,1.7,['#31556e','#b03a2e','#2e7d4f','#7b5ea7'][i],-20+i*2.1,12.6,-7.2)
  const lamps=[]
  for(const lx of[-11,11]){box(g,0.18,6.5,0.18,'#5a4630',lx,26.5,-4)
    const lamp=new T.Mesh(new T.SphereGeometry(1.05,16,12),new T.MeshBasicMaterial({color:'#ffe9a8'})); lamp.position.set(lx,22.9,-4); g.add(lamp); lamps.push(lamp)
    const glow=new T.Mesh(new T.SphereGeometry(3.6,18,12),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.16})); glow.position.copy(lamp.position); g.add(glow)}
  box(g,9,0.6,3.4,'#a8763e',15.5,3.6,-6.4)
  for(const dx of[-3.9,3.9])for(const dz of[-1.3,1.3]) box(g,0.55,3.6,0.55,'#7a5230',15.5+dx,1.8,-6.4+dz)
  const teapot=new T.Mesh(new T.SphereGeometry(1.15,16,12),mat('#0e7c86',0.4)); teapot.scale.y=0.85; teapot.position.set(13.4,4.9,-6.4); g.add(teapot)
  box(g,1.1,1.5,1.1,'#e8392c',17.6,4.65,-6.4)
  g.userData={carried:true,handH,handM,lamps,moon}
  texturize(g); return g
}
function pintuKecil(){
  const g=new T.Group()
  box(g,6.4,9.6,0.9,'#7a5230',0,4.8,-0.6)
  const door=new T.Group(); door.position.set(-2.4,0,0); g.add(door)
  box(door,4.8,8.6,0.55,'#a8763e',2.4,4.3,0)
  for(let i=0;i<3;i++) box(door,4.9,0.5,0.62,'#8a5f33',2.4,1.8+i*2.7,0.05)
  const knob=new T.Mesh(new T.SphereGeometry(0.5,14,10),mat('#c9a24a',0.35)); knob.position.set(4.1,4.3,0.7); door.add(knob)
  const glow=box(g,4.6,8.4,0.3,'#ffe9a8',0,4.3,-0.15); glow.material=new T.MeshBasicMaterial({color:'#ffe9a8'})
  g.userData={carried:true,door}; texturize(g); return g
}
function kursiTidur(){
  const g=new T.Group()
  box(g,5.6,1.1,4.6,'#7b5ea7',0,2.2,0)
  const back=box(g,5.6,6.4,1.1,'#6a4f96',0,5.4,-2.0); back.rotation.x=-0.16
  for(const dx of[-2.9,2.9]) box(g,1.1,2.6,4.6,'#6a4f96',dx,3.6,0)
  box(g,3.6,1.0,2.2,'#ffffff',0,3.1,-1.2)
  for(const dx of[-2.3,2.3])for(const dz of[-1.8,1.8]) box(g,0.5,1.8,0.5,'#5a4630',dx,0.9,dz)
  g.userData={carried:true}; texturize(g); return g
}
function tabungKembang(col='#e8392c'){
  const g=new T.Group()
  const tube=new T.Mesh(new T.CylinderGeometry(1.05,1.25,4.6,16),mat(col,0.5)); tube.position.y=2.3; g.add(tube)
  for(let i=0;i<3;i++){const band=new T.Mesh(new T.TorusGeometry(1.12,0.18,8,20),mat('#f2c14e',0.4)); band.rotation.x=Math.PI/2; band.position.y=1.2+i*1.5; g.add(band)}
  const fuse=new T.Mesh(new T.CylinderGeometry(0.09,0.09,1.6,6),mat('#5a4630')); fuse.position.set(0.5,5.2,0); fuse.rotation.z=-0.5; g.add(fuse)
  const spark=new T.Mesh(new T.SphereGeometry(0.42,12,10),new T.MeshBasicMaterial({color:'#ffd94a'})); spark.position.set(0.9,5.9,0); g.add(spark)
  box(g,3.0,0.5,3.0,'#7a5230',0,0.25,0)
  g.userData={carried:true,spark}; texturize(g); return g
}
function ledakan(colA='#ffd94a',colB='#ef5da8'){
  const g=new T.Group(); const parts=[]
  for(let i=0;i<26;i++){
    const a=i/26*Math.PI*2, r=4.6+((i*37)%30)/10
    const s=new T.Mesh(new T.SphereGeometry(0.42,10,8),new T.MeshBasicMaterial({color:i%2?colA:colB}))
    s.userData={a,r,ph:i*0.6}; g.add(s); parts.push(s)
    const trail=box(g,0.2,r*0.72,0.2,i%2?colA:colB,Math.cos(a)*r*0.5,Math.sin(a)*r*0.5,-0.2)
    trail.rotation.z=a-Math.PI/2; trail.material=new T.MeshBasicMaterial({color:i%2?colA:colB,transparent:true,opacity:0.55})}
  const core=new T.Mesh(new T.SphereGeometry(1.15,16,12),new T.MeshBasicMaterial({color:'#ffffff'})); g.add(core)
  const glow=new T.Mesh(new T.SphereGeometry(6.4,20,14),new T.MeshBasicMaterial({color:colA,transparent:true,opacity:0.14})); g.add(glow)
  g.userData={carried:true,parts,core}; return g
}
function kalenderBesar(){
  const g=new T.Group()
  box(g,10.5,13,0.7,'#ffffff',0,6.5,0)
  box(g,10.5,3.2,0.8,'#e8392c',0,11.4,0.05)
  for(let r=0;r<4;r++)for(let c=0;c<5;c++) box(g,1.35,1.35,0.25,(r*5+c)===17?'#ffd94a':'#dff2ff',-3.6+c*1.8,7.6-r*1.9,0.45)
  for(const dx of[-4,-2,0,2,4]){const ring=new T.Mesh(new T.TorusGeometry(0.5,0.14,8,16),mat('#9aa0aa',0.4)); ring.position.set(dx,13.2,0); g.add(ring)}
  box(g,11.4,0.8,2.4,'#7a5230',0,0.4,0)
  g.userData={carried:true}; texturize(g); return g
}
function topiPesta(){
  const g=new T.Group()
  const cone=new T.Mesh(new T.ConeGeometry(1.55,3.6,18),mat('#ef5da8',0.5)); cone.position.y=1.8; g.add(cone)
  for(let i=0;i<3;i++){const band=new T.Mesh(new T.TorusGeometry(1.35-i*0.38,0.17,8,20),mat(['#ffd94a','#3d8bfd','#57d977'][i],0.45)); band.rotation.x=Math.PI/2; band.position.y=0.75+i*0.95; g.add(band)}
  const pom=new T.Mesh(new T.SphereGeometry(0.62,14,10),mat('#ffd94a',0.5)); pom.position.y=3.85; g.add(pom)
  g.userData={carried:true}; texturize(g); return g
}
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
export default {
  async create({THREE,scene,render}){
    setThree(THREE); await loadFonts()
    await loadModels(['rumah_kampung','house_suburban','pagar_kebun','mailbox','flower_planter'])
    const w=world({kind:'suburb',theme:'day',seed:4545,clearStage:{x:0,z:0,rx:38,rz:30}})
    scene.add(w.root); w.root.visible=false; scene.fog=w.fog
    const S={mood:w.mood,mouth:await loadMouth(),world:w}
    const L=life(w,{people:0,cars:0,seed:454,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
    const C=(o)=>{const c=Classic(o); scene.add(c.root); return c}
    S.mamad=C({name:'mamad',skin:'#c98d5f',top:{kind:'hoodie',color:'#f06423'},pants:{kind:'jeans',color:'#2b3a55',shoes:'#f2f2f2',sole:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:0.95,seed:11})
    S.penjaga=C({name:'penjaga-jam',skin:'#d3ab88',body:'elder',top:{kind:'pedagang',color:'#31556e'},pants:{kind:'jeans',color:'#4a3a2e',shoes:'#3a2c20',sole:'#ffffff'},hair:{style:'short',color:'#e8e8e8'},scale:0.94,seed:95})
    S.penjaga.wear('beard','#f2f2f2')
    S.tini=C({name:'bu-tini',skin:'#d3ab88',top:{kind:'pedagang',color:'#3e9e4f'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'bob',color:'#2a1c14'},scale:0.92,seed:61})
    S.sinta=C({name:'sinta',skin:'#d3ab88',top:{kind:'tee',color:'#ef5da8'},pants:{kind:'skirt',color:'#7b2d8b',shoes:'#ffffff',sole:'#e8392c'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.95,seed:23})
    S.ibu=C({name:'ibu',skin:'#d3ab88',top:{kind:'pedagang',color:'#31556e'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'none'},scale:0.92,seed:91})
    S.ibu.wear('hijab','#7b8ba0')
    S.budi=C({name:'budi',skin:'#c98d5f',top:{kind:'tee',color:'#3d8bfd'},pants:{kind:'jeans',color:'#3a3f4a',shoes:'#ffffff'},hair:{style:'messy',color:'#1d1a1c'},scale:0.94,seed:37})
    S.satpam=C({name:'pak-satpam',skin:'#b98b68',top:{kind:'ojek',color:'#1f3a5f'},pants:{kind:'jeans',color:'#22242c',shoes:'#14161c',sole:'#ffffff'},hair:{style:'none'},scale:1.0,seed:47})
    S.satpam.wear('cap','#1f3a5f')
    S.all=[S.mamad,S.penjaga,S.tini,S.sinta,S.ibu,S.budi,S.satpam,...L.people]
    S.kota=kotaSet(); scene.add(S.kota)
    S.interior=interiorMenara(); scene.add(S.interior)
    S.gear1=gear(4.6,'#c9a24a'); scene.add(S.gear1)
    S.gear2=gear(3.4,'#b08a3e'); scene.add(S.gear2)
    S.gear3=gear(2.7,'#d9b45e'); scene.add(S.gear3)
    S.engkol=engkol(); scene.add(S.engkol)
    S.pintu=pintuKecil(); scene.add(S.pintu)
    S.kursi=kursiTidur(); scene.add(S.kursi)
    S.tabung1=tabungKembang('#e8392c'); scene.add(S.tabung1)
    S.tabung2=tabungKembang('#3d8bfd'); scene.add(S.tabung2)
    S.tabung3=tabungKembang('#2e7d4f'); scene.add(S.tabung3)
    S.ledak1=ledakan('#ffd94a','#ef5da8'); scene.add(S.ledak1)
    S.ledak2=ledakan('#57d977','#3d8bfd'); scene.add(S.ledak2)
    S.kalender=kalenderBesar(); scene.add(S.kalender)
    S.topi=topiPesta(); scene.add(S.topi)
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
    S.signJangan=mkSign('JANGAN DIPUTAR','#b03a2e','#ffe9a8',11)
    S.signGigi=mkSign('RODA GIGI RAKSASA','#7a5230','#ffe9a8',12)
    S.signPenjaga=mkSign('PENJAGA JAM','#31556e','#ffffff',11)
    S.signEngkol=mkSign('ENGKOL BESAR','#b03a2e','#ffffff',10.5)
    S.signMundur=mkSign('JAM MUNDUR!','#b03a2e','#ffe9a8',10.5)
    S.signKepagian=mkSign('KENAPA KEPAGIAN?','#31556e','#ffe9a8',11.5)
    S.signMalu=mkSign('DIA MALU...','#7b5ea7','#ffffff',9.5)
    S.signKetiduran=mkSign('SELALU KETIDURAN','#31556e','#bfe8ff',11.5)
    S.signNgorok=mkSign('Zzz... NGOROK','#31556e','#ffffff',10)
    S.signTakPernah=mkSign('TAK PERNAH IKUT','#7b5ea7','#ffe9a8',11.5)
    S.signLebihAwal=mkSign('LEBIH AWAL!','#e8392c','#ffffff',10)
    S.signBersama=mkSign('BERSAMA KOTA','#2e7d4f','#ffe9a8',11)
    S.signNggakMarah=mkSign('NGGAK MARAH','#2e7d4f','#ffffff',10.5)
    S.signPlaza=mkSign('KE PLAZA!','#31556e','#ffe9a8',9.5)
    S.signKembang=mkSign('KEMBANG API','#e8392c','#ffe9a8',11)
    S.signMelingkar=mkSign('SEMUA MELINGKAR','#2e7d4f','#ffffff',11.5)
    S.signHitung=mkSign('3... 2... 1...','#b03a2e','#ffe9a8',10.5)
    S.signMeledak=mkSign('MELEDAK!','#e8392c','#ffffff',9.5)
    S.signBahagia=mkSign('MENANGIS BAHAGIA','#ef5da8','#ffffff',12)
    S.signPelan=mkSign('PELAN-PELAN...','#31556e','#ffffff',10)
    S.signKalender=mkSign('31 DESEMBER','#e8392c','#ffffff',11)
    S.signMalamNanti=mkSign('MALAM NANTI','#31556e','#ffe9a8',10.5)
    S.signBaju=mkSign('BAJU TAHUN BARU','#ef5da8','#ffe9a8',11.5)
    S.props=[S.kota,S.interior,S.gear1,S.gear2,S.gear3,S.engkol,S.pintu,S.kursi,S.tabung1,S.tabung2,S.tabung3,
      S.ledak1,S.ledak2,S.kalender,S.topi,S.confetti,S.angkot,S.kucing,S.airmata,
      S.signJangan,S.signGigi,S.signPenjaga,S.signEngkol,S.signMundur,S.signKepagian,S.signMalu,S.signKetiduran,
      S.signNgorok,S.signTakPernah,S.signLebihAwal,S.signBersama,S.signNggakMarah,S.signPlaza,S.signKembang,
      S.signMelingkar,S.signHitung,S.signMeledak,S.signBahagia,S.signPelan,S.signKalender,S.signMalamNanti,S.signBaju]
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
    const crankPose=(c,ry,sp=3.2)=>{const a=Math.sin(t*sp)*34,b=Math.cos(t*sp)*20
      c.pose({armL:[84+a,24],armR:[84-a,24],head:[6+sway(1,2),ry,sway(2,3)],torso:[10+b*0.25,sway(3,4),0]});breathe(c,ry)}
    const acts=[['buka','pintu'],['menara','gigi'],['tengahnya','penjaga'],['memutar','engkol'],['engkol','mundur'],['tanya','kepagian'],['berhenti','malu'],['tahun','ketiduran'],['tengah','ngorok'],['pernah','mundur'],['memutar','awal'],['merayakan','kota'],['marah','mengangguk'],['ajak','plaza'],['Warga','kembang'],['Tini','melingkar'],['hitung','khusus'],['satu','meledak'],['menangis','tertawa'],['memutar','kembali'],['Kalender','tiga'],['menunggu','nanti'],['kepagian','baju']]
    const n=d.cut(acts[k][0],acts[k][1])
    d.actionAt(acts[k][0],'a1x',()=>{}); d.actionAt(acts[k][1],'a2x',()=>{})
    const K=S.kota.userData
    K.clouds.forEach((cl,i)=>{cl.position.x=-21+i*8.4+Math.sin(t*0.25+i*1.7)*1.3})
    K.tLights.green.material.color.set('#57d977')
    K.warungGlow.material.opacity=0.14+Math.sin(t*4)*0.04
    S.kucing.userData.tail.rotation.z=0.7+Math.sin(t*4.2)*0.22
    const crankSpeed=(k===10)?2.6:(k===19)?-0.9:(k===3||k===4)?-1.7:0.55
    S.engkol.userData.wheel.rotation.z=t*crankSpeed
    S.gear1.rotation.z=t*crankSpeed*0.55; S.gear2.rotation.z=-t*crankSpeed*0.8+0.4; S.gear3.rotation.z=t*crankSpeed*1.1+0.9
    const I=S.interior.userData
    const clockDir=(k===19||k===20)?1:-1
    I.handM.rotation.z=clockDir*t*0.85; I.handH.rotation.z=clockDir*t*0.14-2.2
    K.handM.rotation.z=clockDir*t*0.85; K.handH.rotation.z=clockDir*t*0.14-2.2
    for(const tb of [S.tabung1,S.tabung2,S.tabung3]) tb.userData.spark.scale.setScalar(0.8+Math.sin(t*11)*0.45)
    for(const led of [S.ledak1,S.ledak2]){
      led.userData.parts.forEach(s=>{const u=s.userData,rr=u.r*(0.82+0.18*Math.sin(t*3.2+u.ph))
        s.position.set(Math.cos(u.a)*rr,Math.sin(u.a)*rr,0); s.scale.setScalar(0.8+0.4*Math.sin(t*6+u.ph))})
      led.userData.core.scale.setScalar(1+Math.sin(t*5)*0.22)}
    S.confetti.userData.bits.forEach(b=>{const u=b.userData
      b.position.set(u.x+Math.sin(t*1.4+u.ph)*0.8,20-((u.ph+t*u.sp)%19),u.z)
      b.rotation.set(t*2.2+u.rot,t*1.7+u.rot,u.rot)})
    const wide=(side=1)=>cam([side*2.2-bp*0.6*side,7.4-bp*0.5,22-bp*1.6],[-0.8,5.8,-1.5],62)
    const mid=(side=1)=>cam([side*2.6-bp*0.8*side,6.6-bp*0.4,18-bp*1.4],[-0.6,5.6,-0.6],58)
    const sky=(side=1)=>cam([side*(3.5-bp*0.8),7.2,24-bp*1.6],[0,10.5,-2],66)
    const inCam=(side=1)=>cam([side*1.2-bp*0.5*side-1.2,7.0-bp*0.3,21-bp*1.3],[-1.6,6.6,-2],60)
    const interior=(s1,s2,s3)=>{put(S.interior,0,0,0)
      put(S.gear1,-8.6,12.6,-5.6,0,1.0); put(S.gear2,8.8,13.8,-5.6,0,1.0); put(S.gear3,13.6,8.4,-5.4,0,1.0)
      if(s1)put(s1,-1.2,13.7,-4.5,0,0.92); if(s2)put(s2,4.5,13.7,-4.5,0,0.92); if(s3)put(s3,0,14.0,-4.5,0,0.95)}

    if(k===0){put(S.kota,0,0,0); put(S.signJangan,-2.5,15.2,-5,0,0.92); put(S.pintu,2.2,0,-1.2,0,1.05)
      S.pintu.userData.door.rotation.y=-bp*1.85
      show(S.mamad,-3.8,0,5.6,18,F(n,['oh','determined','shock']))
      S.mamad.pose({armL:[20+sway(1,3),12],armR:[86+bp*30,10],head:[-6,16,sway(2,2)],torso:[6,sway(3,3),0]}); breathe(S.mamad,2)
      show(S.sinta,7.6,0,3.6,-16,F(n,['oh','shock','oh'])); point(S.sinta,-22)
      put(S.kucing,-9.4,0,3.8,8,0.95)
      wide(-1)
    }else if(k===1){interior(S.signGigi); put(S.engkol,4.6,0,1.6,0,1.0)
      show(S.mamad,-4.2,0,6.6,16,F(n,['oh','shock','oh'])); lookUp(S.mamad,14)
      show(S.penjaga,1.6,0,4.2,14,F(n,['oh','smile','oh'])); gest(S.penjaga,12)
      inCam(-1)
    }else if(k===2){interior(S.signPenjaga); put(S.engkol,5.2,0,1.2,0,1.0)
      show(S.penjaga,0.4,0,5.0,12,F(n,['oh','smile','happy'])); gest(S.penjaga,10)
      show(S.mamad,-4.2,0,5.8,16,F(n,['oh','shock','oh'])); point(S.mamad,22)
      inCam(1)
    }else if(k===3){interior(S.signEngkol); put(S.engkol,3.4,0,2.2,0,1.12)
      show(S.penjaga,-1.4,0,4.8,18,F(n,['determined','oh','determined'])); crankPose(S.penjaga,16)
      show(S.mamad,-4.2,0,5.8,16,F(n,['oh','shock','oh'])); lookUp(S.mamad,14)
      inCam(-1)
    }else if(k===4){interior(S.signMundur); put(S.engkol,5.6,0,1.4,0,1.0)
      show(S.penjaga,0.8,0,4.6,16,F(n,['determined','oh','smile'])); crankPose(S.penjaga,14)
      show(S.mamad,-4.2,0,5.8,14,F(n,['oh','shock','scared'])); up(S.mamad,12)
      inCam(1)
    }else if(k===5){interior(S.signKepagian); put(S.engkol,6.2,0,1.2,0,0.95)
      show(S.mamad,-4.4,0,5.8,16,F(n,['oh','determined','oh'])); point(S.mamad,24)
      show(S.penjaga,1.6,0,4.4,12,F(n,['oh','shock','sad'])); shy(S.penjaga,10)
      inCam(1)
    }else if(k===6){interior(S.signMalu); put(S.engkol,6.4,0,1.2,0,0.95)
      show(S.penjaga,-0.6,0,5.0,12,F(n,['oh','sad','sad'])); shy(S.penjaga,10)
      show(S.mamad,-4.2,0,5.8,14,F(n,['oh','smile','oh'])); gest(S.mamad,12)
      inCam(-1)
    }else if(k===7){interior(S.signKetiduran); put(S.kursi,1.8,0,2.6,0,1.05)
      show(S.penjaga,1.8,1.9,3.6,10,F(n,['oh','sad','oh']))
      S.penjaga.airborne=true; S.penjaga.touching=true
      S.penjaga.pose({armL:[24+sway(1,2),18],armR:[24-sway(1,2),18],head:[22+Math.sin(t*1.6)*4,8,14],torso:[14,0,6]}); breathe(S.penjaga,3)
      show(S.mamad,-4.2,0,5.8,14,F(n,['oh','smile','oh'])); gest(S.mamad,12)
      inCam(1)
    }else if(k===8){interior(S.signNgorok); put(S.kursi,0.6,0,2.6,0,1.1)
      show(S.penjaga,0.6,1.9,3.6,8,F(n,['sad','oh','sad']))
      S.penjaga.airborne=true; S.penjaga.touching=true
      S.penjaga.pose({armL:[20,20],armR:[20,20],head:[26+Math.sin(t*1.4)*5,6,16],torso:[16,0,7]}); breathe(S.penjaga,3)
      show(S.mamad,-4.2,0,5.8,14,F(n,['oh','smirk','smile'])); shrug(S.mamad,12)
      put(S.kucing,7.4,0,4.2,-12,0.95)
      inCam(-1)
    }else if(k===9){interior(S.signTakPernah); put(S.ledak2,15.5,17.5,-6.5,0,0.62)
      show(S.penjaga,-0.8,0,5.0,12,F(n,['sad','oh','sad'])); sad(S.penjaga,10)
      show(S.mamad,-4.2,0,5.8,14,F(n,['oh','sad','oh'])); gest(S.mamad,12)
      inCam(1)
    }else if(k===10){interior(S.signLebihAwal); put(S.engkol,3.6,0,2.2,0,1.12)
      show(S.penjaga,-1.2,0,4.8,18,F(n,['determined','smile','happy'])); crankPose(S.penjaga,16,4.4)
      show(S.mamad,-4.2,0,5.8,16,F(n,['oh','shock','oh'])); up(S.mamad,14)
      inCam(-1)
    }else if(k===11){interior(S.signBersama); put(S.confetti,0,0,4.5)
      show(S.penjaga,-0.8,0,5.0,12,F(n,['smile','happy','laugh'])); up(S.penjaga,10)
      show(S.mamad,-4.2,0,5.8,14,F(n,['oh','smile','happy'])); gest(S.mamad,12)
      show(S.sinta,4.8,0,4.4,-14,F(n,['happy','smile','happy'])); clap(S.sinta,-12)
      inCam(1)
    }else if(k===12){interior(S.signNggakMarah); put(S.engkol,6.4,0,1.2,0,0.95)
      show(S.mamad,-4.2,0,5.8,16,F(n,['oh','smile','happy']))
      S.mamad.pose({armL:[44+sway(1,3),20],armR:[44-sway(1,3),20],head:[10+Math.sin(t*3.4)*7,16,0],torso:[8,0,0]}); breathe(S.mamad,2)
      show(S.penjaga,1.8,0,4.4,14,F(n,['oh','shock','smile'])); shy(S.penjaga,12)
      inCam(-1)
    }else if(k===13){put(S.kota,0,0,0); put(S.signPlaza,-2.5,15.2,-5,0,0.92)
      show(S.mamad,-4.2+bp*2.2,Math.abs(Math.sin(t*6.5))*0.22,6.4,18,F(n,['determined','oh','smile'])); gest(S.mamad,16); S.mamad.airborne=true; S.mamad.touching=true
      show(S.penjaga,1.8+bp*2.0,Math.abs(Math.sin(t*6.5+2))*0.22,5.2,16,F(n,['oh','smile','happy'])); gest(S.penjaga,14); S.penjaga.airborne=true; S.penjaga.touching=true
      show(S.tini,7.8,0,3.6,-16,F(n,['happy','smile','happy'])); wave(S.tini,-14)
      inCam(-1)
    }else if(k===14){put(S.kota,0,0,0); put(S.signKembang,0,15.6,-4)
      put(S.tabung1,-9.6,0,7.8,0,0.92); put(S.tabung2,9.6,0,7.8,0,0.92); put(S.tabung3,4.2,0,9.6,0,0.78)
      show(S.budi,-6.4,0,4.8,16,F(n,['oh','smile','happy'])); gest(S.budi,14)
      show(S.satpam,6.4,0,4.4,-14,F(n,['oh','smile','happy'])); point(S.satpam,-20)
      show(S.mamad,-0.2,0,6.2,10,F(n,['oh','smile','happy'])); gest(S.mamad,8)
      wide(1)
    }else if(k===15){put(S.kota,0,0,0); put(S.signMelingkar,0,15.6,-4)
      show(S.penjaga,0,0,5.4,8,F(n,['oh','smile','happy'])); shy(S.penjaga,6)
      show(S.tini,-6.4,0,4.6,18,F(n,['happy','smile','happy'])); clap(S.tini,16)
      show(S.sinta,6.4,0,4.6,-18,F(n,['happy','laugh','happy'])); clap(S.sinta,-16)
      show(S.mamad,-11.2,0,5.8,20,F(n,['oh','smile','happy'])); gest(S.mamad,18)
      show(S.budi,11.2,0,5.8,-20,F(n,['smile','happy','smile'])); gest(S.budi,-18)
      sky(-1)
    }else if(k===16){put(S.kota,0,0,0); put(S.signHitung,0,16.2,-4)
      put(S.tabung1,-6.8,0,8.0,0,1.05); put(S.tabung2,6.8,0,8.0,0,1.05)
      show(S.penjaga,0,0,5.4,8,F(n,['oh','shock','happy'])); lookUp(S.penjaga,6)
      show(S.mamad,-6.2,0,5.6,18,F(n,['determined','oh','happy'])); point(S.mamad,24)
      show(S.sinta,6.2,0,5.6,-18,F(n,['determined','oh','happy'])); point(S.sinta,-24)
      show(S.tini,-11.4,0,4.4,20,F(n,['oh','smile','happy'])); up(S.tini,18)
      sky(1)
    }else if(k===17){put(S.kota,0,0,0); put(S.signMeledak,-4.5,14.6,-4,0,0.9)
      put(S.ledak1,-6.5,20.5,-5,0,1.25); put(S.ledak2,7.5,23,-6,0,1.05); put(S.confetti,0,0,4.5)
      put(S.tabung2,10.6,0,8.4,0,0.95)
      show(S.penjaga,0,0,5.6,8,F(n,['shock','happy','laugh'])); up(S.penjaga,6)
      show(S.mamad,-6.4,0,5.8,16,F(n,['oh','happy','laugh'])); up(S.mamad,14)
      show(S.sinta,6.4,0,5.8,-16,F(n,['happy','laugh','happy'])); up(S.sinta,-14)
      sky(-1)
    }else if(k===18){put(S.kota,0,0,0); put(S.signBahagia,0,15.8,-4); put(S.confetti,0,0,4.5)
      put(S.ledak1,9.5,21.5,-6,0,0.85)
      show(S.penjaga,-0.6,0,5.6,10,F(n,['laugh','happy','laugh'])); clap(S.penjaga,8)
      put(S.airmata,0.9,6.6-bp*1.8,7.0,0,1.15)
      show(S.mamad,-4.8,0,6.2,16,F(n,['oh','smile','happy'])); gest(S.mamad,14)
      show(S.tini,5.8,0,4.6,-16,F(n,['laugh','happy','laugh'])); clap(S.tini,-14)
      wide(1)
    }else if(k===19){interior(S.signPelan); put(S.engkol,3.6,0,2.2,0,1.12)
      show(S.penjaga,-1.2,0,4.8,18,F(n,['smile','happy','smile'])); crankPose(S.penjaga,16,1.5)
      show(S.mamad,-6.6,0,5.8,14,F(n,['oh','smile','happy'])); gest(S.mamad,12)
      wide(-1)
    }else if(k===20){put(S.kota,0,0,0); put(S.signKalender,0.5,15.4,-4,0,0.95); put(S.kalender,6.8,0,2.2,0,0.88)
      show(S.mamad,-4.2,0,6.8,16,F(n,['oh','smile','happy'])); point(S.mamad,24)
      show(S.penjaga,0.2,0,4.6,14,F(n,['oh','smile','happy'])); gest(S.penjaga,12)
      inCam(1)
    }else if(k===21){put(S.kota,0,0,0); put(S.signMalamNanti,0,15.6,-4)
      put(S.tabung1,-8.4,0,7.8,0,1.0); put(S.tabung3,8.4,0,7.8,0,1.0)
      show(S.mamad,-4.8,0,6.8,14,F(n,['oh','smile','oh'])); gest(S.mamad,12)
      show(S.penjaga,0.8,0,5.0,12,F(n,['smile','happy','smile'])); gest(S.penjaga,10)
      show(S.sinta,6.8,0,4.2,-14,F(n,['oh','smile','happy'])); wave(S.sinta,-12)
      put(S.kucing,-9.6,0,4.0,8,0.95)
      wide(-1)
    }else{put(S.kota,0,0,0); put(S.signBaju,1.7,13.4,-5,0,0.9); put(S.confetti,0,0,4.5)
      show(S.mamad,-1.8,0,5.6,14,F(n,['oh','smirk','happy']))
      S.mamad.pose({armL:[58+sway(1,4),34],armR:[58-sway(1,4),34],head:[-8,12,sway(2,3)],torso:[4,0,0]}); breathe(S.mamad,2)
      put(S.topi,-1.8,5.72,5.6,0,0.75); S.topi.rotation.z=0.14
      show(S.sinta,4.6,0,4.2,-16,F(n,['smile','laugh','happy'])); gest(S.sinta,-12)
      show(S.penjaga,9.2,0,3.6,-18,F(n,['happy','laugh','happy'])); clap(S.penjaga,-16)
      mid(-1)
    }
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(((t+i*1.31)%3.7)<0.12)})
    S.mood('day',[0,0,-2])
    S.tone='warm'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'warm',amount:0.35}); captions(env)},
}
