// Episode 25 "Kotaku Ikut Libur!" Bagian 1 — kota pagi cerah padat tapi kosong:
// warung tutup, angkot tidur, lampu berkacamata, matahari berselimut awan, jam 06.29 berhenti,
// pengumuman: seluruh kota cuti, yang jaga Mamad. Deadpan, lofi, Visual QC + zaylento.
import { setThree, T, D, Classic, world, life, loadMouth, renderShot, loadFonts, mat, box, sign, direct, captions, grade, loadModels, texturize, vividize, updateVivid, renderPreset } from '../lib/blocky/index.js'

function angkot(){
  const g=new T.Group(); const col='#f2c14e'
  box(g,8.6,2.0,3.8,col,0,1.8,0); box(g,8.2,2.4,3.6,col,0,4.0,0)
  box(g,7.6,1.7,3.75,'#bfe0f4',0,4.25,0)
  box(g,8.8,0.5,4.0,'#e8a83c',0,5.45,0)
  box(g,0.5,0.8,1.0,'#ffe9a8',4.4,2.0,-1.2); box(g,0.5,0.8,1.0,'#ffe9a8',4.4,2.0,1.2)
  box(g,0.5,0.8,1.0,'#e8392c',-4.4,2.0,-1.2); box(g,0.5,0.8,1.0,'#e8392c',-4.4,2.0,1.2)
  box(g,3.2,1.1,0.25,'#ffffff',0,2.1,1.95)
  for(let i=0;i<4;i++) box(g,0.55,0.7,0.15,'#31556e',-1.15+i*0.75,2.1,2.1)
  const wheels=[]
  for(const dx of[-2.9,2.9])for(const dz of[-1.9,1.9]){
    const w=new T.Mesh(new T.CylinderGeometry(1.0,1.0,0.55,20),mat('#1c1e26')); w.rotation.x=Math.PI/2; w.position.set(dx,1.0,dz); g.add(w); wheels.push(w)
    const hub=new T.Mesh(new T.CylinderGeometry(0.44,0.44,0.6,14),mat('#cfd6dd')); hub.rotation.x=Math.PI/2; hub.position.set(dx,1.0,dz); g.add(hub); wheels.push(hub)}
  g.userData={carried:true,wheels}; texturize(g); return g
}
function kucingTopi(){
  const g=new T.Group(); const col='#e8933c'
  box(g,1.9,1.2,1.1,col,0,1.0,0); box(g,1.15,1.05,1.05,col,1.35,1.55,0)
  for(const dz of[-0.35,0.35]){const e=box(g,0.34,0.55,0.18,col,1.25,2.3,dz); e.rotation.z=-0.2}
  for(const dx of[-0.7,0.7])for(const dz of[-0.35,0.35]) box(g,0.34,1.0,0.34,col,dx,0.5,dz)
  const tail=box(g,1.5,0.3,0.3,col,-1.55,1.7,0); tail.rotation.z=0.7
  box(g,0.16,0.22,0.1,'#14161c',1.95,1.65,-0.28); box(g,0.16,0.22,0.1,'#14161c',1.95,1.65,0.28)
  box(g,0.14,0.14,0.2,'#ef5da8',1.98,1.35,0)
  // topi liburan: brim lebar + mahkota + pita
  const brim=new T.Mesh(new T.CylinderGeometry(1.15,1.15,0.16,20),mat('#f2e2a8')); brim.position.set(1.35,2.25,0); brim.rotation.z=-0.12; g.add(brim)
  const crown=new T.Mesh(new T.CylinderGeometry(0.62,0.72,0.75,16),mat('#f2e2a8')); crown.position.set(1.3,2.65,0); crown.rotation.z=-0.12; g.add(crown)
  const band=new T.Mesh(new T.CylinderGeometry(0.74,0.76,0.3,16),mat('#e8392c')); band.position.set(1.32,2.42,0); band.rotation.z=-0.12; g.add(band)
  g.userData={carried:true,tail}; texturize(g); return g
}
function burungKoper(){
  const g=new T.Group(); const col='#3d8bfd'
  const body=new T.Mesh(new T.SphereGeometry(1.05,16,12),mat(col)); body.scale.set(1.25,0.9,0.9); body.position.y=0; g.add(body)
  const head=new T.Mesh(new T.SphereGeometry(0.72,16,12),mat('#57a8f8')); head.position.set(1.25,0.55,0); g.add(head)
  const beak=new T.Mesh(new T.ConeGeometry(0.34,1.0,12),mat('#f2c14e')); beak.rotation.z=-Math.PI/2; beak.position.set(2.15,0.5,0); g.add(beak)
  box(g,0.18,0.24,0.12,'#14161c',1.65,0.8,-0.5); box(g,0.18,0.24,0.12,'#14161c',1.65,0.8,0.5)
  const wingL=box(g,1.7,0.18,1.15,'#2b6cb8',-0.1,0.55,-1.15); const wingR=box(g,1.7,0.18,1.15,'#2b6cb8',-0.1,0.55,1.15)
  const tail=box(g,1.3,0.16,0.9,'#2b6cb8',-1.6,0.25,0); tail.rotation.z=0.35
  // koper kecil di cakar
  box(g,1.5,1.15,0.55,'#b03a2e',0.15,-1.75,0)
  box(g,1.5,0.22,0.6,'#7a5230',0.15,-1.25,0); box(g,0.7,0.18,0.2,'#5a4632',0.15,-1.02,0)
  box(g,0.4,0.5,0.12,'#f2c14e',-0.3,-1.75,0.32); box(g,0.4,0.5,0.12,'#57d977',0.55,-1.9,0.32)
  g.userData={carried:true,wingL,wingR}; texturize(g); return g
}
function gembok(){
  const g=new T.Group()
  box(g,1.7,1.9,0.7,'#c9a24a',0,0,0); box(g,1.35,1.55,0.75,'#e8c98a',0,0,0.05)
  const shackle=new T.Mesh(new T.TorusGeometry(0.72,0.2,10,22,Math.PI),mat('#8d97a2')); shackle.position.set(0,0.95,0); g.add(shackle)
  const hole=new T.Mesh(new T.CylinderGeometry(0.3,0.3,0.85,14),mat('#22242c')); hole.rotation.x=Math.PI/2; hole.position.set(0,0.18,0.1); g.add(hole)
  box(g,0.3,0.65,0.85,'#22242c',0,-0.35,0.1)
  g.userData={carried:true}; texturize(g); return g
}
function matahari(){
  const g=new T.Group()
  const sun=new T.Mesh(new T.SphereGeometry(3.1,22,16),new T.MeshBasicMaterial({color:'#ffd94a'})); g.add(sun)
  const glow=new T.Mesh(new T.SphereGeometry(4.6,18,12),new T.MeshBasicMaterial({color:'#ffe98a',transparent:true,opacity:0.28})); g.add(glow)
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2; const ray=box(g,0.55,1.7,0.4,'#f2c14e',Math.sin(a)*4.1,Math.cos(a)*4.1,0); ray.rotation.z=-a}
  // wajah ngantuk: mata garis + mulut kecil
  box(g,0.85,0.18,0.2,'#7a5230',-1.05,0.45,3.0); box(g,0.85,0.18,0.2,'#7a5230',1.05,0.45,3.0)
  box(g,0.7,0.2,0.2,'#7a5230',0,-0.75,3.02)
  // selimut awan
  const blanket=new T.Group(); blanket.position.set(0,-2.0,1.2); g.add(blanket)
  for(const [dx,dy,r] of [[-2.6,0,1.9],[-0.8,0.45,2.3],[1.1,0.35,2.2],[2.8,-0.1,1.7],[0,-0.7,2.4]]){
    const s=new T.Mesh(new T.SphereGeometry(r,16,12),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.97}))
    s.position.set(dx,dy,0); s.scale.y=0.55; blanket.add(s)}
  g.userData={carried:true,sun,glow,blanket}; texturize(g); return g
}
function kacamata(){
  const g=new T.Group()
  for(const dx of[-1.15,1.15]){
    const lens=new T.Mesh(new T.CylinderGeometry(0.95,0.95,0.3,20),mat('#14161c')); lens.rotation.x=Math.PI/2; lens.position.set(dx,0,0); g.add(lens)
    const ring=new T.Mesh(new T.TorusGeometry(0.98,0.14,8,24),mat('#e8392c')); ring.position.set(dx,0,0.12); g.add(ring)
    box(g,0.5,0.16,0.14,'#ffffff',dx-0.3,0.35,0.2)}
  box(g,0.7,0.22,0.25,'#14161c',0,0.25,0)
  g.userData={carried:true}; texturize(g); return g
}

// ---------- SET: kota pagi cerah padat berlapis ----------
function kotaSet(){
  const g=new T.Group()
  box(g,56,0.3,30,'#3a3f4a',0,-0.15,4)                     // aspal
  for(let i=-5;i<=5;i++) box(g,2.8,0.36,0.55,'#ffffff',i*4.6,-0.1,7.0)  // zebra cross
  for(let i=-5;i<=5;i++) box(g,2.2,0.36,0.4,'#f2c14e',i*4.6+2.3,-0.1,11.5)
  box(g,56,0.5,6.0,'#b8bcc4',0,0.1,-2.8)                   // trotoar
  for(let i=-9;i<=9;i++) box(g,0.16,0.55,6.0,'#9aa0aa',i*2.9,0.12,-2.8)
  // gedung warna berlapis background
  const cols=['#e8a0a0','#a0c8e8','#f2d38a','#a8d8a8','#e8b8d8']
  const brick=['#c96a5a','#6a9ac9','#d9a84e','#6ab87a','#c97ab8']
  for(let i=0;i<5;i++){
    const bx=-21+i*10.5, bh=17+((i*7)%9)
    box(g,9.4,bh,7,cols[i],bx,bh/2,-12)
    box(g,10,1.1,7.6,brick[i],bx,bh+0.55,-12)
    for(let r=0;r<Math.floor(bh/3.2);r++)for(let c=0;c<3;c++)
      box(g,1.7,1.5,0.22,(r+c+i)%3?'#bfe0f4':'#ffe9a8',bx-2.8+c*2.8,3.4+r*3.2,-8.4)
    for(let r=0;r<Math.floor(bh/2.2);r++) box(g,9.5,0.16,0.14,brick[i],bx,1.8+r*2.2,-8.42)
  }
  // warung berjejer TUTUP (shutter bergaris + awning + papan)
  const warungCols=['#2e7d4f','#e8392c','#31556e']
  for(let i=0;i<3;i++){
    const wx=-14.5+i*9.5
    box(g,8.4,6.6,5.4,'#ffe2a8',wx,3.3,-6.2)
    box(g,9.2,0.55,6.2,warungCols[i],wx,6.9,-6.2)
    const awn=box(g,8.8,0.3,3.2,warungCols[i],wx,6.1,-3.0); awn.rotation.x=0.32
    for(let s=0;s<5;s++){const stripe=box(g,1.65,0.34,3.2,s%2?'#ffffff':warungCols[i],wx-3.3+s*1.65,6.16,-3.0); stripe.rotation.x=0.32}
    box(g,6.6,4.6,0.3,'#9aa4ae',wx,2.7,-3.42)              // shutter tertutup
    for(let r=0;r<7;r++) box(g,6.6,0.22,0.14,'#7a8698',wx,0.8+r*0.62,-3.24)
    box(g,2.6,1.1,0.22,'#ffffff',wx,5.55,-3.3)             // papan kecil
    box(g,2.2,0.5,0.26,'#e8392c',wx,5.55,-3.26)
    for(let j=0;j<4;j++) box(g,0.75,0.95,0.2,['#c96a2e','#6aa84f','#e8a83c','#b03a2e'][j],wx-2.6+j*1.7,0.55,-2.2) // krat di depan
  }
  // kursi warung (sebagian miring tidur di beat 4 lewat prop terpisah di update? statis di sini)
  // kantor kanan terkunci
  box(g,9.5,13,6,'#dfe8f2',16.5,6.5,-8.6)
  box(g,10.1,1.0,6.6,'#31556e',16.5,13.5,-8.6)
  for(let r=0;r<3;r++)for(let c=0;c<3;c++) box(g,1.8,1.6,0.22,'#bfe0f4',13.8+c*2.7,8.6+r*2.4,-5.5)
  box(g,3.6,6.4,0.35,'#5a4632',16.5,3.2,-5.5)              // pintu kantor
  box(g,0.22,6.4,0.4,'#3a2a1a',16.5,3.2,-5.42)
  box(g,5.2,1.2,0.3,'#31556e',16.5,7.3,-5.45)
  // pos satpam kiri + bantal
  box(g,4.6,5.6,4.2,'#f2d38a',-19.5,2.8,-4.6)
  const posRoof=new T.Mesh(new T.ConeGeometry(3.9,2.4,4),mat('#b03a2e')); posRoof.position.set(-19.5,6.9,-4.6); posRoof.rotation.y=D(45); g.add(posRoof)
  box(g,3.4,2.2,0.25,'#bfe0f4',-19.5,3.9,-2.42)
  box(g,3.4,0.35,0.3,'#7a5230',-19.5,2.65,-2.4)
  const pillow=box(g,2.5,0.85,1.5,'#ef5da8',-19.5,3.15,-2.15); pillow.rotation.z=0.08
  box(g,2.5,0.3,1.5,'#ffffff',-19.5,3.62,-2.15)
  // jam menara tengah-belakang, jarum 06.29 diam
  box(g,5.8,26,5.8,'#e8c98a',0,13,-13.5)
  for(let r=0;r<8;r++) box(g,5.9,0.22,0.16,'#d3ba8c',0,3+r*2.9,-10.55)
  const roof=new T.Mesh(new T.ConeGeometry(4.8,5.8,4),mat('#b03a2e')); roof.position.set(0,29.2,-13.5); roof.rotation.y=D(45); g.add(roof)
  const face=new T.Mesh(new T.CylinderGeometry(2.7,2.7,0.4,28),mat('#ffffff')); face.rotation.x=Math.PI/2; face.position.set(0,22.3,-10.5); g.add(face)
  const ring=new T.Mesh(new T.TorusGeometry(2.75,0.24,10,32),mat('#c9a24a')); ring.position.set(0,22.3,-10.4); g.add(ring)
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2; box(g,0.24,0.55,0.15,'#22242c',Math.sin(a)*2.05,22.3+Math.cos(a)*2.05,-10.22)}
  const handH=box(g,0.34,1.6,0.18,'#22242c',0,22.3,-10.15); handH.geometry.translate(0,0.62,0); handH.rotation.z=-D(194.5) // ~06.29
  const handM=box(g,0.24,2.25,0.18,'#e8392c',0,22.3,-10.1); handM.geometry.translate(0,0.9,0); handM.rotation.z=-D(174) // 29 menit
  const hub=new T.Mesh(new T.SphereGeometry(0.34,12,10),mat('#22242c')); hub.position.set(0,22.3,-10.05); g.add(hub)
  box(g,0.5,9.5,0.5,'#7a5230',3.4,4.75,-8.6)               // tiang jam kecil yang dipukul
  const smallClock=new T.Mesh(new T.CylinderGeometry(1.5,1.5,0.35,24),mat('#ffffff')); smallClock.rotation.x=Math.PI/2; smallClock.position.set(3.4,10.6,-8.6); g.add(smallClock)
  const sRing=new T.Mesh(new T.TorusGeometry(1.55,0.18,10,28),mat('#b03a2e')); sRing.position.set(3.4,10.6,-8.5); g.add(sRing)
  const sHandH=box(g,0.24,1.0,0.15,'#22242c',3.4,10.6,-8.35); sHandH.geometry.translate(0,0.38,0); sHandH.rotation.z=-D(194.5)
  const sHandM=box(g,0.18,1.35,0.15,'#e8392c',3.4,10.6,-8.3); sHandM.geometry.translate(0,0.55,0); sHandM.rotation.z=-D(174)
  // lampu jalan (kanan pakai kacamata via prop)
  const bulbs=[]
  for(const lx of[-11,11]){
    box(g,0.36,11,0.36,'#3c4656',lx,5.5,-0.8)
    box(g,2.6,0.3,0.3,'#3c4656',lx+(lx<0?1.1:-1.1),10.9,-0.8)
    const bulb=new T.Mesh(new T.SphereGeometry(0.68,14,10),new T.MeshBasicMaterial({color:'#fff3cf'})); bulb.position.set(lx+(lx<0?2.3:-2.3),10.55,-0.8); g.add(bulb); bulbs.push(bulb)
    box(g,1.15,0.35,1.15,'#3c4656',lx+(lx<0?2.3:-2.3),11.25,-0.8)}
  for(const px of[-8.5,8.5,-23,23]){box(g,0.55,4.6,0.55,'#7a5230',px,2.3,-1.4);
    const leaf=new T.Mesh(new T.SphereGeometry(2.5,14,10),mat('#3e9e4f')); leaf.position.set(px,6.7,-1.4); g.add(leaf);
    const leaf2=new T.Mesh(new T.SphereGeometry(1.7,14,10),mat('#57c96a')); leaf2.position.set(px+1.25,7.9,-1.4); g.add(leaf2)}
  // bangku + pot bunga foreground trotoar
  box(g,5.5,0.35,1.9,'#a8763e',-12,2.0,1.8)
  for(const dx of[-2.3,2.3]) box(g,0.35,2.0,1.6,'#8a6a42',-12+dx,1.0,1.8)
  for(const px of[-5.5,5.5]){const pot=new T.Mesh(new T.CylinderGeometry(1.0,0.8,1.6,14),mat('#8a4a32')); pot.position.set(px,0.8,1.6); g.add(pot);
    const leaf=new T.Mesh(new T.SphereGeometry(1.45,14,10),mat('#3e9e4f')); leaf.position.set(px,2.7,1.6); g.add(leaf);
    for(let f=0;f<5;f++){const fl=new T.Mesh(new T.SphereGeometry(0.3,10,8),new T.MeshBasicMaterial({color:['#ef5da8','#f2c14e','#e8392c'][f%3]}));
      fl.position.set(px-0.9+f*0.45,3.6+((f*37)%40)/100,2.2); g.add(fl)}}
  const clouds=[]
  for(let i=0;i<5;i++){const cl=new T.Group();
    for(const [dx,dy,r] of [[0,0,2.0],[2.1,0.4,1.4],[-2.1,0.3,1.3]]){
      const s=new T.Mesh(new T.SphereGeometry(r,14,10),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.95}))
      s.position.set(dx,dy,0); s.scale.y=0.5; cl.add(s)}
    cl.position.set(-20+i*9.5,26.5+((i*37)%50)/10,-16); g.add(cl); clouds.push(cl)}
  g.userData={carried:true,bulbs,clouds,handH,handM,sHandH,sHandM,pillow}
  texturize(g); return g
}
function kursi(){
  const g=new T.Group()
  box(g,2.0,0.3,1.9,'#e8392c',0,1.85,0)
  box(g,2.0,2.1,0.3,'#c92e22',0,3.0,-0.8)
  for(const dx of[-0.8,0.8])for(const dz of[-0.75,0.75]) box(g,0.28,1.85,0.28,'#8d97a2',dx,0.92,dz)
  g.userData={carried:true}; texturize(g); return g
}
function tas(){
  const g=new T.Group()
  box(g,2.2,3.0,1.15,'#31556e',0,1.5,0); box(g,1.7,1.5,0.5,'#e8a83c',0,1.15,0.72)
  box(g,2.2,0.5,1.2,'#24425a',0,3.1,0); box(g,0.9,0.28,0.28,'#22242c',0,3.55,0)
  for(const dx of[-0.65,0.65]) box(g,0.34,2.2,0.2,'#f2c14e',dx,1.7,-0.62)
  g.userData={carried:true}; texturize(g); return g
}

export default {
  async create({THREE,scene,render}){
    setThree(THREE); await loadFonts()
    await loadModels(['rumah_kampung','house_suburban','pagar_kebun','mailbox','flower_planter'])
    const w=world({kind:'suburb',theme:'day',seed:2525,clearStage:{x:0,z:0,rx:38,rz:30}})
    scene.add(w.root); w.root.visible=false; scene.fog=w.fog
    const S={mood:w.mood,mouth:await loadMouth(),world:w}
    const L=life(w,{people:0,cars:0,seed:252,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
    const C=(o)=>{const c=Classic(o); scene.add(c.root); return c}
    const mamadLook={skin:'#c98d5f',pants:{kind:'jeans',color:'#2b3a55',shoes:'#f2f2f2',sole:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:0.95,seed:11}
    S.mamad=C({name:'mamad',top:{kind:'hoodie',color:'#f06423'},...mamadLook})
    S.sopir=C({name:'sopir',skin:'#b98b68',top:{kind:'tee',color:'#31556e'},pants:{kind:'jeans',color:'#22242c'},hair:{style:'none'},scale:0.95,seed:37})
    S.sopir.wear('cap','#e8392c')
    S.tini=C({name:'bu-tini',skin:'#d3ab88',top:{kind:'pedagang',color:'#3e9e4f'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'bob',color:'#2a1c14'},scale:0.92,seed:61})
    S.sinta=C({name:'sinta',skin:'#d3ab88',top:{kind:'tee',color:'#ef5da8'},pants:{kind:'skirt',color:'#7b2d8b',shoes:'#ffffff',sole:'#e8392c'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.95,seed:23})
    S.ibu=C({name:'ibu',skin:'#d3ab88',top:{kind:'pedagang',color:'#31556e'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'none'},scale:0.92,seed:91})
    S.ibu.wear('hijab','#7b8ba0')
    S.all=[S.mamad,S.sopir,S.tini,S.sinta,S.ibu,...L.people]
    S.kota=kotaSet(); scene.add(S.kota)
    S.angkot=angkot(); scene.add(S.angkot)
    S.kucing=kucingTopi(); scene.add(S.kucing)
    S.burung=burungKoper(); scene.add(S.burung)
    S.matahari=matahari(); scene.add(S.matahari)
    S.kacamata=kacamata(); scene.add(S.kacamata)
    S.gembok=gembok(); scene.add(S.gembok)
    S.kursi1=kursi(); scene.add(S.kursi1); S.kursi2=kursi(); scene.add(S.kursi2)
    S.tas=tas(); scene.add(S.tas)
    const key=new THREE.DirectionalLight(0xfff0d0,0.9); key.position.set(-14,24,14); scene.add(key)
    const fill=new THREE.DirectionalLight(0xffd9a0,0.45); fill.position.set(14,10,14); scene.add(fill)
    const rim=new THREE.DirectionalLight(0x8fb8e8,0.5); rim.position.set(0,18,-16); scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xcfe4ff,0x4a3a2a,0.65))
    for(const lx of[-9,9]){const pl=new THREE.PointLight(0xffe9b8,0.4,30,1.6); pl.position.set(lx,14,2); scene.add(pl)}
    const mkSign=(txt,bg,fg,w=10.5)=>{const s=sign(txt,w,2.1,bg,fg,165); s.userData.carried=true; scene.add(s); return s}
    S.signLibur=mkSign('KOTANYA IKUT LIBUR!','#f06423','#ffffff',12.5)
    S.signTutup=mkSign('TUTUP SEMUA','#e8392c','#ffffff')
    S.signZzz=mkSign('Z z z . . .','#31556e','#ffffff',7.5)
    S.signSantai=mkSign('SANTAI DULU','#0f766e','#ffffff')
    S.signCuma=mkSign('CUMA GUE KERJA?!','#f06423','#ffffff')
    S.sign0629=mkSign('06.29 TERUS','#31556e','#ffe9a8')
    S.signDiam=mkSign('TIDAK BERGERAK','#8a4ae8','#ffffff')
    S.signPanik=mkSign('CUMA GUE PANIK','#e8392c','#ffffff')
    S.signCuti=mkSign('SELURUH KOTA CUTI','#e8392c','#ffffff',14.5)
    S.signJaga=mkSign('YANG JAGA: MAMAD','#f06423','#ffffff',14.5)
    S.props=[S.kota,S.angkot,S.kucing,S.burung,S.matahari,S.kacamata,S.gembok,S.kursi1,S.kursi2,S.tas,
      S.signLibur,S.signTutup,S.signZzz,S.signSantai,S.signCuma,S.sign0629,S.signDiam,S.signPanik,S.signCuti,S.signJaga]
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
    const shrug=(c,ry)=>{const a=sway(ry,5);c.pose({armL:[62+a,42],armR:[62-a,42],head:[4,ry,sway(1,4)],torso:[2,0,sway(2,2)]});breathe(c,ry)}
    const gest=(c,ry)=>{const a=sway(ry,6);c.pose({armL:[48+a,26],armR:[48-a,26],head:[-4+sway(1,3),ry,sway(2,3)],torso:[2,sway(3,3),0]});breathe(c,ry)}
    const tidur=(c,ry)=>{c.pose({armL:[18,14],armR:[18,14],head:[22,ry,14+Math.sin(t*1.4)*3],torso:[10,0,4]});breathe(c,ry)}
    const acts=[['libur','orangnya'],['Kotanya','kosong'],['keluar','sepi'],['Warung','dikunci'],['antre','tidur'],['Angkot','mendengkur'],['ketuk','menjauh'],['Lampu','kacamata'],['padam','santai'],['Matahari','berselimut'],['Awan','terang'],['satu-satunya','kerja'],['Tas','terkunci'],['Satpam','bantal'],['Jam','berhenti'],['tunggu','bergerak'],['pukul','berdentang'],['Burung','koper'],['Kucing','topi'],['santai','panik'],['pengumuman','langit'],['Seluruh','cuti'],['jaga','Mamad']]
    const n=d.cut(acts[k][0],acts[k][1])
    d.actionAt(acts[k][0],'a1x',()=>{}); d.actionAt(acts[k][1],'a2x',()=>{})
    // animasi set deterministik
    S.kota.userData.clouds.forEach((cl,i)=>{cl.position.x=-20+i*9.5+Math.sin(t*0.25+i*1.7)*1.3})
    const tremble=k===16?Math.sin(t*28)*0.012*bp:0
    S.kota.userData.handM.rotation.z=-D(174)+tremble; S.kota.userData.handH.rotation.z=-D(194.5)+tremble*0.5
    S.kota.userData.sHandM.rotation.z=-D(174)+tremble*1.6
    S.kota.userData.bulbs.forEach((b,i)=>{b.material.color.set(k===8?'#5a6472':'#fff3cf')})
    S.kucing.userData.tail.rotation.z=0.7+Math.sin(t*4.2)*0.22
    S.burung.userData.wingL.rotation.x=Math.sin(t*10)*0.55; S.burung.userData.wingR.rotation.x=-Math.sin(t*10)*0.55
    const wide=(side=1)=>cam([side*(4.6-bp*1.2),7.8-bp*0.5,24.5-bp*1.9],[side*bp*0.5,5.8,-1.5],62)
    const mid=(side=1)=>cam([side*(6.8-bp*1.4),6.4-bp*0.4,18.5-bp*1.6],[0.2,5.2,-0.6],58)
    // elemen kota yang selalu ada: matahari berselimut + kacamata lampu kanan
    const sunUp=k===10?bp:0
    put(S.kota,0,0,0)
    put(S.matahari,14.5,23.5+sunUp*1.5,-14.5,0,0.92)
    S.matahari.userData.blanket.position.set(sunUp*3.2,-2.0+sunUp*1.6,1.2) // awan ditarik lagi beat 10
    S.matahari.userData.glow.material.opacity=0.2+sunUp*0.22
    put(S.kacamata,8.7,10.55,0.35,0,0.95) // di lampu kanan (x=11-2.3)

    if(k===0){put(S.signLibur,0,16.8,-6.5)
      put(S.angkot,9.5,0,7.6,-8,0.95)
      show(S.mamad,-3.4,0,4.8,16,F(n,['oh','shock','oh'])); gest(S.mamad,14)
      mid(-1)
    }else if(k===1){put(S.signLibur,0,16.8,-6.5)
      show(S.mamad,-3.4,0,4.8,14,F(n,['oh','shock','worried'])); shrug(S.mamad,12)
      cam([-7+bp*8,7.6,23-bp*1.5],[bp*5-1,5.8,-2],62) // pan jalan kosong
    }else if(k===2){
      show(S.mamad,-8.5+bp*5.5,0,4.6,72,F(n,['neutral','oh','shock'])); S.mamad.walk(t*6.8,30); breathe(S.mamad,1)
      cam([-6+bp*3,6.6,20-bp*1.5],[-4+bp*3,5.2,0],58)
    }else if(k===3){put(S.signTutup,-5,11.5,-5.5)
      put(S.gembok,-5,2.7,-2.9,0,1.15)
      show(S.mamad,-0.6,0,4.6,-18,F(n,['oh','shock','worried'])); pointL(S.mamad,-24)
      cam([-2+bp*2,6.8,20.5-bp*2],[-3.5,5.0,-3],60)
    }else if(k===4){
      // antrean pergi, kursi miring tidur
      const away=bp*7
      show(S.tini,-9.5-away,0,1.6,-95,F(n,['neutral','oh','neutral'])); S.tini.walk(t*6.4,30); breathe(S.tini,1)
      show(S.sinta,-6.2-away,0,1.9,-95,F(n,['smile','oh','neutral'])); S.sinta.walk(t*6.4+2,30); breathe(S.sinta,2)
      put(S.kursi1,-2.6,0,0.6,12,1); S.kursi1.rotation.z=n>=1?bp*0.5:0
      put(S.kursi2,0.4,0,0.9,-14,1); S.kursi2.rotation.x=n>=1?-bp*0.42:0
      show(S.mamad,4.4,0,4.8,-16,F(n,['oh','shock','oh'])); pointL(S.mamad,-22)
      mid(1)
    }else if(k===5){put(S.signZzz,7.5,10.8,2.5)
      put(S.angkot,7.5,0,6.8,-6,1.0)
      show(S.sopir,1.2,0,3.4,18,F(n,['neutral','oh','neutral'])); tidur(S.sopir,10)
      put(S.kursi1,1.2,0,2.5,10,0.95)
      show(S.mamad,-4.4,0,4.8,18,F(n,['oh','shock','oh'])); point(S.mamad,26)
      mid(-1)
    }else if(k===6){put(S.signZzz,8+bp*4,10.8,2.5)
      put(S.angkot,6.5+bp*5.5,0,6.8,-6-bp*10,1.0)
      S.angkot.userData.wheels.forEach(w=>w.rotation.z-=bp*0.35)
      show(S.sopir,0.2+bp*5.5,0,3.4,18,F(n,['neutral','oh','neutral'])); tidur(S.sopir,10)
      show(S.mamad,-1.8,0,4.6,20,F(n,['determined','shock','oh']))
      const knock=Math.sin(t*9)*8; S.mamad.pose({armL:[14,8],armR:[92+knock,-4],head:[-6,22,0],torso:[4,4,0]}); breathe(S.mamad,1)
      cam([-3+bp*3.5,6.6,20-bp*1.5],[1+bp*3,5.2,1],58)
    }else if(k===7){
      show(S.mamad,3.2,0,4.8,20,F(n,['oh','shock','oh'])); point(S.mamad,30)
      cam([2+bp*2,6.4+bp*2.2,19.5-bp*2],[5.5,8.5+bp*1.5,-1],58) // tilt up lampu berkacamata
    }else if(k===8){put(S.signSantai,5.5,15.5,-4.5)
      show(S.mamad,3.2,0,4.8,16,F(n,['oh','worried','oh'])); shrug(S.mamad,18)
      cam([4-bp*1.5,7.6,20-bp*1.5],[4.5,7.8,-1],58)
    }else if(k===9){
      show(S.mamad,-3.6,0,4.8,22,F(n,['oh','shock','oh'])); point(S.mamad,34)
      cam([-4+bp*3,6.8+bp*3.2,21-bp*2],[3,11+bp*4,-5],60) // tilt up matahari selimut
    }else if(k===10){
      show(S.mamad,-3.6,0,4.8,20,F(n,['oh','smile','oh'])); gest(S.mamad,22)
      cam([-3+bp*2.5,8.5+bp*2.5,21-bp*2],[4,12.5+bp*3,-5],60)
    }else if(k===11){put(S.signCuma,0,16.8,-6.5)
      put(S.tas,-3.4,2.6,3.55,14,1.0) // tas di punggung (belakang badan, menghadap kamera miring)
      show(S.mamad,-3.4,0,4.8,14,F(n,['determined','oh','worried'])); gest(S.mamad,12)
      if(n>=1)d.closeUp(S.mamad,{side:14,tight:1.05}); else mid(-1)
    }else if(k===12){
      put(S.gembok,16.5,3.4,-4.7,0,1.5)
      put(S.tas,8.6,2.6,3.55,-14,1.0)
      show(S.mamad,8.6,0,4.8,-20,F(n,['oh','shock','worried'])); point(S.mamad,-26)
      cam([7+bp*2.5,6.8,20.5-bp*2],[10.5,5.4,-3],60)
    }else if(k===13){
      show(S.mamad,-13.5,0,4.6,-18,F(n,['oh','shock','oh'])); pointL(S.mamad,-26)
      cam([-10.5-bp*2,6.8,20-bp*2],[-14.5,5.2,-2],58) // pos + bantal
    }else if(k===14){put(S.sign0629,0,16.2,-7.5)
      show(S.mamad,-4.2,0,4.8,16,F(n,['oh','shock','worried'])); point(S.mamad,26)
      cam([-4+bp*2,7.0+bp*3.4,21.5-bp*2],[0,10.5+bp*5,-6],60) // tilt up jam menara
    }else if(k===15){put(S.signDiam,0,15.8,-7)
      show(S.mamad,-3.6,0,4.8,12,F(n,['worried','oh','worried']))
      const tap=Math.sin(t*7)*5; S.mamad.pose({armL:[58+tap*0.3,34],armR:[58-tap*0.3,34],head:[8,10,sway(1,3)],torso:[3,0,0]}); breathe(S.mamad,1)
      mid(-1)
    }else if(k===16){put(S.signDiam,3.4,14.6,-6)
      show(S.mamad,-0.4,0,3.4,24,F(n,['determined','shock','worried']))
      const hit=Math.max(0,Math.sin(t*6))*22; S.mamad.pose({armL:[14,8],armR:[78+hit,-2],head:[-8,26,0],torso:[5,5,0]}); breathe(S.mamad,1)
      cam([-2+bp*2,6.6,19.5-bp*2],[1.6,6.8,-4],58) // tiang jam kecil
    }else if(k===17){
      put(S.burung,-13+bp*26,13.5+Math.sin(t*3)*0.5,0.5,0,1.05)
      show(S.mamad,-3.8,0,4.8,-10+bp*36,F(n,['oh','shock','oh'])); point(S.mamad,-6+bp*34)
      cam([-4+bp*5,7.2+bp*1.6,21-bp*1.5],[bp*6-2,8.5,0],60)
    }else if(k===18){
      put(S.kucing,-11+bp*17,0,5.6,0,1.25); S.kucing.position.y=Math.abs(Math.sin(t*7))*0.1
      show(S.mamad,-4.6,0,3.6,10+bp*22,F(n,['oh','shock','smile'])); gest(S.mamad,14+bp*16)
      cam([-5+bp*4,6.2,19-bp*1.5],[-2+bp*4,4.6,2],58)
    }else if(k===19){put(S.signPanik,0,16.8,-6.5)
      put(S.angkot,9.5,0,7.6,-8,0.95)
      show(S.sopir,3.4,0,3.2,16,F(n,['neutral','oh','neutral'])); tidur(S.sopir,10)
      put(S.kucing,6.8,0,4.6,0,1.1)
      show(S.mamad,-4.2,0,4.8,14,F(n,['worried','shock','scared'])); up(S.mamad,14)
      wide(-1)
    }else if(k===20){
      const s=0.35+bp*0.65
      put(S.signCuti,0,17.5,-7,0,s)
      show(S.mamad,-3.6,0,4.8,12,F(n,['oh','shock','scared'])); up(S.mamad,12)
      cam([-3+bp*2,7.0+bp*2.4,21.5-bp*2],[0,10+bp*3.5,-4],60)
    }else if(k===21){
      put(S.signCuti,0,17.5,-7,0,1.05)
      show(S.mamad,-3.8,0,4.8,14,F(n,['shock','oh','scared'])); point(S.mamad,24)
      cam([-2+bp*1.5,8.2+bp*1.6,21-bp*2.5],[0,11+bp*2.5,-4],60)
    }else{
      put(S.signCuti,0,19.6,-7.5,0,0.9)
      put(S.signJaga,0,15.6,-6.5,0,1.1)
      show(S.mamad,-2.6,0,5.0,10,F(n,['scared','shock','determined'])); sad(S.mamad,8)
      if(n>=1){d.allowEmpty(); cam([1.5-bp*0.8,7.6,20-bp*3],[0.4,10.2,-4],56)} // push punchline pengumuman
      else mid(-1)
    }
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(((t+i*1.31)%3.7)<0.12)})
    S.mood('day',[0,0,-2])
    S.tone='warm'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'warm',amount:0.32}); captions(env)},
}
