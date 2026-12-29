// Episode 44 Resolusi Kotaku Langsung Ditagih Bagian 2 — tahun baru kepagian, resolusi ditagih.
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

// ---------- PROPS RESOLUSI ----------
function kalender(txt,sub,col='#e8392c'){
  const g=new T.Group()
  box(g,10.5,12.5,0.7,'#ffffff',0,6.25,0)
  box(g,10.5,3.2,0.85,col,0,10.9,0)
  for(let i=0;i<6;i++){const ring=new T.Mesh(new T.TorusGeometry(0.55,0.14,8,16),mat('#c9a24a'));ring.position.set(-4+i*1.6,12.7,0);g.add(ring)}
  for(let r=0;r<4;r++)for(let c=0;c<5;c++) box(g,1.35,1.15,0.2,(r*5+c)%7===0?col:'#dfe8f2',-3.6+c*1.8,7.6-r*1.75,0.45)
  const s=sign(txt,9.2,2.0,col,'#ffffff',170); s.position.set(0,10.9,0.55); g.add(s)
  const s2=sign(sub,8.6,1.7,'#31556e','#ffe9a8',150); s2.position.set(0,0.9,0.55); g.add(s2)
  g.userData={carried:true}; texturize(g); return g
}
function treadmill(){
  const g=new T.Group()
  box(g,11,0.9,4.2,'#22242c',0,1.5,0)
  const stripes=[]
  for(let i=0;i<8;i++){const st=box(g,0.7,0.25,3.4,i%2?'#f2c14e':'#3d8bfd',-4.6+i*1.35,2.05,0); stripes.push(st)}
  for(const dz of[-2.2,2.2]) box(g,11.4,0.7,0.55,'#e8392c',0,2.0,dz)
  for(const dz of[-2.0,2.0]){const post=box(g,0.45,6.2,0.45,'#3c4656',4.9,4.8,dz); post.rotation.z=-0.18}
  box(g,0.5,0.45,4.6,'#3c4656',5.6,7.8,0)
  box(g,1.1,3.0,4.8,'#31556e',5.7,9.2,0)
  const scr=sign('OLAHRAGA!',4.4,1.5,'#57d977','#12351f',150); scr.position.set(6.35,9.4,0); scr.rotation.y=Math.PI/2; g.add(scr)
  const wheels=[]
  for(const dx of[-4.6,4.6])for(const dz of[-2.25,2.25]){
    const w=new T.Mesh(new T.CylinderGeometry(1.05,1.05,0.55,18),mat('#1c1e26')); w.rotation.x=Math.PI/2; w.position.set(dx,1.05,dz); g.add(w); wheels.push(w)
    const hub=new T.Mesh(new T.CylinderGeometry(0.45,0.45,0.62,12),mat('#cfd6dd')); hub.rotation.x=Math.PI/2; hub.position.set(dx,1.05,dz); g.add(hub); wheels.push(hub)}
  const lamp=new T.Mesh(new T.SphereGeometry(0.5,12,10),new T.MeshBasicMaterial({color:'#ff5a4a'})); lamp.position.set(5.7,11.2,0); g.add(lamp)
  g.userData={carried:true,stripes,wheels,lamp}; texturize(g); return g
}
function gorengan(){
  const g=new T.Group()
  const cone=new T.Mesh(new T.ConeGeometry(1.9,3.6,14,1,true),new T.MeshStandardMaterial({color:'#f2d38a',side:T.DoubleSide,roughness:0.7}))
  cone.rotation.z=Math.PI; cone.position.y=1.8; g.add(cone)
  for(let i=0;i<7;i++){const f=new T.Mesh(new T.SphereGeometry(0.72,12,9),mat(i%2?'#e8a83c':'#c96a2e',0.65))
    f.position.set(Math.sin(i*2.2)*0.95,3.7+((i*29)%40)/45,Math.cos(i*1.8)*0.95); f.scale.y=0.75; g.add(f)}
  g.userData={carried:true}; texturize(g); return g
}
function bukuUtang(){
  const g=new T.Group()
  box(g,7.5,10,2.6,'#ffffff',0,5,0)
  box(g,8.1,10.6,0.7,'#b03a2e',0,5.3,-1.25)
  box(g,0.8,10.6,2.9,'#8e2f24',-3.9,5.3,0)
  for(let i=0;i<7;i++) box(g,6.4,0.22,0.18,'#9aa0aa',0.2,8.6-i*1.15,1.42)
  const s=sign('BUKU UTANG',7.2,1.7,'#b03a2e','#ffe9a8',150); s.position.set(0,9.6,1.5); g.add(s)
  const coin=new T.Mesh(new T.CylinderGeometry(1.15,1.15,0.35,20),mat('#f2c14e',0.35)); coin.rotation.x=Math.PI/2; coin.position.set(2.2,2.2,1.55); g.add(coin)
  g.userData={carried:true}; texturize(g); return g
}
function strukPanjang(){
  const g=new T.Group(); const segs=[]
  for(let i=0;i<11;i++){
    const seg=box(g,3.4,2.6,0.22,'#ffffff',-16+i*3.25,4.6+Math.sin(i*1.25)*1.7,0)
    seg.rotation.z=Math.cos(i*1.25)*0.42; segs.push(seg)
    for(let r=0;r<3;r++){const ln=box(g,2.5,0.28,0.14,'#6d7488',-16+i*3.25,5.25+Math.sin(i*1.25)*1.7-r*0.65,0.2); ln.rotation.z=seg.rotation.z}
  }
  const s=sign('TAGIHAN!',6.5,1.6,'#e8392c','#ffffff',160); s.position.set(0,9.2,0.4); g.add(s)
  g.userData={carried:true,segs}; texturize(g); return g
}
function matahari(){
  const g=new T.Group(); const rays=new T.Group(); g.add(rays)
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2
    const ray=new T.Mesh(new T.ConeGeometry(0.85,3.4,8),mat(i%2?'#f2a83c':'#ffd94a',0.45))
    ray.position.set(Math.cos(a)*5.6,Math.sin(a)*5.6,0); ray.rotation.z=a-Math.PI/2; rays.add(ray)}
  const body=new T.Mesh(new T.SphereGeometry(4.3,24,18),new T.MeshBasicMaterial({color:'#ffd94a'})); g.add(body)
  const glow=new T.Mesh(new T.SphereGeometry(6.4,20,14),new T.MeshBasicMaterial({color:'#ffe98a',transparent:true,opacity:0.28})); g.add(glow)
  for(const dx of[-1.45,1.45]) box(g,0.55,0.95,0.3,'#7a4a12',dx,0.9,4.05)
  for(let i=0;i<5;i++){const a=-0.65+i*0.325; box(g,0.62,0.34,0.28,'#7a4a12',Math.sin(a)*1.75,-0.75-Math.cos(a)*0.55+0.55,4.12)}
  for(const dx of[-2.6,2.6]){const cheek=new T.Mesh(new T.SphereGeometry(0.72,12,9),new T.MeshBasicMaterial({color:'#ffb36a'})); cheek.position.set(dx,-0.5,3.85); cheek.scale.z=0.4; g.add(cheek)}
  const armL=box(g,3.6,0.75,0.75,'#f2a83c',-5.6,-1.6,1.2); armL.rotation.z=0.55
  const armR=box(g,3.6,0.75,0.75,'#f2a83c',5.6,-1.2,1.6); armR.rotation.z=-0.35
  g.userData={carried:true,rays,armR,glow}; return g
}
function kamar(){
  const g=new T.Group()
  box(g,44,0.5,24,'#a8763e',0,-0.25,4)
  for(let i=0;i<12;i++) box(g,44,0.56,0.22,'#8a6a42',0,-0.2,-6+i*1.9)
  box(g,44,24,0.8,'#f2d9c8',0,12,-7)
  for(let i=0;i<8;i++) box(g,5.2,24,0.25,i%2?'#ecd2ba':'#f6e2d0',-19+i*5.4,12,-6.5)
  box(g,0.8,24,22,'#e8cdb4',-21,12,3); box(g,0.8,24,22,'#e8cdb4',21,12,3)
  // jendela besar tengah-kanan
  box(g,15,13,0.5,'#bfe8ff',7,12.5,-6.35)
  box(g,16,0.9,0.8,'#7a5230',7,19.3,-6.2); box(g,16,0.9,0.8,'#7a5230',7,5.7,-6.2)
  box(g,0.9,14,0.8,'#7a5230',-0.8,12.5,-6.2); box(g,0.9,14,0.8,'#7a5230',14.8,12.5,-6.2)
  box(g,0.55,13,0.6,'#7a5230',7,12.5,-6.15); box(g,15,0.55,0.6,'#7a5230',7,12.5,-6.15)
  for(const dx of[-2.2,16.2]){box(g,3.2,15,0.5,'#ef5da8',dx,12.3,-5.9)
    for(let i=0;i<5;i++) box(g,0.5,15,0.65,'#d94a92',dx-1.2+i*0.6,12.3,-5.85)}
  // tempat tidur kiri
  box(g,13,2.2,6.5,'#7a5230',-11,1.6,1.5)
  box(g,12.4,1.7,6.0,'#ffffff',-11,3.4,1.5)
  box(g,8.6,1.0,6.2,'#3d8bfd',-9.2,4.15,1.5)
  for(let i=0;i<4;i++) box(g,8.6,1.08,0.8,'#ffffff',-9.2,4.2,-0.9+i*1.6)
  box(g,3.6,1.3,4.6,'#ffe9a8',-15.4,4.5,1.5)
  box(g,1.1,7.5,6.8,'#8a6a42',-17.8,3.75,1.5)
  // karpet, meja, lampu, poster, jam
  const rug=new T.Mesh(new T.CylinderGeometry(6.5,6.5,0.28,28),mat('#c95a7a',0.8)); rug.position.set(2,0.16,6.5); rug.scale.z=0.62; g.add(rug)
  box(g,6.5,0.55,3.4,'#a8763e',15.5,3.6,2.5)
  for(const dx of[-2.8,2.8]) box(g,0.5,3.6,0.5,'#7a5230',15.5+dx,1.8,2.5)
  box(g,2.6,0.5,1.9,'#e8392c',14.6,4.15,2.5); box(g,2.2,0.5,1.7,'#57d977',14.7,4.65,2.5)
  const lamp=new T.Mesh(new T.SphereGeometry(1.0,14,10),new T.MeshBasicMaterial({color:'#ffe9a8'})); lamp.position.set(17.6,6.2,2.5); g.add(lamp)
  box(g,0.22,2.4,0.22,'#5a4630',17.6,4.9,2.5)
  const poster=sign('RESOLUSI: BANGUN PAGI!',11,2.0,'#31556e','#ffe9a8',130); poster.position.set(-11.5,17.5,-6.3); g.add(poster)
  const clock=new T.Mesh(new T.CylinderGeometry(2.2,2.2,0.4,24),mat('#ffffff')); clock.rotation.x=Math.PI/2; clock.position.set(-17,12.5,-6.3); g.add(clock)
  box(g,0.28,1.5,0.2,'#22242c',-17,13.1,-6.0)
  const minHand=box(g,0.22,1.9,0.2,'#e8392c',-16.4,12.5,-5.95); minHand.rotation.z=-1.2
  // tanaman + sandal
  const pot=new T.Mesh(new T.CylinderGeometry(1.25,0.95,1.9,14),mat('#c96a2e')); pot.position.set(18.5,0.95,6.5); g.add(pot)
  for(let i=0;i<6;i++){const leaf=new T.Mesh(new T.SphereGeometry(1.05,10,8),mat(i%2?'#3e9e4f':'#57c96a')); leaf.position.set(18.5+Math.sin(i*2.1)*1.1,3.0+((i*31)%30)/22,6.5+Math.cos(i*1.7)*0.8); g.add(leaf)}
  box(g,2.4,0.45,1.1,'#ef5da8',-7.5,0.25,6.8); box(g,2.4,0.45,1.1,'#ef5da8',-7.5,0.25,8.3)
  g.userData={carried:true,lamp}; texturize(g); return g
}
function dompet(){
  const g=new T.Group()
  box(g,9.5,6.2,2.2,'#7a4a2e',0,3.1,0)
  box(g,9.9,1.5,2.5,'#5f3820',0,6.4,0)
  box(g,4.2,3.4,0.4,'#96603a',2.2,3.2,1.25)
  const btn=new T.Mesh(new T.CylinderGeometry(0.72,0.72,0.4,16),mat('#f2c14e',0.35)); btn.rotation.x=Math.PI/2; btn.position.set(2.2,3.2,1.6); g.add(btn)
  for(let i=0;i<4;i++){const bill=box(g,3.4,2.0,0.18,'#57d977',-2.8+i*1.75,7.6+((i*23)%30)/35,-0.3); bill.rotation.z=(i-1.5)*0.16}
  const lock=new T.Group(); lock.position.set(0,3.4,1.9); g.add(lock)
  box(lock,3.4,3.2,1.1,'#c9a24a',0,-0.8,0)
  const shackle=new T.Mesh(new T.TorusGeometry(1.35,0.38,10,22,Math.PI),mat('#8a8f98',0.4)); shackle.position.y=0.8; lock.add(shackle)
  const hole=new T.Mesh(new T.CylinderGeometry(0.48,0.48,0.5,14),mat('#22242c')); hole.rotation.x=Math.PI/2; hole.position.set(0,-0.7,0.65); lock.add(hole)
  g.userData={carried:true,lock}; texturize(g); return g
}
function piringNasi(){
  const g=new T.Group()
  box(g,15,0.7,8,'#a8763e',0,2.6,0)
  for(const dx of[-6.6,6.6])for(const dz of[-3.2,3.2]) box(g,0.65,2.6,0.65,'#7a5230',dx,1.3,dz)
  const plate=new T.Mesh(new T.CylinderGeometry(4.6,3.4,0.75,28),mat('#ffffff',0.4)); plate.position.y=3.35; g.add(plate)
  const rim=new T.Mesh(new T.TorusGeometry(4.55,0.32,8,34),mat('#3d8bfd',0.4)); rim.rotation.x=Math.PI/2; rim.position.y=3.72; g.add(rim)
  const nasi=new T.Group(); nasi.position.y=3.7; g.add(nasi)
  const mound=new T.Mesh(new T.SphereGeometry(3.1,20,14),mat('#ffffff',0.55)); mound.scale.y=0.62; mound.position.y=0.7; nasi.add(mound)
  for(let i=0;i<16;i++){const gr=new T.Mesh(new T.SphereGeometry(0.42,8,6),mat('#f6f0dd',0.6))
    gr.position.set(Math.sin(i*2.4)*2.2,1.15+((i*37)%50)/55,Math.cos(i*1.9)*2.0); gr.scale.set(1.6,0.55,0.7); gr.rotation.y=i; nasi.add(gr)}
  const ayam=new T.Mesh(new T.SphereGeometry(1.55,14,10),mat('#c96a2e',0.6)); ayam.position.set(3.1,4.15,1.6); ayam.scale.set(1.25,0.8,0.95); g.add(ayam)
  for(let i=0;i<5;i++){const leaf=new T.Mesh(new T.SphereGeometry(0.75,10,8),mat('#57c96a')); leaf.position.set(-3.4+((i*29)%30)/16,4.0,-1.8+((i*41)%30)/16); leaf.scale.y=0.45; g.add(leaf)}
  g.userData={carried:true,nasi}; texturize(g); return g
}
function bukuTerbang(){
  const g=new T.Group()
  box(g,6.8,8.6,1.15,'#ffffff',0,0,0)
  box(g,7.3,9.1,0.55,'#31556e',0,0,-0.75)
  box(g,0.75,9.1,1.5,'#24425e',-3.65,0,0)
  for(let i=0;i<6;i++) box(g,5.4,0.34,0.16,'#9aa0aa',0.2,3.0-i*1.1,0.68)
  const s=sign('PELAJARAN',6.4,1.55,'#31556e','#ffe9a8',150); s.position.set(0,3.85,0.8); g.add(s)
  const wingL=new T.Group(); wingL.position.set(-3.8,2.2,0); g.add(wingL)
  const wingR=new T.Group(); wingR.position.set(3.8,2.2,0); g.add(wingR)
  for(const [wing,dir] of [[wingL,-1],[wingR,1]]){
    for(let i=0;i<4;i++){const feather=box(wing,4.6-i*0.55,0.85,0.28,'#ffffff',dir*(2.1-i*0.18),-i*0.72,0); feather.rotation.z=dir*(0.32-i*0.13)}}
  for(const dx of[-1.3,1.3]) box(g,0.55,0.85,0.3,'#14161c',dx,-2.5,0.72)
  g.userData={carried:true,wingL,wingR}; texturize(g); return g
}
function panggung(){
  const g=new T.Group()
  box(g,30,2.4,13,'#7a5230',0,1.2,0)
  box(g,30.6,0.65,13.6,'#a8763e',0,2.7,0)
  for(let i=0;i<7;i++) box(g,30,0.72,0.3,'#8a6a42',0,2.72,-5.4+i*1.8)
  for(let s=0;s<3;s++) box(g,9-s*1.6,0.75,2.2,'#96603a',0,0.4+s*0.75,8.2-s*1.15)
  box(g,30,19,0.8,'#31556e',0,12.4,-6.2)
  for(let i=0;i<9;i++) box(g,3.1,19,0.35,i%2?'#2a4a66':'#385e7d',-13.2+i*3.3,12.4,-5.7)
  const banner=sign('TAHUN BARU!',17,3.0,'#e8392c','#ffe9a8',175); banner.position.set(0,19.2,-5.35); g.add(banner)
  for(const dx of[-14.2,14.2]){
    box(g,4.6,19,1.1,'#b03a2e',dx,12.4,-4.9)
    for(let i=0;i<4;i++) box(g,0.65,19,1.3,'#8e2f24',dx-1.5+i*1.0,12.4,-4.8)}
  const bulbs=[]
  for(let i=0;i<13;i++){const b=new T.Mesh(new T.SphereGeometry(0.52,12,9),
      new T.MeshBasicMaterial({color:['#ffd94a','#ef5da8','#57d977','#3d8bfd'][i%4]}))
    b.position.set(-13.2+i*2.2,16.9+Math.sin(i*1.15)*0.45,-5.2); g.add(b); bulbs.push(b)}
  for(const dx of[-11,11]){
    const spk=box(g,3.4,5.6,3.0,'#22242c',dx,5.8,3.4)
    for(const dy of[-1.5,1.2]){const cone=new T.Mesh(new T.CylinderGeometry(1.05,0.65,0.55,18),mat('#4a4f5a')); cone.rotation.x=Math.PI/2; cone.position.set(dx,5.8+dy,5.05); g.add(cone)}}
  g.userData={carried:true,bulbs}; texturize(g); return g
}
function mikrofon(){
  const g=new T.Group()
  const base=new T.Mesh(new T.CylinderGeometry(2.1,2.5,0.55,20),mat('#22242c')); base.position.y=0.28; g.add(base)
  const pole=new T.Mesh(new T.CylinderGeometry(0.22,0.22,8.6,10),mat('#8a8f98',0.4)); pole.position.y=4.7; g.add(pole)
  const mic=new T.Group(); mic.position.set(0.7,9.6,0); mic.rotation.z=-0.5; g.add(mic)
  const head=new T.Mesh(new T.SphereGeometry(1.25,16,12),mat('#3c4656',0.5)); head.position.y=1.5; mic.add(head)
  for(let i=0;i<4;i++){const ring=new T.Mesh(new T.TorusGeometry(1.18,0.11,6,20),mat('#6d7488')); ring.rotation.x=Math.PI/2; ring.position.y=0.85+i*0.45; mic.add(ring)}
  const grip=new T.Mesh(new T.CylinderGeometry(0.48,0.58,2.8,12),mat('#22242c')); grip.position.y=-0.7; mic.add(grip)
  box(mic,1.15,0.95,1.15,'#e8392c',0,-0.25,0)
  const glow=new T.Mesh(new T.SphereGeometry(2.3,16,12),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.3})); glow.position.copy(mic.position).y+=1.5; g.add(glow)
  g.userData={carried:true,mic,glow}; texturize(g); return g
}
function kameraProp(){
  const g=new T.Group()
  box(g,6.4,4.4,3.2,'#22242c',0,3.4,0)
  box(g,6.6,0.8,3.4,'#3c4656',0,5.9,0)
  const lens=new T.Mesh(new T.CylinderGeometry(1.65,1.9,2.4,22),mat('#14161c',0.35)); lens.rotation.x=Math.PI/2; lens.position.set(0,3.6,2.6); g.add(lens)
  const glass=new T.Mesh(new T.CylinderGeometry(1.25,1.25,0.3,22),new T.MeshBasicMaterial({color:'#7fc4ff'})); glass.rotation.x=Math.PI/2; glass.position.set(0,3.6,3.85); g.add(glass)
  box(g,1.7,1.15,0.5,'#ffe9a8',2.25,5.0,1.75)
  const flash=new T.Mesh(new T.SphereGeometry(1.6,14,10),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.75})); flash.position.set(2.25,5.0,2.6); g.add(flash)
  for(const dx of[-2.4,0,2.4]){const leg=box(g,0.42,4.6,0.42,'#3c4656',dx,0.4,dx===0?-1.2:0.7); leg.rotation.z=dx*0.09}
  const rec=new T.Mesh(new T.SphereGeometry(0.42,10,8),new T.MeshBasicMaterial({color:'#ff3b30'})); rec.position.set(-2.5,5.15,1.75); g.add(rec)
  g.userData={carried:true,flash,rec}; texturize(g); return g
}
function menaraDekat(){
  const g=new T.Group()
  box(g,17,42,7,'#e8c98a',0,16,-3.5)
  for(let r=0;r<13;r++) box(g,17.15,0.3,0.25,'#d9a84e',0,-3+r*3.1,0.1)
  for(let c=0;c<5;c++) box(g,0.3,42,0.22,'#dcb877',-6.8+c*3.4,16,0.08)
  const face=new T.Mesh(new T.CylinderGeometry(6.4,6.4,0.7,36),mat('#ffffff')); face.rotation.x=Math.PI/2; face.position.set(0,29,0.3); g.add(face)
  const ring=new T.Mesh(new T.TorusGeometry(6.45,0.55,12,44),mat('#c9a24a',0.4)); ring.position.set(0,29,0.65); g.add(ring)
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2; const tick=box(g,0.5,1.15,0.3,'#22242c',Math.sin(a)*5.15,29+Math.cos(a)*5.15,0.75); tick.rotation.z=-a}
  const handH=new T.Group(); handH.position.set(0,29,0.9); g.add(handH); box(handH,0.75,4.1,0.35,'#22242c',0,1.7,0)
  const handM=new T.Group(); handM.position.set(0,29,1.05); g.add(handM); box(handM,0.55,5.7,0.3,'#e8392c',0,2.4,0)
  const pin=new T.Mesh(new T.SphereGeometry(0.75,14,10),mat('#c9a24a',0.35)); pin.position.set(0,29,1.2); g.add(pin)
  const roof=new T.Mesh(new T.ConeGeometry(12.5,10,4),mat('#b03a2e')); roof.position.set(0,42,-3.5); roof.rotation.y=D(45); g.add(roof)
  const bell=new T.Mesh(new T.SphereGeometry(2.3,18,14),mat('#c9a24a',0.35)); bell.scale.y=1.18; bell.position.set(0,37.5,1.2); g.add(bell)
  for(let s=0;s<6;s++) box(g,10.5-s*0.9,0.85,3.2,'#b8bcc4',-3.2,0.45+s*1.05,4.6-s*0.55)
  g.userData={carried:true,handH,handM,bell}; texturize(g); return g
}
function pintuKecil(){
  const g=new T.Group()
  box(g,8.6,11.5,1.0,'#5f4630',0,5.75,-0.4)
  box(g,9.6,1.1,1.5,'#7a5230',0,11.9,0)
  for(const dx of[-4.65,4.65]) box(g,1.1,12.4,1.5,'#7a5230',dx,6.2,0)
  const door=new T.Group(); door.position.set(-3.7,0,0.35); g.add(door)
  box(door,7.4,10.6,0.75,'#8a5a34',3.7,5.3,0)
  for(let i=0;i<4;i++) box(door,1.55,10.6,0.9,i%2?'#96653c':'#7f522e',1.05+i*1.8,5.3,0.08)
  box(door,7.4,1.0,1.0,'#5f4630',3.7,9.4,0.25); box(door,7.4,1.0,1.0,'#5f4630',3.7,1.4,0.25)
  const knob=new T.Mesh(new T.SphereGeometry(0.72,14,10),mat('#c9a24a',0.35)); knob.position.set(6.55,5.3,0.85); door.add(knob)
  const s=sign('JANGAN DIPUTAR',8.8,1.9,'#e8392c','#ffe9a8',145); s.position.set(3.7,8.15,0.95); door.add(s)
  const glow=new T.Mesh(new T.SphereGeometry(6.8,20,14),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.22}))
  glow.scale.set(0.85,1.15,0.35); glow.position.set(0,5.8,1.2); g.add(glow)
  for(let i=0;i<5;i++) box(g,0.32,1.7,0.25,'#ffe9a8',-3.9,1.6+i*2.15,0.85)
  g.userData={carried:true,door,glow}; texturize(g); return g
}
function confetti(){
  const g=new T.Group(); const pieces=[]
  const cols=['#e8392c','#f2c14e','#57d977','#3d8bfd','#ef5da8','#ffffff']
  for(let i=0;i<64;i++){
    const p=box(g,0.62,0.16,0.4,cols[i%6],0,0,0)
    p.userData={x:-22+((i*53)%440)/10,z:-2+((i*31)%110)/10,ph:((i*41)%240)/10,sp:2.2+((i*17)%25)/10,rot:i*1.7}
    pieces.push(p)}
  g.userData={carried:true,pieces}; return g
}
function keringatDrop(){
  const g=new T.Group()
  const drop=new T.Mesh(new T.SphereGeometry(0.62,12,10),new T.MeshBasicMaterial({color:'#a8dcff',transparent:true,opacity:0.95}))
  drop.scale.y=1.55; g.add(drop)
  g.userData={carried:true}; return g
}
export default {
  async create({THREE,scene,render}){
    setThree(THREE); await loadFonts()
    await loadModels(['rumah_kampung','house_suburban','pagar_kebun','mailbox','flower_planter'])
    const w=world({kind:'suburb',theme:'day',seed:4444,clearStage:{x:0,z:0,rx:38,rz:30}})
    scene.add(w.root); w.root.visible=false; scene.fog=w.fog
    const S={mood:w.mood,mouth:await loadMouth(),world:w}
    const L=life(w,{people:0,cars:0,seed:444,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
    const C=(o)=>{const c=Classic(o); scene.add(c.root); return c}
    S.mamad=C({name:'mamad',skin:'#c98d5f',top:{kind:'hoodie',color:'#f06423'},pants:{kind:'jeans',color:'#2b3a55',shoes:'#f2f2f2',sole:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:0.95,seed:11})
    S.budi=C({name:'budi',skin:'#c98d5f',top:{kind:'tee',color:'#3d8bfd'},pants:{kind:'jeans',color:'#3a3f4a',shoes:'#ffffff'},hair:{style:'messy',color:'#1d1a1c'},scale:0.94,seed:37})
    S.tini=C({name:'bu-tini',skin:'#d3ab88',top:{kind:'pedagang',color:'#3e9e4f'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'bob',color:'#2a1c14'},scale:0.92,seed:61})
    S.sinta=C({name:'sinta',skin:'#d3ab88',top:{kind:'tee',color:'#ef5da8'},pants:{kind:'skirt',color:'#7b2d8b',shoes:'#ffffff',sole:'#e8392c'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.95,seed:23})
    S.ibu=C({name:'ibu',skin:'#d3ab88',top:{kind:'pedagang',color:'#31556e'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'none'},scale:0.92,seed:91})
    S.ibu.wear('hijab','#7b8ba0')
    S.satpam=C({name:'pak-satpam',skin:'#b98b68',top:{kind:'ojek',color:'#1f3a5f'},pants:{kind:'jeans',color:'#22242c',shoes:'#14161c',sole:'#ffffff'},hair:{style:'none'},scale:1.0,seed:47})
    S.satpam.wear('cap','#1f3a5f')
    S.all=[S.mamad,S.budi,S.tini,S.sinta,S.ibu,S.satpam,...L.people]
    S.kota=kotaSet(); scene.add(S.kota)
    S.kalJan=kalender('1 JANUARI','TAHUN BARU!','#e8392c'); scene.add(S.kalJan)
    S.kalDes=kalender('31 DESEMBER','KEMARIN...','#31556e'); scene.add(S.kalDes)
    S.treadmill=treadmill(); scene.add(S.treadmill)
    S.gorengan=gorengan(); scene.add(S.gorengan)
    S.bukuUtang=bukuUtang(); scene.add(S.bukuUtang)
    S.struk=strukPanjang(); scene.add(S.struk)
    S.matahari=matahari(); scene.add(S.matahari)
    S.kamar=kamar(); scene.add(S.kamar)
    S.dompet=dompet(); scene.add(S.dompet)
    S.piring=piringNasi(); scene.add(S.piring)
    S.bukuTerbang=bukuTerbang(); scene.add(S.bukuTerbang)
    S.panggung=panggung(); scene.add(S.panggung)
    S.mikrofon=mikrofon(); scene.add(S.mikrofon)
    S.kamera1=kameraProp(); scene.add(S.kamera1)
    S.kamera2=kameraProp(); scene.add(S.kamera2)
    S.menara=menaraDekat(); scene.add(S.menara)
    S.pintu=pintuKecil(); scene.add(S.pintu)
    S.confetti=confetti(); scene.add(S.confetti)
    S.angkot=angkot(); scene.add(S.angkot)
    S.motor=motor(); scene.add(S.motor)
    S.kucing=kucing(); scene.add(S.kucing)
    S.keringat1=keringatDrop(); scene.add(S.keringat1)
    S.keringat2=keringatDrop(); scene.add(S.keringat2)
    const key=new THREE.DirectionalLight(0xfff0d0,0.95); key.position.set(-14,24,14); scene.add(key)
    const fill=new THREE.DirectionalLight(0xffd9a0,0.5); fill.position.set(14,10,14); scene.add(fill)
    const rim=new THREE.DirectionalLight(0x8fb8e8,0.5); rim.position.set(0,18,-16); scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xcfe4ff,0x6a7a5a,0.65))
    const mkSign=(txt,bg,fg,w=10.5)=>{const s=sign(txt,w,2.0,bg,fg,165); s.userData.carried=true; scene.add(s); return s}
    S.signKepagian=mkSign('KEPAGIAN!','#e8392c','#ffe9a8',9.5)
    S.signDitagih=mkSign('LANGSUNG DITAGIH!','#b03a2e','#ffffff',12.5)
    S.signJanuari=mkSign('SUDAH JANUARI?!','#e8392c','#ffffff',11.5)
    S.signKemarin=mkSign('KEMARIN DESEMBER','#31556e','#bfe8ff',12)
    S.signMundur=mkSign('JAM MUNDUR!','#7b5ea7','#ffffff',10.5)
    S.signOlahraga=mkSign('RESOLUSI OLAHRAGA','#2e7d4f','#ffffff',12.5)
    S.signGorengan=mkSign('BAWA GORENGAN','#c96a2e','#ffe9a8',11)
    S.signBerkeringat=mkSign('SAMPAI BERKERINGAT','#e8392c','#ffffff',12.5)
    S.signNgutang=mkSign('BERHENTI NGUTANG','#b03a2e','#ffe9a8',12)
    S.signBantal=mkSign('SETebal BANTAL'.toUpperCase(),'#7a5230','#ffffff',11)
    S.signStruk=mkSign('STRUK SEPANJANG JALAN','#e8392c','#ffffff',13.5)
    S.signBangun=mkSign('BANGUN PAGI!','#f2a83c','#5f3800',10.5)
    S.signNongkrong=mkSign('MATAHARI NONGKRONG','#f2a83c','#ffffff',13)
    S.signSilau=mkSign('SILAU JANJI SENDIRI','#31556e','#ffe9a8',13)
    S.signHemat=mkSign('RESOLUSI HEMAT','#2e7d4f','#ffffff',11.5)
    S.signDiet=mkSign('RESOLUSI DIET','#57a773','#ffffff',11)
    S.signBuku=mkSign('BUKU MENGEJAR!','#31556e','#ffe9a8',11.5)
    S.signMenoleh=mkSign('SEMUA MENOLEH...','#7b5ea7','#ffffff',12)
    S.signBerani=mkSign('LEBIH BERANI','#e8392c','#ffe9a8',10.5)
    S.signPanggung=mkSign('PANGGUNG MUNCUL!','#b03a2e','#ffffff',12.5)
    S.signMikrofon=mkSign('MIKROFON MENYALA','#31556e','#ffe9a8',12.5)
    S.signKamera=mkSign('SEMUA KAMERA!','#22242c','#ffe9a8',11.5)
    S.signKabur=mkSign('KABUR KE MENARA!','#31556e','#ffffff',12.5)
    S.signHitungan=mkSign('10... 9... 8...','#e8392c','#ffffff',10.5)
    S.props=[S.kota,S.kalJan,S.kalDes,S.treadmill,S.gorengan,S.bukuUtang,S.struk,S.matahari,S.kamar,S.dompet,
      S.piring,S.bukuTerbang,S.panggung,S.mikrofon,S.kamera1,S.kamera2,S.menara,S.pintu,S.confetti,S.angkot,S.motor,
      S.kucing,S.keringat1,S.keringat2,
      S.signKepagian,S.signDitagih,S.signJanuari,S.signKemarin,S.signMundur,S.signOlahraga,S.signGorengan,
      S.signBerkeringat,S.signNgutang,S.signBantal,S.signStruk,S.signBangun,S.signNongkrong,S.signSilau,S.signHemat,
      S.signDiet,S.signBuku,S.signMenoleh,S.signBerani,S.signPanggung,S.signMikrofon,S.signKamera,S.signKabur,S.signHitungan]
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
    const runPose=(c,ry,ph=0)=>{const a=Math.sin(t*11+ph)*34;const leg=Math.sin(t*11+ph)*38;c.pose({armL:[58+a,18],armR:[58-a,18],legL:[leg,3],legR:[-leg,3],head:[-6,ry,sway(2,3)],torso:[13,0,sway(3,3)]});c.touching=true;c.root.position.y+=Math.abs(Math.cos(t*11+ph))*0.22;breathe(c,ry)}
    const acts=[['kepagian','ditagih'],['Kalender','Januari'],['kemarin','Desember'],['mundur','maju'],['olahraga','treadmill'],['lari','gorengan'],['berhenti','berkeringat'],['ngutang','warung'],['buku','bantal'],['Struk','jalan'],['bangun','matahari'],['nongkrong','mengetuk'],['membuka','silau'],['hemat','mengunci'],['diet','berkurang'],['Buku','mengejar'],['menoleh','gue'],['Resolusi','berani'],['Panggung','muncul'],['mendorong','mikrofon'],['gemetar','kamera'],['kabur','menara'],['Pintu','mundur']]
    const n=d.cut(acts[k][0],acts[k][1])
    d.actionAt(acts[k][0],'a1x',()=>{}); d.actionAt(acts[k][1],'a2x',()=>{})
    const K=S.kota.userData
    K.clouds.forEach((cl,i)=>{cl.position.x=-21+i*8.4+Math.sin(t*0.25+i*1.7)*1.3})
    K.tLights.green.material.color.set('#57d977')
    K.warungGlow.material.opacity=0.14+Math.sin(t*4)*0.04
    K.handM.rotation.z=t*0.9; K.handH.rotation.z=t*0.12
    S.kucing.userData.tail.rotation.z=0.7+Math.sin(t*4.2)*0.22
    S.treadmill.userData.stripes.forEach((st,i)=>{st.position.x=-4.6+(((i*1.35+t*5.5)%10.8+10.8)%10.8)})
    S.treadmill.userData.wheels.forEach(w=>{w.rotation.z-=0.0; w.rotation.y=t*4})
    S.treadmill.userData.lamp.material.color.set(Math.sin(t*8)>0?'#ff5a4a':'#ffd94a')
    S.matahari.userData.rays.rotation.z=t*0.35
    S.matahari.userData.armR.rotation.z=-0.35+Math.sin(t*6)*0.35
    S.matahari.userData.glow.material.opacity=0.22+Math.sin(t*3)*0.07
    S.bukuTerbang.userData.wingL.rotation.z=0.25+Math.sin(t*10)*0.45
    S.bukuTerbang.userData.wingR.rotation.z=-0.25-Math.sin(t*10)*0.45
    S.panggung.userData.bulbs.forEach((b,i)=>{b.scale.setScalar(1+Math.sin(t*6+i*1.3)*0.22)})
    S.mikrofon.userData.glow.material.opacity=0.22+Math.sin(t*5)*0.12
    for(const kam of [S.kamera1,S.kamera2]){
      kam.userData.flash.material.opacity=(Math.sin(t*7+kam.position.x)>0.82)?0.85:0.08
      kam.userData.rec.material.color.set(Math.sin(t*4)>0?'#ff3b30':'#7a1712')}
    S.menara.userData.handM.rotation.z=t*1.15
    S.menara.userData.handH.rotation.z=t*0.14
    S.pintu.userData.door.rotation.y=Math.sin(t*22)*0.045
    S.pintu.userData.glow.material.opacity=0.16+Math.abs(Math.sin(t*4))*0.16
    S.confetti.userData.pieces.forEach(p=>{const u=p.userData
      const yy=22-(((u.ph+t*u.sp)%22+22)%22)
      p.position.set(u.x+Math.sin(t*2+u.rot)*0.9,yy,u.z)
      p.rotation.set(t*3+u.rot,t*2.2+u.rot,u.rot)})
    S.struk.userData.segs.forEach((seg,i)=>{seg.position.y=4.6+Math.sin(i*1.25+t*3)*1.7})
    const wide=(side=1)=>cam([side*(4.2-bp*1.0),7.4-bp*0.5,21.5-bp*1.6],[side*bp*0.5,5.6,-1.5],62)
    const mid=(side=1)=>cam([side*(5.8-bp*1.2),6.2-bp*0.4,16.5-bp*1.4],[0.2,5.2,-0.6],58)
    const sky=(side=1)=>cam([side*(3.5-bp*0.8),7.2,24-bp*1.6],[0,10.5,-2],66)

    if(k===0){put(S.kota,0,0,0); put(S.confetti,0,0,2); put(S.signKepagian,-4.5,15.4,-4); put(S.signDitagih,4.8,12.6,-3,0,0.82)
      put(S.kalJan,8.2,1.2,1.8,-10,0.78)
      show(S.mamad,-3.8,0,5.8,14,F(n,['oh','shock','scared'])); point(S.mamad,24)
      show(S.sinta,1.6,0,4.0,-14,F(n,['happy','laugh','oh'])); clap(S.sinta,-12)
      put(S.kucing,-9.2,0,3.8,10,0.95)
      wide(-1)
    }else if(k===1){put(S.kota,0,0,0); put(S.confetti,0,0,2); put(S.signJanuari,0,16.0,-4)
      put(S.kalJan,3.8,0.6,2.2,-8,1.0)
      show(S.mamad,-5.4,0,5.8,16,F(n,['oh','shock','oh'])); point(S.mamad,26)
      show(S.budi,-0.6,0,3.8,10,F(n,['oh','happy','shock'])); gest(S.budi,10)
      wide(1)
    }else if(k===2){put(S.kota,0,0,0); put(S.signKemarin,0,16.0,-4)
      put(S.kalDes,-4.6,0.6,2.0,8,0.95); put(S.kalJan,6.4,0.6,1.2,-10,0.72)
      show(S.mamad,0.8,0,6.0,10,F(n,['oh','sad','oh'])); shrug(S.mamad,10)
      show(S.sinta,7.8,0,4.2,-16,F(n,['oh','shock','sad'])); shy(S.sinta,-14)
      wide(-1)
    }else if(k===3){put(S.kota,0,0,0); put(S.signMundur,-4.8,15.6,-4); put(S.kalJan,8.6,0.8,1.6,-10,0.7)
      show(S.mamad,-4.4,0,5.8,16,F(n,['oh','shock','scared'])); lookUp(S.mamad,14)
      show(S.satpam,1.8,0,4.0,-12,F(n,['oh','shock','oh'])); point(S.satpam,-20)
      sky(1)
    }else if(k===4){put(S.kota,0,0,0); put(S.signOlahraga,0,15.6,-4)
      put(S.treadmill,4.8-bp*2.2,0,6.8,180,0.92)
      show(S.budi,-3.6-bp*1.2,0,5.4,20,F(n,['oh','shock','scared'])); runPose(S.budi,24,1)
      show(S.mamad,-8.2,0,4.2,16,F(n,['oh','shock','oh'])); point(S.mamad,24)
      wide(-1)
    }else if(k===5){put(S.kota,0,0,0); put(S.signGorengan,0,15.6,-4)
      put(S.treadmill,6.6-bp*3.0,0,7.4,180,0.9)
      show(S.budi,-1.2-bp*2.4,0,5.6,22,F(n,['determined','shock','scared'])); runPose(S.budi,26,2)
      put(S.gorengan,-3.4-bp*2.4,5.2,7.6,0,0.95)
      show(S.tini,-8.6,0,3.8,14,F(n,['oh','laugh','happy'])); clap(S.tini,12)
      wide(1)
    }else if(k===6){put(S.kota,0,0,0); put(S.signBerkeringat,0,15.6,-4)
      put(S.treadmill,3.6,0,7.0,180,0.95)
      show(S.budi,-4.2,0,5.4,20,F(n,['scared','shock','sad'])); runPose(S.budi,24,3)
      put(S.keringat1,-2.4,8.6+Math.sin(t*7)*0.5,7.4,0,1.1)
      put(S.keringat2,-5.8,7.8+Math.cos(t*6.4)*0.5,7.2,0,0.9)
      show(S.mamad,8.4,0,4.4,-16,F(n,['oh','smirk','happy'])); gest(S.mamad,-14)
      wide(-1)
    }else if(k===7){put(S.kota,0,0,0); put(S.signNgutang,0,15.6,-4)
      show(S.budi,-2.8,0,5.6,12,F(n,['oh','scared','sad'])); shy(S.budi,10)
      show(S.tini,3.4,0,4.4,-14,F(n,['determined','oh','determined'])); point(S.tini,-22)
      show(S.ibu,7.8,0,3.6,-16,F(n,['determined','oh','oh'])); gest(S.ibu,-14)
      show(S.mamad,-8.0,0,4.4,16,F(n,['oh','shock','oh'])); shrug(S.mamad,14)
      wide(1)
    }else if(k===8){put(S.kota,0,0,0); put(S.signBantal,-3.5,15.6,-4)
      put(S.bukuUtang,5.2,0.4,3.4,-12,1.0)
      show(S.tini,-1.4,0,5.4,16,F(n,['determined','oh','smirk'])); gest(S.tini,14)
      show(S.budi,-6.4,0,4.6,18,F(n,['oh','shock','scared'])); sad(S.budi,16)
      wide(-1)
    }else if(k===9){put(S.kota,0,0,0); put(S.signStruk,0,16.4,-5)
      put(S.struk,0,2.2,7.6,0,1.0)
      show(S.budi,-5.8,0,4.4,16,F(n,['oh','shock','sad'])); point(S.budi,24)
      show(S.ibu,3.6,0,4.0,-14,F(n,['determined','oh','smirk'])); gest(S.ibu,-12)
      show(S.mamad,8.6,0,5.4,-16,F(n,['oh','shock','oh'])); gest(S.mamad,-14)
      sky(1)
    }else if(k===10){put(S.kamar,3.5,0,-1,0,0.82); put(S.signBangun,-4.5,18.6,-3,0,0.85)
      put(S.matahari,9.2,10.3,-3.6,0,0.82)
      show(S.sinta,-5.4,3.8,2.2,14,F(n,['oh','shock','scared'])); shy(S.sinta,12); S.sinta.airborne=true; S.sinta.touching=true
      show(S.mamad,-0.5,0,6.2,16,F(n,['oh','shock','oh'])); point(S.mamad,24)
      cam([-3.0+bp*0.8,7.6,22-bp*1.6],[0,8.0,-2],64)
    }else if(k===11){put(S.kamar,3.5,0,-1,0,0.82); put(S.signNongkrong,-4.0,18.8,-3,0,0.85)
      put(S.matahari,9.2+Math.sin(t*6)*0.35,10.3+Math.cos(t*5)*0.3,-3.2,0,0.9)
      show(S.sinta,-4.8,3.8,2.4,16,F(n,['oh','shock','scared'])); up(S.sinta,14); S.sinta.airborne=true; S.sinta.touching=true
      show(S.mamad,0.8,0,6.2,14,F(n,['oh','shock','oh'])); point(S.mamad,22)
      cam([3.2-bp*0.8,7.8,21.5-bp*1.4],[1.0,8.4,-2],62)
    }else if(k===12){put(S.kamar,3.5,0,-1,0,0.82); put(S.signSilau,-4.0,18.8,-3,0,0.85)
      put(S.matahari,9.6,10.8,-3.4,0,0.95)
      show(S.sinta,-4.2,0,5.6,18,F(n,['shock','scared','oh']))
      S.sinta.pose({armL:[104+sway(1,4),34],armR:[104-sway(1,4),34],head:[16,18,sway(2,3)],torso:[10,0,0]}); breathe(S.sinta,2)
      show(S.mamad,3.6,0,6.4,14,F(n,['oh','smirk','happy'])); gest(S.mamad,12)
      cam([-3.6+bp*0.8,7.6,22-bp*1.5],[0,8.2,-2],63)
    }else if(k===13){put(S.kota,0,0,0); put(S.signHemat,-3.5,15.6,-4)
      put(S.dompet,4.6,0.4,4.6,-10,1.05)
      show(S.budi,-4.6,0,5.6,16,F(n,['oh','shock','sad'])); point(S.budi,24)
      show(S.tini,0.2,0,3.8,-12,F(n,['oh','laugh','happy'])); clap(S.tini,-10)
      wide(1)
    }else if(k===14){put(S.kota,0,0,0); put(S.signDiet,-3.5,15.6,-4)
      put(S.piring,2.8,0,5.4,0,1.05)
      S.piring.userData.nasi.scale.setScalar(Math.max(0.28,1-bp*0.72))
      show(S.budi,-6.2,0,5.2,18,F(n,['oh','shock','sad'])); sad(S.budi,16)
      show(S.sinta,8.6,0,4.2,-16,F(n,['oh','smile','happy'])); gest(S.sinta,-14)
      wide(-1)
    }else if(k===15){put(S.kota,0,0,0); put(S.signBuku,0,15.8,-4)
      put(S.bukuTerbang,3.4-bp*2.6,9.2+Math.sin(t*4)*0.7,5.6,-14,0.92)
      show(S.sinta,-2.6-bp*1.4,0,5.6,20,F(n,['oh','shock','scared'])); runPose(S.sinta,24,4)
      show(S.mamad,6.4,0,4.6,-16,F(n,['oh','shock','oh'])); point(S.mamad,-24)
      wide(1)
    }else if(k===16){put(S.kota,0,0,0); put(S.signMenoleh,0,16.0,-4)
      show(S.mamad,0,0,6.2,8,F(n,['oh','shock','scared'])); shy(S.mamad,6)
      show(S.tini,-6.0,0,4.2,22,F(n,['oh','smile','oh'])); point(S.tini,28)
      show(S.budi,-9.3,0,3.2,24,F(n,['oh','smile','oh'])); gest(S.budi,22)
      show(S.sinta,6.0,0,4.2,-22,F(n,['oh','smile','oh'])); point(S.sinta,-28)
      show(S.satpam,9.3,0,3.2,-24,F(n,['oh','smile','oh'])); gest(S.satpam,-22)
      wide(-1)
    }else if(k===17){put(S.kota,0,0,0); put(S.signBerani,0,15.8,-4); put(S.confetti,0,0,2)
      show(S.mamad,-2.6,0,6.0,12,F(n,['oh','sad','determined'])); shy(S.mamad,10)
      show(S.sinta,4.6,0,4.4,-14,F(n,['oh','smile','happy'])); clap(S.sinta,-12)
      show(S.tini,8.8,0,3.6,-16,F(n,['smile','happy','smile'])); gest(S.tini,-14)
      mid(1)
    }else if(k===18){put(S.kota,0,0,0); put(S.panggung,0,-2.4-bp*0,-1.5,0,0.96); put(S.signPanggung,0,21.5,-4,0,0.9); put(S.confetti,0,0,3)
      show(S.mamad,-5.8,0,7.2,16,F(n,['oh','shock','scared'])); point(S.mamad,24)
      show(S.budi,5.8,0,6.4,-14,F(n,['happy','laugh','happy'])); clap(S.budi,-12)
      cam([-3.8+bp*0.8,8.6,25-bp*1.8],[0,8.2,-1],66)
    }else if(k===19){put(S.kota,0,0,0); put(S.panggung,0,-2.4,-1.5,0,0.96); put(S.signMikrofon,-5.5,21.5,-4,0,0.88); put(S.confetti,0,0,3)
      put(S.mikrofon,2.6,0.35,5.6,0,0.95)
      show(S.mamad,-1.8+bp*1.4,0.4+bp*0.1,6.4,12,F(n,['oh','shock','scared']))
      S.mamad.pose({armL:[66+sway(1,5),30],armR:[66-sway(1,5),30],head:[12,12,sway(2,3)],torso:[9,0,0]}); breathe(S.mamad,2); S.mamad.airborne=true; S.mamad.touching=true
      show(S.tini,-8.6,0,7.0,20,F(n,['determined','smile','happy']))
      S.tini.pose({armL:[92+sway(1,5),18],armR:[92-sway(1,5),18],head:[-6,18,0],torso:[10,0,0]}); breathe(S.tini,1)
      show(S.sinta,8.8,0,6.8,-18,F(n,['happy','laugh','happy'])); clap(S.sinta,-16)
      cam([4.0-bp*0.8,8.4,24.5-bp*1.7],[0,8.0,-1],65)
    }else if(k===20){put(S.kota,0,0,0); put(S.panggung,0,-2.4,-1.5,0,0.96); put(S.signKamera,0,21.5,-4,0,0.9); put(S.confetti,0,0,3)
      put(S.mikrofon,2.4,0.35,5.4,0,0.95)
      put(S.kamera1,-7.8,0,9.2,18,0.95); put(S.kamera2,8.2,0,9.0,-18,0.95)
      show(S.mamad,-1.2+Math.sin(t*13)*0.12,0.5,6.2,10,F(n,['scared','shock','scared']))
      S.mamad.pose({armL:[58+Math.sin(t*13)*7,28],armR:[58-Math.sin(t*13)*7,28],head:[14,10,Math.sin(t*11)*4],torso:[11,0,Math.sin(t*12)*3]}); breathe(S.mamad,2); S.mamad.airborne=true; S.mamad.touching=true
      put(S.keringat1,0.6,8.8,7.4,0,1.0)
      show(S.budi,6.2,0,6.6,-16,F(n,['happy','laugh','happy'])); clap(S.budi,-14)
      cam([-3.6+bp*0.7,8.2,24-bp*1.6],[0,7.8,-1],65)
    }else if(k===21){put(S.kota,0,0,0); put(S.menara,7.5,-6.5,-4,0,0.92); put(S.signKabur,-4.5,16.2,-4)
      show(S.mamad,-2.5+bp*4.2,0+bp*2.2,6.4,20,F(n,['determined','shock','scared'])); runPose(S.mamad,24,5); S.mamad.airborne=true
      show(S.sinta,-8.8,0,4.6,16,F(n,['oh','shock','oh'])); point(S.sinta,24)
      show(S.satpam,10.8,0,5.8,-18,F(n,['oh','shock','oh'])); gest(S.satpam,-16)
      sky(-1)
    }else{put(S.kota,0,0,0); put(S.menara,6.8,-9.5,-5,0,1.02)
      put(S.pintu,5.6,0.2,3.8,-8,0.98)
      put(S.signHitungan,-4.8,16.4,-4,0,0.95)
      show(S.mamad,-3.8,0,6.0,18,F(n,['oh','shock','scared'])); point(S.mamad,26)
      put(S.keringat1,-1.8,8.7,7.2,0,1.05)
      if(n>=1)d.closeUp(S.mamad,{side:-14,tight:1.02}); else mid(-1)
    }
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(((t+i*1.31)%3.7)<0.12)})
    S.mood('day',[0,0,-2])
    S.tone='warm'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'warm',amount:0.35}); captions(env)},
}
