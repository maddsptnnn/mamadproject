// Episode 29 "Besok yang Gue Beli Salah" Bagian 2 — paket besok orang lain dibuka di rumah:
// jadwal asing, alarm tukang roti, kucing merasa pemilik rumah, sepatu raksasa, undangan orang,
// hujan cuma di kepala, lalu pasar menolak tukar. Deadpan, lofi, Visual QC + zaylento.
import { setThree, T, D, Classic, world, life, loadMouth, renderShot, loadFonts, mat, box, sign, direct, captions, grade, loadModels, texturize, vividize, updateVivid, renderPreset } from '../lib/blocky/index.js'

function paketBesok(){
  const g=new T.Group()
  box(g,5.6,3.6,4.4,'#c98a4b',0,1.8,0)
  box(g,5.8,0.5,4.6,'#a8763e',0,3.75,0)
  const flapL=box(g,2.9,0.28,4.4,'#e0aa63',-3.6,4.5,0); flapL.rotation.z=0.65
  const flapR=box(g,2.9,0.28,4.4,'#e0aa63',3.6,4.5,0); flapR.rotation.z=-0.65
  box(g,5.65,0.8,0.25,'#f2c14e',0,2.6,2.28)
  box(g,1.2,3.65,0.25,'#e8392c',0,1.8,2.28)
  // label kecil di dasar depan + glow
  const label=box(g,2.6,1.25,0.22,'#fff8e6',0.9,0.85,2.36)
  box(g,2.0,0.28,0.26,'#31556e',0.9,1.05,2.4); box(g,1.5,0.24,0.26,'#e8392c',0.7,0.62,2.4)
  const glow=new T.Mesh(new T.SphereGeometry(3.6,18,12),new T.MeshBasicMaterial({color:'#ffe98a',transparent:true,opacity:0.16}))
  glow.position.set(0,4.6,0.6); g.add(glow)
  const star=new T.Mesh(new T.SphereGeometry(0.55,12,8),new T.MeshBasicMaterial({color:'#ffe9a8'})); star.position.set(-1.6,5.6,1.2); g.add(star)
  const star2=star.clone(); star2.position.set(1.8,6.1,0.8); star2.scale.setScalar(0.7); g.add(star2)
  g.userData={carried:true,glow,label,stars:[star,star2]}; texturize(g); return g
}
function alarmBesar(){
  const g=new T.Group()
  const face=new T.Mesh(new T.CylinderGeometry(2.7,2.7,0.9,28),mat('#ffffff')); face.rotation.x=Math.PI/2; face.position.y=3.4; g.add(face)
  const ring=new T.Mesh(new T.TorusGeometry(2.75,0.42,12,32),mat('#e8392c')); ring.position.set(0,3.4,0.45); g.add(ring)
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2; box(g,0.24,0.55,0.2,'#22242c',Math.sin(a)*2.05,3.4+Math.cos(a)*2.05,0.55)}
  const handH=box(g,0.34,1.55,0.2,'#22242c',0.55,3.95,0.62); handH.rotation.z=-0.7
  const handM=box(g,0.26,2.2,0.2,'#e8392c',0,4.5,0.66)
  for(const dx of[-2.2,2.2]){const bell=new T.Mesh(new T.SphereGeometry(1.05,16,12),mat('#f2c14e')); bell.scale.y=0.75; bell.position.set(dx,6.15,0); g.add(bell)}
  box(g,0.35,1.5,0.35,'#31556e',0,6.5,0)
  const hammer=new T.Mesh(new T.SphereGeometry(0.5,12,8),mat('#31556e')); hammer.position.set(0,7.3,0); g.add(hammer)
  for(const dx of[-1.7,1.7]){const leg=box(g,0.4,1.8,0.4,'#31556e',dx,0.8,0); leg.rotation.z=dx<0?0.35:-0.35}
  g.userData={carried:true,hammer,handM}; texturize(g); return g
}
function kucing(){
  const g=new T.Group(); const col='#e8933c'
  box(g,2.2,1.35,1.25,col,0,1.15,0); box(g,1.35,1.25,1.2,col,1.55,1.8,0)
  for(const dz of[-0.4,0.4]){const e=box(g,0.4,0.65,0.2,col,1.42,2.72,dz); e.rotation.z=-0.2}
  for(const dx of[-0.8,0.8])for(const dz of[-0.4,0.4]) box(g,0.38,1.15,0.38,col,dx,0.57,dz)
  const tail=box(g,1.7,0.34,0.34,col,-1.8,1.95,0); tail.rotation.z=0.7
  box(g,0.18,0.3,0.12,'#14161c',2.26,1.95,-0.32); box(g,0.18,0.3,0.12,'#14161c',2.26,1.95,0.32)
  box(g,0.16,0.16,0.24,'#ef5da8',2.28,1.58,0)
  for(let i=0;i<3;i++) box(g,0.28,1.4,1.3,'#c96a2e',-0.6+i*0.6,1.18,0)
  const collar=new T.Mesh(new T.TorusGeometry(0.72,0.16,8,20),mat('#e8392c')); collar.position.set(1.05,1.75,0); collar.rotation.y=Math.PI/2; g.add(collar)
  g.userData={carried:true,tail}; texturize(g); return g
}
function sepatuRaksasa(){
  const g=new T.Group()
  for(const dz of[-2.3,2.3]){
    box(g,9.5,1.1,3.4,'#ffffff',0,0.55,dz)
    box(g,9.5,0.55,3.5,'#e8392c',0,1.25,dz)
    box(g,6.8,2.6,3.1,'#3d8bfd',-0.9,2.8,dz)
    const toe=new T.Mesh(new T.SphereGeometry(1.85,16,12),mat('#3d8bfd')); toe.scale.set(1.5,0.85,0.9); toe.position.set(3.4,2.2,dz); g.add(toe)
    box(g,2.6,3.8,3.1,'#31556e',-3.6,3.6,dz)
    for(let i=0;i<4;i++){const lace=box(g,0.5,0.28,2.6,'#ffffff',-1.8+i*1.35,4.25-i*0.28,dz); lace.rotation.z=-0.2}
    box(g,3.2,1.0,0.25,'#f2c14e',-0.6,3.1,dz+(dz<0?-1.68:1.68))
  }
  g.userData={carried:true}; texturize(g); return g
}
function undangan(){
  const g=new T.Group()
  box(g,5.8,7.6,0.35,'#fff8e6',0,3.8,0)
  box(g,5.8,1.5,0.45,'#ef5da8',0,6.9,0.05)
  const heart=new T.Mesh(new T.SphereGeometry(0.85,14,10),mat('#e8392c')); heart.scale.set(1,1.15,0.45); heart.position.set(0,5.5,0.35); g.add(heart)
  for(let r=0;r<4;r++) box(g,4.2-r*0.55,0.42,0.2,'#9aa4ae',0,4.2-r*0.95,0.28)
  box(g,3.4,0.8,0.22,'#f2c14e',0,0.75,0.3)
  g.userData={carried:true,heart}; texturize(g); return g
}
function kursiPengantin(){
  const g=new T.Group()
  box(g,4.6,0.6,4.2,'#ffffff',0,3.0,0)
  box(g,4.6,6.4,0.6,'#fff3cf',0,6.2,-1.9)
  box(g,5.0,1.0,0.7,'#f2c14e',0,9.6,-1.9)
  for(const dx of[-1.9,1.9])for(const dz of[-1.7,1.7]) box(g,0.45,3.0,0.45,'#c9a24a',dx,1.5,dz)
  for(const dx of[-2.5,2.5]){box(g,0.4,3.4,0.4,'#c9a24a',dx,4.6,1.9);
    const ball=new T.Mesh(new T.SphereGeometry(0.62,14,10),mat('#ef5da8')); ball.position.set(dx,6.7,1.9); g.add(ball)}
  const cols=['#ef5da8','#f2c14e','#ffffff','#e8392c','#57d977']
  for(let i=0;i<9;i++){const f=new T.Mesh(new T.SphereGeometry(0.52,12,8),mat(cols[i%5]));
    f.position.set(-2.4+i*0.6,9.0+Math.sin(i*1.2)*0.35,-1.45); g.add(f)}
  box(g,3.2,1.1,0.3,'#ef5da8',0,7.6,-1.5)
  g.userData={carried:true}; texturize(g); return g
}
function awanHujan(){
  const g=new T.Group()
  for(const [dx,dy,r] of [[0,0,2.3],[2.3,0.3,1.6],[-2.3,0.25,1.5],[0.9,0.8,1.7]]){
    const s=new T.Mesh(new T.SphereGeometry(r,16,12),mat('#8fa8c8')); s.position.set(dx,dy,0); s.scale.y=0.55; g.add(s)}
  const drops=[]
  for(let i=0;i<42;i++){const r=new T.Mesh(new T.CylinderGeometry(0.055,0.055,1.15,6),
    new T.MeshBasicMaterial({color:'#5aa8e8',transparent:true,opacity:0.9}))
    r.position.set(-2.8+((i*37)%56)/10,-1-((i*53)%55)/10,-1.2+((i*29)%24)/10); r.rotation.z=0.08; g.add(r); drops.push(r)}
  const puddle=new T.Mesh(new T.CircleGeometry(2.6,22),new T.MeshBasicMaterial({color:'#7ab8e8',transparent:true,opacity:0.4}))
  puddle.rotation.x=-Math.PI/2; puddle.position.y=-7.6; puddle.scale.y=0.55; g.add(puddle)
  g.userData={carried:true,drops}; texturize(g); return g
}
function rakBesok(){
  const g=new T.Group(); const boxes=[]
  for(const dx of[-5.6,5.6]) box(g,0.55,13,1.4,'#7a5230',dx,6.5,0)
  const cols=['#ef5da8','#3d8bfd','#57d977','#f2c14e','#e8392c','#9b6dd6']
  for(let shelf=0;shelf<3;shelf++){
    box(g,12.2,0.5,2.6,'#a8763e',0,1.2+shelf*4.1,0)
    for(let i=0;i<4;i++){
      const b=new T.Group(); b.position.set(-4.4+i*2.95,2.85+shelf*4.1,0.2); g.add(b); boxes.push(b)
      box(b,2.45,2.7,2.0,cols[(shelf*4+i)%6],0,0,0)
      box(b,2.5,0.45,2.05,'#ffffff',0,1.45,0)
      box(b,0.5,2.75,0.2,'#ffffff',0,0,1.05)
      // mata besok yang bisa menoleh
      box(b,0.34,0.44,0.16,'#14161c',-0.5,0.35,1.12); box(b,0.34,0.44,0.16,'#14161c',0.5,0.35,1.12)
      box(b,0.9,0.22,0.16,'#14161c',0,-0.55,1.12)
      const tag=box(b,1.15,0.65,0.16,'#fff8e6',0.55,-1.05,1.1); tag.rotation.z=-0.18
    }
  }
  box(g,12.6,1.1,2.8,'#31556e',0,13.6,0)
  g.userData={carried:true,boxes}; texturize(g); return g
}
function rotiAntre(){
  const g=new T.Group(); const loaves=[]
  for(let i=0;i<5;i++){
    const loaf=new T.Group(); loaf.position.set(i*2.35,0,0); g.add(loaf); loaves.push(loaf)
    const body=new T.Mesh(new T.SphereGeometry(1.15,16,12),mat('#e0aa63')); body.scale.set(1.25,0.82,0.9); body.position.y=1.0; loaf.add(body)
    for(let s=0;s<3;s++){const cut=box(loaf,0.28,0.2,1.15,'#fff3cf',-0.55+s*0.55,1.82,0); cut.rotation.z=0.5}
    box(loaf,0.2,0.28,0.12,'#14161c',1.28,1.1,-0.38); box(loaf,0.2,0.28,0.12,'#14161c',1.28,1.1,0.38)
    for(const dz of[-0.45,0.45]) box(loaf,0.34,0.55,0.34,'#c98a4b',-0.5,0.28,dz)
  }
  g.userData={carried:true,loaves}; texturize(g); return g
}

// ---------- SET 1: interior rumah beneran ----------
function rumahSet(){
  const g=new T.Group()
  // lantai kayu + karpet
  box(g,52,0.3,30,'#b07a45',0,-0.15,3)
  for(let i=-8;i<=8;i++) box(g,0.18,0.34,30,'#8a5c30',i*3.0,-0.12,3)
  box(g,22,0.22,11,'#31556e',-3,0.06,3.4); box(g,20.6,0.26,9.6,'#3d8bfd',-3,0.08,3.4)
  for(let i=0;i<7;i++) box(g,2.2,0.3,0.5,'#f2c14e',-11+i*2.8,0.1,7.6)
  // dinding belakang + wainscot + trim
  box(g,52,23,0.8,'#ffe8c8',0,11.5,-8.6)
  box(g,52,5.2,0.9,'#e8b87a',0,2.6,-8.55)
  box(g,52,0.55,0.95,'#ffffff',0,5.4,-8.5)
  for(let i=-7;i<=7;i++) box(g,0.35,5.2,0.95,'#d9a05a',i*3.4,2.6,-8.5)
  for(let i=-10;i<=10;i++) box(g,0.55,17,0.86,'#f7d9ae',i*2.5,14.2,-8.52)
  // jendela kiri: langit, awan, tirai
  box(g,11.5,10.5,0.5,'#ffffff',-14.5,13.2,-8.15)
  box(g,10.3,9.3,0.55,'#a8dcf8',-14.5,13.2,-8.1)
  const sun=new T.Mesh(new T.SphereGeometry(1.7,16,12),new T.MeshBasicMaterial({color:'#ffd94a'})); sun.position.set(-17.5,16.3,-7.8); g.add(sun)
  for(const [cx,cy] of [[-12,15.4],[-16.5,11.6]]){
    for(const [dx,r] of [[0,1.5],[1.6,1.0],[-1.6,0.95]]){
      const s=new T.Mesh(new T.SphereGeometry(r,14,10),new T.MeshBasicMaterial({color:'#ffffff'}))
      s.position.set(cx+dx,cy,-7.75); s.scale.y=0.5; g.add(s)}}
  box(g,0.55,9.3,0.6,'#ffffff',-14.5,13.2,-7.95); box(g,10.3,0.55,0.6,'#ffffff',-14.5,13.2,-7.95)
  for(const dx of[-20.6,-8.4]){box(g,1.9,11.5,0.7,'#ef5da8',dx,13.0,-7.8);
    for(let r=0;r<5;r++) box(g,2.0,0.4,0.75,'#d14a8a',dx,8.6+r*2.2,-7.78)}
  box(g,14.5,0.45,0.45,'#c9a24a',-14.5,19.2,-7.8)
  // bingkai foto + jam dinding tengah
  for(const [fx,fy,col] of [[-4.5,16.5,'#57d977'],[0.5,17.4,'#3d8bfd'],[5.2,16.2,'#f2c14e']]){
    box(g,3.6,4.4,0.4,'#7a5230',fx,fy,-8.1); box(g,3.0,3.8,0.45,col,fx,fy,-8.05);
    const hill=new T.Mesh(new T.SphereGeometry(1.25,14,10),mat('#ffffff')); hill.scale.set(1.15,0.55,0.3); hill.position.set(fx,fy-0.9,-7.8); g.add(hill)}
  const clock=new T.Mesh(new T.CylinderGeometry(2.15,2.15,0.45,26),mat('#ffffff')); clock.rotation.x=Math.PI/2; clock.position.set(10.5,17.6,-8.05); g.add(clock)
  const cring=new T.Mesh(new T.TorusGeometry(2.2,0.28,10,30),mat('#31556e')); cring.position.set(10.5,17.6,-7.8); g.add(cring)
  const handH=box(g,0.3,1.35,0.18,'#22242c',10.85,18.05,-7.72); handH.rotation.z=-0.65
  const handM=box(g,0.22,1.85,0.18,'#e8392c',10.5,18.45,-7.7)
  // sofa kiri + bantal
  box(g,13,2.4,5.2,'#2e7d6b',-11,1.9,-3.4)
  box(g,13,5.6,1.7,'#2e7d6b',-11,5.4,-5.6)
  for(const dx of[-17.2,-4.8]) box(g,1.9,4.6,5.4,'#25685a',dx,3.6,-3.4)
  for(let i=0;i<3;i++) box(g,3.8,0.55,4.6,'#3a9e88',-14.8+i*3.9,3.35,-3.3)
  for(const [px,col] of [[-15.6,'#f2c14e'],[-11,'#ef5da8'],[-6.4,'#3d8bfd']]){
    const p=box(g,2.5,2.5,0.8,col,px,5.3,-4.55); p.rotation.z=0.18}
  // meja kopi + cangkir + buku
  box(g,8.6,0.55,4.4,'#7a5230',-3.5,2.15,2.6)
  for(const dx of[-7.2,0.2])for(const dz of[1.0,4.2]) box(g,0.5,2.0,0.5,'#5a3c22',dx,1.0,dz)
  const mug=new T.Mesh(new T.CylinderGeometry(0.62,0.55,1.05,14),mat('#e8392c')); mug.position.set(0.6,3.0,3.6); g.add(mug)
  box(g,2.6,0.42,1.9,'#31556e',-6.8,2.65,3.9); box(g,2.3,0.4,1.7,'#f2c14e',-6.7,3.05,3.9)
  // rak buku kiri jauh
  box(g,5.6,13,1.6,'#7a5230',-21.5,6.5,-6.8)
  const bookCols=['#e8392c','#3d8bfd','#57d977','#f2c14e','#ef5da8','#9b6dd6']
  for(let s=0;s<4;s++){box(g,5.2,0.4,1.8,'#a8763e',-21.5,2.2+s*3.1,-6.6)
    for(let i=0;i<6;i++) box(g,0.62,2.1+((i+s)%3)*0.3,1.15,bookCols[(i+s)%6],-23.4+i*0.78,3.55+s*3.1,-6.55)}
  // dapur kanan: kabinet atas, counter, kompor, kulkas besar
  for(let i=0;i<3;i++){box(g,5.4,5.6,2.2,['#57a8d8','#3d8bfd','#57a8d8'][i],12.5+i*5.7,16.4,-7.4);
    box(g,0.35,2.2,0.3,'#ffffff',14.6+i*5.7,16.2,-6.2)}
  box(g,17.5,5.4,4.6,'#e8eef4',16.5,2.7,-5.6)
  box(g,17.9,0.6,5.0,'#31556e',16.5,5.65,-5.6)
  for(let i=0;i<4;i++){box(g,3.7,4.2,0.3,'#c8d8e4',10.2+i*4.15,2.7,-3.22);
    box(g,1.7,0.32,0.35,'#7a8a9a',10.2+i*4.15,4.35,-3.1)}
  // kompor + panci + uap
  box(g,5.2,0.35,4.2,'#22242c',12.5,6.1,-5.6)
  for(const [dx,dz] of [[-1.3,-1],[1.3,-1],[-1.3,1],[1.3,1]]){
    const burner=new T.Mesh(new T.CylinderGeometry(0.85,0.85,0.22,16),mat('#3c4656')); burner.position.set(12.5+dx,6.35,-5.6+dz); g.add(burner)}
  const pot=new T.Mesh(new T.CylinderGeometry(1.55,1.4,1.7,18),mat('#cfd6dd')); pot.position.set(11.2,7.3,-6.6); g.add(pot)
  const steam=[]
  for(let i=0;i<5;i++){const s=new T.Mesh(new T.SphereGeometry(0.5+i*0.12,12,8),
    new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.55}))
    s.position.set(11.2+Math.sin(i*1.7)*0.5,8.7+i*0.85,-6.6); g.add(s); steam.push(s)}
  // toples + buah di counter
  for(let i=0;i<4;i++){const jar=new T.Mesh(new T.CylinderGeometry(0.72,0.72,1.7,14),mat(bookCols[i])); jar.position.set(17.5+i*1.75,6.8,-6.9); g.add(jar);
    const lid=new T.Mesh(new T.CylinderGeometry(0.78,0.78,0.32,14),mat('#7a5230')); lid.position.set(17.5+i*1.75,7.8,-6.9); g.add(lid)}
  const bowl=new T.Mesh(new T.CylinderGeometry(1.9,1.25,0.95,18),mat('#ef5da8')); bowl.position.set(21.5,6.45,-4.2); g.add(bowl)
  for(const [dx,dz,col] of [[-0.8,0,'#e8392c'],[0.7,0.4,'#f2a03c'],[0,-0.7,'#57d977'],[0.4,-0.2,'#f2c14e']]){
    const fruit=new T.Mesh(new T.SphereGeometry(0.68,14,10),mat(col)); fruit.position.set(21.5+dx,7.25,-4.2+dz); g.add(fruit)}
  // kulkas raksasa kanan + jadwal asing (toggle)
  box(g,6.4,15.5,5.2,'#d8eef8',18.8,7.75,-5.2)
  box(g,6.5,0.5,5.3,'#9ac8e0',18.8,11.6,-5.2)
  box(g,0.4,4.6,0.4,'#7a8a9a',15.95,13.6,-2.45); box(g,0.4,6.4,0.4,'#7a8a9a',15.95,7.6,-2.45)
  const jadwal=new T.Group(); jadwal.position.set(18.6,12.6,-2.35); jadwal.rotation.z=-0.06; g.add(jadwal)
  box(jadwal,4.6,6.2,0.22,'#fff8e6',0,0,0)
  box(jadwal,4.6,1.15,0.28,'#e8392c',0,2.5,0.05)
  for(let r=0;r<5;r++){box(jadwal,0.75,0.75,0.26,'#ffffff',-1.65,1.35-r*1.05,0.08);
    box(jadwal,2.7-r*0.3,0.42,0.26,'#31556e',0.55,1.35-r*1.05,0.08)}
  const magnetDot=new T.Mesh(new T.SphereGeometry(0.5,12,8),mat('#f2c14e')); magnetDot.position.set(0,3.0,0.3); jadwal.add(magnetDot)
  jadwal.scale.setScalar(1.3); jadwal.visible=false
  // lampu gantung hangat + tanaman + lampu lantai
  const bulbs=[]
  for(const lx of[-8,4]){
    box(g,0.22,4.6,0.22,'#5a4632',lx,20.6,-2.5)
    const shade=new T.Mesh(new T.ConeGeometry(2.3,2.2,18),mat('#f2a03c')); shade.position.set(lx,17.6,-2.5); g.add(shade)
    const bulb=new T.Mesh(new T.SphereGeometry(0.72,14,10),new T.MeshBasicMaterial({color:'#ffe9a8'})); bulb.position.set(lx,16.75,-2.5); g.add(bulb); bulbs.push(bulb)
    const glow=new T.Mesh(new T.SphereGeometry(3.0,16,12),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.15})); glow.position.copy(bulb.position); g.add(glow); bulbs.push(glow)}
  const potPlant=new T.Mesh(new T.CylinderGeometry(1.5,1.15,2.2,16),mat('#c96a2e')); potPlant.position.set(6.8,1.1,-5.4); g.add(potPlant)
  for(let i=0;i<7;i++){const leaf=new T.Mesh(new T.SphereGeometry(1.25,12,8),mat(i%2?'#3e9e4f':'#57c96a'));
    leaf.scale.set(0.55,1.5,0.55); leaf.position.set(6.8+Math.sin(i*0.9)*1.15,4.4+((i*37)%30)/12,-5.4+Math.cos(i*0.9)*0.7);
    leaf.rotation.z=Math.sin(i*0.9)*0.55; g.add(leaf)}
  box(g,0.35,9.5,0.35,'#5a4632',-19.5,4.75,1.5)
  const lampShade=new T.Mesh(new T.ConeGeometry(1.9,2.6,16),mat('#ffe2a8')); lampShade.position.set(-19.5,10.6,1.5); g.add(lampShade)
  g.userData={carried:true,jadwal,steam,bulbs,handM,sun}
  texturize(g); return g
}

// ---------- SET 2: pasar besok ----------
function pasarSet(){
  const g=new T.Group()
  box(g,58,0.3,32,'#c9b18a',0,-0.15,4)
  for(let i=-6;i<=6;i++) box(g,3.4,0.34,0.6,'#b89a6e',i*4.4,-0.1,9.5)
  box(g,58,0.45,7,'#d8c49a',0,0.05,-1.5)
  // bangunan belakang warna-warni
  const cols=['#e8a0a0','#a0c8e8','#f2d38a','#a8d8a8','#e8b8d8','#f2b88a']
  for(let i=0;i<6;i++){
    const bx=-25+i*10, bh=16+((i*7)%8)
    box(g,9.2,bh,6,cols[i],bx,bh/2,-14)
    box(g,9.8,1.0,6.6,'#b03a2e',bx,bh+0.5,-14)
    for(let r=0;r<Math.floor(bh/3.4);r++)for(let c=0;c<3;c++)
      box(g,1.7,1.6,0.22,(r+c+i)%3?'#bfe0f4':'#ffe9a8',bx-2.8+c*2.8,3.6+r*3.4,-10.9)}
  // lapak-lapak awning garis
  const awnCols=[['#e8392c','#ffffff'],['#3d8bfd','#ffffff'],['#f2a03c','#ffffff'],['#2e7d4f','#ffffff'],['#ef5da8','#ffffff']]
  const lanterns=[]
  for(let s=0;s<5;s++){
    const sx=-20+s*10
    box(g,8.6,4.6,4.8,'#a8763e',sx,2.3,-5.4)
    box(g,9.0,0.55,5.2,'#7a5230',sx,4.85,-5.4)
    for(const dx of[-4.1,4.1]) box(g,0.42,9.6,0.42,'#5a4632',sx+dx,4.8,-3.2)
    for(let i=0;i<6;i++){const aw=box(g,1.62,0.3,5.6,awnCols[s][i%2],sx-4.05+i*1.62,9.7,-4.6); aw.rotation.x=0.34}
    // dagangan: kotak besok + toples + keranjang buah
    for(let i=0;i<4;i++) box(g,1.65,1.65,1.65,cols[(s+i)%6],sx-3.1+i*2.05,5.95,-4.7)
    for(let i=0;i<3;i++){const jar=new T.Mesh(new T.CylinderGeometry(0.55,0.55,1.35,12),mat(cols[(s+i+2)%6])); jar.position.set(sx-2.6+i*1.5,5.85,-6.3); g.add(jar)}
    box(g,2.6,1.1,1.9,'#c98a4b',sx+2.9,5.7,-6.2)
    for(let i=0;i<4;i++){const fruit=new T.Mesh(new T.SphereGeometry(0.5,12,8),mat(['#e8392c','#f2a03c','#57d977','#f2c14e'][i]));
      fruit.position.set(sx+2.2+(i%2)*1.3,6.55,-6.6+Math.floor(i/2)*0.85); g.add(fruit)}
    const lantern=new T.Mesh(new T.SphereGeometry(0.85,14,10),new T.MeshBasicMaterial({color:['#ffe9a8','#ffb8d8','#b8e8ff','#c8ffc8','#ffe2a8'][s]}))
    lantern.scale.y=1.2; lantern.position.set(sx,7.9,-2.7); g.add(lantern); lanterns.push(lantern)
  }
  // bunting bendera segitiga
  const flags=[]
  for(let row=0;row<2;row++){
    const y=14.6-row*2.6, z=-1.5-row*2.5
    box(g,54,0.14,0.14,'#5a4632',0,y+0.9,z)
    for(let i=0;i<15;i++){
      const flag=new T.Mesh(new T.ConeGeometry(0.95,2.1,3),mat(cols[i%6]))
      flag.rotation.x=Math.PI; flag.rotation.y=D(30); flag.scale.z=0.25
      flag.position.set(-25+i*3.6,y-Math.sin(i/14*Math.PI)*0.7,z); g.add(flag); flags.push(flag)}
  }
  // peti + karung foreground pinggir
  for(const [cx,cz,col] of [[-16,7.5,'#c98a4b'],[-14.2,7.8,'#a8763e'],[16.5,7.6,'#c98a4b'],[18.3,7.3,'#e0aa63']]){
    box(g,2.7,2.2,2.4,col,cx,1.1,cz)
    for(let i=0;i<3;i++){const fruit=new T.Mesh(new T.SphereGeometry(0.55,12,8),mat(cols[i])); fruit.position.set(cx-0.7+i*0.7,2.55,cz); g.add(fruit)}}
  const sun=new T.Mesh(new T.SphereGeometry(2.7,20,14),new T.MeshBasicMaterial({color:'#ffd94a'})); sun.position.set(20,27,-17); g.add(sun)
  const clouds=[]
  for(let i=0;i<5;i++){const cl=new T.Group()
    for(const [dx,dy,r] of [[0,0,2.1],[2.2,0.4,1.45],[-2.2,0.3,1.35]]){
      const s=new T.Mesh(new T.SphereGeometry(r,14,10),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.95}))
      s.position.set(dx,dy,0); s.scale.y=0.5; cl.add(s)}
    cl.position.set(-21+i*10.5,25+((i*37)%40)/10,-16); g.add(cl); clouds.push(cl)}
  g.userData={carried:true,lanterns,flags,clouds,sun}
  texturize(g); return g
}

export default {
  async create({THREE,scene,render}){
    setThree(THREE); await loadFonts()
    await loadModels(['rumah_kampung','house_suburban','pagar_kebun','mailbox','flower_planter'])
    const w=world({kind:'suburb',theme:'day',seed:2929,clearStage:{x:0,z:0,rx:38,rz:30}})
    scene.add(w.root); w.root.visible=false; scene.fog=w.fog
    const S={mood:w.mood,mouth:await loadMouth(),world:w}
    const L=life(w,{people:0,cars:0,seed:292,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
    const C=(o)=>{const c=Classic(o); scene.add(c.root); return c}
    S.mamad=C({name:'mamad',skin:'#c98d5f',top:{kind:'hoodie',color:'#f06423'},pants:{kind:'jeans',color:'#2b3a55',shoes:'#f2f2f2',sole:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:0.95,seed:11})
    S.penjual=C({name:'penjual-besok',skin:'#d3ab88',top:{kind:'pedagang',color:'#7b2d8b'},pants:{kind:'skirt',color:'#31556e',shoes:'#ffffff'},hair:{style:'bob',color:'#2a1c14'},scale:0.94,seed:71})
    S.sinta=C({name:'sinta',skin:'#d3ab88',top:{kind:'tee',color:'#ef5da8'},pants:{kind:'skirt',color:'#7b2d8b',shoes:'#ffffff',sole:'#e8392c'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.95,seed:23})
    S.ibu=C({name:'ibu',skin:'#d3ab88',top:{kind:'pedagang',color:'#31556e'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'none'},scale:0.92,seed:91})
    S.ibu.wear('hijab','#7b8ba0')
    S.budi=C({name:'budi',skin:'#c98d5f',top:{kind:'tee',color:'#3d8bfd'},pants:{kind:'jeans',color:'#3a3f4a',shoes:'#ffffff'},hair:{style:'messy',color:'#1d1a1c'},scale:0.94,seed:37})
    S.all=[S.mamad,S.penjual,S.sinta,S.ibu,S.budi,...L.people]
    S.rumah=rumahSet(); scene.add(S.rumah)
    S.pasar=pasarSet(); scene.add(S.pasar)
    S.paket=paketBesok(); scene.add(S.paket)
    S.alarm=alarmBesar(); scene.add(S.alarm)
    S.kucing=kucing(); scene.add(S.kucing)
    S.sepatu=sepatuRaksasa(); scene.add(S.sepatu)
    S.undangan=undangan(); scene.add(S.undangan)
    S.kursi=kursiPengantin(); scene.add(S.kursi)
    S.awan=awanHujan(); scene.add(S.awan)
    S.rak=rakBesok(); scene.add(S.rak)
    S.roti=rotiAntre(); scene.add(S.roti)
    const key=new THREE.DirectionalLight(0xfff0d0,0.95); key.position.set(-14,24,16); scene.add(key)
    const fill=new THREE.DirectionalLight(0xffd9a0,0.5); fill.position.set(14,10,16); scene.add(fill)
    const rim=new THREE.DirectionalLight(0x8fb8e8,0.45); rim.position.set(0,18,-14); scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xcfe4ff,0x8a7a5a,0.7))
    const mkSign=(txt,bg,fg,w=7.2)=>{const s=sign(txt,w,2.0,bg,fg,165); s.userData.carried=true; scene.add(s); return s}
    S.signSalah=mkSign('BUKAN BESOK GUE!','#e8392c','#ffffff')
    S.signJadwal=mkSign('JADWAL ORANG ASING','#31556e','#ffe9a8',7.6)
    S.signAlarm=mkSign('ALARM JAM 4 PAGI!','#e8392c','#ffffff')
    S.signKucing=mkSign('KUCING PUNYA RUMAH','#f06423','#ffffff',7.6)
    S.signSepatu=mkSign('SEPATU RAKSASA!','#3d8bfd','#ffffff')
    S.signUndangan=mkSign('UNDANGAN SIAPA?','#ef5da8','#ffffff')
    S.signHujan=mkSign('HUJAN DI KEPALA!','#31556e','#bfe0f4')
    S.signPasar=mkSign('PASAR BESOK','#7b2d8b','#ffe9a8')
    S.signTukar=mkSign('TIDAK BISA DITUKAR','#e8392c','#ffffff',7.6)
    S.signTambah=mkSign('CUMA BISA DITAMBAH','#2e7d4f','#ffffff',7.6)
    S.signLabel=mkSign('LABEL KECIL...','#31556e','#ffe9a8')
    S.signKetemu=mkSign('BESOK KALIAN KETEMU','#14161c','#ffe9a8',7.8)
    S.props=[S.rumah,S.pasar,S.paket,S.alarm,S.kucing,S.sepatu,S.undangan,S.kursi,S.awan,S.rak,S.roti,
      S.signSalah,S.signJadwal,S.signAlarm,S.signKucing,S.signSepatu,S.signUndangan,S.signHujan,
      S.signPasar,S.signTukar,S.signTambah,S.signLabel,S.signKetemu]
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
    const up=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[118+a,22],armR:[118-a,22],head:[-14+sway(1,2),ry,sway(2,2)],torso:[-3,sway(3,2),0]});breathe(c,ry)}
    const sad=(c,ry)=>{const a=sway(ry,3);c.pose({armL:[8+a,10],armR:[8-a,10],head:[17+sway(1,2),ry,sway(2,2)],torso:[7,0,0]});breathe(c,ry)}
    const point=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[14+a,8],armR:[96+sway(1,5),-4],head:[-7+sway(2,2),ry,0],torso:[3,sway(3,3),0]});breathe(c,ry)}
    const pointL=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[96+sway(1,5),-4],armR:[14+a,8],head:[-7+sway(2,2),ry,0],torso:[3,sway(3,3),0]});breathe(c,ry)}
    const warn=(c,ry)=>{const a=Math.sin(t*3.4)*7;c.pose({armL:[16,9],armR:[104+a,-2],head:[2,ry,Math.sin(t*3.4)*3],torso:[4,0,0]});breathe(c,ry)}
    const shrug=(c,ry)=>{const a=sway(ry,5);c.pose({armL:[62+a,42],armR:[62-a,42],head:[4,ry,sway(1,4)],torso:[2,0,sway(2,2)]});breathe(c,ry)}
    const gest=(c,ry)=>{const a=sway(ry,6);c.pose({armL:[48+a,26],armR:[48-a,26],head:[-4+sway(1,3),ry,sway(2,3)],torso:[2,sway(3,3),0]});breathe(c,ry)}
    const acts=[['beli','bukan'],['buka','berisik'],['Jadwal','kulkas'],['Alarm','bunyi'],['Roti','antre'],['Kucing','sofa'],['menatap','tamu'],['Sepatu','lantai'],['pakai','selangkah'],['Undangan','namanya'],['Kursi','disiapkan'],['hujan','kepala'],['kering','basah'],['balik','pasar'],['Penjualnya','lapak'],['tukar','orang'],['geleng','alis'],['dibuka','ditukar'],['ditambah','rak'],['rak','menoleh'],['mundur','mengikuti'],['dasar','label'],['dibeli','ketemu']]
    const n=d.cut(acts[k][0],acts[k][1])
    d.actionAt(acts[k][0],'a1x',()=>{}); d.actionAt(acts[k][1],'a2x',()=>{})
    const diPasar=k>=13
    put(diPasar?S.pasar:S.rumah,0,0,0)
    if(!diPasar){
      const R=S.rumah.userData
      R.jadwal.visible=k>=2
      R.steam.forEach((s,i)=>{s.position.y=8.7+((i*0.85+t*0.55)%4.2); s.material.opacity=0.55-((i*0.85+t*0.55)%4.2)*0.09})
      R.handM.rotation.z=-t*0.9
    }else{
      const P=S.pasar.userData
      P.clouds.forEach((cl,i)=>{cl.position.x=-21+i*10.5+Math.sin(t*0.25+i*1.7)*1.3})
      P.flags.forEach((f,i)=>{f.rotation.z=Math.sin(t*2.6+i*0.8)*0.14})
      P.lanterns.forEach((l,i)=>{l.position.y=7.9+Math.sin(t*2.2+i*1.4)*0.16})
    }
    S.kucing.userData.tail.rotation.z=0.7+Math.sin(t*4.2)*0.22
    S.paket.userData.glow.material.opacity=0.13+Math.sin(t*3.6)*0.05
    S.paket.userData.stars.forEach((s,i)=>{s.position.y=(i?6.1:5.6)+Math.sin(t*3+i*2)*0.28})
    S.alarm.userData.hammer.position.x=Math.sin(t*16)*0.55
    S.roti.userData.loaves.forEach((l,i)=>{l.position.y=Math.abs(Math.sin(t*5.2+i*1.15))*0.22; l.rotation.y=Math.sin(t*2.4+i)*0.1})
    S.awan.userData.drops.forEach((r,i)=>{r.position.y=-1-(((i*53)%55)/10+t*6.5)%5.5})
    const wide=(side=1)=>cam([side*(4.0-bp*1.0),7.2-bp*0.5,21.5-bp*1.6],[side*bp*0.5,5.6,-1.5],62)
    const mid=(side=1)=>cam([side*(5.4-bp*1.2),6.0-bp*0.4,16.8-bp*1.4],[0.2,5.2,-0.6],58)
    const crowdWalk=(faces)=>{const cs=[S.sinta,S.ibu,S.budi]; const xs=[-8.5,13.5,5.5]
      cs.forEach((c,i)=>{const drift=bp*3.0*(i===1?-1:1);
        show(c,xs[i]+drift,0,2.0,(i===1?-95:95),F(n,faces[i])); c.walk(t*6.4+i*2.1,30); breathe(c,i)})}

    if(k===0){put(S.signSalah,0,15.0,-5)
      put(S.paket,3.2,2.45,2.6,-8,0.9)
      show(S.mamad,-2.8,0,4.8,16,F(n,['determined','oh','shock'])); gest(S.mamad,12)
      put(S.kucing,-11,3.35,-3.2,0,0.95)
      mid(-1)
    }else if(k===1){
      put(S.paket,1.2,2.45,2.6,-6,1.12)
      put(S.alarm,7.0,5.2+Math.sin(t*9)*0.14,-1.2,0,0.68); S.alarm.rotation.z=Math.sin(t*13)*0.05
      put(S.undangan,-6.6,5.6+Math.sin(t*3)*0.3,-1.4,-10,0.75); S.undangan.rotation.z=0.22+Math.sin(t*2.6)*0.08
      put(S.kucing,-11.5,3.35,-3.2,0,0.95)
      show(S.mamad,-3.6,0,5.0,14,F(n,['oh','shock','scared'])); up(S.mamad,10)
      wide(-1)
    }else if(k===2){put(S.signJadwal,9,15.0,-5)
      show(S.mamad,7.2,0,4.8,20,F(n,['oh','shock','oh'])); point(S.mamad,32)
      put(S.paket,-2.5,2.45,2.6,-8,0.92)
      put(S.kucing,-11,3.35,-3.2,0,0.95)
      cam([3-bp*1.5,7.0,22-bp*2],[10,6.8,-2],60)
    }else if(k===3){put(S.signAlarm,0,15.0,-5)
      put(S.alarm,3.9,2.2,1.4,0,1.0); S.alarm.rotation.z=Math.sin(t*15)*0.07
      show(S.mamad,-4.2,0,5.0,16,F(n,['neutral','shock','scared'])); up(S.mamad,12)
      show(S.budi,9.8,0,2.6,-18,F(n,['smile','oh','happy'])); gest(S.budi,-12)
      put(S.roti,10.2,6.0,-4.6,0,0.72)
      wide(-1)
    }else if(k===4){
      put(S.roti,4.6,6.0,-4.2,0,1.05)
      show(S.mamad,1.5,0,5.0,18,F(n,['oh','shock','oh'])); point(S.mamad,28)
      show(S.budi,11.5,0,1.8,-20,F(n,['smile','happy','smile'])); gest(S.budi,-14)
      put(S.alarm,-8.5,2.45,2.4,0,0.7)
      cam([-2+bp*3,6.6,20.5-bp*2],[5,5.8,-2],60)
    }else if(k===5){put(S.signKucing,-4,15.0,-5)
      put(S.kucing,-3.4,3.35,-1.8,0,1.35)
      show(S.mamad,1.4,0,5.0,-14,F(n,['oh','shock','oh'])); shrug(S.mamad,-10)
      wide(-1)
    }else if(k===6){
      put(S.kucing,-4.2,3.35,-2.4,0,1.55)
      show(S.mamad,1.2,0,5.0,-16,F(n,['oh','shock','sad'])); sad(S.mamad,-12)
      cam([-2+bp*1.5,5.8,19-bp*2.2],[-1,5.2,-1],56)
    }else if(k===7){put(S.signSepatu,0,15.0,-5)
      put(S.sepatu,4.6,0,3.2,-14,1.05)
      show(S.mamad,-5.2,0,5.0,16,F(n,['oh','shock','scared'])); point(S.mamad,26)
      put(S.kucing,-11,3.35,-3.2,0,0.95)
      wide(-1)
    }else if(k===8){
      put(S.sepatu,-1+bp*7.5,0,2.0,-8,0.82)
      show(S.mamad,-4.5+bp*9.5,0,5.6,72,F(n,['oh','shock','happy']))
      S.mamad.walk(t*6.8,34); breathe(S.mamad,1)
      put(S.kucing,-11,3.35,-3.2,0,0.95)
      cam([-3+bp*5,6.4,20.5-bp*1.5],[bp*5,5.4,0],60)
    }else if(k===9){put(S.signUndangan,0,15.0,-5)
      put(S.undangan,3.4,6.4-bp*3.2,1.8,-8,0.95); S.undangan.rotation.z=0.35-bp*0.5
      show(S.mamad,-3.8,0,5.0,16,F(n,['oh','shock','oh'])); up(S.mamad,12)
      put(S.kucing,-11,3.35,-3.2,0,0.95)
      mid(-1)
    }else if(k===10){
      put(S.kursi,4.8,0,1.4,-6,0.98)
      put(S.undangan,-8.6,2.6,2.2,-10,0.78); S.undangan.rotation.z=0.16
      show(S.mamad,-2.6,0,5.0,14,F(n,['oh','shock','oh'])); shrug(S.mamad,10)
      show(S.sinta,9.8,0,3.2,-18,F(n,['smile','happy','smile'])); up(S.sinta,-12)
      wide(1)
    }else if(k===11){put(S.signHujan,0,15.0,-5)
      show(S.mamad,-1.5,0,5.0,12,F(n,['oh','shock','scared'])); up(S.mamad,8)
      put(S.awan,-1.5,12.6,4.6,0,1.15)
      put(S.kucing,-11,3.35,-3.2,0,0.95)
      show(S.sinta,8.5,0,3.4,-16,F(n,['oh','shock','oh'])); gest(S.sinta,-10)
      mid(-1)
    }else if(k===12){
      show(S.mamad,-1.2,0,5.0,14,F(n,['oh','sad','shock'])); sad(S.mamad,10)
      put(S.awan,-1.2,12.6,4.6,0,1.05)
      show(S.sinta,9.5,0,3.6,-18,F(n,['smile','oh','happy'])); point(S.sinta,-26)
      put(S.roti,11.5,6.0,-4.6,0,0.66)
      cam([2-bp*2,6.4,20-bp*2],[2.5,5.8,-1],60)
    }else if(k===13){put(S.signPasar,0,15.0,-5)
      show(S.mamad,-6+bp*5.5,0,5.0,78,F(n,['determined','oh','determined']))
      S.mamad.walk(t*6.6,32); breathe(S.mamad,1)
      put(S.paket,-3.0+bp*5.5,2.2,6.2,-6,0.7)
      crowdWalk([['smile','oh','smile'],['oh','smile','happy'],['neutral','oh','smile']])
      wide(-1)
    }else if(k===14){
      show(S.penjual,3.8,0,2.6,-8,F(n,['smile','happy','smile'])); gest(S.penjual,-6)
      show(S.mamad,-3.2,0,5.0,16,F(n,['oh','determined','oh'])); gest(S.mamad,12)
      put(S.paket,0.2,2.1,3.6,-8,0.72)
      crowdWalk([['smile','happy','smile'],['oh','smile','happy'],['neutral','oh','smile']]); S.budi.root.visible=false
      cam([0,6.2,19.5-bp*1.4],[0.5,5.4,0],58)
    }else if(k===15){
      show(S.mamad,-3.2,0,5.0,18,F(n,['determined','oh','determined'])); point(S.mamad,28)
      put(S.paket,0.2,2.1,3.6,-8,0.76)
      show(S.penjual,3.9,0,3.2,-16,F(n,['smile','oh','smirk'])); shrug(S.penjual,-12)
      cam([0,6.2,19.5-bp*1.4],[0.5,5.4,0],58)
    }else if(k===16){
      show(S.penjual,3.8,0,3.4,-12,F(n,['smirk','oh','smirk']))
      const geleng=Math.sin(t*3.2)*16
      S.penjual.pose({armL:[30,18],armR:[30,18],head:[2,-10+geleng,Math.sin(t*3.2)*3],torso:[2,geleng*0.25,0]}); breathe(S.penjual,2)
      show(S.mamad,-3.6,0,5.0,16,F(n,['oh','shock','sad'])); sad(S.mamad,12)
      put(S.paket,-0.6,2.1,3.8,-8,0.74)
      mid(1)
    }else if(k===17){put(S.signTukar,0,15.0,-5)
      show(S.penjual,3.8,0,3.2,-14,F(n,['determined','oh','determined'])); warn(S.penjual,-12)
      show(S.mamad,-3.4,0,5.0,16,F(n,['oh','shock','scared'])); up(S.mamad,12)
      put(S.paket,-0.2,2.1,3.8,-8,0.78)
      wide(-1)
    }else if(k===18){put(S.signTambah,0,15.0,-5)
      put(S.rak,8.6,0,-2.6,-8,0.95)
      show(S.penjual,1.8,0,3.6,-10,F(n,['smile','oh','happy'])); point(S.penjual,30)
      show(S.mamad,-4.6,0,5.0,16,F(n,['oh','shock','oh'])); gest(S.mamad,14)
      cam([-4+bp*2,7.2+bp*1.6,22-bp*1.5],[2,6.8+bp*2,-2],62)
    }else if(k===19){
      put(S.rak,3.2,0,-2.8,-5,1.08)
      S.rak.userData.boxes.forEach((b,i)=>{b.rotation.y=Math.sin(t*2.2+i*0.9)*0.22})
      show(S.mamad,-4.2,0,5.0,18,F(n,['oh','shock','scared'])); point(S.mamad,26)
      show(S.penjual,7.4,0,2.6,-20,F(n,['smile','oh','smirk'])); gest(S.penjual,-14)
      wide(-1)
    }else if(k===20){
      show(S.mamad,1.5-bp*4.5,0,5.0,-38,F(n,['oh','shock','scared']))
      S.mamad.walk(t*6.2,28); breathe(S.mamad,1)
      put(S.kucing,8.5-bp*5.5,0,3.6,180,1.15); S.kucing.position.y=Math.abs(Math.sin(t*7))*0.1
      show(S.penjual,11.5,0,1.4,-18,F(n,['smile','oh','smirk'])); gest(S.penjual,-12)
      put(S.paket,-4.5-bp*2,2.5,5.2,-8,0.9)
      wide(1)
    }else if(k===21){put(S.signLabel,0,15.0,-5)
      put(S.paket,2.3,1.2,3.9,-6,1.22)
      show(S.mamad,-2.9,0,5.0,18,F(n,['oh','shock','oh'])); point(S.mamad,30)
      show(S.penjual,8.8,0,3.0,-18,F(n,['oh','shock','smirk'])); gest(S.penjual,-12)
      put(S.kucing,-10.5,0,3.4,0,1.0)
      cam([-3+bp*2,6.2,19-bp*2.6],[0.5,5.0,1.5],58)
    }else{put(S.signKetemu,0,15.0,-5)
      put(S.paket,5.2,1.6,4.2,-8,1.25)
      show(S.mamad,-3.4,0,5.0,14,F(n,['oh','shock','scared'])); shrug(S.mamad,10)
      show(S.penjual,11.8,0,2.8,-18,F(n,['smirk','oh','smirk'])); gest(S.penjual,-12)
      put(S.kucing,-9.8,0,3.6,0,1.1)
      show(S.sinta,-8.8,0,2.2,18,F(n,['oh','shock','oh'])); gest(S.sinta,12)
      if(n>=1)d.closeUp(S.mamad,{side:-14,tight:1.05}); else mid(-1)
    }
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(((t+i*1.31)%3.7)<0.12)})
    S.mood('day',[0,0,-2])
    S.tone='warm'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'warm',amount:0.35}); captions(env)},
}
