// Episode 49 Semua Orang di Kotaku Tukar Kerjaan! Bagian 1 — tur penemuan pagi.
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
function mangkukBakso(){
  const g=new T.Group()
  const bowl=new T.Mesh(new T.CylinderGeometry(1.55,0.85,1.0,22),mat('#ffffff')); bowl.position.y=0.55; g.add(bowl)
  const soup=new T.Mesh(new T.CylinderGeometry(1.38,1.38,0.22,22),mat('#c96a2e')); soup.position.y=1.08; g.add(soup)
  for(const [dx,dz] of [[-0.6,0.2],[0.45,-0.35],[0.15,0.55],[-0.2,-0.6]]){
    const b=new T.Mesh(new T.SphereGeometry(0.42,14,10),mat('#8a5a3a')); b.position.set(dx,1.28,dz); g.add(b)}
  for(let i=0;i<5;i++) box(g,0.5,0.12,0.16,'#57d977',-0.7+i*0.35,1.42,(i%2?0.35:-0.3))
  const steam=new T.Mesh(new T.SphereGeometry(0.5,12,10),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.7}))
  steam.scale.set(0.6,1.0,0.6); steam.position.set(0.3,2.1,0); g.add(steam)
  box(g,3.6,0.28,3.6,'#3d8bfd',0,0.05,0)
  g.userData={carried:true,steam}; texturize(g); return g
}
function stetoskop(){
  const g=new T.Group()
  const ring=new T.Mesh(new T.TorusGeometry(1.15,0.2,10,28),mat('#22242c')); ring.position.y=1.6; g.add(ring)
  const tube=box(g,0.28,2.4,0.28,'#22242c',1.05,0.2,0); tube.rotation.z=0.35
  const chest=new T.Mesh(new T.CylinderGeometry(0.72,0.72,0.35,20),mat('#cfd6dd',0.35)); chest.rotation.x=Math.PI/2; chest.position.set(1.75,-0.95,0.2); g.add(chest)
  const inner=new T.Mesh(new T.CylinderGeometry(0.45,0.45,0.4,18),new T.MeshBasicMaterial({color:'#e8392c'})); inner.rotation.x=Math.PI/2; inner.position.set(1.75,-0.95,0.25); g.add(inner)
  for(const dx of[-1.05,1.05]){const ear=new T.Mesh(new T.SphereGeometry(0.3,12,10),mat('#cfd6dd',0.35)); ear.position.set(dx,2.65,0); g.add(ear)}
  g.userData={carried:true}; texturize(g); return g
}
function gerobakBakso(){
  const g=new T.Group()
  box(g,9.5,4.6,4.6,'#2e7d4f',0,3.4,0)
  box(g,9.9,0.5,5.0,'#f2c14e',0,5.95,0)
  box(g,8.2,2.6,0.3,'#dff2ff',0,4.6,2.35)
  for(let i=0;i<4;i++) box(g,0.35,2.7,0.35,'#2e7d4f',-3.6+i*2.4,4.6,2.4)
  const pot=new T.Mesh(new T.CylinderGeometry(1.7,1.7,1.9,20),mat('#cfd6dd',0.4)); pot.position.set(-2.4,6.9,0); g.add(pot)
  const soup=new T.Mesh(new T.CylinderGeometry(1.5,1.5,0.25,20),mat('#c96a2e')); soup.position.set(-2.4,7.9,0); g.add(soup)
  for(let i=0;i<3;i++){const b=new T.Mesh(new T.SphereGeometry(0.45,12,10),mat('#8a5a3a')); b.position.set(-3.1+i*0.8,8.15,(i%2?0.5:-0.4)); g.add(b)}
  const steam=new T.Mesh(new T.SphereGeometry(0.65,12,10),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.7}))
  steam.scale.set(0.65,1.1,0.65); steam.position.set(-2.4,9.0,0); g.add(steam)
  for(let i=0;i<4;i++){const jar=new T.Mesh(new T.CylinderGeometry(0.48,0.48,1.05,12),mat(['#e8392c','#f2c14e','#57d977','#ef5da8'][i])); jar.position.set(1.2+i*1.25,6.75,1.2); g.add(jar)}
  const bs=sign('BAKSO DOKTER',8.4,1.7,'#b03a2e','#ffe9a8',150); bs.position.set(0,2.2,2.5); g.add(bs)
  for(const dx of[-3.4,3.4]){const w=new T.Mesh(new T.CylinderGeometry(1.15,1.15,0.5,20),mat('#1c1e26')); w.rotation.x=Math.PI/2; w.position.set(dx,1.15,2.2); g.add(w)}
  box(g,3.4,0.35,0.35,'#7a5230',6.2,3.6,0)
  g.userData={carried:true,steam}; texturize(g); return g
}
function topiKoki(){
  const g=new T.Group()
  const band=new T.Mesh(new T.CylinderGeometry(1.25,1.35,1.5,20),mat('#ffffff')); band.position.y=0.75; g.add(band)
  for(const [dx,dy,r] of [[0,2.1,1.55],[-1.0,1.75,1.0],[1.0,1.75,1.0],[0,2.9,1.05]]){
    const s=new T.Mesh(new T.SphereGeometry(r,16,12),mat('#ffffff')); s.position.set(dx,dy,0); s.scale.y=0.82; g.add(s)}
  g.userData={carried:true}; texturize(g); return g
}
function sendokSayur(){
  const g=new T.Group()
  const handle=box(g,0.34,5.2,0.34,'#cfd6dd',0,1.6,0); handle.rotation.z=0.18
  const cup=new T.Mesh(new T.SphereGeometry(1.25,18,12),mat('#cfd6dd',0.35)); cup.scale.set(1,0.55,1); cup.position.set(-0.5,4.5,0); g.add(cup)
  const soup=new T.Mesh(new T.CylinderGeometry(1.0,1.0,0.2,18),mat('#f2c14e')); soup.position.set(-0.5,4.85,0); g.add(soup)
  g.userData={carried:true}; texturize(g); return g
}
function panciBesar(){
  const g=new T.Group()
  const pot=new T.Mesh(new T.CylinderGeometry(3.1,2.7,3.4,26),mat('#3c4656',0.45)); pot.position.y=1.7; g.add(pot)
  const soup=new T.Mesh(new T.CylinderGeometry(2.85,2.85,0.35,26),mat('#e8a83c')); soup.position.y=3.45; g.add(soup)
  for(let i=0;i<7;i++){const a=i/7*Math.PI*2; const b=new T.Mesh(new T.SphereGeometry(0.42,12,10),mat(i%2?'#57d977':'#e8392c')); b.position.set(Math.cos(a)*1.8,3.72,Math.sin(a)*1.8); g.add(b)}
  for(const dx of[-3.5,3.5]) box(g,1.0,0.4,0.5,'#22242c',dx,2.9,0)
  const steam=new T.Mesh(new T.SphereGeometry(0.9,14,10),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.65}))
  steam.scale.set(0.6,1.05,0.6); steam.position.set(0.6,5.2,0); g.add(steam)
  box(g,7.6,0.9,6.4,'#8a5a2e',0,-0.45,0)
  for(let i=0;i<4;i++){const f=new T.Mesh(new T.ConeGeometry(0.55,1.5,10),new T.MeshBasicMaterial({color:i%2?'#f28c28':'#ffd94a'})); f.position.set(-2.2+i*1.5,-1.35,2.4); g.add(f)}
  g.userData={carried:true,steam}; texturize(g); return g
}
function kertasResep(){
  const g=new T.Group()
  box(g,3.4,4.6,0.22,'#ffffff',0,0,0)
  const hd=sign('RESEP',3.0,1.0,'#ffffff','#b03a2e',170); hd.position.set(0,1.55,0.2); g.add(hd)
  for(let i=0;i<4;i++) box(g,2.4-(i%2)*0.7,0.28,0.14,'#31556e',-0.2+(i%2)*0.3,0.55-i*0.75,0.18)
  const pen=box(g,0.3,3.0,0.3,'#e8392c',2.1,-0.4,0.5); pen.rotation.z=0.5
  g.userData={carried:true}; texturize(g); return g
}
function fotoDinding(col,icon){
  const g=new T.Group()
  box(g,4.4,5.4,0.4,'#7a5230',0,0,0)
  box(g,3.7,4.7,0.45,col,0,0,0.06)
  const head=new T.Mesh(new T.SphereGeometry(0.85,16,12),mat('#f2c14e')); head.position.set(0,1.15,0.5); g.add(head)
  box(g,1.9,1.9,0.5,icon,0,-0.85,0.45)
  box(g,2.6,0.55,0.2,'#fff3cf',0,-2.15,0.4)
  g.userData={carried:true}; texturize(g); return g
}
function papanPengumuman(){
  const g=new T.Group()
  for(const dx of[-5.2,5.2]) box(g,0.7,11,0.7,'#5a4630',dx,5.5,0)
  box(g,14.5,7.6,0.7,'#31556e',0,12.6,0)
  box(g,13.6,6.7,0.75,'#fff3cf',0,12.6,0.08)
  const t1=sign('HARI TUKAR KERJAAN',13.2,2.3,'#b03a2e','#ffe9a8',150); t1.position.set(0,14.6,0.6); g.add(t1)
  const t2=sign('YANG BELUM TUKAR',11.5,1.9,'#fff3cf','#31556e',150); t2.position.set(0,11.9,0.6); g.add(t2)
  const t3=sign('MENGHADAP WALIKOTA',12.2,1.9,'#fff3cf','#b03a2e',150); t3.position.set(0,9.9,0.6); g.add(t3)
  for(const dx of[-6.4,6.4]){const lamp=new T.Mesh(new T.SphereGeometry(0.6,14,10),new T.MeshBasicMaterial({color:'#ffe9a8'})); lamp.position.set(dx,17.2,0.4); g.add(lamp)}
  g.userData={carried:true}; texturize(g); return g
}
function mejaWalikota(){
  const g=new T.Group()
  // kursi besar
  box(g,7.6,11.5,1.2,'#7b2d8b',0,8.6,-3.4)
  box(g,8.4,1.4,1.6,'#c9a24a',0,14.9,-3.4)
  for(const dx of[-3.4,3.4]){const s=new T.Mesh(new T.SphereGeometry(0.85,14,10),mat('#c9a24a',0.35)); s.position.set(dx,16.1,-3.4); g.add(s)}
  box(g,6.8,1.1,4.6,'#8a2d6b',0,3.4,-1.6)
  for(const dx of[-3.0,3.0]) box(g,1.1,3.4,1.1,'#5a4630',dx,1.7,-1.6)
  // meja besar
  box(g,15,0.9,5.6,'#7a5230',0,4.6,2.2)
  box(g,14,3.8,4.8,'#8a5f33',0,2.3,2.2)
  for(let i=0;i<4;i++) box(g,2.7,2.6,0.3,'#75562f',-5.1+i*3.4,2.3,4.75)
  const plate=sign('WALIKOTA',7.5,1.6,'#c9a24a','#5a4630',160); plate.position.set(0,4.0,4.95); g.add(plate)
  // tumpukan kertas + lampu meja
  for(let i=0;i<4;i++){const p=box(g,3.2,0.22,4.2,'#ffffff',-5.2,5.2+i*0.24,2.2); p.rotation.y=(i-1.5)*0.12}
  box(g,0.35,2.8,0.35,'#2e7d4f',5.6,6.4,2.0)
  const shade=new T.Mesh(new T.ConeGeometry(1.5,1.3,18),mat('#2e7d4f',0.5)); shade.position.set(5.6,8.1,2.0); g.add(shade)
  const lamp=new T.Mesh(new T.SphereGeometry(0.65,14,10),new T.MeshBasicMaterial({color:'#ffe9a8'})); lamp.position.set(5.6,7.6,2.0); g.add(lamp)
  g.userData={carried:true}; texturize(g); return g
}
function stempelBesar(){
  const g=new T.Group()
  const knob=new T.Mesh(new T.SphereGeometry(1.05,16,12),mat('#b03a2e')); knob.position.y=3.4; g.add(knob)
  box(g,0.85,2.2,0.85,'#7a5230',0,1.9,0)
  box(g,3.6,1.1,2.6,'#31556e',0,0.55,0)
  box(g,3.2,0.35,2.2,'#e8392c',0,-0.05,0)
  const pad=box(g,4.6,0.4,3.4,'#22242c',0,-0.45,0)
  g.userData={carried:true}; texturize(g); return g
}
function dasi(){
  const g=new T.Group()
  box(g,0.85,0.85,0.4,'#b03a2e',0,0.9,0)
  const blade=box(g,0.95,2.6,0.35,'#e8392c',0,-0.7,0); blade.rotation.z=0.06
  const tip=new T.Mesh(new T.ConeGeometry(0.68,1.1,4),mat('#e8392c')); tip.rotation.z=Math.PI; tip.rotation.y=D(45); tip.position.set(0,-2.45,0); g.add(tip)
  g.userData={carried:true}; texturize(g); return g
}
function interiorUmum(o){
  const g=new T.Group()
  box(g,52,0.4,30,o.floor,0,-0.2,2)
  for(let i=-6;i<=6;i++) box(g,0.22,0.46,28,o.floorLine,i*3.8,-0.16,2)
  box(g,52,30,1.2,o.wall,0,15,-9)
  for(let r=0;r<11;r++) box(g,52,0.35,0.3,r%2?o.wallLine:o.wallAlt,0,1.6+r*2.7,-8.3)
  for(const wx of[-16,16]){
    box(g,6.6,9.6,0.5,'#7a5230',wx,16.5,-8.2)
    box(g,5.4,8.4,0.55,'#bfe8ff',wx,16.5,-8.1)
    box(g,0.45,8.4,0.6,'#7a5230',wx,16.5,-8.05); box(g,5.4,0.45,0.6,'#7a5230',wx,16.5,-8.05)
    box(g,7.2,0.6,1.4,'#7a5230',wx,11.5,-7.9)
    for(let i=0;i<3;i++){const pot=new T.Mesh(new T.CylinderGeometry(0.55,0.42,0.9,10),mat('#b03a2e')); pot.position.set(wx-2+i*2,12.25,-7.9); g.add(pot)
      const leaf=new T.Mesh(new T.SphereGeometry(0.75,12,10),mat('#3e9e4f')); leaf.position.set(wx-2+i*2,13.15,-7.9); g.add(leaf)}}
  const lamps=[]
  for(const lx of[-10,10]){box(g,0.18,6.5,0.18,'#5a4630',lx,26.5,-4)
    const shade=new T.Mesh(new T.ConeGeometry(1.7,1.5,18),mat(o.lamp,0.5)); shade.position.set(lx,23.6,-4); g.add(shade)
    const lamp=new T.Mesh(new T.SphereGeometry(0.95,16,12),new T.MeshBasicMaterial({color:'#ffe9a8'})); lamp.position.set(lx,22.8,-4); g.add(lamp); lamps.push(lamp)
    const glow=new T.Mesh(new T.SphereGeometry(3.6,18,12),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.15})); glow.position.copy(lamp.position); g.add(glow)}
  const bs=sign(o.title,13,2.2,o.titleBg,'#ffe9a8',150); bs.position.set(0,24.6,-8.1); g.add(bs)
  g.userData={carried:true,lamps}
  texturize(g); return g
}
function rakJars(cols){
  const g=new T.Group()
  for(const y of[0,3.6,7.2]) box(g,12,0.5,2.6,'#7a5230',0,y,0)
  for(let r=0;r<3;r++)for(let i=0;i<5;i++){
    const jar=new T.Mesh(new T.CylinderGeometry(0.78,0.78,1.9,12),mat(cols[(r+i)%cols.length])); jar.position.set(-4.6+i*2.3,1.25+r*3.6,0); g.add(jar)
    box(g,1.0,0.5,0.15,'#fff3cf',-4.6+i*2.3,1.1+r*3.6,0.82)}
  g.userData={carried:true}; texturize(g); return g
}
function mejaKursi(col='#a8763e'){
  const g=new T.Group()
  box(g,5.2,0.55,3.4,col,0,2.7,0)
  for(const dx of[-2.2,2.2])for(const dz of[-1.3,1.3]) box(g,0.45,2.7,0.45,'#7a5230',dx,1.35,dz)
  box(g,2.6,0.5,2.4,col,0,1.7,3.1)
  box(g,2.6,3.0,0.4,col,0,3.6,4.2)
  for(const dx of[-1.0,1.0])for(const dz of[2.2,4.0]) box(g,0.4,1.7,0.4,'#7a5230',dx,0.85,dz)
  g.userData={carried:true}; texturize(g); return g
}
function papanTulis(){
  const g=new T.Group()
  box(g,16,8.6,0.6,'#7a5230',0,0,0)
  box(g,15,7.6,0.65,'#1f5c46',0,0,0.06)
  const t=sign('2 x 3 = 6',10,2.6,'#1f5c46','#ffffff',190); t.position.set(0,1.6,0.55); g.add(t)
  for(let i=0;i<3;i++) box(g,9-i*1.6,0.3,0.15,'#dff2ff',-1.5,-0.9-i*1.1,0.48)
  box(g,15.4,0.55,1.2,'#a8763e',0,-4.6,0.4)
  for(let i=0;i<3;i++) box(g,1.4,0.3,0.3,'#ffffff',-4+i*2.2,-4.2,0.7)
  g.userData={carried:true}; texturize(g); return g
}
function klaksonBesar(){
  const g=new T.Group()
  const cone=new T.Mesh(new T.ConeGeometry(1.9,3.6,20),mat('#e8392c',0.4)); cone.rotation.z=-Math.PI/2; cone.position.x=1.2; g.add(cone)
  const bulb=new T.Mesh(new T.SphereGeometry(1.05,16,12),mat('#f2c14e')); bulb.position.x=-1.5; g.add(bulb)
  const bell=new T.Mesh(new T.SphereGeometry(1.15,16,12),mat('#c9a24a',0.35)); bell.scale.y=1.2; bell.position.set(0.4,3.1,0); g.add(bell)
  box(g,0.4,1.2,0.4,'#7a5230',0.4,4.5,0)
  g.userData={carried:true,bell}; texturize(g); return g
}
export default {
  async create({THREE,scene,render}){
    setThree(THREE); await loadFonts()
    await loadModels(['rumah_kampung','house_suburban','pagar_kebun','mailbox','flower_planter'])
    const w=world({kind:'suburb',theme:'day',seed:4949,clearStage:{x:0,z:0,rx:38,rz:30}})
    scene.add(w.root); w.root.visible=false; scene.fog=w.fog
    const S={mood:w.mood,mouth:await loadMouth(),world:w}
    const L=life(w,{people:0,cars:0,seed:494,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
    const C=(o)=>{const c=Classic(o); scene.add(c.root); return c}
    S.mamad=C({name:'mamad',skin:'#c98d5f',top:{kind:'hoodie',color:'#f06423'},pants:{kind:'jeans',color:'#2b3a55',shoes:'#f2f2f2',sole:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:0.95,seed:11})
    S.tini=C({name:'bu-tini-dokter',skin:'#d3ab88',top:{kind:'tee',color:'#ffffff'},pants:{kind:'skirt',color:'#31556e',shoes:'#ffffff'},hair:{style:'bob',color:'#2a1c14'},scale:0.92,seed:61})
    S.dokter=C({name:'dokter-bakso',skin:'#d3ab88',top:{kind:'pedagang',color:'#2e7d4f'},pants:{kind:'jeans',color:'#3a3f4a',shoes:'#ffffff'},hair:{style:'short',color:'#1d1a1c'},scale:0.94,seed:71})
    S.dokter.wear('glasses','#22242c')
    S.sopir=C({name:'sopir-guru',skin:'#b98b68',top:{kind:'tee',color:'#3d8bfd'},pants:{kind:'jeans',color:'#2b3a55',shoes:'#ffffff'},hair:{style:'none'},scale:0.96,seed:37})
    S.sopir.wear('cap','#f2c14e')
    S.guru=C({name:'guru-sopir',skin:'#d3ab88',top:{kind:'tee',color:'#ef5da8'},pants:{kind:'skirt',color:'#7b2d8b',shoes:'#ffffff',sole:'#e8392c'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.94,seed:23})
    S.satpam=C({name:'satpam-koki',skin:'#b98b68',top:{kind:'ojek',color:'#1f3a5f'},pants:{kind:'jeans',color:'#22242c',shoes:'#14161c',sole:'#ffffff'},hair:{style:'none'},scale:1.0,seed:47})
    S.koki=C({name:'koki-satpam',skin:'#d3ab88',top:{kind:'tee',color:'#ffffff'},pants:{kind:'jeans',color:'#22242c',shoes:'#14161c',sole:'#ffffff'},hair:{style:'short',color:'#2a1c14'},scale:0.96,seed:53})
    S.sinta=C({name:'sinta',skin:'#d3ab88',top:{kind:'tee',color:'#57d977'},pants:{kind:'skirt',color:'#31556e',shoes:'#ffffff'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.9,seed:29})
    S.budi=C({name:'budi',skin:'#c98d5f',top:{kind:'tee',color:'#f2c14e'},pants:{kind:'jeans',color:'#3a3f4a',shoes:'#ffffff'},hair:{style:'messy',color:'#1d1a1c'},scale:0.9,seed:41})
    S.ibu=C({name:'ibu',skin:'#d3ab88',top:{kind:'pedagang',color:'#7b5ea7'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'none'},scale:0.92,seed:91})
    S.ibu.wear('hijab','#7b8ba0')
    S.murid1=C({name:'murid1',skin:'#d3ab88',top:{kind:'tee',color:'#ffffff'},pants:{kind:'jeans',color:'#b03a2e',shoes:'#ffffff'},hair:{style:'short',color:'#1d1a1c'},scale:0.72,seed:13})
    S.murid2=C({name:'murid2',skin:'#c98d5f',top:{kind:'tee',color:'#ffffff'},pants:{kind:'skirt',color:'#b03a2e',shoes:'#ffffff'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.72,seed:17})
    S.all=[S.mamad,S.tini,S.dokter,S.sopir,S.guru,S.satpam,S.koki,S.sinta,S.budi,S.ibu,S.murid1,S.murid2,...L.people]
    S.kota=kotaSet(); scene.add(S.kota)
    S.warung=interiorUmum({floor:'#8a6a42',floorLine:'#75562f',wall:'#f2d38a',wallLine:'#e0b96a',wallAlt:'#ffe2a8',lamp:'#2e7d4f',title:'WARUNG BU TINI',titleBg:'#2e7d4f'}); scene.add(S.warung)
    S.kelas=interiorUmum({floor:'#a8763e',floorLine:'#8a5f33',wall:'#cfe8d8',wallLine:'#a8d8b8',wallAlt:'#dff2e4',lamp:'#31556e',title:'RUANG KELAS',titleBg:'#31556e'}); scene.add(S.kelas)
    S.dapur=interiorUmum({floor:'#9aa0aa',floorLine:'#7d838e',wall:'#f2e2c8',wallLine:'#e0c8a0',wallAlt:'#fff3cf',lamp:'#b03a2e',title:'DAPUR KOTA',titleBg:'#b03a2e'}); scene.add(S.dapur)
    S.balai=interiorUmum({floor:'#b03a2e',floorLine:'#8f2d24',wall:'#e8d8b8',wallLine:'#d9c49a',wallAlt:'#f2e6cc',lamp:'#c9a24a',title:'BALAI KOTA',titleBg:'#7b2d8b'}); scene.add(S.balai)
    S.rakWarung=rakJars(['#e8392c','#f2c14e','#57d977','#3d8bfd','#ef5da8']); scene.add(S.rakWarung)
    S.rakDapur=rakJars(['#f28c28','#57d977','#e8392c','#f2c14e','#0e7c86']); scene.add(S.rakDapur)
    S.meja1=mejaKursi(); scene.add(S.meja1)
    S.meja2=mejaKursi('#8a5f33'); scene.add(S.meja2)
    S.meja3=mejaKursi(); scene.add(S.meja3)
    S.papanTulis=papanTulis(); scene.add(S.papanTulis)
    S.mangkuk=mangkukBakso(); scene.add(S.mangkuk)
    S.mangkuk2=mangkukBakso(); scene.add(S.mangkuk2)
    S.stetoskop=stetoskop(); scene.add(S.stetoskop)
    S.gerobak=gerobakBakso(); scene.add(S.gerobak)
    S.topiKoki=topiKoki(); scene.add(S.topiKoki)
    S.sendok=sendokSayur(); scene.add(S.sendok)
    S.panci=panciBesar(); scene.add(S.panci)
    S.resep=kertasResep(); scene.add(S.resep)
    S.foto1=fotoDinding('#bfe0f4','#ffffff'); scene.add(S.foto1)
    S.foto2=fotoDinding('#ffe2a8','#2e7d4f'); scene.add(S.foto2)
    S.foto3=fotoDinding('#f2c8dc','#1f3a5f'); scene.add(S.foto3)
    S.papan=papanPengumuman(); scene.add(S.papan)
    S.mejaWalikota=mejaWalikota(); scene.add(S.mejaWalikota)
    S.stempel=stempelBesar(); scene.add(S.stempel)
    S.dasi=dasi(); scene.add(S.dasi)
    S.klakson=klaksonBesar(); scene.add(S.klakson)
    S.spark=sparkleBesar(); scene.add(S.spark)
    S.confetti=confetti(); scene.add(S.confetti)
    S.angkot=angkot(); scene.add(S.angkot)
    S.kucing=kucing(); scene.add(S.kucing)
    const key=new THREE.DirectionalLight(0xfff0d0,0.95); key.position.set(-14,24,14); scene.add(key)
    const fill=new THREE.DirectionalLight(0xffd9a0,0.5); fill.position.set(14,10,14); scene.add(fill)
    const rim=new THREE.DirectionalLight(0x8fb8e8,0.5); rim.position.set(0,18,-16); scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xcfe4ff,0x6a7a5a,0.65))
    const mkSign=(txt,bg,fg,w=10.5)=>{const s=sign(txt,w,2.0,bg,fg,165); s.userData.carried=true; scene.add(s); return s}
    S.sTukar=mkSign('TUKAR PEKERJAAN!','#b03a2e','#ffe9a8',11.5)
    S.sCuma=mkSign('CUMA GUE SADAR','#31556e','#ffe9a8',11)
    S.sJas=mkSign('JAS DOKTER!','#ffffff','#b03a2e',10)
    S.sPeriksa=mkSign('PERIKSA BAKSO','#31556e','#ffffff',11)
    S.sSambal=mkSign('KURANG SAMBAL!','#e8392c','#ffffff',11)
    S.sTukang=mkSign('TUKANG BAKSO BARU','#2e7d4f','#ffe9a8',12)
    S.sResep=mkSign('TULIS RESEP','#ffffff','#b03a2e',10.5)
    S.sObat=mkSign('BAKSO = OBAT','#b03a2e','#ffe9a8',10.5)
    S.sGuru=mkSign('SOPIR JADI GURU','#31556e','#ffe9a8',11.5)
    S.sBel=mkSign('KLAKSON = BEL!','#e8392c','#ffffff',11)
    S.sBaris=mkSign('BERBARIS RAPI','#2e7d4f','#ffffff',11)
    S.sSopir=mkSign('GURU JADI SOPIR','#ef5da8','#ffffff',11.5)
    S.sKali=mkSign('AJAR PERKALIAN','#31556e','#ffe9a8',11.5)
    S.sEnam=mkSign('2 x 3 = 6!','#2e7d4f','#ffffff',9.5)
    S.sKoki=mkSign('SATPAM JADI KOKI','#1f3a5f','#ffe9a8',12)
    S.sAduk=mkSign('ADUK PANCI BESAR','#b03a2e','#ffffff',12)
    S.sSatpam=mkSign('KOKI JADI SATPAM','#ffffff','#1f3a5f',12)
    S.sDulu=mkSign('SEJAK DULU!','#7b5ea7','#ffffff',10.5)
    S.sFoto=mkSign('FOTO IKUT BERUBAH','#31556e','#ffe9a8',12.5)
    S.sBingung=mkSign('MEREKA BINGUNG','#31556e','#bfe8ff',11.5)
    S.sWalikota=mkSign('WALIKOTA BARU?!','#7b2d8b','#ffe9a8',11.5)
    S.props=[S.kota,S.warung,S.kelas,S.dapur,S.balai,S.rakWarung,S.rakDapur,S.meja1,S.meja2,S.meja3,S.papanTulis,
      S.mangkuk,S.mangkuk2,S.stetoskop,S.gerobak,S.topiKoki,S.sendok,S.panci,S.resep,S.foto1,S.foto2,S.foto3,
      S.papan,S.mejaWalikota,S.stempel,S.dasi,S.klakson,S.spark,S.confetti,S.angkot,S.kucing,
      S.sTukar,S.sCuma,S.sJas,S.sPeriksa,S.sSambal,S.sTukang,S.sResep,S.sObat,S.sGuru,S.sBel,S.sBaris,S.sSopir,
      S.sKali,S.sEnam,S.sKoki,S.sAduk,S.sSatpam,S.sDulu,S.sFoto,S.sBingung,S.sWalikota]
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
    const carry=(c,ry)=>{const a=sway(ry,2);c.pose({armL:[66+a,24],armR:[66-a,24],head:[-4+sway(1,2),ry,sway(2,2)],torso:[3,0,0]});breathe(c,ry)}
    const stir=(c,ry)=>{const a=Math.sin(t*5.2)*34,b=Math.cos(t*5.2)*20
      c.pose({armL:[40+b,18],armR:[88+a,12],head:[12+sway(1,2),ry,sway(2,3)],torso:[11,sway(3,5),0]});breathe(c,ry)}
    const write=(c,ry)=>{const a=Math.sin(t*8)*18
      c.pose({armL:[58,22],armR:[76+a,10],head:[16+sway(1,2),ry,0],torso:[10,sway(3,3),0]});breathe(c,ry)}
    const drive=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[82+a,26],armR:[82-a,26],head:[-6+sway(1,2),ry,sway(2,2)],torso:[5,sway(3,3),0]});breathe(c,ry)}
    const acts=[['Pagi','tukar'],['cuma','aneh'],['memakai','warung'],['memeriksa','stetoskop'],['Diagnosisnya','sambal'],['Dokter','bakso'],['menulis','menyajikan'],['obat','antre'],['Sopir','guru'],['Klaksonnya','bel'],['berbaris','penumpang'],['guru','sopir'],['mengajar','menyetir'],['menjawab','enam'],['Satpam','koki'],['mengaduk','berjaga'],['memeriksa','sendok'],['merasa','dulu'],['Foto','berubah'],['tanya','bingung'],['Papan','tukar'],['menoleh','walikota'],['Kucing','stempelnya']]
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
    S.mangkuk.userData.steam.position.y=2.1+Math.sin(t*3)*0.22
    S.mangkuk2.userData.steam.position.y=2.1+Math.cos(t*3.2)*0.22
    S.gerobak.userData.steam.position.y=9.0+Math.sin(t*2.6)*0.3
    S.panci.userData.steam.position.y=5.2+Math.sin(t*2.8)*0.35
    S.klakson.userData.bell.rotation.z=Math.sin(t*9)*0.22
    const wide=(side=1)=>cam([side*2.2-bp*0.6*side,7.4-bp*0.5,20.5-bp*1.4],[-0.8,5.8,-1.5],62)
    const mid=(side=1)=>cam([side*2.6-bp*0.8*side,6.6-bp*0.4,18-bp*1.4],[-0.6,5.6,-0.6],58)
    const inCam=(side=1)=>cam([side*1.0-bp*0.5*side-0.8,7.6-bp*0.3,23-bp*1.2],[-0.9,7.0,-2],62)
    const kotaSign=(s)=>{put(S.kota,0,0,0); if(s)put(s,0,15.6,-4)}
    const warungSet=(s)=>{put(S.warung,0,0,0); put(S.rakWarung,-10.2,3.2,-6.8,0,0.92); put(S.meja1,-9.5,0,1.5,12,0.95); put(S.meja2,9.8,0,0.8,-14,0.95); if(s)put(s,-1.2,13.7,-4.5,0,0.92)}
    const kelasSet=(s)=>{put(S.kelas,0,0,0); put(S.papanTulis,0,13.2,-7.6); put(S.meja1,-8.8,0,2.5,8,0.95); put(S.meja2,9.2,0,2.0,-8,0.95); put(S.meja3,0,0,-1.8,0,0.9); if(s)put(s,-1.2,20.2,-4.5,0,0.92)}
    const dapurSet=(s)=>{put(S.dapur,0,0,0); put(S.rakDapur,10.4,3.2,-6.8,0,0.92); put(S.meja1,-10,0,1.2,10,0.95); if(s)put(s,-1.2,13.7,-4.5,0,0.92)}

    if(k===0){kotaSign(S.sTukar); put(S.angkot,10.5,0,-0.6,0,0.8)
      show(S.mamad,-2.6,0,6.8,14,F(n,['oh','shock','oh'])); up(S.mamad,12)
      show(S.tini,-8.6,0,5.2,18,F(n,['smile','happy','smile'])); gest(S.tini,16)
      put(S.stetoskop,-8.6,3.0,6.7,0,0.66)
      show(S.sopir,4.2,0,5.4,-14,F(n,['smile','happy','smile'])); gest(S.sopir,-12)
      wide(1)
    }else if(k===1){kotaSign(S.sCuma)
      show(S.mamad,-2.8,0,6.8,14,F(n,['oh','shock','scared'])); shrug(S.mamad,12)
      show(S.tini,-8.8,0,5.2,18,F(n,['smile','happy','smile'])); gest(S.tini,16)
      show(S.dokter,3.4,0,5.2,-14,F(n,['smile','happy','smile'])); carry(S.dokter,-12)
      put(S.mangkuk,3.4,3.1,6.7,0,0.72)
      show(S.satpam,9.2,0,4.8,-18,F(n,['smile','happy','smile'])); gest(S.satpam,-16)
      put(S.topiKoki,9.2,6.55,4.8,0,0.85)
      wide(-1)
    }else if(k===2){warungSet(S.sJas)
      show(S.tini,0.4,0,5.6,12,F(n,['smile','happy','smile'])); gest(S.tini,10)
      put(S.stetoskop,0.4,3.1,7.1,0,0.72)
      show(S.mamad,-6.4,0,6.4,18,F(n,['oh','shock','oh'])); point(S.mamad,26)
      put(S.mangkuk,5.6,2.9,5.4,0,0.95)
      show(S.sinta,10.6,0,4.6,-16,F(n,['oh','smile','happy'])); gest(S.sinta,-14)
      inCam(1)
    }else if(k===3){warungSet(S.sPeriksa)
      show(S.tini,-1.2,0,5.4,14,F(n,['determined','oh','determined'])); stir(S.tini,12)
      put(S.mangkuk,3.2,2.6,6.2,0,1.15)
      put(S.stetoskop,1.2,3.6,7.3,0,0.85)
      show(S.mamad,-7.2,0,6.4,18,F(n,['oh','shock','oh'])); gest(S.mamad,16)
      inCam(-1)
    }else if(k===4){warungSet(S.sSambal)
      show(S.tini,-1.6,0,5.6,14,F(n,['determined','smirk','smile'])); point(S.tini,22)
      put(S.mangkuk,3.4,2.6,6.2,0,1.2)
      put(S.spark,3.4,6.4,6.4,0,0.9)
      show(S.mamad,-7.4,0,6.4,18,F(n,['oh','shock','laugh'])); gest(S.mamad,16)
      inCam(1)
    }else if(k===5){kotaSign(S.sTukang); put(S.gerobak,2.4,0,0.2,0,0.92)
      show(S.dokter,-3.4,0,6.2,16,F(n,['smile','happy','smile'])); gest(S.dokter,14)
      show(S.mamad,-9.2,0,6.6,18,F(n,['oh','shock','oh'])); point(S.mamad,26)
      wide(-1)
    }else if(k===6){kotaSign(S.sResep); put(S.gerobak,5.2,0,-0.4,0,0.95)
      show(S.dokter,-2.2,0,6.0,14,F(n,['determined','oh','smile'])); write(S.dokter,12)
      put(S.resep,1.2,4.4,6.9,0,0.95)
      show(S.mamad,-8.2,0,6.6,18,F(n,['oh','shock','oh'])); gest(S.mamad,16)
      wide(1)
    }else if(k===7){kotaSign(S.sObat); put(S.gerobak,8.6,0,-0.6,0,0.92)
      show(S.dokter,2.2,0,5.6,14,F(n,['smile','happy','smile'])); carry(S.dokter,12)
      put(S.mangkuk,2.2,2.35,7.3,0,0.68)
      show(S.sinta,-3.2,0,6.2,14,F(n,['happy','laugh','happy'])); carry(S.sinta,12)
      put(S.mangkuk2,-3.2,2.3,7.8,0,0.64)
      show(S.budi,-8.4,0,5.8,16,F(n,['smile','happy','smile'])); gest(S.budi,14)
      show(S.mamad,-13.1,0,5.1,18,F(n,['oh','shock','oh'])); shrug(S.mamad,16)
      wide(-1)
    }else if(k===8){kelasSet(S.sGuru)
      show(S.sopir,-1.6,0,4.6,12,F(n,['smile','happy','smile'])); point(S.sopir,20)
      show(S.murid1,-7.6,0,6.6,16,F(n,['oh','smile','happy'])); gest(S.murid1,14)
      show(S.murid2,4.8,0,6.4,-14,F(n,['oh','smile','happy'])); gest(S.murid2,-12)
      show(S.mamad,10.4,0,6.0,-18,F(n,['oh','shock','oh'])); shrug(S.mamad,-16)
      inCam(1)
    }else if(k===9){kelasSet(S.sBel)
      show(S.sopir,-2.4,0,5.0,14,F(n,['determined','smile','happy'])); up(S.sopir,12)
      put(S.klakson,3.6,4.4,6.2,0,0.78)
      show(S.murid1,-8.2,0,6.6,16,F(n,['oh','shock','happy'])); up(S.murid1,14)
      show(S.murid2,8.6,0,6.2,-16,F(n,['oh','shock','happy'])); up(S.murid2,-14)
      inCam(-1)
    }else if(k===10){kelasSet(S.sBaris)
      show(S.murid1,-6.8,0,6.8,14,F(n,['smile','happy','smile'])); gest(S.murid1,12)
      show(S.murid2,-1.2,0,6.2,10,F(n,['smile','happy','smile'])); gest(S.murid2,8)
      show(S.sinta,4.6,0,6.6,-12,F(n,['smile','happy','smile'])); gest(S.sinta,-10)
      show(S.sopir,10.2,0,5.2,-18,F(n,['determined','smile','happy'])); point(S.sopir,-26)
      inCam(1)
    }else if(k===11){kotaSign(S.sSopir); put(S.angkot,4.6,0,0.2,0,0.95)
      show(S.guru,-3.6,0,6.2,16,F(n,['smile','happy','smile'])); drive(S.guru,14)
      show(S.mamad,-9.2,0,7.1,18,F(n,['oh','shock','oh'])); point(S.mamad,26)
      wide(1)
    }else if(k===12){kotaSign(S.sKali); put(S.angkot,-6+bp*11,0,0.4,0,0.9)
      S.angkot.userData.wheels.forEach(w=>{w.rotation.z=-t*5})
      show(S.guru,-3.6+bp*2.6,0,6.4,16,F(n,['determined','smile','happy'])); drive(S.guru,14)
      show(S.sinta,6.4,0,6.0,-14,F(n,['oh','smile','happy'])); gest(S.sinta,-12)
      show(S.budi,11.4,0,5.4,-18,F(n,['oh','smile','happy'])); gest(S.budi,-16)
      wide(-1)
    }else if(k===13){kotaSign(S.sEnam); put(S.angkot,7.8,0,-0.4,0,0.9)
      show(S.sinta,-6.8,0,6.4,16,F(n,['happy','laugh','happy'])); clap(S.sinta,14)
      show(S.budi,-1.4,0,6.8,12,F(n,['happy','laugh','happy'])); clap(S.budi,10)
      show(S.ibu,3.8,0,6.2,-12,F(n,['happy','laugh','happy'])); clap(S.ibu,-10)
      show(S.guru,-10.8,0,5.4,18,F(n,['smile','happy','smile'])); gest(S.guru,16)
      wide(1)
    }else if(k===14){dapurSet(S.sKoki); put(S.panci,4.8,1.6,2.2,0,1.0)
      show(S.satpam,-2.6,0,6.0,14,F(n,['smile','happy','smile'])); gest(S.satpam,12)
      put(S.topiKoki,-2.6,6.6,6.0,0,0.95)
      show(S.mamad,-8.6,0,6.6,18,F(n,['oh','shock','oh'])); point(S.mamad,26)
      inCam(-1)
    }else if(k===15){dapurSet(S.sAduk); put(S.panci,3.6,1.6,2.6,0,1.1)
      show(S.satpam,-2.8,0,6.0,14,F(n,['determined','smile','happy'])); stir(S.satpam,12)
      put(S.topiKoki,-2.8,6.6,6.0,0,0.95)
      put(S.sendok,0.6,3.4,6.8,0,0.95); S.sendok.rotation.z=Math.sin(t*5.2)*0.18
      show(S.mamad,-8.8,0,6.6,18,F(n,['oh','shock','oh'])); gest(S.mamad,16)
      inCam(1)
    }else if(k===16){kotaSign(S.sSatpam)
      show(S.koki,-2.8,0,6.0,14,F(n,['determined','smile','happy'])); point(S.koki,22)
      put(S.sendok,1.4,2.6,7.0,0,0.95)
      show(S.budi,5.8,0,6.2,-14,F(n,['oh','shock','smile'])); shrug(S.budi,-12)
      show(S.mamad,-8.8,0,6.6,18,F(n,['oh','shock','oh'])); gest(S.mamad,16)
      wide(-1)
    }else if(k===17){kotaSign(S.sDulu); put(S.foto1,-15.5,11.5,-4.5,8,0.95); put(S.foto2,15.5,11.5,-4.5,-8,0.95)
      show(S.tini,-5.4,0,5.8,16,F(n,['smile','happy','smile'])); gest(S.tini,14)
      put(S.stetoskop,-5.4,3.0,7.3,0,0.66)
      show(S.satpam,0.6,0,6.2,10,F(n,['smile','happy','smile'])); gest(S.satpam,8)
      put(S.topiKoki,0.2,6.6,6.2,0,0.9)
      show(S.guru,6.0,0,5.6,-14,F(n,['smile','happy','smile'])); drive(S.guru,-12)
      show(S.mamad,-10.7,0,5.5,18,F(n,['oh','shock','oh'])); shrug(S.mamad,16)
      wide(1)
    }else if(k===18){warungSet(S.sFoto)
      put(S.foto1,-7.6,9.8,-5.2,0,1.05); put(S.foto2,0.2,10.6,-5.4,0,1.15); put(S.foto3,8.0,9.8,-5.2,0,1.05)
      put(S.spark,0.2,14.6,-3.4,0,0.8)
      show(S.mamad,-3.8,0,6.6,16,F(n,['oh','shock','oh'])); point(S.mamad,24)
      show(S.tini,3.4,0,5.8,-12,F(n,['smile','happy','smile'])); gest(S.tini,-10)
      inCam(-1)
    }else if(k===19){kotaSign(S.sBingung)
      show(S.mamad,-3.2,0,6.8,14,F(n,['determined','oh','shock'])); gest(S.mamad,12)
      show(S.tini,2.8,0,5.8,-12,F(n,['oh','smirk','oh'])); shrug(S.tini,-10)
      show(S.dokter,8.4,0,5.4,-16,F(n,['oh','smirk','oh'])); shrug(S.dokter,-14)
      show(S.sinta,-9.0,0,5.8,16,F(n,['oh','smile','oh'])); shrug(S.sinta,14)
      wide(1)
    }else if(k===20){put(S.kota,0,0,0); put(S.papan,0,0,-3.2,0,1.0)
      show(S.mamad,-7.8,0,6.8,18,F(n,['oh','shock','oh'])); point(S.mamad,26)
      show(S.tini,-1.8,0,6.2,10,F(n,['oh','smile','happy'])); gest(S.tini,8)
      show(S.satpam,4.2,0,6.0,-12,F(n,['oh','smile','happy'])); gest(S.satpam,-10)
      put(S.topiKoki,4.2,7.7,6.0,0,0.9)
      show(S.guru,9.8,0,5.6,-18,F(n,['oh','smile','happy'])); gest(S.guru,-16)
      wide(-1)
    }else if(k===21){put(S.kota,0,0,0); put(S.papan,0,0,-4.2,0,0.92)
      show(S.mamad,0,0,7.2,8,F(n,['oh','shock','scared'])); shrug(S.mamad,6)
      show(S.tini,-7.2,0,5.8,20,F(n,['smile','happy','smile'])); point(S.tini,28)
      show(S.satpam,7.2,0,5.8,-20,F(n,['smile','happy','smile'])); point(S.satpam,-28)
      put(S.topiKoki,7.2,6.6,5.8,0,0.9)
      show(S.dokter,-11.8,0,5.0,22,F(n,['smile','happy','smile'])); gest(S.dokter,20)
      show(S.guru,11.8,0,5.0,-22,F(n,['smile','happy','smile'])); gest(S.guru,-20)
      wide(1)
    }else{put(S.balai,0,0,0); put(S.foto1,-13.5,11.5,-6.2,0,1.0); put(S.foto3,13.5,11.5,-6.2,0,1.0)
      put(S.sWalikota,-1.2,20.4,-4.5,0,0.92)
      put(S.mejaWalikota,0.8,0,0.6,0,1.0)
      put(S.kucing,0.8,5.6,-0.7,-78,2.25)
      put(S.dasi,0.8,8.0,1.15,0,1.05)
      put(S.stempel,4.9,5.7+Math.abs(Math.sin(t*2.4))*0.5,3.6,0,1.05)
      put(S.spark,0.8,13.8,0.5,0,0.8)
      show(S.mamad,-5.2,0,7.6,18,F(n,['oh','shock','scared'])); up(S.mamad,16)
      show(S.tini,7.4,0,6.8,-18,F(n,['smile','happy','smile'])); gest(S.tini,-16)
      inCam(-1)
    }
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(((t+i*1.31)%3.7)<0.12)})
    S.mood('day',[0,0,-2])
    S.tone='warm'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'warm',amount:0.35}); captions(env)},
}
