// Episode 55 Rumah Gue Pergi Sendiri Bagian 1 — rumah berkaki kayu kabur pagi-pagi.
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

function mangkokBakso(){
  const g=new T.Group()
  const bowl=new T.Mesh(new T.CylinderGeometry(1.9,1.1,1.1,18),mat('#ffffff')); bowl.position.y=0.55; g.add(bowl)
  const soup=new T.Mesh(new T.CylinderGeometry(1.7,1.7,0.3,18),mat('#e8a83c')); soup.position.y=1.15; g.add(soup)
  for(const [dx,dz] of [[-0.8,0.3],[0.7,-0.4],[0.1,0.8],[-0.2,-0.9]]){
    const b=new T.Mesh(new T.SphereGeometry(0.55,12,10),mat('#8a5f33')); b.position.set(dx,1.45,dz); g.add(b)}
  box(g,0.16,2.6,0.16,'#c9a24a',1.2,2.2,0.4).rotation.z=-0.5
  box(g,0.16,2.6,0.16,'#c9a24a',1.5,2.2,-0.2).rotation.z=-0.5
  const steam=new T.Mesh(new T.SphereGeometry(0.6,10,8),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.5})); steam.position.set(0,2.6,0); g.add(steam)
  g.userData={carried:true,steam}; texturize(g); return g
}
// ---------- RUMAH BERKAKI KAYU ----------
function rumahKaki(){
  const g=new T.Group()
  // kaki kayu: pivot di pinggul fondasi, melangkah rotation.z + angkat
  const legs=[]
  for(const [lx,lz] of [[-3.9,1.9],[3.9,1.9],[-3.9,-1.9],[3.9,-1.9]]){
    const hip=new T.Group(); hip.position.set(lx,3.6,lz); g.add(hip)
    box(hip,1.15,3.4,1.15,'#8a5f33',0,-1.7,0)
    box(hip,1.35,0.5,1.35,'#6d4826',0,-0.35,0)
    box(hip,1.3,0.45,2.1,'#5a3a22',0,-3.45,0.45) // telapak
    for(let i=0;i<3;i++) box(hip,1.2,0.22,0.2,'#a8763e',0,-1.0-i*1.0,0.62)
    hip.userData={ph:(lx>0?0:Math.PI)+(lz>0?0:0.9)}
    legs.push(hip)
  }
  // fondasi + badan
  box(g,10.6,0.9,6.4,'#9aa0aa',0,3.9,0)
  for(let i=0;i<6;i++) box(g,1.5,0.95,0.25,'#7d838f',-4.4+i*1.78,3.9,3.25)
  box(g,10,7.2,6,'#ffe2a8',0,7.9,0)
  for(let r=0;r<4;r++) box(g,10.1,0.28,0.2,'#f2c98a',0,5.2+r*1.8,3.05)
  box(g,10.2,0.7,6.2,'#e8933c',0,11.35,0)
  // atap menunduk: pivot di tepi bawah atap
  const roof=new T.Group(); roof.position.set(0,11.6,0); g.add(roof)
  const r1=box(roof,11.6,0.55,4.6,'#b03a2e',0,1.55,1.85); r1.rotation.x=0.62
  const r2=box(roof,11.6,0.55,4.6,'#c94536',0,1.55,-1.85); r2.rotation.x=-0.62
  for(let i=0;i<7;i++){const t=box(roof,0.35,0.62,4.7,'#8f2d22',-4.8+i*1.6,1.58,1.85); t.rotation.x=0.62}
  box(roof,11.8,0.7,0.9,'#8f2d22',0,2.85,0)
  box(roof,1.3,2.6,1.3,'#c96a5a',3.6,3.4,-0.6) // cerobong
  box(roof,1.7,0.45,1.7,'#8f2d22',3.6,4.8,-0.6)
  // jendela mata kiri-kanan + kelopak berkedip + pupil
  const lids=[],pupils=[]
  for(const wx of[-3.1,3.1]){
    box(g,2.7,3.1,0.45,'#7a5230',wx,9.3,3.05)
    box(g,2.25,2.65,0.5,'#bfe8ff',wx,9.3,3.12).material=new T.MeshBasicMaterial({color:'#cfeeff'})
    box(g,0.28,2.65,0.55,'#7a5230',wx,9.3,3.18); box(g,2.25,0.28,0.55,'#7a5230',wx,9.3,3.18)
    const pup=new T.Mesh(new T.SphereGeometry(0.42,14,10),mat('#22242c')); pup.position.set(wx,9.15,3.45); g.add(pup); pupils.push(pup)
    const lid=box(g,2.5,0.35,0.6,'#e8933c',wx,10.95,3.2); lids.push(lid)
    box(g,3.1,0.5,0.9,'#2e7d4f',wx,7.55,3.25) // pot bunga jendela
    for(let i=0;i<4;i++){const f=new T.Mesh(new T.SphereGeometry(0.34,10,8),mat(['#ef5da8','#ffd94a','#e8392c','#ffffff'][i])); f.position.set(wx-1.05+i*0.7,7.95,3.45); g.add(f)}
  }
  // pintu tengah: pivot engsel kiri, bisa terbuka; dalamnya gelap + peta glow
  box(g,3.0,5.6,0.5,'#5a3a22',0,7.0,3.02)
  const dark=box(g,2.55,5.15,0.55,'#14161c',0,7.0,3.06); dark.material=new T.MeshBasicMaterial({color:'#10131f'})
  const mapGlow=new T.Mesh(new T.SphereGeometry(1.15,16,12),new T.MeshBasicMaterial({color:'#57d9ff',transparent:true,opacity:0.85}))
  mapGlow.position.set(0,8.2,3.35); mapGlow.scale.set(1,1.25,0.35); g.add(mapGlow)
  for(let i=0;i<7;i++){const pin=new T.Mesh(new T.SphereGeometry(0.17,8,6),new T.MeshBasicMaterial({color:'#ffd94a'})); pin.position.set(-0.8+((i*37)%16)/10,7.3+((i*53)%18)/10,3.62); g.add(pin)}
  const door=new T.Group(); door.position.set(-1.28,4.35,3.32); g.add(door)
  box(door,2.55,5.3,0.32,'#a8763e',1.28,2.65,0)
  for(let i=0;i<3;i++) box(door,2.4,0.45,0.4,'#8a5f33',1.28,1.1+i*1.7,0.05)
  const knob=new T.Mesh(new T.SphereGeometry(0.34,12,10),mat('#c9a24a',0.35)); knob.position.set(2.25,2.65,0.35); door.add(knob)
  // rahang jendela bawah pintu: mulut mengunyah
  const jaw=box(g,2.7,0.55,0.7,'#7a5230',0,4.05,3.3)
  // talang air kanan: pivot menunjuk
  const gutter=new T.Group(); gutter.position.set(5.1,11.2,2.6); g.add(gutter)
  const pipe=new T.Mesh(new T.CylinderGeometry(0.34,0.34,5.6,12),mat('#6d7488',0.4)); pipe.rotation.z=Math.PI/2; pipe.position.set(2.8,0,0); gutter.add(pipe)
  const elbow=new T.Mesh(new T.CylinderGeometry(0.34,0.34,2.2,12),mat('#6d7488',0.4)); elbow.position.set(5.6,-1.0,0); gutter.add(elbow)
  const tip=new T.Mesh(new T.SphereGeometry(0.55,12,10),new T.MeshBasicMaterial({color:'#ffd94a'})); tip.position.set(5.6,-2.2,0); gutter.add(tip)
  // tangga kecil + keset nempel di pintu
  box(g,3.4,0.45,1.5,'#8a5f33',0,3.15,3.9)
  g.userData={carried:true,legs,lids,pupils,door,roof,gutter,jaw,mapGlow,tip}
  texturize(g); return g
}
function sepeda(){
  const g=new T.Group(); const wheels=[]
  for(const dx of[-2.2,2.2]){
    const w=new T.Mesh(new T.TorusGeometry(1.35,0.16,10,24),mat('#22242c')); w.position.set(dx,1.35,0); g.add(w); wheels.push(w)
    for(let i=0;i<3;i++){const sp=box(g,0.14,2.5,0.14,'#cfd6dd',dx,1.35,0); sp.rotation.z=i*Math.PI/3; wheels.push(sp)}
    const hub=new T.Mesh(new T.SphereGeometry(0.3,10,8),mat('#c9a24a')); hub.position.set(dx,1.35,0.1); g.add(hub)}
  const bar=(x,y,len,rot)=>{const b=box(g,0.22,len,0.22,'#e8392c',x,y,0); b.rotation.z=rot; return b}
  bar(-1.1,2.5,2.6,0.95); bar(0.9,2.7,2.9,-1.05); bar(0,3.55,3.6,Math.PI/2-0.12); bar(-1.75,3.0,1.9,0.35); bar(2.0,3.3,2.0,-0.3)
  box(g,1.5,0.35,0.7,'#5a3a22',-1.85,4.05,0) // sadel
  box(g,0.22,1.5,0.22,'#3c4656',2.35,4.3,0)
  const hb=box(g,0.22,0.22,2.0,'#3c4656',2.35,5.05,0)
  box(g,1.7,1.3,1.5,'#c9a24a',3.15,3.7,0) // keranjang
  for(let i=0;i<3;i++) box(g,1.75,0.18,1.55,'#a8763e',3.15,3.25+i*0.45,0)
  const pedal=new T.Mesh(new T.CylinderGeometry(0.55,0.55,0.3,14),mat('#3c4656')); pedal.rotation.x=Math.PI/2; pedal.position.set(-0.2,1.7,0.25); g.add(pedal); wheels.push(pedal)
  g.userData={carried:true,wheels}; texturize(g); return g
}
function kasur(){
  const g=new T.Group()
  box(g,9.5,1.5,4.8,'#7a5230',0,1.1,0)
  box(g,9.1,1.0,4.4,'#ffffff',0,2.3,0)
  box(g,6.2,0.85,4.5,'#3d8bfd',1.2,2.75,0)
  for(let i=0;i<4;i++) box(g,0.5,0.95,4.55,'#2b6cb8',-0.9+i*1.5,2.78,0)
  box(g,2.8,0.95,3.4,'#ffffff',-3.2,3.1,0)
  box(g,0.7,5.6,4.8,'#8a5f33',-4.9,3.6,0)
  for(const dx of[-4,4])for(const dz of[-1.9,1.9]) box(g,0.5,1.1,0.5,'#5a3a22',dx,0.55,dz)
  const clock=new T.Mesh(new T.CylinderGeometry(0.85,0.85,0.45,18),mat('#e8392c')); clock.rotation.x=Math.PI/2; clock.position.set(-3.4,5.4,1.2); g.add(clock)
  const cf=new T.Mesh(new T.CylinderGeometry(0.68,0.68,0.5,18),mat('#ffffff')); cf.rotation.x=Math.PI/2; cf.position.set(-3.4,5.4,1.25); g.add(cf)
  g.userData={carried:true}; texturize(g); return g
}
function kesetBesar(){
  const g=new T.Group()
  box(g,7.6,0.4,4.4,'#b03a2e',0,0.2,0)
  box(g,7.0,0.48,3.8,'#e8a83c',0,0.24,0)
  for(let i=0;i<8;i++) box(g,0.35,0.55,3.85,i%2?'#b03a2e':'#f2d38a',-3.1+i*0.9,0.26,0)
  const s=sign('PERGI DULU YA',6.8,1.9,'#fff3cf','#b03a2e',170); s.position.set(0,1.35,1.9); s.rotation.x=-0.5; g.add(s)
  g.userData={carried:true}; texturize(g); return g
}
function halamanKosong(){
  const g=new T.Group()
  box(g,30,0.35,15,'#7ec850',0,-0.05,-1)
  for(let i=0;i<40;i++) box(g,0.5,0.55,0.5,i%3?'#5da843':'#a8d86a',-14+((i*61)%280)/10,0.2,-7+((i*37)%120)/10)
  // bekas fondasi kosong
  box(g,13,0.7,8.5,'#cfc4ae',0,0.35,-2.5)
  box(g,11.6,0.8,7.1,'#e8dcc0',0,0.4,-2.5)
  for(let i=0;i<6;i++) box(g,1.6,0.9,0.3,'#b8a888',-5+i*2,0.45,1.85)
  const s=sign('HALAMAN KOSONG',9,1.9,'#5a3a22','#ffe9a8',160); s.position.set(0,8.6,-5.5); g.add(s)
  // pagar + pohon + kotak surat
  for(let i=0;i<13;i++) box(g,0.45,3.6,0.45,'#ffffff',-14.4+i*2.4,1.8,4.6)
  box(g,29,0.4,0.4,'#e8e8e8',0,3.2,4.6); box(g,29,0.4,0.4,'#e8e8e8',0,1.4,4.6)
  for(const px of[-12.5,12.5]){box(g,0.7,5,0.7,'#7a5230',px,2.5,-4)
    const leaf=new T.Mesh(new T.SphereGeometry(2.9,14,10),mat('#3e9e4f')); leaf.position.set(px,7.2,-4); g.add(leaf)
    const leaf2=new T.Mesh(new T.SphereGeometry(2.0,14,10),mat('#57c96a')); leaf2.position.set(px+1.4,8.4,-4); g.add(leaf2)}
  box(g,1.7,1.4,1.1,'#3d8bfd',9.5,2.6,4.2); box(g,0.35,2.4,0.35,'#5a3a22',9.5,1.2,4.2)
  for(let i=0;i<10;i++){const f=new T.Mesh(new T.SphereGeometry(0.4,10,8),mat(['#ef5da8','#ffd94a','#ffffff','#e8392c'][i%4])); f.position.set(-12+i*2.6,0.75,3.2); g.add(f)}
  g.userData={carried:true}; texturize(g); return g
}
function pasarSet(){
  const g=new T.Group()
  const cols=['#e8392c','#3d8bfd','#f2c14e','#57d977','#ef5da8']
  for(let i=0;i<3;i++){
    const sx=-15+i*11
    box(g,9,5.6,5,'#fff3cf',sx,2.8,-6.5)
    for(let s=0;s<6;s++){const aw=box(g,1.55,0.3,4.2,s%2?'#ffffff':cols[i],sx-3.9+s*1.56,6.4,-4.6); aw.rotation.x=0.3}
    box(g,8.2,1.1,2.6,'#a8763e',sx,2.2,-3.6)
    for(let c=0;c<6;c++){const it=new T.Mesh(new T.SphereGeometry(0.62,12,10),mat(cols[(i+c)%5])); it.position.set(sx-3.2+c*1.3,3.35,-3.6); g.add(it)}
    for(let c=0;c<4;c++) box(g,1.25,1.5,1.25,cols[(i*2+c)%5],sx-2.7+c*1.8,0.75,-2.2)
  }
  const s1=sign('PASAR PAGI',10,2.0,'#b03a2e','#ffe9a8',165); s1.position.set(-4,11.6,-5.5); g.add(s1)
  // lapak tukang kunci kanan
  box(g,8.6,6.4,5,'#31556e',13.5,3.2,-6.5)
  for(let s=0;s<6;s++){const aw=box(g,1.5,0.3,4.2,s%2?'#ffe9a8':'#31556e',9.9+s*1.45,7.1,-4.6); aw.rotation.x=0.3}
  const s2=sign('TUKANG KUNCI',8.4,1.9,'#f2c14e','#31556e',165); s2.position.set(13.5,9.3,-4.4); g.add(s2)
  box(g,7.4,2.8,0.3,'#dff2ff',13.5,4.3,-3.9)
  for(let i=0;i<6;i++){const key=new T.Mesh(new T.TorusGeometry(0.55,0.16,8,16),mat('#c9a24a',0.35)); key.position.set(10.6+i*1.18,4.9,-3.65); g.add(key);
    box(g,0.22,1.15,0.18,'#c9a24a',10.6+i*1.18,3.85,-3.65)}
  box(g,7.8,1.0,2.4,'#7a5230',13.5,2.0,-3.4)
  const lamp=new T.Mesh(new T.SphereGeometry(0.7,14,10),new T.MeshBasicMaterial({color:'#ffe9a8'})); lamp.position.set(13.5,6.2,-3.2); g.add(lamp)
  g.userData={carried:true,lamp}; texturize(g); return g
}
function gerbangKota(){
  const g=new T.Group()
  for(const gx of[-9.5,9.5]){
    box(g,4.6,19,4.6,'#c96a5a',gx,9.5,-6)
    for(let r=0;r<7;r++) box(g,4.75,0.35,0.25,'#a84f42',gx,2+r*2.6,-3.65)
    box(g,5.6,1.2,5.6,'#8f2d22',gx,19.6,-6)
    const roof=new T.Mesh(new T.ConeGeometry(4.4,4.6,4),mat('#31556e')); roof.position.set(gx,22.6,-6); roof.rotation.y=D(45); g.add(roof)
    const lamp=new T.Mesh(new T.SphereGeometry(0.8,14,10),new T.MeshBasicMaterial({color:'#ffe9a8'})); lamp.position.set(gx,16.8,-3.4); g.add(lamp)
    box(g,2.0,3.0,0.35,'#bfe8ff',gx,12.5,-3.62)
  }
  box(g,24,3.6,4.2,'#e8c98a',0,17.8,-6)
  for(let i=0;i<9;i++) box(g,1.4,1.1,0.3,i%2?'#b03a2e':'#f2c14e',-10+i*2.5,15.6,-3.85)
  const s=sign('GERBANG KOTA',13,2.6,'#31556e','#ffe9a8',175); s.position.set(0,17.9,-3.7); g.add(s)
  for(const gx of[-5.5,5.5]){box(g,0.4,8.5,0.4,'#3c4656',gx,4.25,-2.5)
    const flag=box(g,2.6,1.5,0.18,gx<0?'#e8392c':'#3d8bfd',gx+(gx<0?1.5:-1.5),7.8,-2.5)}
  g.userData={carried:true}; texturize(g); return g
}
function interiorPeta(){
  const g=new T.Group()
  box(g,52,0.4,30,'#3a2c22',0,-0.2,2)
  for(let i=-6;i<=6;i++) box(g,0.22,0.46,28,'#2e2119',i*3.8,-0.16,2)
  box(g,52,30,1.2,'#241c2e',0,15,-9)
  for(let r=0;r<6;r++) box(g,52,0.35,0.3,'#33284a',0,2.2+r*4.6,-8.3)
  // peta kota bercahaya besar
  box(g,21,14.5,0.6,'#7a5230',-2,13.5,-8.1)
  const board=box(g,19.6,13.1,0.65,'#123a5e',-2,13.5,-8.0); board.material=new T.MeshBasicMaterial({color:'#16456e'})
  // jalan-jalan peta
  for(let i=0;i<5;i++) box(g,18.5,0.32,0.72,'#8fd8ff',-2,8.6+i*2.5,-7.95).material=new T.MeshBasicMaterial({color:'#8fd8ff'})
  for(let i=0;i<6;i++) box(g,0.32,12.2,0.72,'#8fd8ff',-10+i*3.3,13.5,-7.95).material=new T.MeshBasicMaterial({color:'#8fd8ff'})
  const pins=[]
  for(let i=0;i<18;i++){
    const px=-10.2+((i*53)%165)/10, py=8.4+((i*71)%102)/10
    box(g,1.15,1.0,0.8,'#ffe2a8',px,py,-7.9)
    const rf=new T.Mesh(new T.ConeGeometry(0.95,0.8,4),mat('#e8392c')); rf.position.set(px,py+0.85,-7.9); rf.rotation.y=D(45); g.add(rf)
    const pin=new T.Mesh(new T.SphereGeometry(0.3,10,8),new T.MeshBasicMaterial({color:'#ffd94a'})); pin.position.set(px,py+1.45,-7.8); g.add(pin); pins.push(pin)}
  // titik jauh bercahaya kanan atas
  const target=new T.Mesh(new T.SphereGeometry(1.25,18,12),new T.MeshBasicMaterial({color:'#ffd94a'})); target.position.set(6.2,18.6,-7.7); g.add(target)
  const tglow=new T.Mesh(new T.SphereGeometry(2.7,18,12),new T.MeshBasicMaterial({color:'#ffd94a',transparent:true,opacity:0.28})); tglow.position.copy(target.position); g.add(tglow)
  const ring=new T.Mesh(new T.TorusGeometry(1.9,0.22,10,28),new T.MeshBasicMaterial({color:'#ffffff'})); ring.position.copy(target.position); ring.position.z+=0.2; g.add(ring)
  const s=sign('PETA KOTA',10,2.0,'#31556e','#ffe9a8',165); s.position.set(-2,22.6,-8.0); g.add(s)
  // perabot gelap: meja, kursi, lampu minyak
  box(g,8,0.6,3.4,'#5a3a22',-11,2.8,-3)
  for(const dx of[-3.4,3.4]) box(g,0.5,2.8,0.5,'#3a2818',-11+dx,1.4,-3)
  const lamp=new T.Mesh(new T.SphereGeometry(0.85,14,10),new T.MeshBasicMaterial({color:'#ffb84a'})); lamp.position.set(-11,4.3,-3); g.add(lamp)
  const lglow=new T.Mesh(new T.SphereGeometry(3.4,16,12),new T.MeshBasicMaterial({color:'#ffb84a',transparent:true,opacity:0.16})); lglow.position.copy(lamp.position); g.add(lglow)
  box(g,5.5,9,2,'#3a2818',13.5,4.5,-6.5)
  for(let r=0;r<3;r++)for(let c=0;c<4;c++) box(g,0.9,1.9,1.4,['#e8392c','#3d8bfd','#57d977','#f2c14e'][(r+c)%4],11.6+c*1.25,2.6+r*2.7,-6.3)
  g.userData={carried:true,pins,target,tglow,ring,lamp}
  texturize(g); return g
}
function penggaris(){
  const g=new T.Group()
  box(g,6.4,0.85,0.3,'#f2d38a',0,0,0)
  for(let i=0;i<11;i++) box(g,0.14,i%5?0.4:0.7,0.36,'#5a3a22',-2.9+i*0.58,0.18,0.02)
  g.userData={carried:true}; texturize(g); return g
}

export default {
  async create({THREE,scene,render}){
    setThree(THREE); await loadFonts()
    await loadModels(['rumah_kampung','house_suburban','pagar_kebun','mailbox','flower_planter'])
    const w=world({kind:'suburb',theme:'day',seed:5555,clearStage:{x:0,z:0,rx:38,rz:30}})
    scene.add(w.root); w.root.visible=false; scene.fog=w.fog
    const S={mood:w.mood,mouth:await loadMouth(),world:w}
    const L=life(w,{people:0,cars:0,seed:555,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
    const C=(o)=>{const c=Classic(o); scene.add(c.root); return c}
    S.mamad=C({name:'mamad',skin:'#c98d5f',top:{kind:'hoodie',color:'#f06423'},pants:{kind:'jeans',color:'#2b3a55',shoes:'#f2f2f2',sole:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:0.95,seed:11})
    S.tini=C({name:'bu-tini',skin:'#d3ab88',top:{kind:'pedagang',color:'#3e9e4f'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'bob',color:'#2a1c14'},scale:0.92,seed:61})
    S.sinta=C({name:'sinta-guru',skin:'#d3ab88',top:{kind:'tee',color:'#ef5da8'},pants:{kind:'skirt',color:'#7b2d8b',shoes:'#ffffff',sole:'#e8392c'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.95,seed:23})
    S.budi=C({name:'budi-sopir',skin:'#c98d5f',top:{kind:'tee',color:'#3d8bfd'},pants:{kind:'jeans',color:'#3a3f4a',shoes:'#ffffff'},hair:{style:'messy',color:'#1d1a1c'},scale:0.94,seed:37})
    S.kunci=C({name:'tukang-kunci',skin:'#b98b68',top:{kind:'tee',color:'#f2c14e'},pants:{kind:'jeans',color:'#5a4630',shoes:'#ffffff'},hair:{style:'messy',color:'#4a3421'},scale:0.96,seed:71})
    S.satpam=C({name:'pak-satpam',skin:'#b98b68',top:{kind:'ojek',color:'#1f3a5f'},pants:{kind:'jeans',color:'#22242c',shoes:'#14161c',sole:'#ffffff'},hair:{style:'none'},scale:1.0,seed:47})
    S.satpam.wear('cap','#1f3a5f')
    S.all=[S.mamad,S.tini,S.sinta,S.budi,S.kunci,S.satpam,...L.people]
    S.kota=kotaSet(); scene.add(S.kota)
    S.kamar=interiorKamar(); scene.add(S.kamar)
    S.rumah=rumahKaki(); scene.add(S.rumah)
    S.sepeda=sepeda(); scene.add(S.sepeda)
    S.kasur=kasur(); scene.add(S.kasur)
    S.keset=kesetBesar(); scene.add(S.keset)
    S.halaman=halamanKosong(); scene.add(S.halaman)
    S.pasar=pasarSet(); scene.add(S.pasar)
    S.gerbang=gerbangKota(); scene.add(S.gerbang)
    S.peta=interiorPeta(); scene.add(S.peta)
    S.bakso=mangkokBakso(); scene.add(S.bakso)
    S.angkot=angkot(); scene.add(S.angkot)
    S.kucing=kucing(); scene.add(S.kucing)
    S.spark=sparkleBesar(); scene.add(S.spark)
    S.confetti=confetti(); scene.add(S.confetti)
    S.penggaris=penggaris(); scene.add(S.penggaris)
    const key=new THREE.DirectionalLight(0xfff0d0,0.95); key.position.set(-14,24,14); scene.add(key)
    const fill=new THREE.DirectionalLight(0xffd9a0,0.5); fill.position.set(14,10,14); scene.add(fill)
    const rim=new THREE.DirectionalLight(0x8fb8e8,0.5); rim.position.set(0,18,-16); scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xcfe4ff,0x6a7a5a,0.65))
    const mkSign=(txt,bg,fg,w=12)=>{const s=sign(txt,w,2.0,bg,fg,165); s.userData.carried=true; scene.add(s); return s}
    S.s0=mkSign('KASUR GUE DI TENGAH JALAN!','#b03a2e','#ffe9a8',13.5)
    S.s1=mkSign('ANGKOT LEWAT DI JENDELA','#3d8bfd','#ffffff',13)
    S.s2=mkSign('RUMAH GUE JALAN SENDIRI!','#b03a2e','#ffffff',13.5)
    S.s3=mkSign('KAKI-KAKI KAYU BESAR!','#8a5f33','#ffe9a8',12.5)
    S.s4=mkSign('CUMA KESET YANG TERTINGGAL','#5a3a22','#ffe9a8',13.5)
    S.s5=mkSign('PERGI DULU, YA.','#b03a2e','#ffffff',11)
    S.s6=mkSign('PAKAI PIYAMA DAN SANDAL','#ef5da8','#ffffff',13)
    S.s7=mkSign('MELANGKAH KE UJUNG GANG','#2e7d4f','#ffffff',13)
    S.s8=mkSign('TUNGGU, RUMAH!','#e8392c','#ffe9a8',11)
    S.s9=mkSign('WARGA SANTAI SAJA','#3d8bfd','#ffffff',11.5)
    S.s10=mkSign('BERHENTI DI WARUNG BU TINI','#2e7d4f','#ffe9a8',13.5)
    S.s11=mkSign('SARAPAN BAKSO RAKSASA!','#e8392c','#ffffff',13)
    S.s12=mkSign('JENDELANYA MENGUNYAH BAKSO','#b03a2e','#ffe9a8',13.5)
    S.s13=mkSign('RUMAHMU LAPAR, MAD','#2e7d4f','#ffffff',12)
    S.s14=mkSign('JALAN LAGI KE PASAR','#f28c28','#ffffff',12)
    S.s15=mkSign('MENGANTRE DI TUKANG KUNCI','#31556e','#ffe9a8',13.5)
    S.s16=mkSign('MENGUKUR PINTUNYA SERIUS','#f2c14e','#31556e',13.5)
    S.s17=mkSign('JENDELANYA BERKEDIP KE GUE!','#7b5ea7','#ffffff',13.5)
    S.s18=mkSign('NAPAS TINGGAL SETENGAH','#3d8bfd','#ffffff',12.5)
    S.s19=mkSign('BERHENTI DI GERBANG KOTA','#31556e','#ffe9a8',13.5)
    S.s20=mkSign('PINTUNYA TERBUKA SENDIRI','#241c2e','#ffe9a8',13.5)
    S.s21=mkSign('TALANGNYA MENUNJUK TITIK JAUH','#16456e','#ffd94a',14)
    S.s22=mkSign('DIA NGAJAK GUE KE SUATU TEMPAT','#7b5ea7','#ffe9a8',14.5)
    S.props=[S.kota,S.kamar,S.rumah,S.sepeda,S.kasur,S.keset,S.halaman,S.pasar,S.gerbang,S.peta,S.bakso,S.angkot,S.kucing,S.spark,S.confetti,S.penggaris,
      S.s0,S.s1,S.s2,S.s3,S.s4,S.s5,S.s6,S.s7,S.s8,S.s9,S.s10,S.s11,S.s12,S.s13,S.s14,S.s15,S.s16,S.s17,S.s18,S.s19,S.s20,S.s21,S.s22]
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
    const sleepy=(c,ry)=>{const a=Math.sin(t*1.6)*7;c.pose({armL:[30+a,14],armR:[30-a,14],head:[14+a,ry,8+sway(2,3)],torso:[9,0,sway(3,3)]});breathe(c,ry)}
    const carry=(c,ry)=>{const a=sway(ry,2);c.pose({armL:[66+a,24],armR:[66-a,24],head:[-4+sway(1,2),ry,sway(2,2)],torso:[3,0,0]});breathe(c,ry)}
    const runPose=(c,ry)=>{const a=Math.sin(t*10)*34;c.pose({armL:[70+a,14],armR:[70-a,14],legL:[a,4],legR:[-a,4],head:[-8,ry,0],torso:[10,0,0]});breathe(c,ry)}
    const acts=[['bangun','jalan'],['Motor','jendela'],['jalan','pamit'],['Kaki-kaki','fondasinya'],['kosong','keset'],['keset','pergi'],['lompat','piyama'],['melangkah','gang'],['kejar','teriak'],['melambai','biasa'],['berhenti','warung'],['mampir','bakso'],['menunduk','mengunyah'],['bilang','lapar'],['sarapan','pasar'],['mengantre','kunci'],['mengukur','mengangguk'],['jendelanya','berkedip'],['berhenti','napas'],['berhenti','gerbang'],['terbuka','gelap'],['menyala','menunjuk'],['kabur','ngajak']]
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
    // keadaan rumah per beat (default diam, pintu tertutup)
    let walkAmp=0, doorOpen=0, roofBow=0, wink=0, chew=0, gutterPoint=0, mapOn=0
    const wide=(side=1)=>cam([side*1.1-bp*0.4*side,7.4-bp*0.4,24.5-bp*1.2],[-0.4,6.6,-1.5],62)
    const inCam=(side=1)=>cam([side*0.7-bp*0.4*side-0.4,7.2-bp*0.3,21.5-bp*1.0],[-0.5,6.8,-2],62)
    if(k===0){put(S.kota,0,0,0); put(S.s0,0,16.2,-4,0,0.86)
      put(S.kasur,-1.6,0,5.2,0,1.0)
      show(S.mamad,3.4,0,7.6,-14,F(n,['oh','shock','scared'])); up(S.mamad,-12)
      put(S.kucing,-8.6,0,7.8,20,1.05)
      wide(1)
    }else if(k===1){put(S.kota,0,0,0); put(S.s1,0,16.2,-4,0,0.86)
      put(S.rumah,4.6,0,-1.5,0,0.92)
      put(S.angkot,-13+bp*24,0,2.6,0,0.8); S.angkot.userData.wheels.forEach(w=>{w.rotation.z=-t*5})
      show(S.mamad,-4.5,0,7.6,16,F(n,['oh','shock','oh'])); point(S.mamad,24)
      wide(-1)
    }else if(k===2){put(S.kota,0,0,0); put(S.s2,0,16.2,-4,0,0.86); walkAmp=1
      put(S.rumah,-3+bp*7,0,-1.2,0,0.98)
      show(S.mamad,-4.5,0,7.6,16,F(n,['oh','shock','scared'])); shrug(S.mamad,14)
      show(S.sinta,4.7,0,5.2,-16,F(n,['smile','oh','smile'])); wave(S.sinta,-14)
      wide(1)
    }else if(k===3){put(S.kota,0,0,0); put(S.s3,0,16.2,-4,0,0.86); walkAmp=1
      put(S.rumah,2.6,0,0.6,0,1.18)
      show(S.mamad,-4.5,0,7.8,16,F(n,['oh','shock','oh'])); point(S.mamad,22)
      wide(-1)
    }else if(k===4){put(S.kota,0,0,0); put(S.halaman,0,0.15,0.5); put(S.s4,0,16.2,-4,0,0.86)
      put(S.keset,1.8,0.5,5.4,0,0.95)
      show(S.mamad,-4.5,0,7.6,16,F(n,['oh','sad','shock'])); shrug(S.mamad,14)
      put(S.kucing,7.6,0.4,6.4,-20,1.0)
      wide(1)
    }else if(k===5){put(S.kota,0,0,0); put(S.halaman,0,0.15,-1); put(S.s5,0,16.2,-4,0,0.86)
      put(S.keset,1.4,0.5,5.8,0,1.05)
      show(S.mamad,-4.5,0,7.6,16,F(n,['oh','shock','oh'])); point(S.mamad,24)
      wide(-1)
    }else if(k===6){put(S.kota,0,0,0); put(S.halaman,0,0.15,-1); put(S.s6,0,16.2,-4,0,0.86); walkAmp=0.7
      put(S.rumah,5.6,0,-1.6,0,0.9)
      put(S.keset,-1.5,0.5,5.2,0,0.9)
      show(S.mamad,-4.5,Math.abs(Math.sin(t*7))*0.85,7.8,14,F(n,['determined','shock','determined'])); runPose(S.mamad,12); S.mamad.airborne=true; S.mamad.touching=true
      wide(1)
    }else if(k===7){put(S.kota,0,0,0); put(S.s7,0,16.2,-4,0,0.86); walkAmp=1
      put(S.rumah,1+bp*6.5,0,-1.2,0,0.98)
      show(S.mamad,-5.4+bp*1.6,Math.abs(Math.sin(t*10))*0.3,7.6,14,F(n,['determined','oh','determined'])); runPose(S.mamad,12); S.mamad.airborne=true; S.mamad.touching=true
      wide(-1)
    }else if(k===8){put(S.kota,0,0,0); put(S.s8,0,16.2,-4,0,0.86); walkAmp=1
      put(S.rumah,5.4+bp*2.6,0,-1.6,0,0.92)
      put(S.sepeda,-4.4+bp*3.0,0,6.6,0,0.92); S.sepeda.userData.wheels.forEach(w=>{w.rotation.z=-t*7})
      show(S.mamad,-4.7+bp*3.0,1.15,7.4,14,F(n,['determined','shock','determined'])); carry(S.mamad,12); S.mamad.airborne=true; S.mamad.touching=true
      wide(1)
    }else if(k===9){put(S.kota,0,0,0); put(S.s9,0,16.2,-4,0,0.86); walkAmp=0.8
      put(S.rumah,5.4,0,-2.2,0,0.85)
      show(S.sinta,-4.5,0,6.2,16,F(n,['smile','happy','laugh'])); wave(S.sinta,14)
      show(S.budi,-2.2,0,7.8,10,F(n,['happy','smile','happy'])); wave(S.budi,8)
      show(S.mamad,2.6,0,6.0,-14,F(n,['oh','shock','oh'])); shrug(S.mamad,-12)
      wide(-1)
    }else if(k===10){put(S.kota,0,0,0); put(S.s10,0,16.2,-4,0,0.86)
      put(S.rumah,3.8,0,-1.4,0,0.95)
      show(S.tini,-4.5,0,6.2,16,F(n,['smile','happy','smile'])); wave(S.tini,14)
      show(S.mamad,-1.6,0,7.8,12,F(n,['oh','shock','oh'])); point(S.mamad,20)
      wide(1)
    }else if(k===11){put(S.kota,0,0,0); put(S.s11,0,16.2,-4,0,0.86); roofBow=0.55; chew=1
      put(S.rumah,3.2,0,-1.8,0,0.98)
      put(S.bakso,2.4,0,5.6,0,2.0); S.bakso.userData.steam.position.y=2.6+Math.sin(t*3)*0.3
      show(S.tini,-4.5,0,6.2,16,F(n,['happy','laugh','happy'])); clap(S.tini,14)
      show(S.mamad,-1.8,0,8.2,12,F(n,['oh','shock','oh'])); shrug(S.mamad,10)
      wide(-1)
    }else if(k===12){put(S.kota,0,0,0); put(S.s12,0,16.2,-4,0,0.86); roofBow=0.8; chew=1; wink=0.4
      put(S.rumah,2.8,0,-0.6,0,1.12)
      put(S.bakso,2.2,0,6.2,0,1.85); S.bakso.userData.steam.position.y=2.6+Math.sin(t*3.4)*0.3
      show(S.mamad,-4.5,0,7.8,16,F(n,['oh','shock','smirk'])); point(S.mamad,22)
      wide(1)
    }else if(k===13){put(S.kota,0,0,0); put(S.s13,0,16.2,-4,0,0.86); roofBow=0.35; chew=0.6
      put(S.rumah,5.6,0,-2.2,0,0.88)
      show(S.tini,-4.5,0,6.2,16,F(n,['smile','happy','laugh'])); gest(S.tini,14)
      show(S.mamad,-0.4,0,7.8,-10,F(n,['oh','smile','happy'])); gest(S.mamad,-8)
      wide(-1)
    }else if(k===14){put(S.kota,0,0,0); put(S.pasar,0,0,-0.5); put(S.s14,0,16.2,-4,0,0.86); walkAmp=1
      put(S.rumah,-4+bp*7.5,0,0.8,0,0.92)
      show(S.mamad,-5.6+bp*1.8,Math.abs(Math.sin(t*10))*0.3,7.8,14,F(n,['determined','oh','determined'])); runPose(S.mamad,12); S.mamad.airborne=true; S.mamad.touching=true
      wide(1)
    }else if(k===15){put(S.kota,0,0,0); put(S.pasar,0,0,-0.5); put(S.s15,0,16.2,-4,0,0.86)
      put(S.rumah,1.8,0,0.2,0,0.9)
      show(S.sinta,-4.5,0,6.4,16,F(n,['smile','oh','smile'])); gest(S.sinta,14)
      show(S.budi,-3.0,0,7.8,10,F(n,['oh','smile','happy'])); wave(S.budi,8)
      show(S.kunci,4.7,0,5.4,-16,F(n,['determined','smile','determined'])); gest(S.kunci,-14)
      wide(-1)
    }else if(k===16){put(S.kota,0,0,0); put(S.pasar,0,0,-0.5); put(S.s16,0,16.2,-4,0,0.86)
      put(S.rumah,3.4,0,-0.8,0,0.95)
      put(S.penggaris,3.4,5.6,4.6,-8,1.15)
      show(S.kunci,-1.6,0,5.0,16,F(n,['determined','oh','determined'])); point(S.kunci,22)
      show(S.mamad,-4.5,0,8.6,14,F(n,['oh','shock','oh'])); shrug(S.mamad,12)
      wide(1)
    }else if(k===17){put(S.kota,0,0,0); put(S.pasar,0,0,-0.5); put(S.s17,0,16.2,-4,0,0.86); wink=1
      put(S.rumah,2.6,0,-0.4,0,1.1)
      put(S.spark,2.6,10.2,4.2,0,0.75)
      show(S.mamad,-4.5,0,7.8,16,F(n,['oh','shock','scared'])); up(S.mamad,14)
      wide(-1)
    }else if(k===18){put(S.kota,0,0,0); put(S.s18,0,16.2,-4,0,0.86); walkAmp=0.6
      put(S.rumah,5.2,0,-1.8,0,0.9)
      put(S.sepeda,-3.9,0,6.6,0,0.92)
      show(S.mamad,-4.5,1.15,7.4,14,F(n,['oh','sad','oh'])); sleepy(S.mamad,12); S.mamad.airborne=true; S.mamad.touching=true
      wide(1)
    }else if(k===19){put(S.kota,0,0,0); put(S.gerbang,0,0,-0.5); put(S.s19,0,16.2,-4,0,0.86)
      put(S.rumah,2.4,0,0.6,0,0.95)
      show(S.mamad,-4.5,0,7.8,16,F(n,['oh','shock','oh'])); point(S.mamad,22)
      show(S.satpam,4.7,0,5.4,-16,F(n,['determined','oh','smile'])); gest(S.satpam,-14)
      wide(-1)
    }else if(k===20){put(S.kota,0,0,0); put(S.gerbang,0,0,-0.5); put(S.s20,0,16.2,-4,0,0.86); doorOpen=1; mapOn=0.6
      put(S.rumah,2.6,0,0.2,0,1.05)
      show(S.mamad,-4.5,0,7.8,16,F(n,['oh','shock','scared'])); lookUp(S.mamad,14)
      wide(1)
    }else if(k===21){put(S.peta,0,0,0); put(S.s21,0,15.2,-4.5,0,0.82); gutterPoint=1; mapOn=1
      put(S.rumah,6.0,0,2.2,0,0.72); doorOpen=1
      put(S.spark,6.2,18.2,-3.5,0,0.8)
      show(S.mamad,-4.2,0,7.4,16,F(n,['oh','shock','oh'])); point(S.mamad,24)
      inCam(-1)
    }else{put(S.kota,0,0,0); put(S.gerbang,0,0,-0.5); put(S.s22,0,16.2,-4,0,0.86); doorOpen=1; mapOn=1; gutterPoint=0.7; wink=0.5
      put(S.rumah,3.0,0,0.2,0,1.02)
      put(S.spark,3.0,9.6,4.6,0,0.65)
      show(S.mamad,-4.5,0,7.8,16,F(n,['oh','smirk','happy'])); shrug(S.mamad,14)
      put(S.kucing,-9.2,0,6.2,20,1.0)
      wide(1)
    }
    // animasi rumah: kaki melangkah sinkron, kelopak, pintu, atap, talang, rahang
    const R=S.rumah.userData
    R.legs.forEach(hip=>{
      const ph=t*5.2+hip.userData.ph
      hip.rotation.z=Math.sin(ph)*0.42*walkAmp
      hip.position.y=3.6+Math.max(0,Math.sin(ph+Math.PI/2))*0.55*walkAmp
    })
    if(S.rumah.visible) S.rumah.position.y+=Math.abs(Math.sin(t*5.2))*0.16*walkAmp
    const blink=(Math.sin(t*2.6)>0.92)?1:0
    R.lids.forEach((lid,i)=>{
      const w=(i===1)?Math.max(wink,blink*0.9):blink*0.9
      lid.scale.y=1+w*7.5; lid.position.y=10.95-w*1.25
    })
    R.pupils.forEach((pup,i)=>{pup.position.x=(i?3.1:-3.1)+Math.sin(t*1.7+i)*0.22; pup.position.y=9.15+Math.cos(t*1.3+i)*0.14})
    R.door.rotation.y=-doorOpen*(1.85+Math.sin(t*1.8)*0.06)
    R.mapGlow.material.opacity=mapOn*(0.65+Math.sin(t*4)*0.25)
    R.mapGlow.scale.setScalar(1+Math.sin(t*4)*0.1); R.mapGlow.scale.z=0.35
    R.roof.rotation.x=roofBow*(0.34+Math.sin(t*3.2)*0.05)
    R.jaw.position.y=4.05-Math.abs(Math.sin(t*6.5))*0.5*chew
    R.gutter.rotation.z=gutterPoint*(0.5+Math.sin(t*2.4)*0.07)
    R.tip.scale.setScalar(1+gutterPoint*Math.sin(t*6)*0.35)
    const P=S.peta.userData
    P.pins.forEach((pin,i)=>{pin.scale.setScalar(1+Math.sin(t*4+i*1.4)*0.35)})
    P.target.scale.setScalar(1+Math.sin(t*5)*0.16)
    P.ring.scale.setScalar(1+Math.sin(t*3.4)*0.14)
    P.lamp.scale.setScalar(1+Math.sin(t*7)*0.12)
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(((t+i*1.31)%3.7)<0.12)})
    S.mood('day',[0,0,-2])
    S.tone='warm'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'warm',amount:0.35}); captions(env)},
}
