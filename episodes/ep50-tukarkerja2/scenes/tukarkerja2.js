// Episode 50 Kucing Jadi Walikota Kotaku! Bagian 2 — montase eskalasi tukar kerjaan.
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
function kucingWalikota(){
  const g=new T.Group(); const col='#e8933c'
  box(g,2.1,1.35,1.25,col,0,1.1,0); box(g,1.3,1.2,1.2,col,1.5,1.75,0)
  for(const dz of[-0.4,0.4]){const e=box(g,0.38,0.62,0.2,col,1.38,2.6,dz); e.rotation.z=-0.2
    box(g,0.2,0.36,0.22,'#ef5da8',1.42,2.58,dz)}
  for(const dx of[-0.8,0.8])for(const dz of[-0.4,0.4]) box(g,0.38,1.1,0.38,col,dx,0.55,dz)
  for(let i=0;i<3;i++) box(g,0.5,1.38,1.28,'#c96a1e',-0.7+i*0.65,1.12,0)
  const tail=box(g,1.7,0.34,0.34,col,-1.75,1.9,0); tail.rotation.z=0.7
  box(g,0.18,0.26,0.12,'#14161c',2.18,1.88,-0.32); box(g,0.18,0.26,0.12,'#14161c',2.18,1.88,0.32)
  box(g,0.16,0.16,0.24,'#ef5da8',2.2,1.52,0)
  // dasi merah walikota di leher depan
  const tie=box(g,0.34,1.5,0.5,'#b03a2e',1.05,0.95,0); tie.rotation.z=0.12
  box(g,0.5,0.42,0.56,'#8e2a20',1.18,1.78,0)
  // kaki depan kanan untuk stempel (diangkat)
  const paw=box(g,0.42,1.15,0.42,col,1.15,1.5,0.75); paw.rotation.z=-0.5
  const pad=new T.Mesh(new T.SphereGeometry(0.34,12,10),mat('#ef5da8',0.5)); pad.position.set(1.45,2.0,0.75); g.add(pad)
  g.userData={carried:true,tail,paw,pad}; texturize(g); return g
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
    if(i===2) continue
    box(g,9,bh,7,cols[i],bx,bh/2,-11.5)
    box(g,9.6,1.1,7.6,brick[i],bx,bh+0.55,-11.5)
    for(let r=0;r<Math.floor(bh/3.2);r++)for(let c=0;c<3;c++)
      box(g,1.7,1.5,0.22,(r+c+i)%3?'#bfe0f4':'#ffe9a8',bx-2.7+c*2.7,3.2+r*3.2,-7.9)
    for(let r=0;r<Math.floor(bh/2.2);r++) box(g,9.1,0.16,0.14,brick[i],bx,1.6+r*2.2,-7.92)
    for(let s=0;s<5;s++){const aw=box(g,1.7,0.28,3.2,s%2?'#ffffff':brick[i],bx-3.4+s*1.7,5.9,-6.1); aw.rotation.x=0.3}
    box(g,7.6,3.6,0.25,'#dff2ff',bx,3.4,-7.85)
  }
  const sk=sign('SEKOLAH',7.6,1.7,'#31556e','#ffe9a8',150); sk.position.set(21,12.6,-7.7); g.add(sk)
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
  // balai kota tengah: pilar + atap segitiga + bendera
  box(g,11,13,6,'#f4e3c2',0,6.5,-11.8)
  for(let r=0;r<6;r++) box(g,11.1,0.16,0.14,'#d9b878',0,1.8+r*2.1,-8.75)
  for(const px of[-4.4,-1.5,1.5,4.4]){const pil=new T.Mesh(new T.CylinderGeometry(0.55,0.65,9.5,14),mat('#ffffff')); pil.position.set(px,4.75,-8.3); g.add(pil)}
  const roof=new T.Mesh(new T.ConeGeometry(8.6,4.2,4),mat('#b03a2e')); roof.position.set(0,15.1,-11.8); roof.rotation.y=D(45); roof.scale.z=0.62; g.add(roof)
  box(g,12.4,0.9,7.4,'#8e2a20',0,13.2,-11.8)
  const bs2=sign('BALAI KOTA',8.6,1.8,'#31556e','#ffe9a8',150); bs2.position.set(0,11.2,-8.55); g.add(bs2)
  box(g,0.22,7,0.22,'#8a6a42',0,20.5,-11.8)
  const flag=box(g,3.4,1.7,0.12,'#e8392c',1.8,23.2,-11.8)
  box(g,3.4,0.85,0.14,'#ffffff',1.8,22.35,-11.8)
  box(g,3.2,5.4,0.3,'#7a5230',0,2.7,-8.7)
  // pos satpam kanan
  box(g,6.4,6.2,5.2,'#31556e',14.8,3.1,-5.4)
  box(g,7.2,0.6,6.0,'#f2c14e',14.8,6.5,-5.4)
  box(g,4.6,2.8,0.25,'#dff2ff',14.8,3.9,-2.75)
  box(g,0.28,2.8,0.28,'#31556e',14.8,3.9,-2.7)
  box(g,1.9,3.4,0.25,'#1f3a5f',12.6,1.7,-2.75)
  const ps=sign('POS SATPAM',6.6,1.5,'#1f3a5f','#ffe9a8',150); ps.position.set(14.8,7.6,-3.4); g.add(ps)
  const posLamp=new T.Mesh(new T.SphereGeometry(0.55,14,10),new T.MeshBasicMaterial({color:'#ffe9a8'})); posLamp.position.set(17.6,5.9,-2.7); g.add(posLamp)
  const bulbs=[]
  for(const lx of[-19,-8.8,7,19]){
    box(g,0.32,10.5,0.32,'#3c4656',lx,5.25,-0.4); box(g,2.4,0.28,0.28,'#3c4656',lx+(lx<0?1:-1),10.4,-0.4)
    const bulb=new T.Mesh(new T.SphereGeometry(0.55,14,10),new T.MeshBasicMaterial({color:'#fff3cf'})); bulb.position.set(lx+(lx<0?2.1:-2.1),10.1,-0.4); g.add(bulb); bulbs.push(bulb)}
  for(const px of[-11,11,-23,23]){box(g,0.55,4.4,0.55,'#7a5230',px,2.2,-1.4);
    const leaf=new T.Mesh(new T.SphereGeometry(2.4,14,10),mat('#3e9e4f')); leaf.position.set(px,6.4,-1.4); g.add(leaf);
    const leaf2=new T.Mesh(new T.SphereGeometry(1.6,14,10),mat('#57c96a')); leaf2.position.set(px+1.2,7.5,-1.4); g.add(leaf2)}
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
  g.userData={carried:true,bulbs,clouds,sun,flag,warungGlow}
  texturize(g); return g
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
function interiorBalai(){
  const g=new T.Group()
  box(g,52,0.4,30,'#9a7a52',0,-0.2,2)
  for(let i=-6;i<=6;i++) box(g,0.22,0.46,28,'#86683f',i*3.8,-0.16,2)
  box(g,20,0.5,14,'#b03a2e',0,0.06,1.5)
  box(g,18.4,0.56,12.4,'#c94a3a',0,0.08,1.5)
  box(g,52,30,1.2,'#e8d9b8',0,15,-9)
  for(let r=0;r<11;r++) box(g,52,0.35,0.3,r%2?'#d9c49a':'#f4e8cc',0,1.6+r*2.7,-8.3)
  for(const wx of[-16,16]){
    box(g,7.0,11,0.5,'#7a5230',wx,17,-8.2)
    box(g,5.8,9.8,0.55,'#bfe8ff',wx,17,-8.1)
    box(g,0.45,9.8,0.6,'#7a5230',wx,17,-8.05); box(g,5.8,0.45,0.6,'#7a5230',wx,17,-8.05)
    const curt=box(g,1.5,11.5,0.35,'#b03a2e',wx-3.4,16.6,-7.95); const curt2=box(g,1.5,11.5,0.35,'#b03a2e',wx+3.4,16.6,-7.95)}
  // lambang + papan tengah atas
  const bs=sign('RUANG WALIKOTA',13,2.2,'#31556e','#ffe9a8',150); bs.position.set(0,24.6,-8.1); g.add(bs)
  const seal=new T.Mesh(new T.CylinderGeometry(1.9,1.9,0.4,26),mat('#c9a24a',0.35)); seal.rotation.x=Math.PI/2; seal.position.set(0,20.6,-8.15); g.add(seal)
  const sealIn=new T.Mesh(new T.CylinderGeometry(1.35,1.35,0.46,26),mat('#e8392c',0.4)); sealIn.rotation.x=Math.PI/2; sealIn.position.set(0,20.6,-8.12); g.add(sealIn)
  // rak arsip kiri: berkas warna-warni
  box(g,11,12,1.6,'#7a5230',-13,6,-7.4)
  for(let r=0;r<4;r++){box(g,10.2,0.4,1.9,'#a8763e',-13,2.2+r*2.9,-7.3)
    for(let c=0;c<7;c++) box(g,1.1,2.3,1.3,['#e8392c','#3d8bfd','#57d977','#f2c14e','#ef5da8','#f28c28','#31556e'][(r+c)%7],-16.8+c*1.28,3.55+r*2.9,-7.3)}
  // lemari kanan + tanaman + jam dinding
  box(g,8,11,1.6,'#31556e',13.8,5.5,-7.4)
  box(g,0.3,9.5,0.3,'#ffe9a8',13.8,5.5,-6.5)
  for(const dx of[-0.8,0.8]){const knob=new T.Mesh(new T.SphereGeometry(0.32,12,10),mat('#c9a24a',0.35)); knob.position.set(13.8+dx,5.5,-6.45); g.add(knob)}
  const clock=new T.Mesh(new T.CylinderGeometry(1.7,1.7,0.35,24),mat('#ffffff')); clock.rotation.x=Math.PI/2; clock.position.set(9.5,19.5,-8.15); g.add(clock)
  box(g,0.2,1.1,0.15,'#22242c',9.5,19.95,-7.92); const mh=box(g,0.16,1.45,0.15,'#e8392c',9.95,19.5,-7.9); mh.rotation.z=-1.2
  for(const px of[-21,21.5]){const pot=new T.Mesh(new T.CylinderGeometry(1.1,0.85,1.6,12),mat('#b03a2e')); pot.position.set(px,0.8,-5.5); g.add(pot)
    const leaf=new T.Mesh(new T.SphereGeometry(1.7,14,10),mat('#3e9e4f')); leaf.position.set(px,3.2,-5.5); g.add(leaf)
    const leaf2=new T.Mesh(new T.SphereGeometry(1.15,14,10),mat('#57c96a')); leaf2.position.set(px+0.9,4.3,-5.5); g.add(leaf2)}
  // kursi tamu kiri-kanan bawah
  for(const cx of[-11.5,11.5]){
    box(g,3.4,0.5,3.2,'#31556e',cx,2.4,-4.6)
    box(g,3.4,3.8,0.45,'#1f3a5f',cx,4.7,-6.1)
    for(const dx of[-1.4,1.4])for(const dz of[-1.3,1.3]) box(g,0.4,2.4,0.4,'#5a4630',cx+dx,1.2,-4.6+dz)}
  const lamps=[]
  for(const lx of[-9,9]){box(g,0.18,6.5,0.18,'#5a4630',lx,26.5,-3)
    const shade=new T.Mesh(new T.ConeGeometry(1.8,1.6,18),mat('#c9a24a',0.45)); shade.position.set(lx,23.5,-3); g.add(shade)
    const lamp=new T.Mesh(new T.SphereGeometry(1.0,16,12),new T.MeshBasicMaterial({color:'#ffe9a8'})); lamp.position.set(lx,22.7,-3); g.add(lamp); lamps.push(lamp)
    const glow=new T.Mesh(new T.SphereGeometry(3.8,18,12),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.16})); glow.position.copy(lamp.position); g.add(glow)}
  g.userData={carried:true,lamps}
  texturize(g); return g
}
function mejaWalikota(){
  const g=new T.Group()
  box(g,13,0.7,4.6,'#7a5230',0,3.6,0)
  box(g,12.4,3.3,4.0,'#8a5f33',0,1.65,0)
  for(let i=0;i<4;i++) box(g,12.5,0.3,0.25,'#75562f',0,0.7+i*0.85,2.05)
  // laci kanan (bisa terbuka)
  const drawer=new T.Group(); drawer.position.set(3.6,2.2,2.0); g.add(drawer)
  box(drawer,4.6,1.7,0.35,'#a8763e',0,0,0)
  box(drawer,4.2,1.3,3.2,'#c9a06a',0,-0.1,-1.7)
  const dknob=new T.Mesh(new T.SphereGeometry(0.34,12,10),mat('#c9a24a',0.35)); dknob.position.set(0,0,0.35); drawer.add(dknob)
  // tumpukan berkas + telepon + plakat nama
  for(let i=0;i<4;i++){const p=box(g,3.2,0.22,2.3,'#ffffff',-4.2,4.1+i*0.24,-0.4); p.rotation.y=(i-1.5)*0.07}
  box(g,2.2,0.8,1.7,'#22242c',5.2,4.35,-0.6)
  box(g,2.5,0.45,1.1,'#c9a24a',0,4.2,1.75)
  // kursi besar walikota di belakang
  box(g,5.4,1.0,4.6,'#b03a2e',0,3.1,-3.6)
  box(g,5.4,7.6,0.9,'#8e2a20',0,7.2,-5.6)
  box(g,4.4,6.4,0.5,'#b03a2e',0,7.2,-5.05)
  const crest=new T.Mesh(new T.CylinderGeometry(1.05,1.05,0.35,20),mat('#c9a24a',0.35)); crest.rotation.x=Math.PI/2; crest.position.set(0,10.2,-5.0); g.add(crest)
  g.userData={carried:true,drawer}; texturize(g); return g
}
function surat(cap){
  const g=new T.Group()
  box(g,3.4,4.5,0.16,'#ffffff',0,0,0)
  for(let i=0;i<5;i++) box(g,2.6,0.22,0.1,'#9aa0aa',0,1.55-i*0.62,0.12)
  if(cap){
    const stamp=new T.Mesh(new T.CylinderGeometry(0.95,0.95,0.14,20),new T.MeshBasicMaterial({color:'#e8392c',transparent:true,opacity:0.9}))
    stamp.rotation.x=Math.PI/2; stamp.position.set(0.75,-1.55,0.14); g.add(stamp)
    const pad=new T.Mesh(new T.SphereGeometry(0.42,12,10),new T.MeshBasicMaterial({color:'#ffffff'})); pad.position.set(0.75,-1.62,0.24); pad.scale.set(1,1.25,0.4); g.add(pad)
    for(const dx of[-0.5,-0.17,0.17,0.5]){const toe=new T.Mesh(new T.SphereGeometry(0.17,10,8),new T.MeshBasicMaterial({color:'#ffffff'})); toe.position.set(0.75+dx,-1.05,0.24); toe.scale.z=0.4; g.add(toe)}}
  g.userData={carried:true}; texturize(g); return g
}
function daftarKertas(){
  const g=new T.Group()
  box(g,4.6,6.2,0.16,'#fff3cf',0,0,0)
  const hd=sign('DAFTAR TUKAR KERJAAN',4.3,0.85,'#b03a2e','#ffe9a8',120); hd.position.set(0,2.45,0.16); g.add(hd)
  for(let i=0;i<6;i++){box(g,1.7,0.26,0.1,'#31556e',-1.15,1.55-i*0.68,0.12)
    box(g,0.55,0.26,0.1,'#e8392c',0.15,1.55-i*0.68,0.12)
    box(g,1.5,0.26,0.1,'#2e7d4f',1.3,1.55-i*0.68,0.12)}
  g.userData={carried:true}; texturize(g); return g
}
function topiPemadam(){
  const g=new T.Group()
  const dome=new T.Mesh(new T.SphereGeometry(1.55,18,12),mat('#e8392c',0.4)); dome.scale.y=0.72; dome.position.y=0.55; g.add(dome)
  const brim=new T.Mesh(new T.CylinderGeometry(2.15,2.3,0.32,22),mat('#c22a1e',0.4)); brim.position.y=0.05; g.add(brim)
  box(g,0.9,1.15,0.3,'#ffd94a',0,0.75,1.42)
  g.userData={carried:true}; texturize(g); return g
}
function selangAir(){
  const g=new T.Group()
  const hose=new T.Mesh(new T.TorusGeometry(1.5,0.42,12,26),mat('#e8a83c',0.5)); hose.position.y=1.6; g.add(hose)
  const nozzle=new T.Mesh(new T.CylinderGeometry(0.32,0.55,1.7,14),mat('#cfd6dd',0.35)); nozzle.rotation.z=-0.9; nozzle.position.set(1.9,2.6,0); g.add(nozzle)
  const drops=[]
  for(let i=0;i<26;i++){
    const d=new T.Mesh(new T.SphereGeometry(0.24,10,8),new T.MeshBasicMaterial({color:'#7fc4ff',transparent:true,opacity:0.9}))
    d.scale.y=1.7; d.userData={ph:i/26}; g.add(d); drops.push(d)}
  g.userData={carried:true,drops}; texturize(g); return g
}
function pohonBesar(){
  const g=new T.Group()
  box(g,1.1,7.5,1.1,'#7a5230',0,3.75,0)
  const b1=box(g,0.6,4.2,0.6,'#7a5230',-1.6,8.2,0); b1.rotation.z=0.55
  const b2=box(g,0.6,4.2,0.6,'#7a5230',1.6,8.2,0); b2.rotation.z=-0.55
  const leaves=[]
  for(const [dx,dy,r,c] of [[0,11.6,3.6,'#3e9e4f'],[-2.9,10.2,2.5,'#57c96a'],[2.9,10.2,2.5,'#2e7d4f'],[0,13.6,2.6,'#57c96a']]){
    const s=new T.Mesh(new T.SphereGeometry(r,16,12),mat(c)); s.position.set(dx,dy,0); g.add(s); leaves.push(s)}
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2; const f=new T.Mesh(new T.SphereGeometry(0.42,10,8),mat('#e8392c',0.4)); f.position.set(Math.cos(a)*3.1,11.2+Math.sin(a)*1.6,1.9); g.add(f)}
  g.userData={carried:true,leaves}; texturize(g); return g
}
function tasPos(){
  const g=new T.Group()
  box(g,3.6,4.2,1.7,'#31556e',0,0,0)
  box(g,3.8,1.5,1.9,'#f2c14e',0,1.75,0)
  const strap=box(g,0.55,5.2,0.3,'#7a5230',0,3.4,-0.5); strap.rotation.z=0.35
  for(let i=0;i<3;i++){const e=box(g,1.7,2.2,0.14,'#ffffff',-1.1+i*1.1,2.9,0.35); e.rotation.z=(i-1)*0.16}
  const badge=new T.Mesh(new T.CylinderGeometry(0.62,0.62,0.2,18),mat('#ffd94a',0.35)); badge.rotation.x=Math.PI/2; badge.position.set(0,-0.3,0.95); g.add(badge)
  g.userData={carried:true}; texturize(g); return g
}
function lapangan(){
  const g=new T.Group()
  box(g,52,0.35,26,'#3e9e4f',0,-0.18,3)
  for(let i=0;i<7;i++) box(g,7.4,0.4,26,i%2?'#359147':'#46b05a',-22.2+i*7.4,-0.14,3)
  box(g,30,0.44,0.55,'#ffffff',0,-0.08,10.5)
  box(g,0.55,0.44,15,'#ffffff',-15,-0.08,3); box(g,0.55,0.44,15,'#ffffff',15,-0.08,3)
  const circ=new T.Mesh(new T.TorusGeometry(4.6,0.3,8,36),new T.MeshBasicMaterial({color:'#ffffff'})); circ.rotation.x=Math.PI/2; circ.position.set(0,0.05,3); g.add(circ)
  // gawang belakang
  for(const dx of[-5,5]) box(g,0.45,6.4,0.45,'#ffffff',dx,3.2,-5.5)
  box(g,10.5,0.45,0.45,'#ffffff',0,6.4,-5.5)
  for(let i=0;i<9;i++) box(g,0.09,6.2,0.09,'#dff2ff',-4.4+i*1.1,3.1,-6.4)
  for(let i=0;i<5;i++) box(g,10,0.09,0.09,'#dff2ff',0,0.8+i*1.35,-6.4)
  // tribun + bendera kecil
  for(let r=0;r<3;r++) box(g,34,1.1,2.2,['#31556e','#3d8bfd','#31556e'][r],0,0.6+r*1.15,-9.5-r*1.4)
  const flags=[]
  for(let i=0;i<9;i++){box(g,0.14,4.6,0.14,'#8a6a42',-16+i*4,2.3,-8.2)
    const f=box(g,1.7,1.0,0.1,['#e8392c','#ffd94a','#3d8bfd','#57d977'][i%4],-15.1+i*4,4.15,-8.2); flags.push(f)}
  g.userData={carried:true,flags}; texturize(g); return g
}
function bola(){
  const g=new T.Group()
  const b=new T.Mesh(new T.SphereGeometry(1.15,18,14),mat('#ffffff',0.45)); g.add(b)
  for(let i=0;i<6;i++){const a=i/6*Math.PI*2; const p=new T.Mesh(new T.SphereGeometry(0.42,10,8),mat('#22242c',0.5)); p.position.set(Math.cos(a)*0.98,Math.sin(a)*0.62,0.55); g.add(p)}
  g.userData={carried:true,ball:b}; texturize(g); return g
}
function peluitBesar(){
  const g=new T.Group()
  box(g,2.6,1.15,1.15,'#cfd6dd',0,0,0)
  const mouth=new T.Mesh(new T.CylinderGeometry(0.62,0.62,0.5,16),mat('#8a929e',0.35)); mouth.rotation.z=Math.PI/2; mouth.position.set(1.5,0,0); g.add(mouth)
  box(g,0.8,0.5,0.8,'#22242c',0.7,0.72,0)
  const ring=new T.Mesh(new T.TorusGeometry(0.55,0.14,8,18),mat('#c9a24a',0.35)); ring.position.set(-1.6,0,0); g.add(ring)
  const notes=[]
  for(let i=0;i<5;i++){const n=new T.Mesh(new T.SphereGeometry(0.34,10,8),new T.MeshBasicMaterial({color:'#ffd94a'})); n.userData={ph:i/5}; g.add(n); notes.push(n)}
  g.userData={carried:true,notes}; texturize(g); return g
}
function tanggaPanjang(){
  const g=new T.Group()
  for(const dx of[-1.05,1.05]) box(g,0.42,15,0.42,'#c9a06a',dx,7.5,0)
  for(let i=0;i<9;i++) box(g,2.5,0.34,0.5,'#a8763e',0,1.2+i*1.62,0)
  g.userData={carried:true}; texturize(g); return g
}
function lampuJalanBesar(){
  const g=new T.Group()
  box(g,0.55,15,0.55,'#3c4656',0,7.5,0)
  box(g,3.6,0.42,0.42,'#3c4656',1.6,14.8,0)
  box(g,1.7,0.5,1.7,'#22242c',3.2,14.45,0)
  const bulb=new T.Mesh(new T.SphereGeometry(0.95,16,12),new T.MeshBasicMaterial({color:'#ffe9a8'})); bulb.position.set(3.2,13.8,0); g.add(bulb)
  const glow=new T.Mesh(new T.SphereGeometry(4.4,18,12),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.2})); glow.position.copy(bulb.position); g.add(glow)
  const base=new T.Mesh(new T.CylinderGeometry(1.15,1.45,1.6,14),mat('#3c4656')); base.position.y=0.8; g.add(base)
  g.userData={carried:true,bulb,glow}; texturize(g); return g
}
function mangkokBakso(){
  const g=new T.Group()
  const bowl=new T.Mesh(new T.CylinderGeometry(2.3,1.35,1.5,22),mat('#ffffff',0.4)); bowl.position.y=0.75; g.add(bowl)
  const soup=new T.Mesh(new T.CylinderGeometry(2.05,2.05,0.3,22),mat('#f2c14e',0.35)); soup.position.y=1.55; g.add(soup)
  for(const [dx,dz] of [[-0.9,0.3],[0.2,-0.7],[0.95,0.45],[-0.15,0.85]]){
    const m=new T.Mesh(new T.SphereGeometry(0.62,14,10),mat('#a8763e',0.5)); m.position.set(dx,1.85,dz); g.add(m)}
  for(let i=0;i<5;i++){const g2=new T.Mesh(new T.SphereGeometry(0.2,8,6),mat('#57d977')); g2.position.set(-1.2+i*0.6,1.78,((i*37)%10)/10-0.5); g.add(g2)}
  const steam=new T.Mesh(new T.SphereGeometry(0.6,12,10),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.75})); steam.position.set(0.6,3.1,0); steam.scale.y=1.6; g.add(steam)
  const steam2=steam.clone(); steam2.position.set(-0.7,3.5,0.3); g.add(steam2)
  g.userData={carried:true,steam,steam2}; texturize(g); return g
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
    const w=world({kind:'suburb',theme:'day',seed:5050,clearStage:{x:0,z:0,rx:38,rz:30}})
    scene.add(w.root); w.root.visible=false; scene.fog=w.fog
    const S={mood:w.mood,mouth:await loadMouth(),world:w}
    const L=life(w,{people:0,cars:0,seed:505,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
    const C=(o)=>{const c=Classic(o); scene.add(c.root); return c}
    S.mamad=C({name:'mamad',skin:'#c98d5f',top:{kind:'hoodie',color:'#f06423'},pants:{kind:'jeans',color:'#2b3a55',shoes:'#f2f2f2',sole:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:0.95,seed:11})
    S.tini=C({name:'bu-tini',skin:'#d3ab88',top:{kind:'pedagang',color:'#3e9e4f'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'bob',color:'#2a1c14'},scale:0.92,seed:61})
    S.sinta=C({name:'sinta',skin:'#d3ab88',top:{kind:'tee',color:'#ef5da8'},pants:{kind:'skirt',color:'#7b2d8b',shoes:'#ffffff',sole:'#e8392c'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.95,seed:23})
    S.ibu=C({name:'ibu',skin:'#d3ab88',top:{kind:'pedagang',color:'#31556e'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'none'},scale:0.92,seed:91})
    S.ibu.wear('hijab','#7b8ba0')
    S.budi=C({name:'budi',skin:'#c98d5f',top:{kind:'tee',color:'#3d8bfd'},pants:{kind:'jeans',color:'#3a3f4a',shoes:'#ffffff'},hair:{style:'messy',color:'#1d1a1c'},scale:0.94,seed:37})
    S.dokter=C({name:'dokter',skin:'#d3ab88',top:{kind:'tee',color:'#ffffff'},pants:{kind:'jeans',color:'#31556e',shoes:'#ffffff',sole:'#22242c'},hair:{style:'short',color:'#2a1c14'},scale:0.96,seed:71})
    S.satpam=C({name:'pak-satpam',skin:'#b98b68',top:{kind:'ojek',color:'#1f3a5f'},pants:{kind:'jeans',color:'#22242c',shoes:'#14161c',sole:'#ffffff'},hair:{style:'none'},scale:1.0,seed:47})
    S.satpam.wear('cap','#1f3a5f')
    S.all=[S.mamad,S.tini,S.sinta,S.ibu,S.budi,S.dokter,S.satpam,...L.people]
    S.kota=kotaSet(); scene.add(S.kota)
    S.interior=interiorBalai(); scene.add(S.interior)
    S.meja=mejaWalikota(); scene.add(S.meja)
    S.kucing=kucingWalikota(); scene.add(S.kucing)
    S.suratPolos=surat(false); scene.add(S.suratPolos)
    S.suratCap=surat(true); scene.add(S.suratCap)
    S.daftar=daftarKertas(); scene.add(S.daftar)
    S.topi=topiPemadam(); scene.add(S.topi)
    S.selang=selangAir(); scene.add(S.selang)
    S.pohon=pohonBesar(); scene.add(S.pohon)
    S.tas=tasPos(); scene.add(S.tas)
    S.lapangan=lapangan(); scene.add(S.lapangan)
    S.bola=bola(); scene.add(S.bola)
    S.peluit=peluitBesar(); scene.add(S.peluit)
    S.tangga=tanggaPanjang(); scene.add(S.tangga)
    S.lampu=lampuJalanBesar(); scene.add(S.lampu)
    S.bakso=mangkokBakso(); scene.add(S.bakso)
    S.spark=sparkleBesar(); scene.add(S.spark)
    S.confetti=confetti(); scene.add(S.confetti)
    S.angkot=angkot(); scene.add(S.angkot)
    const mkSign=(txt,bg,fg,w=10.5)=>{const s=sign(txt,w,2.0,bg,fg,165); s.userData.carried=true; scene.add(s); return s}
    S.signWalikota=mkSign('WALIKOTA BARU: KUCING!','#b03a2e','#ffe9a8',12.5)
    S.signStempel=mkSign('STEMPEL TELAPAK KAKI','#31556e','#ffe9a8',12)
    S.signResmi=mkSign('RESMI! CAP CAKAR','#2e7d4f','#ffffff',11)
    S.signKhusus=mkSign('TUGAS KHUSUS BUAT GUE','#e8392c','#ffffff',12.5)
    S.signSemua=mkSign('SEMUA KERJAAN KOSONG','#31556e','#ffe9a8',12.5)
    S.signPagi=mkSign('PAGI: PEMADAM','#e8392c','#ffe9a8',11)
    S.signPohon=mkSign('POHON KEPANASAN','#2e7d4f','#ffffff',11.5)
    S.signSiang=mkSign('SIANG: TUKANG POS','#31556e','#ffe9a8',12)
    S.signRumah=mkSign('SURAT KE RUMAH GUE','#f28c28','#ffffff',12)
    S.signSore=mkSign('SORE: WASIT BOLA','#2e7d4f','#ffe9a8',12)
    S.signPeluit=mkSign('KUCING MASUK LAPANGAN!','#b03a2e','#ffe9a8',13)
    S.signMalam=mkSign('MALAM: PENJAGA LAMPU','#1f3a5f','#ffe9a8',13)
    S.signTerang=mkSign('KOTA TERANG BENDERANG','#c9a24a','#5a4630',13)
    S.signRapi=mkSign('KOTA MAKIN RAPI','#2e7d4f','#ffffff',11.5)
    S.signBakso=mkSign('BAKSO DOKTER!','#e8392c','#ffe9a8',11)
    S.signPerkalian=mkSign('HAFAL PERKALIAN!','#31556e','#ffe9a8',12)
    S.signResep=mkSign('RESEP SAMBAL RAHASIA','#ef5da8','#ffffff',12.5)
    S.signSeragam=mkSign('SERAGAM BERTUMPUK','#e8392c','#ffffff',12)
    S.signMakasih=mkSign('TERIMA KASIH, MAMAD!','#2e7d4f','#ffe9a8',13)
    S.signSorak=mkSign('SURAT TERAKHIR!','#b03a2e','#ffe9a8',11.5)
    S.signDiangkat=mkSign('GUE JADI WALIKOTA?!','#b03a2e','#ffe9a8',12.5)
    S.signLaci=mkSign('ISI LACI MEJANYA...','#31556e','#bfe8ff',12)
    S.signKapan=mkSign('KAPAN GUE MENULIS INI?','#1f3a5f','#ffe9a8',13)
    S.props=[S.kota,S.interior,S.meja,S.kucing,S.suratPolos,S.suratCap,S.daftar,S.topi,S.selang,S.pohon,
      S.tas,S.lapangan,S.bola,S.peluit,S.tangga,S.lampu,S.bakso,S.spark,S.confetti,S.angkot,
      S.signWalikota,S.signStempel,S.signResmi,S.signKhusus,S.signSemua,S.signPagi,S.signPohon,S.signSiang,
      S.signRumah,S.signSore,S.signPeluit,S.signMalam,S.signTerang,S.signRapi,S.signBakso,S.signPerkalian,
      S.signResep,S.signSeragam,S.signMakasih,S.signSorak,S.signDiangkat,S.signLaci,S.signKapan]
    const key=new THREE.DirectionalLight(0xfff0d0,0.95); key.position.set(-14,24,14); scene.add(key)
    const fill=new THREE.DirectionalLight(0xffd9a0,0.5); fill.position.set(14,10,14); scene.add(fill)
    const rim=new THREE.DirectionalLight(0x8fb8e8,0.5); rim.position.set(0,18,-16); scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xcfe4ff,0x6a7a5a,0.65))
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
    const point=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[14+a,8],armR:[112+sway(1,5),-4],head:[-13+sway(2,2),ry,0],torso:[3,sway(3,3),0]});breathe(c,ry)}
    const shrug=(c,ry)=>{const a=sway(ry,5);c.pose({armL:[62+a,42],armR:[62-a,42],head:[4,ry,sway(1,4)],torso:[2,0,sway(2,2)]});breathe(c,ry)}
    const gest=(c,ry)=>{const a=sway(ry,6);c.pose({armL:[48+a,26],armR:[48-a,26],head:[-4+sway(1,3),ry,sway(2,3)],torso:[2,sway(3,3),0]});breathe(c,ry)}
    const clap=(c,ry)=>{const a=Math.sin(t*9+ry)*16;c.pose({armL:[86+a,20],armR:[86-a,20],head:[-8+sway(1,2),ry,0],torso:[2,0,0]});breathe(c,ry)}
    const wave=(c,ry)=>{const a=Math.sin(t*7+ry)*18;c.pose({armL:[16,10],armR:[150+a,14],head:[-6+sway(1,2),ry,sway(2,3)],torso:[2,0,sway(3,2)]});breathe(c,ry)}
    const carry=(c,ry)=>{const a=sway(ry,2);c.pose({armL:[66+a,24],armR:[66-a,24],head:[-4+sway(1,2),ry,sway(2,2)],torso:[3,0,0]});breathe(c,ry)}
    const spray=(c,ry)=>{const a=Math.sin(t*5)*7;c.pose({armL:[78+a,16],armR:[88-a,12],head:[-10+sway(1,2),ry,0],torso:[8,sway(3,3),0]});breathe(c,ry)}
    const climb=(c,ry)=>{const a=Math.sin(t*6)*22;c.pose({armL:[128+a,14],armR:[128-a,14],head:[-18+sway(1,2),ry,0],torso:[10,0,0]});breathe(c,ry)}
    const acts=[['walikota','kucing'],['menstempel','telapak'],['resmi','cakarnya'],['tukar','khusus'],['pekerjaan','seharian'],['pagi','pemadam'],['menyiram','segar'],['siang','pos'],['surat','sendiri'],['sore','wasit'],['meniup','kucing'],['malam','tangga'],['menyalakan','terang'],['anehnya','rapi'],['bakso','lapar'],['angkot','perkalian'],['pasien','sambal'],['kelelahan','bertumpuk'],['berterima','bertepuk'],['menstempel','bersorak'],['diangkat','walikota'],['laci','daftar'],['tulisan','kapan']]
    const n=d.cut(acts[k][0],acts[k][1])
    d.actionAt(acts[k][0],'a1x',()=>{}); d.actionAt(acts[k][1],'a2x',()=>{})
    const K=S.kota.userData
    K.clouds.forEach((cl,i)=>{cl.position.x=-21+i*8.4+Math.sin(t*0.25+i*1.7)*1.3})
    K.flag.rotation.y=Math.sin(t*3.2)*0.16
    K.warungGlow.material.opacity=0.14+Math.sin(t*4)*0.04
    S.kucing.userData.tail.rotation.z=0.7+Math.sin(t*4.2)*0.22
    S.kucing.userData.paw.rotation.z=-0.5+Math.max(0,Math.sin(t*3.4))*0.55
    S.kucing.userData.pad.position.y=2.0-Math.max(0,Math.sin(t*3.4))*0.5
    S.spark.userData.parts.forEach(s=>{const u=s.userData,rr=u.r*(0.82+0.18*Math.sin(t*3.4+u.ph))
      s.position.set(Math.cos(u.a)*rr,Math.sin(u.a)*rr,0); s.scale.setScalar(0.8+0.4*Math.sin(t*6+u.ph))})
    S.spark.userData.core.scale.setScalar(1+Math.sin(t*5)*0.22)
    S.confetti.userData.bits.forEach(b=>{const u=b.userData
      b.position.set(u.x+Math.sin(t*1.4+u.ph)*0.8,20-((u.ph+t*u.sp)%19),u.z)
      b.rotation.set(t*2.2+u.rot,t*1.7+u.rot,u.rot)})
    S.selang.userData.drops.forEach(dr=>{const u=dr.userData,ph=(u.ph+t*0.85)%1
      dr.position.set(2.6+ph*7.5,3.1+Math.sin(ph*Math.PI)*3.4-ph*2.2,Math.sin(u.ph*40)*0.7)})
    S.peluit.userData.notes.forEach(nt=>{const u=nt.userData,ph=(u.ph+t*0.9)%1
      nt.position.set(2.1+ph*3.6,0.4+ph*1.8+Math.sin(ph*9)*0.35,0); nt.scale.setScalar(1-ph*0.55)})
    S.lapangan.userData.flags.forEach((f,i)=>{f.rotation.y=Math.sin(t*3.6+i*1.2)*0.3})
    S.bakso.userData.steam.position.y=3.1+Math.sin(t*3)*0.25
    S.bakso.userData.steam2.position.y=3.5+Math.cos(t*2.6)*0.25
    S.lampu.userData.glow.material.opacity=0.16+Math.sin(t*4.4)*0.05
    const wide=(side=1)=>cam([side*2.2-bp*0.6*side,7.4-bp*0.5,22-bp*1.6],[-0.8,5.8,-1.5],62)
    const mid=(side=1)=>cam([side*2.6-bp*0.8*side,6.6-bp*0.4,18-bp*1.4],[-0.6,5.6,-0.6],58)
    const inCam=(side=1)=>cam([side*1.0-bp*0.5*side-0.8,7.6-bp*0.3,24.5-bp*1.3],[-0.9,7.0,-2],62)
    const balai=(s1)=>{put(S.interior,0,0,0); put(S.meja,0.6,0,0.4); S.meja.userData.drawer.position.z=2.0
      put(S.kucing,0.4,4.05,-0.2,-90,1.95); if(s1)put(s1,-1.2,15.4,-4.5,0,0.92)}
    const seragam=(x,y,z,s=1)=>{put(S.topi,x,y+5.15*s,z,0,0.85*s); put(S.tas,x-2.0*s,y+2.5*s,z+0.4,0,0.5*s)
      put(S.peluit,x+1.9*s,y+3.6*s,z+1.1,0,0.62*s)}

    if(k===0){balai(S.signWalikota)
      show(S.mamad,-4.6,0,6.6,18,F(n,['oh','shock','oh'])); point(S.mamad,24)
      show(S.satpam,5.0,0,5.2,-16,F(n,['oh','shock','oh'])); gest(S.satpam,-14)
      inCam(-1)
    }else if(k===1){balai(S.signStempel)
      put(S.suratPolos,2.6,4.6,2.6,0,0.95); S.suratPolos.rotation.x=-1.15
      show(S.mamad,-4.6,0,6.4,16,F(n,['oh','shock','oh'])); gest(S.mamad,14)
      inCam(1)
    }else if(k===2){balai(S.signResmi)
      put(S.suratCap,2.2,5.6,3.4,0,1.1); S.suratCap.rotation.z=Math.sin(t*2)*0.05
      put(S.spark,2.2,5.8,3.0,0,0.8)
      show(S.mamad,-4.6,0,6.4,16,F(n,['oh','smile','oh'])); gest(S.mamad,14)
      inCam(-1)
    }else if(k===3){balai(S.signKhusus)
      put(S.suratCap,-1.8,4.9,3.2,0,0.9); S.suratCap.rotation.z=0.1
      show(S.mamad,-5.0,0,6.6,16,F(n,['oh','shock','determined'])); shrug(S.mamad,14)
      show(S.sinta,5.2,0,5.4,-16,F(n,['oh','smile','happy'])); gest(S.sinta,-14)
      inCam(1)
    }else if(k===4){put(S.kota,0,0,0); put(S.signSemua,0,15.6,-4)
      put(S.topi,-4.6,3.8,4.6,0,0.9); put(S.tas,2.2,2.4,4.6,0,0.85); put(S.peluit,4.2,3.6,4.8,0,0.7)
      put(S.tangga,-7.4,0,1.8,0,0.58); S.tangga.rotation.z=-0.14
      show(S.mamad,-0.4,0,7.4,10,F(n,['oh','shock','determined'])); shrug(S.mamad,8)
      wide(1)
    }else if(k===5){put(S.kota,0,0,0); put(S.signPagi,0,15.6,-4)
      put(S.pohon,7.6,0,0.6,0,0.95)
      show(S.mamad,-3.4,0,6.6,18,F(n,['determined','oh','determined'])); spray(S.mamad,16)
      put(S.topi,-3.4,5.35,6.6,0,1.0)
      put(S.selang,-1.2,0.4,6.2,0,0.95)
      show(S.budi,3.4,0,5.0,-14,F(n,['oh','smile','happy'])); gest(S.budi,-12)
      wide(-1)
    }else if(k===6){put(S.kota,0,0,0); put(S.signPohon,0,15.6,-4)
      put(S.pohon,6.8,0,0.4,0,1.05)
      S.pohon.userData.leaves.forEach((l,i)=>{l.scale.setScalar(1+Math.sin(t*3+i*1.4)*0.045)})
      show(S.mamad,-4.2,0,6.6,18,F(n,['determined','oh','smile'])); spray(S.mamad,16)
      put(S.topi,-4.2,5.35,6.6,0,1.0)
      put(S.selang,-2.0,0.4,6.2,0,1.0)
      show(S.sinta,0.2,0,5.2,-12,F(n,['oh','smile','happy'])); clap(S.sinta,-10)
      wide(1)
    }else if(k===7){put(S.kota,0,0,0); put(S.signSiang,0,15.6,-4)
      show(S.mamad,-3.6,0,6.6,16,F(n,['determined','oh','determined'])); carry(S.mamad,14)
      put(S.tas,-6.3,2.7,6.9,0,1.05)
      put(S.suratPolos,-0.7,3.9,6.0,0,0.62); S.suratPolos.rotation.z=0.12
      show(S.ibu,3.2,0,5.4,-14,F(n,['oh','smile','happy'])); wave(S.ibu,-12)
      wide(-1)
    }else if(k===8){put(S.kota,0,0,0); put(S.signRumah,0,15.6,-4)
      show(S.mamad,-2.6,0,6.6,16,F(n,['oh','shock','smirk'])); gest(S.mamad,14)
      put(S.tas,-5.3,2.7,6.9,0,1.0)
      put(S.suratCap,0.7,4.5,5.6,0,0.75)
      show(S.tini,4.4,0,5.4,-16,F(n,['oh','smirk','smile'])); point(S.tini,-22)
      mid(1)
    }else if(k===9){put(S.lapangan,0,0,0); put(S.signSore,0,13.8,-4.5)
      put(S.bola,4.8,1.15,5.6,0,1.0)
      show(S.mamad,-3.2,0,6.8,16,F(n,['determined','oh','determined'])); gest(S.mamad,14)
      put(S.peluit,-0.7,3.7,7.2,0,0.68)
      show(S.budi,7.6,0,4.6,-18,F(n,['oh','smile','happy'])); gest(S.budi,-16)
      show(S.sinta,-8.6,0,5.2,18,F(n,['happy','smile','happy'])); clap(S.sinta,16)
      wide(-1)
    }else if(k===10){put(S.lapangan,0,0,0); put(S.signPeluit,0,13.8,-4.5)
      put(S.bola,7.8,1.15,4.4,0,0.95)
      put(S.kucing,3.4,0,6.2,-70,1.15)
      show(S.mamad,-3.8,0,6.8,20,F(n,['determined','oh','determined'])); point(S.mamad,28)
      put(S.peluit,-1.1,3.9,7.4,0,0.72)
      show(S.budi,-8.8,0,5.4,18,F(n,['oh','shock','laugh'])); gest(S.budi,16)
      wide(1)
    }else if(k===11){put(S.kota,0,0,0); put(S.signMalam,0,15.6,-4)
      put(S.lampu,7.0,0,0.8,180,0.95)
      put(S.tangga,1.4,0,3.4,0,0.9); S.tangga.rotation.z=-0.16
      show(S.mamad,-3.8,0,6.8,16,F(n,['determined','oh','determined'])); carry(S.mamad,14)
      show(S.satpam,-8.8,0,6.2,18,F(n,['oh','smile','happy'])); wave(S.satpam,16)
      wide(-1)
    }else if(k===12){put(S.kota,0,0,0); put(S.signTerang,0,15.6,-4)
      put(S.lampu,6.4,0,0.6,180,1.0)
      put(S.spark,3.2,13.6,1.6,0,1.0)
      put(S.tangga,1.8,0,3.2,0,0.92); S.tangga.rotation.z=-0.16
      show(S.mamad,0.2,4.6,4.6,20,F(n,['determined','oh','smile'])); climb(S.mamad,18); S.mamad.airborne=true; S.mamad.touching=true
      show(S.sinta,-6.4,0,6.0,16,F(n,['oh','smile','happy'])); lookUp(S.sinta,14)
      wide(1)
    }else if(k===13){put(S.kota,0,0,0); put(S.signRapi,0,15.6,-4); put(S.confetti,0,0,4.5)
      put(S.angkot,-13+bp*26,0,0.8,0,0.82); S.angkot.userData.wheels.forEach(w=>{w.rotation.z=-t*6})
      show(S.mamad,-0.4,0,7.2,10,F(n,['oh','shock','smile'])); shrug(S.mamad,8)
      show(S.tini,-5.0,0,5.6,18,F(n,['happy','smile','happy'])); clap(S.tini,16)
      show(S.budi,4.8,0,5.2,-16,F(n,['smile','happy','smile'])); gest(S.budi,-14)
      wide(-1)
    }else if(k===14){put(S.kota,0,0,0); put(S.signBakso,0,15.6,-4)
      show(S.dokter,-4.4,0,6.4,16,F(n,['happy','smile','happy'])); carry(S.dokter,14)
      put(S.bakso,-4.4,2.7,7.6,0,0.72)
      show(S.budi,0.4,0,5.4,-12,F(n,['oh','happy','laugh'])); clap(S.budi,-10)
      show(S.mamad,5.8,0,6.4,-16,F(n,['oh','smile','happy'])); point(S.mamad,-24)
      wide(1)
    }else if(k===15){put(S.kota,0,0,0); put(S.signPerkalian,0,15.6,-4)
      put(S.angkot,1.5,0,0.6,0,0.95); S.angkot.userData.wheels.forEach(w=>{w.rotation.z=-t*3})
      show(S.sinta,-4.8,0,6.4,18,F(n,['determined','smile','happy'])); point(S.sinta,26)
      show(S.budi,-0.6,0,6.8,14,F(n,['oh','smile','happy'])); clap(S.budi,12)
      show(S.mamad,4.8,0,6.6,-16,F(n,['oh','shock','smile'])); point(S.mamad,-24)
      wide(-1)
    }else if(k===16){put(S.kota,0,0,0); put(S.signResep,0,15.6,-4)
      show(S.tini,-4.8,0,6.2,16,F(n,['happy','smile','happy'])); gest(S.tini,14)
      put(S.suratCap,-2.2,4.3,6.2,0,0.68)
      show(S.ibu,0.6,0,6.0,-12,F(n,['oh','smile','happy'])); carry(S.ibu,-10)
      put(S.bakso,0.6,3.0,7.2,0,0.62)
      show(S.mamad,5.4,0,6.4,-16,F(n,['oh','smile','happy'])); gest(S.mamad,-14)
      wide(1)
    }else if(k===17){put(S.kota,0,0,0); put(S.signSeragam,0,15.6,-4)
      show(S.mamad,-0.6,0,7.0,12,F(n,['sad','oh','sad'])); sad(S.mamad,10)
      seragam(-0.6,0,7.0,1.05)
      show(S.sinta,-7.6,0,5.6,18,F(n,['oh','sad','smile'])); gest(S.sinta,16)
      show(S.budi,6.6,0,5.4,-16,F(n,['oh','smile','happy'])); clap(S.budi,-14)
      mid(-1)
    }else if(k===18){put(S.kota,0,0,0); put(S.signMakasih,0,15.8,-4); put(S.confetti,0,0,4.5)
      show(S.mamad,0,0,7.2,10,F(n,['oh','smile','happy'])); gest(S.mamad,8)
      seragam(0,0,7.2,1.0)
      show(S.tini,-6.2,0,5.8,18,F(n,['happy','laugh','happy'])); clap(S.tini,16)
      show(S.sinta,6.2,0,5.6,-18,F(n,['happy','smile','happy'])); clap(S.sinta,-16)
      show(S.dokter,-12.6,0,6.4,20,F(n,['smile','happy','smile'])); wave(S.dokter,18)
      wide(1)
    }else if(k===19){balai(S.signSorak); put(S.confetti,0,0,4.5)
      put(S.suratCap,2.8,5.4,3.2,0,1.05)
      show(S.mamad,-4.8,0,6.6,16,F(n,['oh','smile','happy'])); gest(S.mamad,14)
      seragam(-4.8,0,6.6,0.92)
      show(S.tini,5.0,0,5.6,-16,F(n,['happy','laugh','happy'])); clap(S.tini,-14)
      show(S.budi,9.8,0,4.8,-18,F(n,['happy','smile','happy'])); clap(S.budi,-16)
      inCam(-1)
    }else if(k===20){balai(S.signDiangkat)
      put(S.suratCap,-1.4,6.0,4.2,0,1.25); S.suratCap.rotation.z=Math.sin(t*2.4)*0.06
      put(S.spark,-1.4,6.2,3.8,0,0.95)
      show(S.mamad,-4.9,0,6.8,18,F(n,['oh','shock','scared'])); up(S.mamad,16)
      show(S.satpam,5.0,0,5.4,-16,F(n,['oh','smile','happy'])); clap(S.satpam,-14)
      inCam(1)
    }else if(k===21){balai(S.signLaci)
      S.meja.userData.drawer.position.z=2.0+bp*2.6
      put(S.daftar,3.4,4.6+bp*1.6,5.6,0,0.95); S.daftar.rotation.x=-0.25+bp*0.25
      show(S.mamad,-4.8,0,6.6,18,F(n,['determined','oh','shock'])); point(S.mamad,26)
      inCam(-1)
    }else{balai(S.signKapan)
      S.meja.userData.drawer.position.z=4.6
      put(S.daftar,1.8,6.4,4.6,0,1.15); S.daftar.rotation.z=Math.sin(t*1.8)*0.04
      show(S.mamad,-5.2,0,6.8,18,F(n,['oh','shock','scared'])); shrug(S.mamad,16)
      inCam(1)
    }
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(((t+i*1.31)%3.7)<0.12)})
    S.mood('day',[0,0,-2])
    S.tone='warm'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'warm',amount:0.35}); captions(env)},
}
