// Episode 51 Yang Menukar Kerjaan Ternyata... Bagian 3 final — panitia ngantuk, kucing walikota, dasi walikota.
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
// ---------- INTERIOR BALAI KOTA ----------
function interiorBalai(){
  const g=new T.Group()
  box(g,52,0.4,30,'#b8a888',0,-0.2,2)
  for(let i=-6;i<=6;i++) box(g,0.22,0.46,28,'#a8946e',i*3.8,-0.16,2)
  box(g,20,0.5,10,'#b03a2e',0,0.05,3.5)
  box(g,52,30,1.2,'#f0e0c0',0,15,-9)
  for(let r=0;r<6;r++) box(g,52,0.4,0.3,'#e0c898',0,2.2+r*4.6,-8.3)
  for(const wx of[-16,16]){
    box(g,7.0,11,0.5,'#7a5230',wx,17,-8.2)
    box(g,5.8,9.8,0.55,'#bfe8ff',wx,17,-8.1)
    box(g,0.45,9.8,0.6,'#7a5230',wx,17,-8.05); box(g,5.8,0.45,0.6,'#7a5230',wx,17,-8.05)
    box(g,7.6,0.6,1.4,'#7a5230',wx,11.2,-7.9)
    for(let i=0;i<3;i++){const pot=new T.Mesh(new T.CylinderGeometry(0.55,0.42,0.9,10),mat('#b03a2e')); pot.position.set(wx-2+i*2,11.95,-7.9); g.add(pot)
      const leaf=new T.Mesh(new T.SphereGeometry(0.8,12,10),mat('#3e9e4f')); leaf.position.set(wx-2+i*2,12.9,-7.9); g.add(leaf)}}
  // bendera merah putih kiri-kanan
  for(const fx of[-10.5,10.5]){box(g,0.3,17,0.3,'#8a6a42',fx,8.5,-7.6)
    box(g,3.4,1.5,0.18,'#e8392c',fx+1.85,16.2,-7.6); box(g,3.4,1.5,0.18,'#ffffff',fx+1.85,14.7,-7.6)
    const ball=new T.Mesh(new T.SphereGeometry(0.45,12,10),mat('#c9a24a',0.35)); ball.position.set(fx,17.4,-7.6); g.add(ball)}
  // rak berkas kiri + kanan bawah
  for(const rx of[-16,16]){
    box(g,9,8.4,2.2,'#8a5f33',rx,4.2,-7.0)
    for(let r=0;r<3;r++){box(g,8.4,0.4,2.4,'#7a5230',rx,2.6+r*2.6,-6.9)
      for(let c=0;c<6;c++) box(g,0.95,1.9,1.6,['#e8392c','#3d8bfd','#57d977','#f2c14e','#ef5da8','#f28c28'][(r+c)%6],rx-3.1+c*1.25,3.75+r*2.6,-6.9)}}
  // lampu gantung
  const lamps=[]
  for(const lx of[-8,8]){box(g,0.18,6.5,0.18,'#5a4630',lx,26.5,-4)
    const shade=new T.Mesh(new T.ConeGeometry(1.8,1.6,18),mat('#c9a24a',0.5)); shade.position.set(lx,23.6,-4); g.add(shade)
    const lamp=new T.Mesh(new T.SphereGeometry(0.95,16,12),new T.MeshBasicMaterial({color:'#ffe9a8'})); lamp.position.set(lx,22.8,-4); g.add(lamp); lamps.push(lamp)
    const glow=new T.Mesh(new T.SphereGeometry(3.6,18,12),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.16})); glow.position.copy(lamp.position); g.add(glow)}
  const bs=sign('BALAI KOTA',13,2.2,'#31556e','#ffe9a8',150); bs.position.set(0,25.2,-8.1); g.add(bs)
  g.userData={carried:true,lamps}
  texturize(g); return g
}
function papanDaftar(){
  const g=new T.Group()
  box(g,11,13.5,0.6,'#7a5230',0,6.75,-0.3)
  box(g,10,12.5,0.65,'#fff8e8',0,6.75,0)
  const cols=['#31556e','#b03a2e','#2e7d4f','#7b5ea7','#0e7c86','#e8392c']
  for(let r=0;r<7;r++){
    box(g,3.6,0.55,0.2,cols[r%6],-2.6,11.6-r*1.55,0.42)
    box(g,1.1,0.4,0.2,'#f28c28',0.1,11.6-r*1.55,0.42)
    box(g,3.2,0.55,0.2,cols[(r+3)%6],2.9,11.6-r*1.55,0.42)}
  for(const dx of[-4.4,4.4]) box(g,0.6,2.2,0.6,'#5a4630',dx,-0.6,0)
  g.userData={carried:true}; texturize(g); return g
}
function mejaWalikota(){
  const g=new T.Group()
  box(g,12,0.7,4.6,'#7a5230',0,3.6,0)
  box(g,11,3.2,4.0,'#8a5f33',0,1.7,0)
  box(g,5.5,1.3,0.3,'#c9a24a',0,2.6,2.1)
  for(let i=0;i<3;i++) box(g,2.4,0.35+i*0.3,3.0,'#ffffff',-3.8,4.15+i*0.32,0)
  const lampArm=box(g,0.25,2.6,0.25,'#2e7d4f',4.2,5.2,0); lampArm.rotation.z=0.35
  const shade=new T.Mesh(new T.ConeGeometry(1.1,1.0,16),mat('#2e7d4f',0.5)); shade.position.set(3.6,6.5,0); g.add(shade)
  const bulb=new T.Mesh(new T.SphereGeometry(0.55,12,10),new T.MeshBasicMaterial({color:'#ffe9a8'})); bulb.position.set(3.6,6.1,0.4); g.add(bulb)
  g.userData={carried:true}; texturize(g); return g
}
function kursiBesar(){
  const g=new T.Group()
  box(g,5.6,0.8,5.0,'#b03a2e',0,2.6,0)
  box(g,5.6,7.5,0.9,'#b03a2e',0,6.2,-2.2)
  box(g,6.2,1.0,1.1,'#c9a24a',0,10.2,-2.2)
  for(const dx of[-2.9,2.9]) box(g,1.0,1.4,5.0,'#8a5f33',dx,4.2,0)
  for(const dx of[-2.3,2.3])for(const dz of[-2.0,2.0]) box(g,0.6,2.4,0.6,'#5a4630',dx,1.2,dz)
  const crest=new T.Mesh(new T.SphereGeometry(0.85,14,10),mat('#c9a24a',0.35)); crest.position.set(0,11.2,-2.2); g.add(crest)
  g.userData={carried:true}; texturize(g); return g
}
function fotoFrame(){
  const g=new T.Group()
  box(g,9.6,11,0.6,'#c9a24a',0,5.5,-0.3)
  box(g,8.6,10,0.65,'#7fb8d8',0,5.5,0)
  box(g,8.6,3.2,0.7,'#f2d38a',0,2.2,0.02)
  g.userData={carried:true}; texturize(g); return g
}
function bantal(){
  const g=new T.Group()
  const b=box(g,5.2,1.5,3.8,'#ef5da8',0,0.75,0); b.rotation.z=0.04
  box(g,5.4,0.5,4.0,'#ffffff',0,0.25,0)
  for(const dx of[-2.5,2.5]){const t=new T.Mesh(new T.SphereGeometry(0.5,10,8),mat('#ffd94a')); t.position.set(dx,0.8,1.8); g.add(t)}
  g.userData={carried:true}; texturize(g); return g
}
function dasiProp(col='#b03a2e'){
  const g=new T.Group()
  box(g,1.1,1.1,0.4,col,0,0,0)
  const tail=box(g,1.3,3.4,0.35,col,0,-2.1,0); tail.rotation.z=0.03
  box(g,0.9,0.9,0.4,'#c9a24a',0,-1.2,0.05)
  g.userData={carried:true}; texturize(g); return g
}
function berkasStack(){
  const g=new T.Group()
  for(let i=0;i<4;i++){const f=box(g,3.4,0.5,2.6,['#ffffff','#ffe9a8','#dff2ff','#fff3cf'][i],(i%2)*0.3-0.15,0.3+i*0.52,0); f.rotation.y=(i-1.5)*0.12}
  box(g,1.6,0.35,0.3,'#e8392c',0,2.35,0.8)
  g.userData={carried:true}; texturize(g); return g
}
function interiorKamar(){
  const g=new T.Group()
  box(g,52,0.4,30,'#c9a878',0,-0.2,2)
  for(let i=-6;i<=6;i++) box(g,0.22,0.46,28,'#b8945e',i*3.8,-0.16,2)
  box(g,52,30,1.2,'#bfe0f4',0,15,-9)
  for(let r=0;r<5;r++) box(g,52,0.35,0.3,'#9fc8e8',0,3+r*5.4,-8.3)
  // jendela + matahari pagi
  box(g,7.4,10,0.5,'#7a5230',-14,16.5,-8.2)
  box(g,6.2,9,0.55,'#fff3cf',-14,16.5,-8.1).material=new T.MeshBasicMaterial({color:'#fff3cf'})
  box(g,0.45,9,0.6,'#7a5230',-14,16.5,-8.05); box(g,6.2,0.45,0.6,'#7a5230',-14,16.5,-8.05)
  const sun=new T.Mesh(new T.SphereGeometry(1.6,16,12),new T.MeshBasicMaterial({color:'#ffd94a'})); sun.position.set(-15.6,19.6,-7.8); g.add(sun)
  // cermin besar tengah-kiri
  box(g,6.4,12,0.6,'#c9a24a',-4.5,9.5,-8.1)
  box(g,5.4,11,0.65,'#dff2ff',-4.5,9.5,-8.0).material=new T.MeshBasicMaterial({color:'#dff2ff'})
  // pintu kamar kanan
  box(g,7.4,13,0.8,'#7a5230',11.5,6.5,-8.0)
  box(g,6.2,12,0.7,'#a8763e',11.5,6.0,-7.85)
  for(let i=0;i<3;i++) box(g,6.3,0.5,0.75,'#8a5f33',11.5,2.6+i*3.6,-7.8)
  const knob=new T.Mesh(new T.SphereGeometry(0.55,12,10),mat('#c9a24a',0.35)); knob.position.set(8.9,6.0,-7.3); g.add(knob)
  // kasur kiri bawah
  box(g,11,1.6,5.4,'#7a5230',-13.5,1.4,-5.2)
  box(g,10.6,1.1,5.0,'#ffffff',-13.5,2.7,-5.2)
  box(g,7.2,0.9,5.1,'#3d8bfd',-11.9,3.1,-5.2)
  box(g,3.2,1.0,3.6,'#ffffff',-17.2,3.5,-5.2)
  box(g,0.7,6.5,5.4,'#8a5f33',-19.2,4.6,-5.2)
  // meja + lampu + jam weker
  box(g,4.6,0.5,3.2,'#a8763e',2.5,3.4,-6.4)
  for(const dx of[-1.9,1.9]) box(g,0.45,3.4,0.45,'#7a5230',2.5+dx,1.7,-6.4)
  const clock=new T.Mesh(new T.CylinderGeometry(1.05,1.05,0.5,20),mat('#e8392c')); clock.rotation.x=Math.PI/2; clock.position.set(1.6,4.8,-6.4); g.add(clock)
  const cface=new T.Mesh(new T.CylinderGeometry(0.85,0.85,0.55,20),mat('#ffffff')); cface.rotation.x=Math.PI/2; cface.position.set(1.6,4.8,-6.35); g.add(cface)
  const shade=new T.Mesh(new T.ConeGeometry(1.2,1.3,16),mat('#f2c14e',0.5)); shade.position.set(3.9,5.6,-6.4); g.add(shade)
  box(g,0.25,1.8,0.25,'#5a4630',3.9,4.4,-6.4)
  const poster=sign('SEMANGAT!',7.5,2.0,'#2e7d4f','#ffe9a8',150); poster.position.set(4.5,17.5,-8.1); g.add(poster)
  g.userData={carried:true,sun}
  texturize(g); return g
}
export default {
  async create({THREE,scene,render}){
    setThree(THREE); await loadFonts()
    await loadModels(['rumah_kampung','house_suburban','pagar_kebun','mailbox','flower_planter'])
    const w=world({kind:'suburb',theme:'day',seed:5151,clearStage:{x:0,z:0,rx:38,rz:30}})
    scene.add(w.root); w.root.visible=false; scene.fog=w.fog
    const S={mood:w.mood,mouth:await loadMouth(),world:w}
    const L=life(w,{people:0,cars:0,seed:515,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
    const C=(o)=>{const c=Classic(o); scene.add(c.root); return c}
    S.mamad=C({name:'mamad',skin:'#c98d5f',top:{kind:'hoodie',color:'#f06423'},pants:{kind:'jeans',color:'#2b3a55',shoes:'#f2f2f2',sole:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:0.95,seed:11})
    S.tini=C({name:'bu-tini',skin:'#d3ab88',top:{kind:'pedagang',color:'#3e9e4f'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'bob',color:'#2a1c14'},scale:0.92,seed:61})
    S.dokter=C({name:'dokter',skin:'#d3ab88',top:{kind:'tee',color:'#ffffff'},pants:{kind:'jeans',color:'#31556e',shoes:'#ffffff'},hair:{style:'short',color:'#2a1c14'},scale:0.95,seed:71})
    S.sinta=C({name:'sinta-guru',skin:'#d3ab88',top:{kind:'tee',color:'#ef5da8'},pants:{kind:'skirt',color:'#7b2d8b',shoes:'#ffffff',sole:'#e8392c'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.95,seed:23})
    S.budi=C({name:'budi-sopir',skin:'#c98d5f',top:{kind:'tee',color:'#3d8bfd'},pants:{kind:'jeans',color:'#3a3f4a',shoes:'#ffffff'},hair:{style:'messy',color:'#1d1a1c'},scale:0.94,seed:37})
    S.satpam=C({name:'pak-satpam',skin:'#b98b68',top:{kind:'ojek',color:'#1f3a5f'},pants:{kind:'jeans',color:'#22242c',shoes:'#14161c',sole:'#ffffff'},hair:{style:'none'},scale:1.0,seed:47})
    S.satpam.wear('cap','#1f3a5f')
    S.koki=C({name:'pak-koki',skin:'#d3ab88',body:'elder',top:{kind:'pedagang',color:'#ffffff'},pants:{kind:'jeans',color:'#4a3a2e',shoes:'#3a2c20',sole:'#ffffff'},hair:{style:'short',color:'#e8e8e8'},scale:0.94,seed:88})
    S.koki.wear('beard','#f2f2f2')
    S.all=[S.mamad,S.tini,S.dokter,S.sinta,S.budi,S.satpam,S.koki,...L.people]
    S.kota=kotaSet(); scene.add(S.kota)
    S.balai=interiorBalai(); scene.add(S.balai)
    S.kamar=interiorKamar(); scene.add(S.kamar)
    S.papan=papanDaftar(); scene.add(S.papan)
    S.meja=mejaWalikota(); scene.add(S.meja)
    S.kursi=kursiBesar(); scene.add(S.kursi)
    S.foto=fotoFrame(); scene.add(S.foto)
    S.bantal=bantal(); scene.add(S.bantal)
    S.dasi=dasiProp(); scene.add(S.dasi)
    S.dasiKucing=dasiProp('#31556e'); scene.add(S.dasiKucing)
    S.berkas=berkasStack(); scene.add(S.berkas)
    S.berkas2=berkasStack(); scene.add(S.berkas2)
    S.spark=sparkleBesar(); scene.add(S.spark)
    S.confetti=confetti(); scene.add(S.confetti)
    S.angkot=angkot(); scene.add(S.angkot)
    S.kucing=kucing(); scene.add(S.kucing)
    const key=new THREE.DirectionalLight(0xfff0d0,0.95); key.position.set(-14,24,14); scene.add(key)
    const fill=new THREE.DirectionalLight(0xffd9a0,0.5); fill.position.set(14,10,14); scene.add(fill)
    const rim=new THREE.DirectionalLight(0x8fb8e8,0.5); rim.position.set(0,18,-16); scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xcfe4ff,0x6a7a5a,0.65))
    const mkSign=(txt,bg,fg,w=10.5)=>{const s=sign(txt,w,2.0,bg,fg,165); s.userData.carried=true; scene.add(s); return s}
    S.signDaftar=mkSign('DAFTAR TUKAR KERJAAN','#31556e','#ffe9a8',13)
    S.signPanitia=mkSign('PANITIANYA GUE?!','#b03a2e','#ffe9a8',11.5)
    S.signTradisi=mkSign('TRADISI 10 TAHUN SEKALI','#7b5ea7','#ffffff',13.5)
    S.signHari=mkSign('HARI TUKAR KERJAAN','#2e7d4f','#ffe9a8',12.5)
    S.signNgantuk=mkSign('NULIS SAMBIL NGANTUK','#31556e','#bfe8ff',12.5)
    S.signDokter=mkSign('BU TINI JADI DOKTER','#0e7c86','#ffffff',12)
    S.signSopir=mkSign('GURU JADI SOPIR','#f28c28','#ffffff',11.5)
    S.signKoki=mkSign('SATPAM JADI KOKI','#b03a2e','#ffe9a8',11.5)
    S.signKucing=mkSign('KUCING TIDUR DI DAFTAR','#e8933c','#ffffff',12.5)
    S.signWalikota=mkSign('KUCING JADI WALIKOTA!','#31556e','#ffe9a8',12.5)
    S.signLupa=mkSign('GUE LUPA NULIS NAMA GUE','#b03a2e','#ffffff',13)
    S.signKosong=mkSign('NGISI SEMUA YANG KOSONG','#f28c28','#ffffff',13)
    S.signMenolak=mkSign('WARGA MENOLAK!','#e8392c','#ffffff',11)
    S.signTeliti=mkSign('BELAJAR TELITI','#0e7c86','#ffffff',11)
    S.signMelayani=mkSign('MELAYANI TANPA ANTRE','#2e7d4f','#ffffff',12.5)
    S.signHargai=mkSign('SALING MENGHARGAI','#ef5da8','#ffffff',12)
    S.signSemula=mkSign('KEMBALI SEPERTI SEMULA','#31556e','#ffe9a8',13)
    S.signPelajaran=mkSign('SATU PELAJARAN','#7b5ea7','#ffffff',11.5)
    S.signKursi=mkSign('NGGAK MAU TURUN!','#e8933c','#ffffff',11.5)
    S.signTidurSiang=mkSign('WALIKOTA URUSAN TIDUR SIANG','#31556e','#ffe9a8',14)
    S.signPapan=mkSign('PAPAN NAMA KEMBALI','#2e7d4f','#ffffff',12)
    S.signAntre=mkSign('ANTRE BAWA BERKAS!','#b03a2e','#ffe9a8',12)
    S.signJabatan=mkSign('MASA JABATAN GUE MULAI','#31556e','#ffe9a8',13)
    S.props=[S.kota,S.balai,S.kamar,S.papan,S.meja,S.kursi,S.foto,S.bantal,S.dasi,S.dasiKucing,S.berkas,S.berkas2,
      S.spark,S.confetti,S.angkot,S.kucing,
      S.signDaftar,S.signPanitia,S.signTradisi,S.signHari,S.signNgantuk,S.signDokter,S.signSopir,S.signKoki,
      S.signKucing,S.signWalikota,S.signLupa,S.signKosong,S.signMenolak,S.signTeliti,S.signMelayani,S.signHargai,
      S.signSemula,S.signPelajaran,S.signKursi,S.signTidurSiang,S.signPapan,S.signAntre,S.signJabatan]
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
    const write=(c,ry)=>{const a=Math.sin(t*8)*14;c.pose({armL:[40,16],armR:[72+a,10],head:[16+sway(1,3),ry,sway(2,3)],torso:[12,sway(3,3),0]});breathe(c,ry)}
    const sleepy=(c,ry)=>{const a=Math.sin(t*1.6)*7;c.pose({armL:[30+a,14],armR:[30-a,14],head:[14+a,ry,8+sway(2,3)],torso:[9,0,sway(3,3)]});breathe(c,ry)}
    const carry=(c,ry)=>{const a=sway(ry,2);c.pose({armL:[66+a,24],armR:[66-a,24],head:[-4+sway(1,2),ry,sway(2,2)],torso:[3,0,0]});breathe(c,ry)}
    const acts=[['periksa','daftar'],['semalam','panitianya'],['tradisi','sepuluh'],['Tukar','menulis'],['mengantuk','tukar'],['dokter','warung'],['sopir','guru'],['koki','malam'],['Kucing','tidur'],['tertulis','walikota'],['lupa','sendiri'],['mengisi','kosong'],['membatalkan','menolak'],['belajar','teliti'],['melayani','antrean'],['saling','menghargai'],['kembali','semula'],['membawa','pelajaran'],['menolak','kursi'],['Tidur','resmi'],['kembalikan','papan'],['normal','antre'],['jabatan','mulai']]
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
    const wide=(side=1)=>cam([side*2.2-bp*0.6*side,7.4-bp*0.5,22-bp*1.6],[-0.8,5.8,-1.5],62)
    const mid=(side=1)=>cam([side*2.6-bp*0.8*side,6.6-bp*0.4,18-bp*1.4],[-0.6,5.6,-0.6],58)
    const inCam=(side=1)=>cam([side*1.0-bp*0.5*side-0.8,7.6-bp*0.3,24.5-bp*1.3],[-0.9,7.0,-2],62)
    const balai=(s1)=>{put(S.balai,0,0,0); if(s1)put(s1,-1.2,14.3,-4.5,0,1.0)}

    if(k===0){balai(S.signDaftar)
      put(S.papan,4.6,0.6,-1.6,0,0.92)
      put(S.meja,-6.2,0,1.2,0,0.9)
      show(S.mamad,-1.6,0,6.4,16,F(n,['oh','determined','shock'])); point(S.mamad,24)
      put(S.kucing,6.2,0,4.8,-14,0.95); put(S.dasiKucing,6.2,2.0,5.9,0,0.55)
      inCam(-1)
    }else if(k===1){balai(S.signPanitia)
      put(S.foto,3.4,1.4,-1.8,0,0.95)
      show(S.mamad,3.4,0,2.4,6,F(n,['oh','shock','scared'])); sleepy(S.mamad,4)
      show(S.tini,-4.4,0,6.2,16,F(n,['oh','smile','laugh'])); point(S.tini,24)
      inCam(1)
    }else if(k===2){put(S.kota,0,0,0); put(S.signTradisi,0,15.6,-4); put(S.confetti,0,0,4.5)
      put(S.papan,7.6,0.4,-2.2,-8,0.8)
      show(S.mamad,-3.8,0,7.2,16,F(n,['oh','smile','happy'])); gest(S.mamad,14)
      show(S.sinta,0.8,0,5.2,-12,F(n,['happy','laugh','happy'])); clap(S.sinta,-10)
      show(S.budi,5.4,0,7.2,-16,F(n,['smile','happy','smile'])); wave(S.budi,-14)
      wide(1)
    }else if(k===3){balai(S.signHari)
      put(S.papan,4.8,0.6,-1.6,0,0.92)
      show(S.mamad,-0.8,0,6.2,18,F(n,['determined','oh','determined'])); write(S.mamad,16)
      put(S.berkas,-4.6,0,5.4,0,0.95)
      inCam(-1)
    }else if(k===4){balai(S.signNgantuk)
      put(S.papan,5.0,0.6,-1.8,0,0.92)
      show(S.mamad,-0.6,0,6.2,16,F(n,['oh','sad','oh'])); sleepy(S.mamad,14)
      put(S.kucing,-6.8,0,5.2,12,0.95)
      inCam(1)
    }else if(k===5){put(S.kota,0,0,0); put(S.signDokter,0,15.6,-4)
      show(S.tini,-5.2,0,6.2,16,F(n,['oh','determined','smile'])); gest(S.tini,14)
      show(S.dokter,0.2,0,5.6,-12,F(n,['oh','smile','happy'])); carry(S.dokter,-10)
      put(S.berkas,0.2,2.1,6.7,0,0.55)
      show(S.mamad,4.9,0,6.6,-16,F(n,['oh','shock','oh'])); shrug(S.mamad,-14)
      wide(-1)
    }else if(k===6){put(S.kota,0,0,0); put(S.signSopir,0,15.6,-4)
      put(S.angkot,6.8-bp*2.2,0,0.6,0,0.8)
      S.angkot.userData.wheels.forEach(w=>{w.rotation.z=-t*3})
      show(S.sinta,-4.0,0,6.2,18,F(n,['oh','determined','smile'])); gest(S.sinta,16)
      show(S.budi,0.6,0,5.8,-14,F(n,['smile','happy','smile'])); point(S.budi,-20)
      show(S.mamad,-8.8,0,7.4,16,F(n,['oh','shock','oh'])); gest(S.mamad,14)
      wide(1)
    }else if(k===7){put(S.kota,0,0,0); put(S.signKoki,0,15.6,-4)
      show(S.satpam,-4.8,0,6.2,16,F(n,['oh','determined','smile'])); gest(S.satpam,14)
      show(S.koki,1.6,0,5.6,-12,F(n,['smile','happy','smile'])); wave(S.koki,-10)
      show(S.mamad,7.4,0,6.6,-16,F(n,['oh','smile','happy'])); gest(S.mamad,-14)
      wide(-1)
    }else if(k===8){balai(S.signKucing)
      put(S.papan,3.4,0.2,-1.2,0,0.9); S.papan.rotation.z=0.0
      put(S.kucing,3.4,12.5,-0.2,-90,1.35); S.kucing.rotation.z=0.12
      show(S.mamad,-4.2,0,6.4,18,F(n,['oh','shock','oh'])); lookUp(S.mamad,16)
      inCam(1)
    }else if(k===9){balai(S.signWalikota)
      put(S.kursi,4.4,0,-1.4,0,0.95)
      put(S.kucing,4.4,3.1,1.4,-60,1.35); put(S.dasiKucing,4.9,5.0,2.9,0,0.5)
      put(S.spark,4.4,10.2,1.2,0,0.75)
      show(S.mamad,-3.8,0,6.4,16,F(n,['oh','shock','oh'])); point(S.mamad,24)
      show(S.tini,-8.4,0,5.6,18,F(n,['oh','smile','laugh'])); clap(S.tini,16)
      inCam(-1)
    }else if(k===10){balai(S.signLupa)
      put(S.papan,5.0,0.6,-1.8,0,0.92)
      show(S.mamad,-1.4,0,6.4,14,F(n,['oh','shock','sad'])); shrug(S.mamad,12)
      put(S.berkas,-5.6,0,5.2,0,0.95)
      inCam(1)
    }else if(k===11){put(S.kota,0,0,0); put(S.signKosong,0,15.6,-4)
      put(S.angkot,-12+bp*20,0,0.6,0,0.78)
      S.angkot.userData.wheels.forEach(w=>{w.rotation.z=-t*5})
      show(S.mamad,-1.0,Math.abs(Math.sin(t*9))*0.3,6.8,14,F(n,['determined','oh','determined'])); gest(S.mamad,12); S.mamad.airborne=true; S.mamad.touching=true
      show(S.tini,5.4,0,5.4,-14,F(n,['oh','smile','happy'])); wave(S.tini,-12)
      show(S.satpam,-7.4,0,5.6,16,F(n,['smile','happy','smile'])); gest(S.satpam,14)
      wide(-1)
    }else if(k===12){balai(S.signMenolak)
      show(S.mamad,-5.2,0,6.4,18,F(n,['determined','oh','shock'])); point(S.mamad,24)
      show(S.tini,-0.4,0,5.8,-14,F(n,['determined','oh','determined'])); gest(S.tini,-12)
      show(S.dokter,4.4,0,5.4,-16,F(n,['oh','determined','smile'])); gest(S.dokter,-14)
      show(S.sinta,7.4,0,6.2,-18,F(n,['smile','determined','smile'])); wave(S.sinta,-16)
      inCam(1)
    }else if(k===13){put(S.kota,0,0,0); put(S.signTeliti,0,15.6,-4)
      show(S.tini,-3.4,0,6.2,16,F(n,['determined','oh','smile'])); write(S.tini,14)
      show(S.budi,2.6,0,5.6,-14,F(n,['oh','smile','happy'])); gest(S.budi,-12)
      show(S.mamad,7.8,0,6.6,-16,F(n,['oh','smile','happy'])); gest(S.mamad,-14)
      wide(1)
    }else if(k===14){put(S.kota,0,0,0); put(S.signMelayani,0,15.6,-4)
      show(S.dokter,-4.2,0,6.2,16,F(n,['smile','happy','smile'])); gest(S.dokter,14)
      show(S.sinta,1.6,0,5.6,-12,F(n,['happy','laugh','happy'])); clap(S.sinta,-10)
      show(S.mamad,6.8,0,6.6,-16,F(n,['oh','smile','happy'])); gest(S.mamad,-14)
      wide(-1)
    }else if(k===15){put(S.kota,0,0,0); put(S.signHargai,0,15.6,-4); put(S.confetti,0,0,4.5)
      show(S.sinta,-6.6,0,5.2,18,F(n,['smile','happy','laugh'])); wave(S.sinta,16)
      show(S.budi,-2.2,0,7.2,14,F(n,['happy','smile','happy'])); clap(S.budi,12)
      show(S.satpam,2.2,0,5.2,-12,F(n,['smile','happy','smile'])); gest(S.satpam,-10)
      show(S.koki,6.6,0,7.2,-16,F(n,['happy','laugh','happy'])); wave(S.koki,-14)
      wide(1)
    }else if(k===16){put(S.kota,0,0,0); put(S.signSemula,0,15.6,-4)
      show(S.mamad,-5.0,0,6.6,16,F(n,['oh','smile','happy'])); gest(S.mamad,14)
      show(S.tini,0.6,0,5.8,-12,F(n,['happy','smile','happy'])); wave(S.tini,-10)
      show(S.dokter,4.8,0,5.6,-14,F(n,['smile','happy','smile'])); gest(S.dokter,-12)
      wide(-1)
    }else if(k===17){put(S.kota,0,0,0); put(S.signPelajaran,0,15.6,-4)
      put(S.spark,0.4,10.5,1.0,0,0.95)
      show(S.tini,-4.8,0,7.2,16,F(n,['happy','smile','happy'])); carry(S.tini,14)
      put(S.berkas,-4.8,2.1,8.1,0,0.55)
      show(S.sinta,0.0,0,5.2,-10,F(n,['smile','happy','laugh'])); gest(S.sinta,-8)
      show(S.mamad,4.6,0,7.2,-16,F(n,['oh','smile','happy'])); gest(S.mamad,-14)
      wide(1)
    }else if(k===18){balai(S.signKursi)
      put(S.kursi,3.8,0,-1.2,0,1.0)
      put(S.kucing,3.8,3.2,1.6,-60,1.4); put(S.dasiKucing,4.3,5.2,3.1,0,0.5)
      show(S.mamad,-3.6,0,6.4,16,F(n,['oh','shock','oh'])); shrug(S.mamad,14)
      show(S.tini,-8.4,0,5.6,18,F(n,['smile','laugh','happy'])); clap(S.tini,16)
      inCam(-1)
    }else if(k===19){balai(S.signTidurSiang)
      put(S.kursi,3.8,0,-1.2,0,1.0)
      put(S.bantal,3.8,3.1,0.8,0,1.0)
      put(S.kucing,3.8,4.6,1.5,-90,1.5); S.kucing.rotation.z=0.12
      put(S.dasiKucing,5.6,5.2,1.8,0,0.5)
      put(S.spark,3.8,9.4,1.2,0,0.9)
      show(S.mamad,-3.8,0,6.4,16,F(n,['oh','smile','happy'])); gest(S.mamad,14)
      show(S.sinta,-9.6,0,4.6,18,F(n,['happy','laugh','happy'])); clap(S.sinta,16)
      inCam(1)
    }else if(k===20){put(S.kota,0,0,0); put(S.signPapan,0,15.6,-4)
      put(S.papan,7.8,0.4,-2.4,-8,0.78)
      show(S.mamad,-4.6,0,6.6,16,F(n,['determined','oh','smile'])); carry(S.mamad,14)
      put(S.berkas,-4.6,2.0,7.4,0,0.55)
      show(S.tini,0.4,0,5.6,-12,F(n,['happy','smile','happy'])); wave(S.tini,-10)
      show(S.dokter,5.4,0,5.4,-14,F(n,['smile','happy','smile'])); gest(S.dokter,-12)
      wide(-1)
    }else if(k===21){put(S.kamar,0,0,0); put(S.signAntre,2.2,14.6,-4.5,0,0.92)
      show(S.mamad,-4.8,0,6.6,16,F(n,['oh','shock','scared'])); up(S.mamad,14)
      put(S.dasi,-4.8,4.15,7.5,0,0.55)
      show(S.tini,0.0,0,5.8,-14,F(n,['smile','happy','smile'])); carry(S.tini,-12)
      put(S.berkas,0.0,2.1,6.7,0,0.55)
      show(S.dokter,4.8,0,5.4,-16,F(n,['oh','smile','happy'])); carry(S.dokter,-14)
      put(S.berkas2,4.8,2.1,6.3,0,0.55)
      show(S.sinta,9.4,0,6.0,-18,F(n,['smile','happy','smile'])); wave(S.sinta,-16)
      inCam(1)
    }else{put(S.kamar,0,0,0); put(S.signJabatan,1.4,14.6,-4.5,0,0.92); put(S.confetti,0,0,4.5)
      show(S.mamad,-1.6,0,7.2,12,F(n,['oh','smirk','happy'])); shrug(S.mamad,10)
      put(S.dasi,-1.4,4.15,7.7,0,0.6)
      put(S.spark,-1.4,9.8,2.2,0,0.75)
      show(S.tini,3.2,0,5.2,-14,F(n,['smirk','smile','smirk'])); point(S.tini,-20)
      show(S.budi,7.6,0,7.2,-16,F(n,['smile','laugh','happy'])); clap(S.budi,-14)
      put(S.kucing,-6.6,0,5.4,10,0.95); put(S.dasiKucing,-6.6,2.0,6.5,0,0.55)
      inCam(-1)
    }
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(((t+i*1.31)%3.7)<0.12)})
    S.mood('day',[0,0,-2])
    S.tone='warm'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'warm',amount:0.35}); captions(env)},
}
