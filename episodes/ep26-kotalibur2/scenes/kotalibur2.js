// Episode 26 "Gue Pegawai Satu Kota!" Bagian 2 — kota libur, Mamad pegawai tunggal.
// Deadpan + lofi cerah, Visual QC + referensi zaylento: kota padat berlapis, lokasi ganti tiap gag.
import { setThree, T, D, Classic, world, life, loadMouth, renderShot, loadFonts, mat, box, sign, direct, captions, grade, loadModels, texturize, vividize, updateVivid, renderPreset } from '../lib/blocky/index.js'

function mobil(col='#3d8bfd'){
  const g=new T.Group()
  box(g,7.6,1.7,3.4,col,0,1.55,0); box(g,4.4,1.7,3.1,col,-0.2,3.2,0)
  box(g,4.0,1.25,3.2,'#bfe0f4',-0.2,3.25,0)
  box(g,0.5,0.7,0.9,'#ffe9a8',3.9,1.7,-1.1); box(g,0.5,0.7,0.9,'#ffe9a8',3.9,1.7,1.1)
  box(g,0.5,0.7,0.9,'#e8392c',-3.9,1.7,-1.1); box(g,0.5,0.7,0.9,'#e8392c',-3.9,1.7,1.1)
  const wheels=[]
  for(const dx of[-2.6,2.6])for(const dz of[-1.75,1.75]){
    const w=new T.Mesh(new T.CylinderGeometry(0.95,0.95,0.55,20),mat('#1c1e26')); w.rotation.x=Math.PI/2; w.position.set(dx,0.95,dz); g.add(w); wheels.push(w)
    const hub=new T.Mesh(new T.CylinderGeometry(0.42,0.42,0.6,14),mat('#cfd6dd')); hub.rotation.x=Math.PI/2; hub.position.set(dx,0.95,dz); g.add(hub); wheels.push(hub)}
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
// Panel tombol lift: 0 (bawah, beat akhir), 1..12 biasa, 13 merah, 14 ungu redup
// ---------- SET C: kota pagi cerah berlapis / kota mundur malam ----------
function kotaSet(){
  const g=new T.Group()
  box(g,52,0.3,28,'#3a3f4a',0,-0.15,3)                    // aspal
  for(let i=-5;i<=5;i++) box(g,2.8,0.36,0.55,'#ffffff',i*4.6,-0.1,6.5) // zebra/marka
  for(let i=-5;i<=5;i++) box(g,2.2,0.36,0.4,'#f2c14e',i*4.6+2.3,-0.1,10.5)
  box(g,52,0.5,5.5,'#b8bcc4',0,0.1,-3.2)                  // trotoar terang
  for(let i=-9;i<=9;i++) box(g,0.16,0.55,5.5,'#9aa0aa',i*2.8,0.12,-3.2)
  const cols=['#e8a0a0','#a0c8e8','#f2d38a','#a8d8a8','#e8b8d8']
  const brick=['#c96a5a','#6a9ac9','#d9a84e','#6ab87a','#c97ab8']
  for(let i=0;i<5;i++){
    const bx=-20+i*10, bh=16+((i*7)%9)
    box(g,9,bh,7,cols[i],bx,bh/2,-11)
    box(g,9.6,1.1,7.6,brick[i],bx,bh+0.55,-11)
    for(let r=0;r<Math.floor(bh/3.2);r++)for(let c=0;c<3;c++)
      box(g,1.7,1.5,0.22,(r+c+i)%3?'#bfe0f4':'#ffe9a8',bx-2.7+c*2.7,3.2+r*3.2,-7.4)
    for(let r=0;r<Math.floor(bh/2.2);r++) box(g,9.1,0.16,0.14,brick[i],bx,1.6+r*2.2,-7.42)
    // awning toko garis-garis
    for(let s=0;s<5;s++){const aw=box(g,1.7,0.28,3.2,s%2?'#ffffff':brick[i],bx-3.4+s*1.7,5.9,-5.6); aw.rotation.x=0.3}
    box(g,7.6,3.6,0.25,'#dff2ff',bx,3.4,-7.35)
  }
  // warung Bu Tini
  box(g,8.6,6.4,5.6,'#ffe2a8',-15,3.2,-6.4)
  box(g,9.4,0.5,6.4,'#2e7d4f',-15,6.7,-6.4)
  const awn=box(g,9.2,0.3,3.4,'#e8392c',-15,5.6,-3.2); awn.rotation.x=0.32
  box(g,6.8,3.4,0.25,'#fff3cf',-15,2.9,-3.55)
  for(let i=0;i<5;i++) box(g,0.9,1.1,0.2,['#c96a2e','#6aa84f','#e8a83c','#b03a2e','#d98a4e'][i],-17.4+i*1.25,2.2,-3.35)
  // jam menara
  box(g,5.6,25,5.6,'#e8c98a',0,12.5,-12)
  const roof=new T.Mesh(new T.ConeGeometry(4.6,5.5,4),mat('#b03a2e')); roof.position.set(0,29,-12); roof.rotation.y=D(45); g.add(roof)
  const face=new T.Mesh(new T.CylinderGeometry(2.5,2.5,0.4,28),mat('#ffffff')); face.rotation.x=Math.PI/2; face.position.set(0,21.5,-9.05); g.add(face)
  const ring=new T.Mesh(new T.TorusGeometry(2.55,0.22,10,32),mat('#c9a24a')); ring.position.set(0,21.5,-8.95); g.add(ring)
  const handH=box(g,0.3,1.5,0.18,'#22242c',0,22.1,-8.8)
  const handM=box(g,0.22,2.1,0.18,'#e8392c',0,22.4,-8.75)
  const bulbs=[]
  for(const lx of[-18,-6,6,18]){
    box(g,0.32,10.5,0.32,'#3c4656',lx,5.25,-0.6); box(g,2.4,0.28,0.28,'#3c4656',lx+(lx<0?1:-1),10.4,-0.6)
    const bulb=new T.Mesh(new T.SphereGeometry(0.55,14,10),new T.MeshBasicMaterial({color:'#fff3cf'})); bulb.position.set(lx+(lx<0?2.1:-2.1),10.1,-0.6); g.add(bulb); bulbs.push(bulb)}
  for(const px of[-11,11,-21,21]){box(g,0.55,4.4,0.55,'#7a5230',px,2.2,-1.6);
    const leaf=new T.Mesh(new T.SphereGeometry(2.4,14,10),mat('#3e9e4f')); leaf.position.set(px,6.4,-1.6); g.add(leaf);
    const leaf2=new T.Mesh(new T.SphereGeometry(1.6,14,10),mat('#57c96a')); leaf2.position.set(px+1.2,7.5,-1.6); g.add(leaf2)}
  box(g,5.5,0.35,1.9,'#a8763e',14,2.0,-2.2)
  for(const dx of[-2.3,2.3]) box(g,0.35,2.0,1.6,'#8a6a42',14+dx,1.0,-2.2)
  const sun=new T.Mesh(new T.SphereGeometry(2.6,20,14),new T.MeshBasicMaterial({color:'#ffd94a'})); sun.position.set(17,27,-16); g.add(sun)
  const sunGlow=new T.Mesh(new T.SphereGeometry(5,18,12),new T.MeshBasicMaterial({color:'#ffe98a',transparent:true,opacity:0.25})); sunGlow.position.copy(sun.position); g.add(sunGlow)
  const clouds=[]
  for(let i=0;i<6;i++){const cl=new T.Group();
    for(const [dx,dy,r] of [[0,0,2.0],[2.1,0.4,1.4],[-2.1,0.3,1.3]]){
      const s=new T.Mesh(new T.SphereGeometry(r,14,10),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.95}))
      s.position.set(dx,dy,0); s.scale.y=0.5; cl.add(s)}
    cl.position.set(-20+i*8,25+((i*37)%50)/10,-15); g.add(cl); clouds.push(cl)}
  const rain=[]
  for(let i=0;i<80;i++){const r=new T.Mesh(new T.CylinderGeometry(0.045,0.045,1.2,6),new T.MeshBasicMaterial({color:'#7ab8e8',transparent:true,opacity:0.8}))
    r.position.set(-22+((i*37)%44),((i*53)%160)/10,-4+((i*29)%120)/10); r.visible=false; g.add(r); rain.push(r)}
  for(const [sx,sz] of [[-14,4],[0,5],[13,4.2]]){
    const p=new T.Mesh(new T.CircleGeometry(2.8,22),new T.MeshBasicMaterial({color:'#a8d4f0',transparent:true,opacity:0.35}))
    p.rotation.x=-Math.PI/2; p.position.set(sx,0.06,sz); p.scale.y=0.5; g.add(p)}
  g.userData={carried:true,bulbs,rain,handH,handM,clouds,sun}
  texturize(g); return g
}

// ---------- PROPS EP26 ----------
function lampuProp(){
  const g=new T.Group()
  box(g,0.55,15,0.55,'#3c4656',0,7.5,0); box(g,2.6,0.5,2.6,'#2c333e',0,0.25,0)
  box(g,3.4,10.5,1.6,'#22242c',0,13.2,0); box(g,3.8,0.5,1.9,'#f2c14e',0,18.7,0)
  const lamp={}
  const mk=(id,y,col)=>{const m=new T.Mesh(new T.CylinderGeometry(1.15,1.15,0.5,22),new T.MeshBasicMaterial({color:col}))
    m.rotation.x=Math.PI/2; m.position.set(0,y,0.95); g.add(m); lamp[id]=m
    const ring=new T.Mesh(new T.TorusGeometry(1.28,0.14,8,26),mat('#cfd6dd')); ring.position.set(0,y,0.92); g.add(ring)}
  mk('red',16.6,'#e8392c'); mk('yel',13.2,'#f2c14e'); mk('grn',9.8,'#57d977')
  const lids=[]
  for(const y of[16.6,13.2,9.8]){const lid=box(g,2.7,1.3,0.25,'#3c4656',0,y+1.15,1.05); lids.push(lid)}
  // mata ngantuk di atas kotak + mulut menguap
  box(g,0.5,0.5,0.2,'#14161c',-0.8,18.0,0.85); box(g,0.5,0.5,0.2,'#14161c',0.8,18.0,0.85)
  const mouth=new T.Mesh(new T.CylinderGeometry(0.55,0.55,0.25,18),new T.MeshBasicMaterial({color:'#14161c'}))
  mouth.rotation.x=Math.PI/2; mouth.position.set(0,7.6,0.85); g.add(mouth)
  g.userData={carried:true,lamp,lids,mouth}; texturize(g); return g
}
function sepedaProp(){
  const g=new T.Group()
  const wheels=[]
  for(const dx of[-2.2,2.2]){const w=new T.Mesh(new T.TorusGeometry(1.35,0.16,10,26),mat('#22242c')); w.position.set(dx,1.35,0); g.add(w); wheels.push(w)
    const hub=new T.Mesh(new T.SphereGeometry(0.3,10,8),mat('#cfd6dd')); hub.position.set(dx,1.35,0); g.add(hub)}
  const bar=(x,y,len,rz,col='#e8392c')=>{const b=box(g,len,0.28,0.28,col,x,y,0); b.rotation.z=rz; return b}
  bar(0,2.5,4.6,0.12); bar(-1.1,2.2,3.0,0.85); bar(1.5,2.3,3.2,-0.75); bar(2.2,3.6,1.6,0.15,'#22242c')
  box(g,1.5,0.35,0.9,'#7a5230',-1.5,3.9,0)
  box(g,1.7,1.3,1.5,'#c98d5f',2.9,3.1,0) // keranjang depan
  for(let i=0;i<3;i++) box(g,0.55,0.55,0.55,['#f2c14e','#57d977','#ef5da8'][i],2.55+i*0.45,3.95,0)
  g.userData={carried:true,wheels}; texturize(g); return g
}
function rumahProp(){
  const g=new T.Group()
  box(g,17,13,1.2,'#ffe2a8',0,6.5,-2)
  for(let r=0;r<6;r++) box(g,17.1,0.18,0.16,'#e8c98a',0,1.6+r*2.1,-1.32)
  const roof=new T.Mesh(new T.ConeGeometry(13.5,6.5,4),mat('#b03a2e')); roof.position.set(0,16.2,-2); roof.rotation.y=D(45); roof.scale.z=0.42; g.add(roof)
  box(g,4.6,8.6,0.5,'#7a5230',-2.5,4.3,-1.25)
  box(g,3.6,7.6,0.3,'#5a3d24',-2.5,4.0,-0.95)
  const knob=new T.Mesh(new T.SphereGeometry(0.34,12,10),new T.MeshBasicMaterial({color:'#f2c14e'})); knob.position.set(-1.1,4.2,-0.7); g.add(knob)
  const glow=new T.Mesh(new T.BoxGeometry(4.0,8.0,0.2),new T.MeshBasicMaterial({color:'#ffe9a8',transparent:true,opacity:0}))
  glow.position.set(-2.5,4.2,-0.8); g.add(glow)
  for(const wx of[3.8,-7.2]){box(g,4.2,4.6,0.3,'#bfe0f4',wx,8.6,-1.3)
    box(g,4.6,0.4,0.45,'#7a5230',wx,11.1,-1.2); box(g,4.6,0.4,0.45,'#7a5230',wx,6.1,-1.2)
    box(g,0.35,4.6,0.45,'#7a5230',wx,8.6,-1.2); box(g,4.2,0.35,0.45,'#7a5230',wx,8.6,-1.2)
    for(const cx of[wx-2.5,wx+2.5]) box(g,0.9,5.4,0.3,'#ef5da8',cx,8.6,-1.05)}
  box(g,5.4,0.7,2.6,'#9aa0aa',-2.5,0.35,0.2)
  for(const px of[-8.2,7.6]){const pot=new T.Mesh(new T.CylinderGeometry(0.95,0.75,1.6,14),mat('#8a4a32')); pot.position.set(px,0.8,0.4); g.add(pot)
    const leaf=new T.Mesh(new T.SphereGeometry(1.55,14,10),mat('#3e9e4f')); leaf.position.set(px,2.9,0.4); g.add(leaf)
    for(let i=0;i<5;i++){const fl=new T.Mesh(new T.SphereGeometry(0.3,10,8),new T.MeshBasicMaterial({color:['#ef5da8','#f2c14e','#e8392c'][i%3]}))
      fl.position.set(px-1+((i*37)%20)/10,3.4+((i*53)%12)/10,1.2); g.add(fl)}}
  // pagar + jalan setapak
  for(let i=0;i<9;i++) if(i!==4) box(g,0.32,2.6,0.32,'#ffffff',-8+i*2,1.3,3.4)
  box(g,17,0.3,0.3,'#ffffff',0,2.2,3.4)
  box(g,3.4,0.18,7,'#d8c9a8',-2.5,0.09,3.2)
  g.userData={carried:true,glow}; texturize(g); return g
}
function kotakSuratProp(){
  const g=new T.Group()
  box(g,0.45,4.6,0.45,'#5a4632',0,2.3,0)
  box(g,3.2,2.6,2.4,'#3d8bfd',0,5.8,0); box(g,3.5,0.45,2.7,'#2b6cb8',0,7.3,0)
  const flap=box(g,2.6,1.5,0.25,'#57a8f0',0,6.1,1.3)
  box(g,0.5,0.5,0.2,'#14161c',-0.7,6.9,1.28); box(g,0.5,0.5,0.2,'#14161c',0.7,6.9,1.28)
  box(g,1.4,0.35,0.2,'#14161c',0,5.2,1.28)
  box(g,0.25,2.2,0.25,'#e8392c',1.85,7.6,0); box(g,1.3,0.8,0.15,'#e8392c',2.45,8.4,0)
  g.userData={carried:true,flap}; texturize(g); return g
}
function paketProp(){
  const g=new T.Group()
  box(g,3.0,2.4,2.4,'#c98d5f',0,1.2,0)
  box(g,3.1,0.5,0.7,'#a8763e',0,2.2,0); box(g,0.7,0.5,2.5,'#a8763e',0,2.2,0)
  box(g,1.6,1.0,0.15,'#ffffff',0,1.3,1.25); box(g,1.2,0.25,0.16,'#e8392c',0,1.55,1.26)
  g.userData={carried:true}; texturize(g); return g
}
function awanPiknikProp(){
  const g=new T.Group(); const clouds=[]
  for(let i=0;i<3;i++){
    const cl=new T.Group()
    for(const [dx,dy,r] of [[0,0,2.6],[2.7,0.5,1.8],[-2.7,0.4,1.7],[0.9,1.3,1.6]]){
      const s=new T.Mesh(new T.SphereGeometry(r,16,12),new T.MeshBasicMaterial({color:i===0?'#b8c8dc':'#ffffff',transparent:true,opacity:0.97}))
      s.position.set(dx,dy,0); s.scale.y=0.55; cl.add(s)}
    box(cl,0.5,0.5,0.25,'#14161c',-0.9,0.2,2.2); box(cl,0.5,0.5,0.25,'#14161c',0.9,0.2,2.2)
    box(cl,1.5,0.35,0.25,'#14161c',0,-0.7,2.35)
    cl.position.set(-9+i*9,0,0); g.add(cl); clouds.push(cl)}
  // tikar garis-garis di awan tengah + keranjang piknik + payung
  const tikar=new T.Group(); tikar.position.set(0,1.55,0.6); g.add(tikar)
  for(let s=0;s<6;s++) box(tikar,1.15,0.18,4.4,s%2?'#ffffff':'#e8392c',-2.9+s*1.16,0,0)
  box(tikar,1.9,1.3,1.5,'#c98d5f',1.9,0.75,0); box(tikar,2.0,0.35,1.6,'#a8763e',1.9,1.5,0)
  for(let i=0;i<4;i++){const f=new T.Mesh(new T.SphereGeometry(0.42,12,10),new T.MeshBasicMaterial({color:['#e8392c','#f2c14e','#57d977','#ef5da8'][i]}))
    f.position.set(-1.8+i*0.95,0.5,-1.2); tikar.add(f)}
  const umb=new T.Mesh(new T.ConeGeometry(3.4,1.6,10),mat('#f2c14e')); umb.position.set(-1.6,4.6,-0.6); g.add(umb)
  box(g,0.22,4.4,0.22,'#7a5230',-1.6,2.4,-0.6)
  const rain=[]
  for(let i=0;i<36;i++){const r=new T.Mesh(new T.CylinderGeometry(0.05,0.05,1.3,6),new T.MeshBasicMaterial({color:'#5aa8e8',transparent:true,opacity:0.85}))
    r.visible=false; g.add(r); rain.push(r)}
  g.userData={carried:true,clouds,rain,tikar}; texturize(g); return g
}
function warungProp(){
  const g=new T.Group()
  box(g,16,11,1.2,'#ffe2a8',-2,5.5,-2)
  box(g,17,0.6,4.5,'#2e7d4f',-2,11.3,-1.2)
  // rolling shutter tutup bergaris
  for(let r=0;r<9;r++) box(g,10.5,0.95,0.35,r%2?'#9aa4ae':'#b4bec8',-4.5,1.4+r*1.0,-1.25)
  box(g,11,0.6,0.5,'#6d7488',-4.5,10.2,-1.2)
  const awn=box(g,16.5,0.3,3.6,'#e8392c',-2,10.4,0.4); awn.rotation.x=0.3
  for(let s=0;s<8;s++){const st=box(g,1.9,0.34,3.6,s%2?'#ffffff':'#e8392c',-9.4+s*2.05,10.42,0.4); st.rotation.x=0.3}
  // rak jajanan samping + etalase
  box(g,4.6,6.5,1.6,'#7a5230',4.6,3.25,-1.4)
  for(let r=0;r<3;r++){box(g,4.3,0.3,1.7,'#a8763e',4.6,1.8+r*2.0,-1.3)
    for(let i=0;i<4;i++) box(g,0.8,1.2,0.9,['#e8392c','#f2c14e','#57d977','#3d8bfd'][(r*4+i)%4],3.1+i*1.0,2.6+r*2.0,-1.3)}
  // kulkas besar kanan
  const kulkas=new T.Group(); kulkas.position.set(9.8,0,-0.8); g.add(kulkas)
  box(kulkas,4.6,10.5,3.6,'#dff2ff',0,5.25,0)
  box(kulkas,4.0,4.4,0.3,'#bfe0f4',0,8.1,1.85); box(kulkas,4.0,5.2,0.3,'#cfeaf8',0,3.1,1.85)
  box(kulkas,0.35,3.4,0.35,'#8d97a2',1.75,5.6,2.05)
  for(const [dx,dy,col] of [[-1.2,9.2,'#e8392c'],[0.1,8.4,'#f2c14e'],[1.1,9.4,'#57d977'],[-0.6,6.9,'#ef5da8']])
    box(kulkas,0.85,1.05,0.16,col,dx,dy,2.02)
  const cubes=[]
  for(let i=0;i<5;i++){const c=box(g,0.95,0.95,0.95,'#eaf7ff',7.6+i*1.15,0.5,2.6)
    box(c,0.2,0.2,0.1,'#14161c',-0.2,0.12,0.5); box(c,0.2,0.2,0.1,'#14161c',0.2,0.12,0.5)
    box(c,0.45,0.16,0.1,'#14161c',0,-0.22,0.5); cubes.push(c)}
  g.userData={carried:true,kulkas,cubes}; texturize(g); return g
}
function kunciProp(){
  const g=new T.Group()
  const ring=new T.Mesh(new T.TorusGeometry(0.85,0.2,10,24),new T.MeshBasicMaterial({color:'#f2c14e'})); g.add(ring)
  box(g,0.4,2.6,0.4,'#f2c14e',0.75,-1.5,0)
  box(g,0.95,0.4,0.4,'#f2c14e',1.15,-2.4,0); box(g,0.8,0.4,0.4,'#f2c14e',1.05,-1.7,0)
  g.userData={carried:true}; texturize(g); return g
}
function formulirProp(){
  const g=new T.Group()
  const paper=box(g,26,19,0.5,'#ffffff',0,9.5,0); paper.rotation.x=-0.1
  box(g,26,2.6,0.65,'#e8392c',0,17.4,0.35)
  for(let r=0;r<7;r++) box(g,19-((r*37)%6),0.55,0.3,'#9aa4ae',-1.5,14.6-r*1.7,0.42)
  for(let r=0;r<3;r++){box(g,1.7,1.7,0.35,'#ffffff',-10.2,9.5-r*2.6,0.42)
    box(g,1.9,0.4,0.4,'#3d8bfd',-10.2,9.5-r*2.6,0.5)}
  box(g,10,0.5,0.4,'#22242c',4.5,2.6,0.5) // garis tanda tangan
  const x1=box(g,2.6,0.55,0.4,'#e8392c',-3.6,3.4,0.5); x1.rotation.z=0.7
  const x2=box(g,2.6,0.55,0.4,'#e8392c',-3.6,3.4,0.5); x2.rotation.z=-0.7
  // pena raksasa miring
  const pen=new T.Group(); pen.position.set(8.6,6.5,2.2); pen.rotation.z=0.85; g.add(pen)
  const body=new T.Mesh(new T.CylinderGeometry(0.85,0.85,13,16),mat('#3d8bfd')); pen.add(body)
  const tip=new T.Mesh(new T.ConeGeometry(0.85,2.6,16),mat('#f2c14e')); tip.position.y=-7.6; tip.rotation.x=Math.PI; pen.add(tip)
  box(pen,1.9,1.4,1.9,'#e8392c',0,6.9,0)
  // tiang bendera lapangan + garis lapangan
  box(g,0.3,17,0.3,'#cfd6dd',-15.5,8.5,-1)
  const flag=box(g,4.6,2.6,0.15,'#57d977',-13.1,15.6,-1)
  g.userData={carried:true,pen,flag}; texturize(g); return g
}
function bangkuProp(){
  const g=new T.Group()
  box(g,6.5,0.45,2.2,'#a8763e',0,2.3,0)
  box(g,6.5,0.4,0.4,'#8a6a42',0,4.3,-1.0); box(g,6.5,0.4,0.4,'#8a6a42',0,3.4,-1.0)
  for(const dx of[-2.7,2.7]){box(g,0.45,2.3,1.9,'#5a4632',dx,1.15,0); box(g,0.4,2.4,0.4,'#5a4632',dx,3.4,-1.0)}
  g.userData={carried:true}; texturize(g); return g
}

export default {
  async create({THREE,scene,render}){
    setThree(THREE); await loadFonts()
    await loadModels(['rumah_kampung','house_suburban','pagar_kebun','mailbox','flower_planter'])
    const w=world({kind:'suburb',theme:'day',seed:2626,clearStage:{x:0,z:0,rx:36,rz:28}})
    scene.add(w.root); w.root.visible=false; scene.fog=w.fog
    const S={mood:w.mood,mouth:await loadMouth(),world:w}
    const L=life(w,{people:0,cars:0,seed:262,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
    const C=(o)=>{const c=Classic(o); scene.add(c.root); return c}
    const mamadLook={skin:'#c98d5f',pants:{kind:'jeans',color:'#2b3a55',shoes:'#f2f2f2',sole:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:0.95,seed:11}
    S.mamad=C({name:'mamad',top:{kind:'hoodie',color:'#f06423'},...mamadLook})
    S.tini=C({name:'bu-tini',skin:'#d3ab88',top:{kind:'pedagang',color:'#3e9e4f'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'bob',color:'#2a1c14'},scale:0.92,seed:61})
    S.sinta=C({name:'sinta',skin:'#d3ab88',top:{kind:'tee',color:'#ef5da8'},pants:{kind:'skirt',color:'#7b2d8b',shoes:'#ffffff',sole:'#e8392c'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.95,seed:23})
    S.ibu=C({name:'ibu',skin:'#d3ab88',top:{kind:'pedagang',color:'#31556e'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'none'},scale:0.92,seed:91})
    S.ibu.wear('hijab','#7b8ba0')
    S.all=[S.mamad,S.tini,S.sinta,S.ibu,...L.people]
    S.kota=kotaSet(); scene.add(S.kota)
    S.lampu=lampuProp(); scene.add(S.lampu)
    S.sepeda=sepedaProp(); scene.add(S.sepeda)
    S.rumah=rumahProp(); scene.add(S.rumah)
    S.kotak=kotakSuratProp(); scene.add(S.kotak)
    S.paket=paketProp(); scene.add(S.paket)
    S.awan=awanPiknikProp(); scene.add(S.awan)
    S.warung=warungProp(); scene.add(S.warung)
    S.kunci=kunciProp(); scene.add(S.kunci)
    S.formulir=formulirProp(); scene.add(S.formulir)
    S.bangku=bangkuProp(); scene.add(S.bangku)
    const key=new THREE.DirectionalLight(0xfff0d0,0.9); key.position.set(-14,22,14); scene.add(key)
    const fill=new THREE.DirectionalLight(0xd8ecff,0.45); fill.position.set(14,10,14); scene.add(fill)
    const rim=new THREE.DirectionalLight(0xffe9a8,0.5); rim.position.set(0,18,-16); scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xcfe4ff,0x5a6b4a,0.65))
    S.angkot=mobil('#f2c14e'); scene.add(S.angkot)
    S.mobil2=mobil('#3d8bfd'); scene.add(S.mobil2)
    S.kucing=kucing(); scene.add(S.kucing)
    const mkSign=(txt,bg,fg,w=9.2)=>{const s=sign(txt,w,2.0,bg,fg,165); s.userData.carried=true; scene.add(s); return s}
    S.signPegawai=mkSign('PEGAWAI SATU KOTA','#f06423','#ffffff')
    S.signNgantuk=mkSign('LAMPU NGANTUK','#31556e','#ffe9a8')
    S.signZzz=mkSign('Z z z','#31556e','#ffffff',5.5)
    S.signSemua=mkSign('SEMUA NYALA?!','#e8392c','#ffffff')
    S.signPeluit=mkSign('PRIIIIT!','#e8392c','#ffffff',6.5)
    S.signHijau=mkSign('HIJAU SAJA!','#2e7d4f','#ffffff')
    S.signLiburan=mkSign('LAGI LIBURAN','#3d8bfd','#ffffff')
    S.signMakasih=mkSign('TERIMA KASIH','#3d8bfd','#ffffff')
    S.signPiknik=mkSign('AWAN PIKNIK','#3d8bfd','#ffffff')
    S.signTunda=mkSign('TUNDA DULU','#31556e','#ffe9a8')
    S.signTutup=mkSign('WARUNG TUTUP','#2e7d4f','#ffffff')
    S.signKunci=mkSign('KUNCI KULKAS','#0f766e','#ffffff')
    S.signHaha=mkSign('HA HA HA','#0f766e','#ffffff',6.5)
    S.signCuti=mkSign('CUTI TAMBAHAN?!','#e8392c','#ffffff')
    S.props=[S.kota,S.lampu,S.sepeda,S.rumah,S.kotak,S.paket,S.awan,S.warung,S.kunci,S.formulir,S.bangku,S.angkot,S.mobil2,S.kucing,
      S.signPegawai,S.signNgantuk,S.signZzz,S.signSemua,S.signPeluit,S.signHijau,S.signLiburan,S.signMakasih,S.signPiknik,S.signTunda,S.signTutup,S.signKunci,S.signHaha,S.signCuti]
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
    const point=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[14+a,8],armR:[96+sway(1,5),-4],head:[-7+sway(2,2),ry,0],torso:[3,sway(3,3),0]});breathe(c,ry)}
    const warn=(c,ry)=>{const a=Math.sin(t*3.4)*7;c.pose({armL:[16,9],armR:[104+a,-2],head:[2,ry,Math.sin(t*3.4)*3],torso:[4,0,0]});breathe(c,ry)}
    const shrug=(c,ry)=>{const a=sway(ry,5);c.pose({armL:[62+a,42],armR:[62-a,42],head:[4,ry,sway(1,4)],torso:[2,0,sway(2,2)]});breathe(c,ry)}
    const gest=(c,ry)=>{const a=sway(ry,6);c.pose({armL:[48+a,26],armR:[48-a,26],head:[-4+sway(1,3),ry,sway(2,3)],torso:[2,sway(3,3),0]});breathe(c,ry)}
    const carry=(c,ry)=>{const a=sway(ry,3);c.pose({armL:[72+a,14],armR:[72-a,14],head:[-4+sway(1,2),ry,0],torso:[4,0,0]});breathe(c,ry)}
    const acts=[['resmi','sendirian'],['kantor','penuh'],['pertama','perempatan'],['ngantuk','pagi'],['Merah','nyala'],['Angkot','kebingungan'],['naik','peluit'],['menguap','hijau'],['kedua','paket'],['ketuk','tiga'],['suara','liburan'],['Paketnya','kotak'],['bilang','kasih'],['ketiga','hujan'],['antre','tikar'],['minta','tunda'],['setuju','teduh'],['keempat','kunci'],['jangan','pulang'],['terdengar','tertawa'],['pura-pura','dengar'],['duduk','bergetar'],['sebesar','tanda']]
    const n=d.cut(acts[k][0],acts[k][1])
    d.actionAt(acts[k][0],'a1x',()=>{}); d.actionAt(acts[k][1],'a2x',()=>{})
    // animasi set deterministik
    S.kota.userData.clouds.forEach((cl,i)=>{cl.position.x=-20+i*8+Math.sin(t*0.25+i*1.7)*1.2})
    S.kota.userData.handM.rotation.z=-t*0.8; S.kota.userData.handH.rotation.z=-t*0.12
    S.kota.userData.rain.forEach(r=>{r.visible=false})
    S.kucing.userData.tail.rotation.z=0.7+Math.sin(t*4.2)*0.22
    const lamp=S.lampu.userData.lamp, lids=S.lampu.userData.lids
    const setLamp=(id,on,base=1)=>{lamp[id].scale.setScalar(on?base+Math.sin(t*7)*0.13:0.55)
      lamp[id].material.color.set(on?{red:'#ff4a3c',yel:'#ffd94a',grn:'#57e68a'}[id]:{red:'#7a2a24',yel:'#8a6a2a',grn:'#2a6b44'}[id])}
    if(k<=2){setLamp('red',true);setLamp('yel',false);setLamp('grn',false)}
    else if(k===3){setLamp('red',true,0.8);setLamp('yel',true,0.8);setLamp('grn',true,0.8)}
    else if(k===4||k===5){setLamp('red',true,1.2);setLamp('yel',true,1.2);setLamp('grn',true,1.2)}
    else if(k===6){setLamp('red',Math.sin(t*6)>0,1.1);setLamp('yel',Math.sin(t*6)<=0,1.1);setLamp('grn',false)}
    else{setLamp('red',false);setLamp('yel',false);setLamp('grn',true,1.25)}
    lids.forEach((lid,i)=>{lid.position.y=[16.6,13.2,9.8][i]+(k===3?0.45:k===7?1.35:1.15)})
    S.lampu.userData.mouth.scale.setScalar(k===7?1+bp*1.6:k===3?1.2:0.6)
    S.rumah.userData.glow.material.opacity=(k===10||k===11)?0.35+Math.sin(t*5)*0.12:0
    S.kotak.userData.flap.rotation.x=k===12?-0.9*bp:0
    S.awan.userData.clouds.forEach((cl,i)=>{cl.position.y=Math.sin(t*1.4+i*2.1)*0.35; cl.rotation.z=Math.sin(t*0.9+i)*0.03})
    S.awan.userData.rain.forEach((r,i)=>{r.visible=(k===13);
      r.position.set(-9-3.4+((i*37)%68)/10,-2.2-(((i*53)%90)/10+t*4.5)%8.5,0.8+((i*29)%30)/10); r.rotation.z=0.08})
    S.warung.userData.cubes.forEach((c,i)=>{c.position.y=k===19?0.5+Math.abs(Math.sin(t*6+i*1.3))*0.85:0.5
      c.rotation.z=k===19?Math.sin(t*6+i)*0.18:0})
    S.formulir.userData.flag.rotation.y=Math.sin(t*2.4)*0.16
    S.formulir.userData.pen.rotation.z=0.85+Math.sin(t*1.8)*0.05
    const wide=(side=1)=>cam([side*(4.6-bp*1.2),7.8-bp*0.5,24.5-bp*1.9],[side*bp*0.5,5.8,-1.5],62)
    const mid=(side=1)=>cam([side*(6.8-bp*1.4),6.4-bp*0.4,18.5-bp*1.6],[0.2,5.2,-0.6],58)
    const walker=(c,x,dir,face,ph=0)=>{show(c,x+dir*bp*3.2,0,0.9,dir>0?95:-95,face); c.walk(t*6.4+ph,30); breathe(c,ph)}

    put(S.kota,0,0,0)
    if(k===21||k===22) S.kota.position.x=k===21?Math.sin(t*26)*0.14*bp:0

    if(k<=1){ // hook: pegawai satu kota
      put(S.signPegawai,0,14.8,-6.5)
      put(S.angkot,-13+bp*7,0,7.4,0,0.92); S.angkot.userData.wheels.forEach(w=>w.rotation.z-=0.25)
      put(S.kucing,6-bp*5,0,3.0,-180,0.9); S.kucing.position.y=Math.abs(Math.sin(t*7))*0.09
      show(S.mamad,-2.6,0,4.6,14,F(n,['determined','oh','smile'])); if(k===0)up(S.mamad,12); else gest(S.mamad,12)
      walker(S.sinta,-13.5,1,F(n,['smile','oh','smile']),2.1)
      walker(S.ibu,11,-1,F(n,['neutral','smile','oh']),4.2)
      if(n>=1&&k===0)d.closeUp(S.mamad,{side:14,tight:1.05}); else mid(-1)
    }else if(k<=7){ // perempatan lampu ngantuk
      put(S.lampu,6.2,0,-1.6,0,0.92)
      if(k===3)put(S.signZzz,6.2,19.6,-3)
      if(k===4)put(S.signSemua,0,14.8,-6.5)
      if(k===6)put(S.signPeluit,-3,14.2,-5)
      if(k===7)put(S.signHijau,0,14.8,-6.5)
      const angX=k===7?-6.8+bp*11.5:-6.8+(k===5?Math.sin(t*9)*0.12:0)
      put(S.angkot,angX,0,8.4,0,0.85); if(k===7)S.angkot.userData.wheels.forEach(w=>w.rotation.z-=0.3)
      put(S.sepeda,-6.0,0,1.0,0,0.9)
      show(S.sinta,-6.0,0,3.6,20,F(n,['oh','worried','smile'])); gest(S.sinta,16)
      const onTrotoar=k===6
      show(S.mamad,-1.2,0,onTrotoar?0.6:4.4,18,F(n,['determined','oh','smile']))
      if(onTrotoar){warn(S.mamad,20)}
      else if(k===4||k===5)point(S.mamad,26)
      else gest(S.mamad,14)
      if(k===2)walker(S.ibu,12.5,-1,F(n,['neutral','oh','smile']),1.2)
      if(k===3){cam([-1-bp*1.5,7.6,23-bp*2],[2.2,7.2,-1],60)} // push ke lampu ngantuk
      else if(k===6){cam([-6+bp*2,6.6,19-bp*2],[-0.5,6.0,0],58)}
      else if(k===7){cam([-3+bp*4,9.0,23-bp*1.5],[0.5,6.0,0],62)}
      else cam([-3+bp*1.5,7.4,24-bp*1.5],[0,6.2,-0.5],64)
    }else if(k<=12){ // rumah kosong + paket + kotak surat
      put(S.rumah,-2.4,0,-3.2,0,0.98)
      put(S.kotak,6.3,0,1.4,-12,1)
      if(k===11)put(S.signLiburan,-4,14.6,-5)
      if(k===12)put(S.signMakasih,4,14.4,-5)
      const mamX=k===9?-3.4:k===11?-2.2:-3.0
      show(S.mamad,mamX,0,4.4,16,F(n,['oh','determined','smile']))
      if(k===8){put(S.paket,mamX+2.0,3.1,5.4,10,0.8); carry(S.mamad,12)}
      else if(k===9){put(S.paket,mamX-2.6,0,4.6,8,0.95); warn(S.mamad,-14)}
      else if(k===10){put(S.paket,mamX-2.6,0,4.6,8,0.95); point(S.mamad,-18)}
      else if(k===11){put(S.paket,2.6+bp*3.5,3.2+bp*2.8,3.2,10,0.85); point(S.mamad,26)}
      else{put(S.paket,6.3,6.4,2.0,10,0.8); shrug(S.mamad,14)}
      put(S.kucing,11-bp*4,0,4.6,-180,0.9); S.kucing.position.y=Math.abs(Math.sin(t*7))*0.09
      if(k===9)cam([-7+bp*2,6.4,18.5-bp*2],[-4.5,5.4,-1],58)
      else if(k===11)cam([-3+bp*2,6.8,21-bp*1.5],[0.5,6.0,0],62)
      else mid(-1)
    }else if(k<=16){ // awan antre piknik
      const awY=k===16?11.5+bp*2.5:11.5
      put(S.awan,k===16?bp*3.5:0,awY,-3.4,0,1.02)
      if(k===14)put(S.signPiknik,0,19.2,-6)
      if(k===15)put(S.signTunda,-4,16.5,-5)
      show(S.mamad,-2.8,0,4.6,14,F(n,['oh','determined','smile']))
      if(k===13)up(S.mamad,10); else if(k===15)warn(S.mamad,8); else point(S.mamad,20)
      walker(S.sinta,11,-1,F(n,['oh','smile','happy']),3.1)
      put(S.sepeda,8.8,0,2.2,0,0.95)
      cam([-4+bp*2,8.2+bp*1.4,19.5-bp*1.5],[0,8.8+bp*1.2,-2],62) // tilt up ke awan piknik
    }else if(k<=20){ // warung tutup + kunci kulkas
      put(S.warung,-3.2,0,-3.4,0,0.98)
      if(k===17)put(S.signTutup,-5,14.8,-6)
      if(k===18)put(S.signKunci,3,14.8,-6)
      if(k===19)put(S.signHaha,6.5,13.8,-5)
      show(S.tini,-6.4,0,3.6,18,F(n,['smile','oh','smile'])); gest(S.tini,14)
      show(S.mamad,0.4,0,4.6,-10,F(n,['oh','determined','smile']))
      if(k===17){put(S.kunci,-3.0,6.4,4.6,0,0.95); point(S.mamad,-20)}
      else if(k===18){put(S.kunci,2.6,6.8,5.2,0,1.0); warn(S.mamad,22)}
      else if(k===19){put(S.kunci,2.6,5.6,5.2,0,0.9); point(S.mamad,26)}
      else{put(S.kunci,2.6,5.2,5.2,0,0.85); shrug(S.mamad,34)} // pura-pura tidak dengar, nengok pergi
      if(k===19)cam([-1+bp*2.5,6.8,21-bp*2],[3.2,5.0,-1],60) // push kulkas/es tertawa
      else cam([-2.5+bp*1.5,7.4,23.5-bp*1.5],[0.3,5.8,-1],64)
    }else if(k===21){ // duduk, tanah bergetar
      put(S.bangku,-2.6,0,2.2,0,1)
      d.sit(S.mamad,-2.6,2.55,2.3,8,F(n,['smile','oh','scared'])); breathe(S.mamad,1)
      put(S.kucing,4.5,0,3.6,-160,0.9); S.kucing.position.y=Math.abs(Math.sin(t*9))*0.14*bp
      walker(S.ibu,11,-1,F(n,['smile','oh','scared']),2.4)
      cam([-6+bp*2+Math.sin(t*26)*0.12*bp,6.2,18.5-bp*1.5],[-1.5,5.0,0.5],58)
    }else{ // formulir sebesar lapangan
      put(S.formulir,1.2,0,-5.6,0,0.92)
      put(S.signCuti,0,19.8,-6)
      show(S.mamad,-6.4,0,5.3,20,F(n,['shock','oh','scared'])); up(S.mamad,18)
      walker(S.sinta,12,-1,F(n,['oh','scared','oh']),1.7)
      if(n>=1){d.allowEmpty(); cam([-3+bp*2.5,7.6-bp*0.8,24-bp*3],[1.2,6.2,-3.5],60)} // extreme push garis tanda tangan
      else wide(-1)
    }
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(((t+i*1.31)%3.7)<0.12)})
    S.mood('day',[0,0,-2]); S.tone='warm'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'warm',amount:0.35}); captions(env)},
}
