// Episode 34 "Kotaku Miring Sebelah" Bagian 1 — SELURUH KOTA MIRING 10 derajat satu arah:
// bangunan, warung, angkot, jam menara, lampu, pohon miring; benda meluncur/menggelinding
// mengikuti kemiringan; Mamad satu-satunya berjalan lurus. Deadpan, lofi, Visual QC + zaylento.
import { setThree, T, D, Classic, world, life, loadMouth, renderShot, loadFonts, mat, box, sign, direct, captions, grade, loadModels, texturize, vividize, updateVivid, renderPreset } from '../lib/blocky/index.js'

const TILT = -0.1745 // -10 derajat: puncak miring ke kanan, benda meluncur ke kanan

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
function mejaKopi(){
  const g=new T.Group()
  const top=box(g,9.0,0.45,3.6,'#a8763e',0,3.3,0); top.rotation.z=TILT
  for(const dx of[-3.9,3.9])for(const dz of[-1.4,1.4]){const leg=box(g,0.45,3.3,0.45,'#7a5230',dx,1.65,dz); leg.rotation.z=TILT}
  box(g,8.4,0.35,3.0,'#8a6a42',0,0.5,0)
  // piring + sendok ikut miring di meja
  const plate=new T.Mesh(new T.CylinderGeometry(1.0,0.75,0.28,18),mat('#ffffff')); plate.position.set(-2.8,3.75,0.9); plate.rotation.z=TILT; g.add(plate)
  box(g,1.4,0.16,0.35,'#cfd6dd',2.9,3.15,-1.0)
  g.userData={carried:true}; texturize(g); return g
}
function kopi(){
  const g=new T.Group()
  const saucer=new T.Mesh(new T.CylinderGeometry(1.05,0.8,0.24,18),mat('#ffffff')); saucer.position.y=0.12; g.add(saucer)
  const cup=new T.Mesh(new T.CylinderGeometry(0.82,0.62,1.15,18),mat('#e8392c')); cup.position.y=0.8; g.add(cup)
  const coffee=new T.Mesh(new T.CylinderGeometry(0.72,0.72,0.14,18),mat('#4a2c17')); coffee.position.y=1.36; coffee.rotation.z=0.16; g.add(coffee)
  const handle=new T.Mesh(new T.TorusGeometry(0.48,0.14,8,18),mat('#e8392c')); handle.position.set(0.95,0.85,0); g.add(handle)
  const steam=[]
  for(let i=0;i<3;i++){const s=new T.Mesh(new T.SphereGeometry(0.34-i*0.06,10,8),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.55}))
    s.position.set(-0.25+i*0.3,1.95+i*0.55,0); g.add(s); steam.push(s)}
  g.userData={carried:true,steam}; texturize(g); return g
}
function bola(){
  const g=new T.Group()
  const body=new T.Mesh(new T.SphereGeometry(1.25,24,18),mat('#e8392c',0.4)); g.add(body)
  for(const rz of[0,Math.PI/2]){const band=new T.Mesh(new T.TorusGeometry(1.26,0.3,10,28),mat('#ffffff',0.4)); band.rotation.y=rz; g.add(band)}
  const band2=new T.Mesh(new T.TorusGeometry(1.26,0.3,10,28),mat('#f2c14e',0.4)); band2.rotation.x=Math.PI/2; g.add(band2)
  g.userData={carried:true,body}; texturize(g); return g
}
function rumahKecil(){
  const g=new T.Group()
  box(g,8.6,6.4,6.4,'#f2d38a',0,3.2,0)
  const roof=new T.Mesh(new T.ConeGeometry(6.6,4.6,4),mat('#b03a2e')); roof.position.y=8.7; roof.rotation.y=D(45); roof.scale.z=0.82; g.add(roof)
  box(g,2.0,3.6,0.3,'#7a5230',-1.8,1.8,3.25)
  box(g,1.9,1.7,0.25,'#bfe0f4',1.9,3.9,3.25); box(g,1.9,1.7,0.25,'#ffe9a8',-3.0,4.6,3.25)
  box(g,0.22,1.7,0.28,'#7a5230',1.9,3.9,3.3); box(g,1.9,0.22,0.28,'#7a5230',1.9,3.9,3.3)
  for(let s=0;s<4;s++){const aw=box(g,1.35,0.26,2.4,s%2?'#ffffff':'#2e7d4f',0.6+s*1.35,5.35,3.9); aw.rotation.x=0.3}
  const sg=sign('RUMAH',4.6,1.2,'#7a5230','#ffe9a8',150); sg.position.set(0,6.9,3.45); g.add(sg)
  g.userData={carried:true}; texturize(g); return g
}
function lapakPasar(){
  const g=new T.Group()
  box(g,10.5,0.5,4.6,'#a8763e',0,2.9,0)
  for(const dx of[-4.8,4.8])for(const dz of[-1.9,1.9]) box(g,0.45,5.8,0.45,'#7a5230',dx,2.9,dz)
  for(let s=0;s<7;s++){const aw=box(g,1.55,0.3,5.6,s%2?'#ffffff':'#57c96a',-4.65+s*1.55,6.1,0.3); aw.rotation.x=0.28}
  const sg=sign('PASAR JERUK',8.6,1.6,'#2e7d4f','#ffffff',150); sg.position.set(0,7.5,1.4); g.add(sg)
  // peti jeruk di meja
  for(const cx of[-3.4,0,3.4]){
    box(g,3.0,1.1,3.4,'#c98d5f',cx,3.7,0)
    for(let i=0;i<6;i++){const o=new T.Mesh(new T.SphereGeometry(0.62,14,10),mat('#f28c28',0.45))
      o.position.set(cx-0.85+(i%3)*0.85,4.55,((i/3)|0)*1.3-0.65); g.add(o)
      const leaf=box(g,0.4,0.14,0.28,'#2e7d4f',o.position.x,5.22,o.position.z); leaf.rotation.z=0.4}}
  box(g,9.6,2.2,0.3,'#ffe2a8',0,1.4,2.25)
  g.userData={carried:true}; texturize(g); return g
}
function jerukAntre(){
  const g=new T.Group(); const items=[]
  for(let i=0;i<7;i++){
    const o=new T.Group()
    const body=new T.Mesh(new T.SphereGeometry(0.95,18,14),mat('#f28c28',0.42)); o.add(body)
    const leaf=box(o,0.55,0.16,0.36,'#2e7d4f',0.15,1.02,0); leaf.rotation.z=0.45
    box(o,0.16,0.5,0.16,'#7a5230',0,0.95,0)
    o.position.set(-7.5+i*2.5,0.95+Math.abs(i-3)*0.14,Math.sin(i*1.4)*0.5)
    o.userData.ph=i*0.9; g.add(o); items.push(o)}
  g.userData={carried:true,items}; texturize(g); return g
}
function timbangan(){
  const g=new T.Group()
  box(g,3.6,0.5,2.6,'#31556e',0,0.25,0)
  box(g,0.42,5.6,0.42,'#3c4656',0,3.1,0)
  const beam=new T.Group(); beam.position.y=5.9; g.add(beam)
  box(beam,7.6,0.34,0.34,'#c9a24a',0,0,0)
  for(const dx of[-3.5,3.5]){
    box(beam,0.14,1.7,0.14,'#5a6472',dx,-0.95,0)
    const pan=new T.Mesh(new T.CylinderGeometry(1.55,1.05,0.42,18),mat('#cfd6dd')); pan.position.set(dx,-1.95,0); beam.add(pan)}
  const dial=new T.Mesh(new T.CylinderGeometry(1.05,1.05,0.3,20),mat('#ffffff')); dial.rotation.x=Math.PI/2; dial.position.set(0,4.2,0.35); g.add(dial)
  const needle=box(g,0.16,0.9,0.14,'#e8392c',0,4.55,0.55)
  g.userData={carried:true,beam,needle}; texturize(g); return g
}
function jerukSatu(){
  const g=new T.Group()
  const body=new T.Mesh(new T.SphereGeometry(0.95,18,14),mat('#f28c28',0.42)); g.add(body)
  const leaf=box(g,0.55,0.16,0.36,'#2e7d4f',0.15,1.02,0); leaf.rotation.z=0.45
  box(g,0.16,0.5,0.16,'#7a5230',0,0.95,0)
  g.userData={carried:true}; texturize(g); return g
}
function papanPengumuman(){
  const g=new T.Group()
  for(const dx of[-4.4,4.4]) box(g,0.55,6.4,0.55,'#7a5230',dx,3.2,0)
  box(g,11.4,5.6,0.5,'#31556e',0,8.6,0)
  box(g,12.0,0.7,0.9,'#f2c14e',0,11.7,0)
  const txt=sign('KEMIRINGAN KOTA\nNAIK 10 DERAJAT',10.6,4.6,'#31556e','#ffe9a8',150,{border:false})
  txt.position.set(0,8.6,0.42); g.add(txt)
  for(const dx of[-4.4,4.4]){const w=new T.Mesh(new T.CylinderGeometry(0.85,0.85,0.5,16),mat('#1c1e26'))
    w.rotation.x=Math.PI/2; w.position.set(dx,0.85,0); g.add(w)}
  g.userData={carried:true}; texturize(g); return g
}
function sungai(){
  const g=new T.Group()
  const water=box(g,20,0.5,9,'#3d8bfd',0,0.1,0); water.material=new T.MeshBasicMaterial({color:'#3d8bfd'})
  const waves=[]
  for(let i=0;i<7;i++){const w=box(g,2.4,0.4,0.55,'#bfe8ff',-8+i*2.7,0.5,-2.6+(i%3)*2.4); waves.push(w)}
  for(let i=0;i<6;i++) box(g,1.7,0.9,1.3,'#9aa0aa',-8.5+i*3.4,0.45,-4.9)
  const sg=sign('SUNGAI',5.2,1.4,'#1f3a5f','#bfe8ff',150); sg.position.set(0,2.6,-4.4); g.add(sg)
  g.userData={carried:true,waves}; texturize(g); return g
}
function anginBawah(){
  const g=new T.Group(); const items=[]
  for(let i=0;i<5;i++){
    const a=new T.Group()
    box(a,0.5,2.6,0.5,'#bfe8ff',0,1.3,0)
    const head=new T.Mesh(new T.ConeGeometry(0.95,1.7,4),new T.MeshBasicMaterial({color:'#dff4ff'}))
    head.position.y=3.4; head.rotation.y=D(45); a.add(head)
    a.position.set(-6+i*3,0,Math.sin(i*2.1)*1.2); a.userData.ph=i*1.3; g.add(a); items.push(a)}
  for(let i=0;i<8;i++){const leaf=box(g,0.7,0.14,0.45,i%2?'#57c96a':'#f2d38a',-7+i*2,3.6+(i%3)*1.3,Math.cos(i*1.7)*1.6)
    leaf.rotation.z=0.7; items.push(leaf); leaf.userData.ph=i*0.8}
  g.userData={carried:true,items}; return g
}
function rambutSwoosh(){
  const g=new T.Group()
  for(let i=0;i<4;i++){const s=box(g,2.6-i*0.35,0.5,0.7,'#2a1c14',-1.1-i*0.25,0.35+i*0.5,0); s.rotation.z=0.85-i*0.14}
  g.userData={carried:true}; texturize(g); return g
}
function peluit(){
  const g=new T.Group()
  box(g,1.7,0.55,0.6,'#cfd6dd',0,0,0)
  const ball=new T.Mesh(new T.SphereGeometry(0.55,14,10),mat('#f2c14e')); ball.position.set(0.55,-0.35,0); g.add(ball)
  box(g,0.7,0.3,0.5,'#e8392c',-1.05,0.1,0)
  g.userData={carried:true}; texturize(g); return g
}
function bangku(){
  const g=new T.Group()
  box(g,11,0.5,2.6,'#a8763e',0,2.0,0)
  const back=box(g,11,2.6,0.4,'#a8763e',0,3.6,-1.25); back.rotation.x=-0.18
  for(const dx of[-4.6,4.6]) box(g,0.5,2.0,2.2,'#7a5230',dx,1.0,0)
  g.userData={carried:true}; texturize(g); return g
}

// ---------- SET: kota cerah padat berlapis, SEMUA struktur miring 10 derajat ----------
function kotaSet(){
  const g=new T.Group()
  box(g,56,0.3,30,'#3a3f4a',0,-0.15,4)
  for(let i=-5;i<=5;i++){const m=box(g,2.8,0.36,0.55,'#ffffff',i*4.6,-0.1,7.5); m.rotation.z=TILT*0.6}
  for(let i=-5;i<=5;i++){const m=box(g,2.2,0.36,0.4,'#f2c14e',i*4.6+2.3,-0.1,11.5); m.rotation.z=TILT*0.6}
  box(g,56,0.5,6.0,'#b8bcc4',0,0.1,-2.6)
  for(let i=-9;i<=9;i++) box(g,0.16,0.55,6.0,'#9aa0aa',i*2.8,0.12,-2.6)
  const cols=['#e8a0a0','#a0c8e8','#f2d38a','#a8d8a8','#e8b8d8']
  const brick=['#c96a5a','#6a9ac9','#d9a84e','#6ab87a','#c97ab8']
  for(let i=0;i<5;i++){
    const bx=-21+i*10.5, bh=15+((i*7)%9)
    if(i===2) continue // tengah: jam kota
    const bg=new T.Group(); bg.position.set(bx,0,-11.5); bg.rotation.z=TILT; g.add(bg)
    box(bg,9,bh,7,cols[i],0,bh/2,0)
    box(bg,9.6,1.1,7.6,brick[i],0,bh+0.55,0)
    for(let r=0;r<Math.floor(bh/3.2);r++)for(let c=0;c<3;c++)
      box(bg,1.7,1.5,0.22,(r+c+i)%3?'#bfe0f4':'#ffe9a8',-2.7+c*2.7,3.2+r*3.2,3.6)
    for(let r=0;r<Math.floor(bh/2.2);r++) box(bg,9.1,0.16,0.14,brick[i],0,1.6+r*2.2,3.58)
    for(let s=0;s<5;s++){const aw=box(bg,1.7,0.28,3.2,s%2?'#ffffff':brick[i],-3.4+s*1.7,5.9,5.4); aw.rotation.x=0.3}
    box(bg,7.6,3.6,0.25,'#dff2ff',0,3.4,3.65)
  }
  const sk=sign('SEKOLAH',7.6,1.7,'#31556e','#ffe9a8',150); sk.position.set(23.2,12.6,-7.7); sk.rotation.z=TILT; g.add(sk)
  // warung Bu Tini kiri (miring)
  const wg=new T.Group(); wg.position.set(-15.5,0,-6.6); wg.rotation.z=TILT; g.add(wg)
  box(wg,9.0,6.6,5.8,'#ffe2a8',0,3.3,0)
  box(wg,9.8,0.5,6.6,'#2e7d4f',0,6.9,0)
  const awn=box(wg,9.6,0.3,3.6,'#e8392c',0,5.8,3.2); awn.rotation.x=0.32
  for(let s=0;s<6;s++){const st=box(wg,1.55,0.34,3.6,s%2?'#ffffff':'#e8392c',-3.9+s*1.58,5.82,3.2); st.rotation.x=0.32}
  box(wg,7.2,3.6,0.25,'#fff3cf',0,3.0,2.95)
  for(let i=0;i<6;i++) box(wg,0.95,1.2,0.2,['#c96a2e','#6aa84f','#e8a83c','#b03a2e','#d98a4e','#57d977'][i],-2.7+i*1.1,2.3,3.15)
  for(let i=0;i<4;i++){const jar=new T.Mesh(new T.CylinderGeometry(0.5,0.5,1.1,12),mat(['#f2c14e','#ef5da8','#57d977','#3d8bfd'][i])); jar.position.set(-2.1+i*1.45,4.15,3.1); wg.add(jar)}
  const ws=sign('WARUNG BU TINI',8.2,1.6,'#2e7d4f','#ffffff',150); ws.position.set(0,7.9,2.0); wg.add(ws)
  const warungLamp=new T.Mesh(new T.SphereGeometry(0.62,14,10),new T.MeshBasicMaterial({color:'#ffe9a8'})); warungLamp.position.set(0,5.1,3.7); wg.add(warungLamp)
  const warungGlow=new T.Mesh(new T.SphereGeometry(3.2,18,12),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.18})); warungGlow.position.copy(warungLamp.position); wg.add(warungGlow)
  // jam menara tengah (miring, jarum bisa meluncur ke angka enam)
  const jg=new T.Group(); jg.position.set(0,0,-12.5); jg.rotation.z=TILT; g.add(jg)
  box(jg,5.8,26,5.8,'#e8c98a',0,13,0)
  for(let r=0;r<8;r++) box(jg,5.9,0.18,0.16,'#d9a84e',0,2.4+r*3.0,2.95)
  box(jg,3.2,5.2,0.3,'#7a5230',0,2.6,3.0)
  const roof=new T.Mesh(new T.ConeGeometry(4.8,5.8,4),mat('#b03a2e')); roof.position.set(0,30,0); roof.rotation.y=D(45); jg.add(roof)
  const face=new T.Mesh(new T.CylinderGeometry(2.6,2.6,0.4,28),mat('#ffffff')); face.rotation.x=Math.PI/2; face.position.set(0,22.3,2.95); jg.add(face)
  const ring=new T.Mesh(new T.TorusGeometry(2.65,0.24,10,32),mat('#c9a24a')); ring.position.set(0,22.3,3.08); jg.add(ring)
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2; box(jg,0.22,0.5,0.15,'#22242c',Math.sin(a)*1.95,22.3+Math.cos(a)*1.95,3.2)}
  const handH=new T.Group(); handH.position.set(0,22.3,3.28); jg.add(handH); box(handH,0.34,1.7,0.16,'#22242c',0,0.75,0)
  const handM=new T.Group(); handM.position.set(0,22.3,3.36); jg.add(handM); box(handM,0.26,2.35,0.16,'#e8392c',0,1.05,0)
  const pin=new T.Mesh(new T.SphereGeometry(0.34,12,10),mat('#22242c')); pin.position.set(0,22.3,3.45); jg.add(pin)
  const bell=new T.Mesh(new T.SphereGeometry(1.05,16,12),mat('#c9a24a')); bell.scale.y=1.15; bell.position.set(0,26.9,2.7); jg.add(bell)
  // pos satpam kanan (miring)
  const pg=new T.Group(); pg.position.set(14.8,0,-5.4); pg.rotation.z=TILT; g.add(pg)
  box(pg,6.4,6.2,5.2,'#31556e',0,3.1,0)
  box(pg,7.2,0.6,6.0,'#f2c14e',0,6.5,0)
  box(pg,4.6,2.8,0.25,'#dff2ff',0,3.9,2.65)
  box(pg,0.28,2.8,0.28,'#31556e',0,3.9,2.7)
  box(pg,1.9,3.4,0.25,'#1f3a5f',-2.2,1.7,2.65)
  const ps=sign('POS SATPAM',6.6,1.5,'#1f3a5f','#ffe9a8',150); ps.position.set(0,7.6,2.0); pg.add(ps)
  const posLamp=new T.Mesh(new T.SphereGeometry(0.55,14,10),new T.MeshBasicMaterial({color:'#ffe9a8'})); posLamp.position.set(2.8,5.9,2.7); pg.add(posLamp)
  // lampu jalan + lampu merah (semua miring)
  const bulbs=[]
  for(const lx of[-19,-8.8,7,19]){
    const lg=new T.Group(); lg.position.set(lx,0,-0.4); lg.rotation.z=TILT; g.add(lg)
    box(lg,0.32,10.5,0.32,'#3c4656',0,5.25,0); box(lg,2.4,0.28,0.28,'#3c4656',(lx<0?1:-1),10.4,0)
    const bulb=new T.Mesh(new T.SphereGeometry(0.55,14,10),new T.MeshBasicMaterial({color:'#fff3cf'})); bulb.position.set((lx<0?2.1:-2.1),10.1,0); lg.add(bulb); bulbs.push(bulb)}
  const traffic=new T.Group(); traffic.position.set(10.5,0,1.2); traffic.rotation.z=TILT; g.add(traffic)
  box(traffic,0.4,11,0.4,'#3c4656',0,5.5,0)
  box(traffic,2.0,5.6,1.1,'#22242c',0,12.6,0)
  const tLights={}
  for(const [id,dy,col] of [['red',14.4,'#e8392c'],['yellow',12.6,'#f2c14e'],['green',10.8,'#57d977']]){
    const l=new T.Mesh(new T.CylinderGeometry(0.68,0.68,0.4,18),new T.MeshBasicMaterial({color:col}))
    l.rotation.x=Math.PI/2; l.position.set(0,dy,0.65); traffic.add(l); tLights[id]=l}
  for(const px of[-11,11,-23,23]){
    const tg=new T.Group(); tg.position.set(px,0,-1.4); tg.rotation.z=TILT; g.add(tg)
    box(tg,0.55,4.4,0.55,'#7a5230',0,2.2,0)
    const leaf=new T.Mesh(new T.SphereGeometry(2.4,14,10),mat('#3e9e4f')); leaf.position.set(0,6.4,0); tg.add(leaf)
    const leaf2=new T.Mesh(new T.SphereGeometry(1.6,14,10),mat('#57c96a')); leaf2.position.set(1.2,7.5,0); tg.add(leaf2)}
  const fg=new T.Group(); fg.position.set(-16,0,3.4); fg.rotation.z=TILT; g.add(fg)
  for(let i=0;i<9;i++) box(fg,0.22,3.4,0.22,'#6d7488',-6+i*1.5,1.7,0)
  box(fg,13,0.3,0.3,'#6d7488',0,3.3,0); box(fg,13,0.3,0.3,'#6d7488',0,1.6,0)
  const sun=new T.Mesh(new T.SphereGeometry(2.7,20,14),new T.MeshBasicMaterial({color:'#ffd94a'})); sun.position.set(18,28,-17); g.add(sun)
  const sunGlow=new T.Mesh(new T.SphereGeometry(5.2,18,12),new T.MeshBasicMaterial({color:'#ffe98a',transparent:true,opacity:0.25})); sunGlow.position.copy(sun.position); g.add(sunGlow)
  const clouds=[]
  for(let i=0;i<6;i++){const cl=new T.Group();
    for(const [dx,dy,r] of [[0,0,2.1],[2.2,0.4,1.45],[-2.2,0.3,1.35]]){
      const s=new T.Mesh(new T.SphereGeometry(r,14,10),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.95}))
      s.position.set(dx,dy,0); s.scale.y=0.5; cl.add(s)}
    cl.position.set(-21+i*8.4,26+((i*37)%50)/10,-16); cl.rotation.z=TILT; g.add(cl); clouds.push(cl)}
  g.userData={carried:true,bulbs,handH,handM,bell,clouds,sun,tLights,warungGlow}
  texturize(g); return g
}
export default {
  async create({THREE,scene,render}){
    setThree(THREE); await loadFonts()
    await loadModels(['rumah_kampung','house_suburban','pagar_kebun','mailbox','flower_planter'])
    const w=world({kind:'suburb',theme:'day',seed:3434,clearStage:{x:0,z:0,rx:38,rz:30}})
    scene.add(w.root); w.root.visible=false; scene.fog=w.fog
    const S={mood:w.mood,mouth:await loadMouth(),world:w}
    const L=life(w,{people:0,cars:0,seed:343,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
    const C=(o)=>{const c=Classic(o); scene.add(c.root); return c}
    S.mamad=C({name:'mamad',skin:'#c98d5f',top:{kind:'hoodie',color:'#f06423'},pants:{kind:'jeans',color:'#2b3a55',shoes:'#f2f2f2',sole:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:0.95,seed:11})
    S.tini=C({name:'bu-tini',skin:'#d3ab88',top:{kind:'pedagang',color:'#3e9e4f'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'bob',color:'#2a1c14'},scale:0.92,seed:61})
    S.satpam=C({name:'pak-satpam',skin:'#b98b68',top:{kind:'ojek',color:'#1f3a5f'},pants:{kind:'jeans',color:'#22242c',shoes:'#14161c',sole:'#ffffff'},hair:{style:'none'},scale:1.0,seed:47})
    S.satpam.wear('cap','#1f3a5f')
    S.sinta=C({name:'sinta',skin:'#d3ab88',top:{kind:'tee',color:'#ef5da8'},pants:{kind:'skirt',color:'#7b2d8b',shoes:'#ffffff',sole:'#e8392c'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.95,seed:23})
    S.ibu=C({name:'ibu',skin:'#d3ab88',top:{kind:'pedagang',color:'#31556e'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'none'},scale:0.92,seed:91})
    S.ibu.wear('hijab','#7b8ba0')
    S.budi=C({name:'budi',skin:'#c98d5f',top:{kind:'tee',color:'#3d8bfd'},pants:{kind:'jeans',color:'#3a3f4a',shoes:'#ffffff'},hair:{style:'messy',color:'#1d1a1c'},scale:0.78,seed:37})
    S.dodi=C({name:'dodi',skin:'#b98b68',top:{kind:'tee',color:'#57c96a'},pants:{kind:'jeans',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'messy',color:'#1d1a1c'},scale:0.74,seed:53})
    S.all=[S.mamad,S.tini,S.satpam,S.sinta,S.ibu,S.budi,S.dodi,...L.people]
    S.kota=kotaSet(); scene.add(S.kota)
    S.angkot=angkot(); scene.add(S.angkot)
    S.motor=motor(); scene.add(S.motor)
    S.kucing=kucing(); scene.add(S.kucing)
    S.meja=mejaKopi(); scene.add(S.meja)
    S.kopi=kopi(); scene.add(S.kopi)
    S.toples=toplesKerupuk(); scene.add(S.toples)
    S.toples2=toplesKerupuk(); scene.add(S.toples2)
    S.bola=bola(); scene.add(S.bola)
    S.rumah=rumahKecil(); scene.add(S.rumah)
    S.lapak=lapakPasar(); scene.add(S.lapak)
    S.jeruk=jerukAntre(); scene.add(S.jeruk)
    S.jeruk1=jerukSatu(); scene.add(S.jeruk1)
    S.timbangan=timbangan(); scene.add(S.timbangan)
    S.papan=papanPengumuman(); scene.add(S.papan)
    S.sungai=sungai(); scene.add(S.sungai)
    S.angin=anginBawah(); scene.add(S.angin)
    S.rambut=rambutSwoosh(); scene.add(S.rambut)
    S.peluit=peluit(); scene.add(S.peluit)
    S.bangku=bangku(); scene.add(S.bangku)
    const key=new THREE.DirectionalLight(0xfff0d0,0.95); key.position.set(-14,24,14); scene.add(key)
    const fill=new THREE.DirectionalLight(0xffd9a0,0.45); fill.position.set(14,10,14); scene.add(fill)
    const rim=new THREE.DirectionalLight(0x8fb8e8,0.5); rim.position.set(0,18,-16); scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xcfe4ff,0x6a7a5a,0.65))
    const mkSign=(txt,bg,fg,w=9.6)=>{const s=sign(txt,w,2.0,bg,fg,165); s.userData.carried=true; scene.add(s); return s}
    S.signMiring=mkSign('KOTAKU MIRING SEBELAH!','#e8392c','#ffffff',13)
    S.signKamera=mkSign('BUKAN KAMERANYA','#31556e','#ffe9a8',11)
    S.signZzz=mkSign('Z z z','#7b2d8b','#ffffff',5)
    S.signNormal=mkSign('NORMAL KOK...','#2e7d4f','#ffffff')
    S.signJam=mkSign('JAMNYA IKUT MIRING','#31556e','#ffe9a8',11.5)
    S.signTelat=mkSign('SEMUA ORANG TELAT!','#e8392c','#ffffff',11.5)
    S.signAngin=mkSign('ANGIN DARI BAWAH?','#0e7c86','#ffffff',11)
    S.signAntre=mkSign('JERUKNYA ANTRE SENDIRI','#f28c28','#ffffff',12.5)
    S.signPeluit=mkSign('BUNYINYA IKUT MIRING','#1f3a5f','#ffe9a8',12)
    S.signLurus=mkSign('GUE LURUS, KOTA GESER','#f06423','#ffffff',12)
    S.signSungai=mkSign('BESOK KE SUNGAI?!','#1f3a5f','#bfe8ff',11)
    S.signGue=mkSign('YANG MELURUSKAN: GUE?','#e8392c','#ffffff',12.5)
    S.props=[S.kota,S.angkot,S.motor,S.kucing,S.meja,S.kopi,S.toples,S.toples2,S.bola,S.rumah,S.lapak,S.jeruk,S.jeruk1,S.timbangan,S.papan,S.sungai,S.angin,S.rambut,S.peluit,S.bangku,
      S.signMiring,S.signKamera,S.signZzz,S.signNormal,S.signJam,S.signTelat,S.signAngin,S.signAntre,S.signPeluit,S.signLurus,S.signSungai,S.signGue]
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
    const tiltP=(p,amt=1)=>{p.rotation.z=TILT*amt}
    const sway=(ph,amp=1)=>Math.sin(t*2.1+ph)*amp
    const breathe=(c,ph=0)=>{c.root.position.y+=0.035+Math.sin(t*1.9+ph)*0.035}
    // semua orang miring mengikuti kota; Mamad TIDAK (dia yang lurus)
    const lean=(c,amt=1)=>{c.root.rotation.z=TILT*amt;c.root.position.y+=0.15*Math.abs(amt)}
    const up=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[118+a,22],armR:[118-a,22],head:[-16+sway(1,2),ry,sway(2,2)],torso:[-3,sway(3,2),0]});breathe(c,ry)}
    const lookUp=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[30+a,16],armR:[30-a,16],head:[-20+sway(1,2),ry,sway(2,2)],torso:[-4,sway(3,2),0]});breathe(c,ry)}
    const sad=(c,ry)=>{const a=sway(ry,3);c.pose({armL:[8+a,10],armR:[8-a,10],head:[17+sway(1,2),ry,sway(2,2)],torso:[7,0,0]});breathe(c,ry)}
    const shy=(c,ry)=>{const a=sway(ry,3);c.pose({armL:[52+a,30],armR:[52-a,30],head:[13+sway(1,2),ry,sway(2,3)],torso:[5,0,sway(3,2)]});breathe(c,ry)}
    const point=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[14+a,8],armR:[112+sway(1,5),-4],head:[-13+sway(2,2),ry,0],torso:[3,sway(3,3),0]});breathe(c,ry)}
    const shrug=(c,ry)=>{const a=sway(ry,5);c.pose({armL:[62+a,42],armR:[62-a,42],head:[4,ry,sway(1,4)],torso:[2,0,sway(2,2)]});breathe(c,ry)}
    const gest=(c,ry)=>{const a=sway(ry,6);c.pose({armL:[48+a,26],armR:[48-a,26],head:[-4+sway(1,3),ry,sway(2,3)],torso:[2,sway(3,3),0]});breathe(c,ry)}
    const balance=(c,ry)=>{const a=sway(ry,7);c.pose({armL:[85+a,55],armR:[85-a,55],head:[2,ry,sway(1,5)],torso:[3,0,sway(2,4)]});breathe(c,ry)}
    const acts=[['kota','miring'],['kameranya','miring'],['Kopi','meluncur'],['Kucing','tidur'],['angkot','miring'],['Penumpang','normal'],['Warung','bergeser'],['menahan','kaki'],['Bola','naik'],['mengejar','miring'],['Jam','meluncur'],['telat','salah'],['Sinta','gravitasi'],['angin','bawah'],['jeruk','antrean'],['menimbang','kabur'],['peluit','miring'],['lurus','menjauh'],['langkah','bergeser'],['papan','meluncur'],['kemiringan','sepuluh'],['Besok','sungai'],['meluruskannya','gue']]
    const n=d.cut(acts[k][0],acts[k][1])
    d.actionAt(acts[k][0],'a1x',()=>{}); d.actionAt(acts[k][1],'a2x',()=>{})
    put(S.kota,0,0,0)
    const K=S.kota.userData
    K.clouds.forEach((cl,i)=>{cl.position.x=-21+i*8.4+Math.sin(t*0.25+i*1.7)*1.3})
    // jarum jam: normal berputar, beat 11-12 meluncur berhenti di angka enam (menunjuk ke bawah)
    if(k===10){const e=Math.min(1,bp*1.6); K.handM.rotation.z=-0.6-e*(Math.PI-0.6); K.handH.rotation.z=0.9-e*(0.9+Math.PI)*0.92}
    else if(k===11){K.handM.rotation.z=-Math.PI+Math.sin(t*7)*0.05; K.handH.rotation.z=-Math.PI*0.92+Math.sin(t*6)*0.04}
    else{K.handM.rotation.z=-t*0.9; K.handH.rotation.z=-t*0.14}
    K.bell.rotation.z=Math.sin(t*1.5)*0.08
    K.tLights.green.material.color.set('#57d977')
    K.warungGlow.material.opacity=0.14+Math.sin(t*4)*0.04
    S.kucing.userData.tail.rotation.z=0.7+Math.sin(t*4.2)*0.22
    S.kopi.userData.steam.forEach((s,i)=>{s.position.y=1.95+i*0.55+Math.sin(t*3+i*2)*0.14;s.position.x=-0.25+i*0.3+Math.sin(t*2.2+i)*0.12})
    S.jeruk.userData.items.forEach(o=>{o.position.y=0.95+Math.abs(Math.sin(t*3.2+o.userData.ph))*0.22;o.rotation.z=-t*1.6-o.userData.ph})
    S.angin.userData.items.forEach(o=>{o.position.y+=Math.sin(t*2.6+o.userData.ph)*0.35})
    S.sungai.userData.waves.forEach((w,i)=>{w.position.x=-8+i*2.7+Math.sin(t*2.4+i*1.6)*0.55})
    const wide=(side=1)=>cam([side*(4.2-bp*1.0),7.4-bp*0.5,21.5-bp*1.6],[side*bp*0.5,5.6,-1.5],62)
    const mid=(side=1)=>cam([side*(5.8-bp*1.2),6.2-bp*0.4,16.5-bp*1.4],[0.2,5.2,-0.6],58)
    const sky=(side=1)=>cam([side*(3.5-bp*0.8),6.6,23-bp*1.6],[0,9.2,-2],64)

    if(k===0){put(S.signMiring,0,15.4,-6); tiltP(S.signMiring)
      show(S.mamad,-3.4,0,4.8,14,F(n,['oh','shock','oh'])); point(S.mamad,20)
      show(S.tini,-9.2,0,3.4,16,F(n,['oh','shock','oh'])); balance(S.tini,12); lean(S.tini)
      show(S.budi,3.4,0,3.6,-14,F(n,['oh','shock','happy'])); balance(S.budi,-10); lean(S.budi)
      show(S.sinta,8.8,0,3.2,-16,F(n,['oh','shock','oh'])); gest(S.sinta,-12); lean(S.sinta)
      put(S.motor,-11.5+bp*2.5,0.55,8.8,0,0.9); tiltP(S.motor); S.motor.userData.wheels.forEach(w=>w.rotation.z=-t*3)
      cam([-3.5+bp*1.5,6.8,20.5-bp*1.8],[0.5,7.0,0.5],60)
    }else if(k===1){put(S.signKamera,-1.0,15.0,-5.5); tiltP(S.signKamera)
      show(S.mamad,-2.6,0,4.8,12,F(n,['oh','determined','oh'])); shrug(S.mamad,10)
      show(S.satpam,4.6,0,3.4,-14,F(n,['oh','shock','oh'])); balance(S.satpam,-10); lean(S.satpam)
      show(S.ibu,-8.8,0,3.2,16,F(n,['oh','smile','oh'])); gest(S.ibu,12); lean(S.ibu)
      put(S.kucing,8.6+bp*1.6,0.15,4.6,-20,0.95); tiltP(S.kucing)
      mid(-1)
    }else if(k===2){
      put(S.meja,-0.6,0,3.4); tiltP(S.meja,0.35)
      put(S.kopi,-4.4+bp*7.6,3.95-bp*1.25,3.6,0,1.15); tiltP(S.kopi,0.7)
      show(S.mamad,3.8,0,4.8,-18,F(n,['oh','shock','oh'])); gest(S.mamad,-16)
      show(S.tini,-7.6,0,3.2,16,F(n,['oh','smile','oh'])); gest(S.tini,12); lean(S.tini)
      cam([-2+bp*2.0,6.4,19.5-bp*1.8],[0.3,5.4,1],60)
    }else if(k===3){put(S.signZzz,-2.5+bp*6.5,6.4,2.2); tiltP(S.signZzz)
      put(S.kucing,-5.5+bp*7.0,0.15,4.8,-12,1.25); tiltP(S.kucing)
      show(S.mamad,4.8,0,4.8,-16,F(n,['oh','shock','smile'])); shrug(S.mamad,-12)
      show(S.ibu,-8.2,0,3.0,16,F(n,['smile','oh','smile'])); gest(S.ibu,12); lean(S.ibu)
      mid(1)
    }else if(k===4){
      put(S.angkot,3.2+bp*1.8,0.75,5.6,0,1.05); tiltP(S.angkot)
      show(S.mamad,-4.0,0,4.8,20,F(n,['oh','shock','scared'])); point(S.mamad,26)
      show(S.satpam,-10.8,0,5.6,18,F(n,['oh','shock','oh'])); balance(S.satpam,14); lean(S.satpam)
      cam([-3+bp*1.8,6.8,21-bp*1.8],[0,6.2,1],60)
    }else if(k===5){put(S.signNormal,-0.6,14.6,-5); tiltP(S.signNormal)
      put(S.bangku,-0.6,0.35,3.6); tiltP(S.bangku)
      d.sit(S.ibu,-3.4,2.75,3.6,-8,F(n,['oh','smile','oh'])); gest(S.ibu,-6); lean(S.ibu)
      d.sit(S.budi,2.4,2.75,3.6,8,F(n,['smile','oh','smile'])); gest(S.budi,6); lean(S.budi)
      put(S.angkot,-11.8,0.75,8.8,0,0.9); tiltP(S.angkot)
      show(S.mamad,7.6,0,4.8,-18,F(n,['oh','shock','oh'])); shrug(S.mamad,-14)
      wide(-1)
    }else if(k===6){
      show(S.tini,-8.7,0,3.4,10,F(n,['oh','shock','scared'])); balance(S.tini,8); lean(S.tini)
      put(S.toples,-5.2+bp*3.2,0.2,2.2,0,0.95); tiltP(S.toples)
      put(S.toples2,-1.2+bp*3.6,0.2,2.6,0,0.8); tiltP(S.toples2)
      show(S.mamad,4.8,0,4.8,-16,F(n,['oh','shock','oh'])); point(S.mamad,-22)
      cam([-6+bp*1.8,6.8,20-bp*1.8],[-4.5,6.4,0],60)
    }else if(k===7){
      put(S.toples,-1.4+bp*1.1,0.2,3.2,0,1.1); tiltP(S.toples)
      show(S.tini,-5.0,0,4.8,20,F(n,['determined','oh','determined']))
      {const a=sway(2,4);S.tini.pose({armL:[70+a,30],armR:[70-a,30],legR:[62,8],head:[8+sway(1,2),18,sway(2,3)],torso:[6,0,sway(3,3)]});breathe(S.tini,2)}
      lean(S.tini); S.tini.airborne=true
      show(S.mamad,3.8,0,4.8,-16,F(n,['oh','shock','smile'])); gest(S.mamad,-14)
      put(S.toples2,9.2+bp*1.4,0.2,2.4,0,0.75); tiltP(S.toples2)
      mid(-1)
    }else if(k===8){
      put(S.rumah,9.6,0.5,-1.6,0,1.0); tiltP(S.rumah)
      put(S.bola,-7.5+bp*15.5,1.25+bp*bp*9.6,3.4-bp*3.4,0,1.0); S.bola.rotation.z=-bp*11
      show(S.budi,-9.6,0,4.6,20,F(n,['oh','shock','happy'])); up(S.budi,16); lean(S.budi)
      show(S.dodi,-4.6,0,5.4,18,F(n,['oh','shock','oh'])); point(S.dodi,24); lean(S.dodi)
      show(S.mamad,0.6,0,5.0,14,F(n,['oh','shock','oh'])); point(S.mamad,22)
      wide(-1)
    }else if(k===9){
      put(S.rumah,11.5,0.5,-2.2,0,0.95); tiltP(S.rumah)
      put(S.bola,6.5+bp*4.5,7.6+bp*3.2,0.4,0,0.95); S.bola.rotation.z=-bp*8-6
      show(S.budi,-8.5+bp*8.0,-0.12,5.2,72,F(n,['determined','oh','determined'])); S.budi.walk(t*7.5,40); lean(S.budi)
      show(S.dodi,-12.0+bp*8.0,-0.12,4.0,72,F(n,['determined','oh','happy'])); S.dodi.walk(t*7.5+2.4,40); lean(S.dodi)
      show(S.mamad,2.8,0,5.2,-14,F(n,['oh','shock','smile'])); shrug(S.mamad,-10)
      wide(1)
    }else if(k===10){put(S.signJam,-1.0,17.4,-4); tiltP(S.signJam)
      show(S.mamad,-3.6,0,4.8,14,F(n,['oh','shock','scared'])); point(S.mamad,18)
      show(S.satpam,4.8,0,3.4,-14,F(n,['oh','shock','oh'])); lookUp(S.satpam,-10); lean(S.satpam)
      show(S.ibu,-9.2,0,3.2,16,F(n,['oh','shock','oh'])); lookUp(S.ibu,12); lean(S.ibu)
      cam([-3+bp*1.5,7.6,22-bp*1.8],[0,9.6,-2],62)
    }else if(k===11){put(S.signTelat,-1.0,15.2,-5.5); tiltP(S.signTelat)
      show(S.ibu,-9.5+bp*5.0,-0.12,3.4,68,F(n,['scared','oh','scared'])); S.ibu.walk(t*7.2,38); lean(S.ibu)
      show(S.budi,-3.5+bp*5.0,-0.12,4.8,68,F(n,['oh','scared','oh'])); S.budi.walk(t*7.2+1.8,38); lean(S.budi)
      show(S.sinta,2.4+bp*4.2,-0.12,3.2,68,F(n,['scared','oh','determined'])); S.sinta.walk(t*7.2+3.4,38); lean(S.sinta)
      show(S.mamad,10.6,0,5.0,-18,F(n,['oh','shock','smile'])); shrug(S.mamad,-14)
      wide(-1)
    }else if(k===12){
      show(S.sinta,-3.0+bp*4.2,-0.12,3.8,58,F(n,['oh','smile','oh'])); S.sinta.walk(t*6.6,34); lean(S.sinta)
      put(S.rambut,-4.6+bp*4.2,5.6,3.6,0,1.1)
      show(S.mamad,5.8,0,4.8,-16,F(n,['oh','shock','oh'])); gest(S.mamad,-14)
      show(S.budi,-9.6,0,3.2,16,F(n,['oh','smile','happy'])); gest(S.budi,12); lean(S.budi)
      mid(1)
    }else if(k===13){put(S.signAngin,-1.0,15.0,-5); tiltP(S.signAngin)
      put(S.angin,-0.5,0.2,1.6)
      show(S.sinta,1.6,0,4.2,-12,F(n,['smile','oh','smile'])); shrug(S.sinta,-10); lean(S.sinta)
      put(S.rambut,0.1,5.6,4.0,0,1.1)
      show(S.mamad,-6.2,0,4.8,16,F(n,['oh','shock','oh'])); shrug(S.mamad,12)
      wide(-1)
    }else if(k===14){put(S.signAntre,-1.0,16.6,-4.5); tiltP(S.signAntre)
      put(S.lapak,-6.8,0.4,-1.2,0,0.95); tiltP(S.lapak)
      put(S.jeruk,1.5+bp*2.2,0.1,4.6)
      show(S.ibu,-8.6,0,5.6,10,F(n,['oh','shock','oh'])); balance(S.ibu,8); lean(S.ibu)
      show(S.mamad,4.8,0,5.0,-16,F(n,['oh','shock','smile'])); point(S.mamad,-20)
      cam([-3+bp*1.8,7.0,22-bp*1.8],[0,6.6,0],62)
    }else if(k===15){
      put(S.timbangan,-2.6,0.3,2.6,0,1.05); tiltP(S.timbangan,0.6)
      S.timbangan.userData.beam.rotation.z=TILT+Math.sin(t*3.4)*0.09
      S.timbangan.userData.needle.rotation.z=Math.sin(t*4.2)*0.5
      put(S.jeruk1,1.8+bp*7.5,3.6-bp*2.6+Math.abs(Math.sin(bp*9))*0.5,3.4,0,1.0); S.jeruk1.rotation.z=-bp*9
      show(S.ibu,-5.2,0,5.6,18,F(n,['determined','oh','scared'])); gest(S.ibu,16); lean(S.ibu)
      show(S.mamad,3.6,0,5.0,-16,F(n,['oh','shock','smile'])); gest(S.mamad,-12)
      mid(-1)
    }else if(k===16){put(S.signPeluit,-1.0,15.2,-5); tiltP(S.signPeluit)
      show(S.satpam,1.8,0,4.2,-10,F(n,['determined','oh','determined']))
      {const a=sway(2,3);S.satpam.pose({armL:[88+a,18],armR:[88-a,18],head:[-6+sway(1,2),-8,sway(2,3)],torso:[2,0,sway(3,2)]});breathe(S.satpam,2)}
      lean(S.satpam)
      put(S.peluit,1.8,4.55,5.6,0,1.0); tiltP(S.peluit,1.6)
      show(S.mamad,-5.6,0,4.8,16,F(n,['oh','shock','scared']))
      {const a=sway(1,4);S.mamad.pose({armL:[128+a,38],armR:[128-a,38],head:[6,14,sway(2,3)],torso:[4,0,0]});breathe(S.mamad,1)}
      show(S.budi,8.2,0,3.4,-16,F(n,['oh','shock','oh'])); balance(S.budi,-12); lean(S.budi)
      mid(1)
    }else if(k===17){put(S.signLurus,-1.0,15.2,-5.5); tiltP(S.signLurus)
      S.kota.position.x=bp*2.6
      show(S.mamad,-5.5+bp*5.5,0,4.8,62,F(n,['determined','oh','determined'])); S.mamad.walk(t*6.8,32); breathe(S.mamad,3)
      show(S.tini,5.6+bp*1.8,0,3.4,-14,F(n,['oh','shock','oh'])); balance(S.tini,-10); lean(S.tini)
      show(S.sinta,10.6+bp*1.8,0,3.0,-16,F(n,['oh','smile','oh'])); gest(S.sinta,-12); lean(S.sinta)
      wide(-1)
    }else if(k===18){
      S.kota.position.x=2.6+bp*2.8; S.kota.rotation.z=-0.035*bp
      show(S.mamad,-1.6+bp*2.2,0,4.8,58,F(n,['determined','oh','scared'])); S.mamad.walk(t*6.8,32); breathe(S.mamad,3)
      show(S.ibu,-9.0+bp*2.0,0,5.2,16,F(n,['oh','scared','oh'])); balance(S.ibu,12); lean(S.ibu)
      show(S.satpam,7.2+bp*2.8,0,3.4,-14,F(n,['oh','shock','scared'])); balance(S.satpam,-10); lean(S.satpam)
      put(S.motor,-12.5+bp*4.5,0.55,8.8,0,0.9); tiltP(S.motor); S.motor.userData.wheels.forEach(w=>w.rotation.z=-t*3)
      wide(1)
    }else if(k===19){
      put(S.papan,-13.5+bp*11.0,0.3,3.2,0,0.92); tiltP(S.papan)
      show(S.mamad,3.4,0,5.0,-16,F(n,['oh','shock','scared'])); up(S.mamad,-14)
      show(S.sinta,9.4,0,3.4,-16,F(n,['oh','shock','oh'])); balance(S.sinta,-12); lean(S.sinta)
      cam([-3+bp*2.0,7.0,21.5-bp*1.8],[0,6.8,0],62)
    }else if(k===20){
      put(S.papan,0.8,0.3,2.6,0,1.02); tiltP(S.papan)
      show(S.mamad,-2.8,0,5.6,18,F(n,['oh','shock','determined'])); point(S.mamad,24)
      show(S.sinta,7.2,0,4.6,-16,F(n,['oh','shock','oh'])); gest(S.sinta,-12); lean(S.sinta)
      cam([-2.5+bp*1.5,7.2,21-bp*1.8],[0.3,7.0,0],62)
    }else if(k===21){put(S.signSungai,-4.0,16.2,-5); tiltP(S.signSungai)
      S.kota.position.x=3.2+bp*2.4; S.kota.rotation.z=-0.03
      put(S.sungai,11.5,0.1,7.6,0,0.95)
      put(S.angkot,1.5+bp*4.2,0.75,5.8,0,0.95); tiltP(S.angkot)
      show(S.mamad,-5.4,0,5.0,18,F(n,['oh','scared','shock'])); up(S.mamad,14)
      show(S.tini,-9.8,0,4.6,16,F(n,['oh','scared','oh'])); balance(S.tini,12); lean(S.tini)
      wide(-1)
    }else{
      put(S.signGue,-0.6,15.6,-5.5); tiltP(S.signGue)
      show(S.mamad,-1.8,0,4.8,10,F(n,['oh','determined','smirk'])); shrug(S.mamad,8)
      show(S.tini,-8.2,0,3.4,20,F(n,['oh','shock','smile'])); gest(S.tini,18); lean(S.tini)
      show(S.sinta,4.8,0,3.6,-20,F(n,['oh','smile','happy'])); gest(S.sinta,-18); lean(S.sinta)
      show(S.satpam,10.2,0,3.0,-22,F(n,['oh','shock','smile'])); balance(S.satpam,-18); lean(S.satpam)
      put(S.kucing,-12.2+bp*1.4,0.15,4.8,-10,0.95); tiltP(S.kucing)
      if(n>=1)d.closeUp(S.mamad,{side:-12,tight:1.05}); else wide(-1)
    }
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(((t+i*1.31)%3.7)<0.12)})
    S.mood('day',[0,0,-2])
    S.tone='warm'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'warm',amount:0.35}); captions(env)},
}
