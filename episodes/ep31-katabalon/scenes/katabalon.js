// Episode 31 "Kata Gue Jadi Balon" Bagian 1 — setiap kata keluar jadi balon bertuliskan
// kata itu: jujur besar terang, bohong kecil keriput, maaf hangat, tolong besar,
// MURAH raksasa, dan balon rahasia kerupuk terbang ke Sinta. Deadpan, lofi cerah,
// Visual QC + referensi visual zaylento.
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
  box(g,4.6,1.1,1.3,'#e8392c',0,1.7,0); box(g,2.2,0.7,1.2,'#22242c',-0.7,2.5,0)
  box(g,1.5,1.6,1.25,'#31556e',1.9,2.5,0)
  const lamp=new T.Mesh(new T.SphereGeometry(0.5,14,10),new T.MeshBasicMaterial({color:'#ffe9a8'})); lamp.position.set(2.75,2.8,0); g.add(lamp)
  const wheels=[]
  for(const dx of[-1.9,1.9]){
    const w=new T.Mesh(new T.CylinderGeometry(0.95,0.95,0.45,18),mat('#1c1e26')); w.rotation.x=Math.PI/2; w.position.set(dx,0.95,0); g.add(w); wheels.push(w)
    const hub=new T.Mesh(new T.CylinderGeometry(0.4,0.4,0.5,12),mat('#cfd6dd')); hub.rotation.x=Math.PI/2; hub.position.set(dx,0.95,0); g.add(hub); wheels.push(hub)}
  g.userData={carried:true,wheels}; texturize(g); return g
}
// Balon kata: badan balon + papan kata di depan + simpul + tali bergelombang.
function balonKata(txt,col,r=2.2,opts={}){
  const g=new T.Group()
  const body=new T.Mesh(new T.SphereGeometry(r,22,16),opts.glow?new T.MeshBasicMaterial({color:col}):mat(col))
  body.scale.set(1,opts.wrinkled?0.72:1.16,0.92); g.add(body)
  if(opts.wrinkled){for(let i=0;i<7;i++){const a=i*2.3
    const bump=new T.Mesh(new T.SphereGeometry(r*0.34,10,8),mat(col))
    bump.position.set(Math.cos(a)*r*0.78,Math.sin(a*1.7)*r*0.42,Math.sin(a)*r*0.55); g.add(bump)}}
  if(opts.glow){const halo=new T.Mesh(new T.SphereGeometry(r*1.35,18,12),new T.MeshBasicMaterial({color:'#ffe98a',transparent:true,opacity:0.32}))
    halo.scale.y=1.16; g.add(halo); g.userData.halo=halo}
  const shine=new T.Mesh(new T.SphereGeometry(r*0.3,12,10),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.75}))
  shine.position.set(-r*0.42,r*0.5,r*0.78); shine.scale.set(0.7,1.25,0.35); shine.rotation.z=0.5; g.add(shine)
  const knot=new T.Mesh(new T.ConeGeometry(r*0.22,r*0.42,10),mat(col))
  knot.position.y=-r*(opts.wrinkled?0.85:1.32); knot.rotation.x=Math.PI; g.add(knot)
  let px=0,py=-r*(opts.wrinkled?1.0:1.5)
  for(let i=0;i<4;i++){const nx=Math.sin(i*1.9)*r*0.22,ny=py-r*0.55
    const seg=box(g,0.09,r*0.6,0.09,'#5a4632',(px+nx)/2,(py+ny)/2,0); seg.rotation.z=Math.atan2(nx-px,r*0.55); px=nx; py=ny}
  const w=Math.max(r*1.7,txt.length*r*0.34)
  const plate=sign(txt,w,r*0.62,'#ffffff',opts.fg||'#22242c',190); plate.position.set(0,0,r*0.94); plate.userData.carried=true; g.add(plate)
  g.userData.carried=true; texturize(g); return g
}
function warung(){
  const g=new T.Group()
  for(const dx of[-4.4,4.4])for(const dz of[-2.4,2.4]) box(g,0.36,8.0,0.36,'#7a5230',dx,4.0,dz)
  for(let s=0;s<7;s++){const aw=box(g,1.45,0.3,6.0,s%2?'#ffffff':'#2e7d4f',-4.35+s*1.45,8.15,0); aw.rotation.x=0.22}
  box(g,9.4,0.5,4.8,'#a8763e',0,2.6,0.4)
  box(g,9.4,2.3,0.4,'#8a6a42',0,1.3,2.65)
  box(g,9.0,0.35,1.6,'#c98d5f',0,5.6,-1.9)
  const jarCols=['#e8392c','#f2c14e','#57c96a','#ef5da8','#3d8bfd','#f06423']
  for(let i=0;i<6;i++){const jar=new T.Mesh(new T.CylinderGeometry(0.62,0.62,1.35,14),new T.MeshBasicMaterial({color:jarCols[i],transparent:true,opacity:0.85}))
    jar.position.set(-3.6+i*1.45,6.45,-1.9); g.add(jar)
    const lid=new T.Mesh(new T.CylinderGeometry(0.68,0.68,0.28,14),mat('#e8392c')); lid.position.set(-3.6+i*1.45,7.25,-1.9); g.add(lid)}
  for(let i=0;i<4;i++){const cup=new T.Mesh(new T.CylinderGeometry(0.5,0.42,1.0,14),mat('#ffffff'))
    cup.position.set(-3.2+i*1.7,3.35,1.3); g.add(cup)
    const tea=new T.Mesh(new T.CylinderGeometry(0.46,0.46,0.16,14),mat('#b85c1e')); tea.position.set(-3.2+i*1.7,3.9,1.3); g.add(tea)}
  // kaleng kerupuk gantung + kerupuk
  const tin=new T.Mesh(new T.CylinderGeometry(1.25,1.25,2.3,18),new T.MeshBasicMaterial({color:'#dff2ff',transparent:true,opacity:0.4}))
  tin.position.set(3.7,4.6,1.6); g.add(tin)
  const tinLid=new T.Mesh(new T.CylinderGeometry(1.35,1.35,0.35,18),mat('#e8392c')); tinLid.position.set(3.7,5.9,1.6); g.add(tinLid)
  for(let i=0;i<5;i++){const k=new T.Mesh(new T.TorusGeometry(0.5,0.2,8,16),mat('#f2e3c2'))
    k.position.set(3.7+Math.cos(i*2.4)*0.5,3.9+(i%3)*0.6,1.6+Math.sin(i*2.4)*0.4); k.rotation.set(i,i*1.3,0); g.add(k)}
  for(const dx of[-3,0,3]){const stool=new T.Mesh(new T.CylinderGeometry(0.95,0.95,0.35,16),mat('#31556e')); stool.position.set(dx,1.5,4.1); g.add(stool)
    box(g,0.3,1.4,0.3,'#5a4632',dx,0.7,4.1)}
  g.userData={carried:true}; texturize(g); return g
}
function lapak(){
  const g=new T.Group()
  box(g,8.6,0.5,4.4,'#a8763e',0,2.5,0); box(g,8.6,2.2,0.35,'#8a6a42',0,1.25,2.1)
  const cols=['#e8392c','#f06423','#57c96a','#f2c14e','#7b2d8b']
  for(let p=0;p<4;p++){const px=-3.1+p*2.05
    const basket=new T.Mesh(new T.CylinderGeometry(1.05,0.8,0.85,14),mat('#c98d5f')); basket.position.set(px,3.15,0.3); g.add(basket)
    for(let v=0;v<7;v++){const a=v*2.4
      const veg=new T.Mesh(new T.SphereGeometry(0.44,10,8),mat(cols[(p+v)%5]))
      veg.position.set(px+Math.cos(a)*0.5,3.8+(v%2)*0.32,0.3+Math.sin(a)*0.4); g.add(veg)}
    const board=box(g,1.3,0.95,0.14,'#ffffff',px,4.7,1.15); board.rotation.x=-0.18
    box(g,0.9,0.3,0.16,'#e8392c',px,4.78,1.26)}
  for(const dx of[-3.8,3.8]){const sack=new T.Mesh(new T.SphereGeometry(1.25,12,10),mat('#e8d8b0')); sack.scale.y=0.85; sack.position.set(dx,1.0,2.9); g.add(sack)}
  box(g,0.28,9.0,0.28,'#5a4632',0,4.5,-0.6)
  const um=new T.Mesh(new T.ConeGeometry(5.2,2.1,10),mat('#f2c14e')); um.position.set(0,9.7,-0.6); g.add(um)
  const um2=new T.Mesh(new T.ConeGeometry(5.25,0.75,10),mat('#e8392c')); um2.position.set(0,9.2,-0.6); g.add(um2)
  g.userData={carried:true}; texturize(g); return g
}
function kasur(){
  const g=new T.Group()
  box(g,8.4,0.9,4.2,'#7a5230',0,0.9,0); box(g,8.0,1.1,3.9,'#a8d8f0',0,1.85,0)
  box(g,5.2,0.55,3.95,'#3d8bfd',1.2,2.55,0)
  for(let i=0;i<4;i++) box(g,1.15,0.6,3.95,'#ffffff',-0.9+i*1.4,2.56,0)
  box(g,2.2,0.85,2.8,'#ffffff',-2.8,2.7,0)
  box(g,0.5,4.6,4.2,'#8a6a42',-4.35,2.3,0)
  for(const dx of[-3.8,3.8])for(const dz of[-1.8,1.8]) box(g,0.4,0.9,0.4,'#5a4632',dx,0.45,dz)
  const z1=box(g,1.2,0.38,0.2,'#31556e',-3.4,5.2,0.8); z1.rotation.z=0.3
  const z2=box(g,1.6,0.48,0.2,'#31556e',-2.2,6.2,0.8); z2.rotation.z=0.3
  g.userData={carried:true}; texturize(g); return g
}
function kalengKerupuk(){
  const g=new T.Group()
  const tin=new T.Mesh(new T.CylinderGeometry(2.3,2.3,5.6,22),new T.MeshBasicMaterial({color:'#dff2ff',transparent:true,opacity:0.38}))
  tin.position.y=2.8; g.add(tin)
  const lid=new T.Mesh(new T.CylinderGeometry(2.5,2.5,0.6,22),mat('#e8392c')); lid.position.set(2.9,0.35,1.2); lid.rotation.z=0.25; g.add(lid)
  box(g,3.4,1.5,0.2,'#ffffff',0,3.4,2.32); box(g,2.6,0.55,0.22,'#e8392c',0,3.4,2.46)
  const last=new T.Mesh(new T.TorusGeometry(0.85,0.34,8,18),mat('#f2e3c2')); last.position.set(-0.6,0.75,0.4); last.rotation.x=1.2; g.add(last)
  for(let i=0;i<6;i++){const crumb=new T.Mesh(new T.SphereGeometry(0.24,8,6),mat('#f2e3c2'))
    crumb.position.set(-2.6+i*0.9,0.25,2.9+(i%2)*0.5); g.add(crumb)}
  g.userData={carried:true}; texturize(g); return g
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

// ---------- SET: jalan kota cerah padat berlapis + warung ----------
function kotaSet(){
  const g=new T.Group()
  box(g,56,0.3,16,'#c9b8a0',0,-0.15,-2)
  for(let i=-9;i<=9;i++) box(g,0.18,0.34,15,'#b3a28a',i*2.9,-0.1,-2)
  box(g,56,0.34,9,'#4a4f5a',0,-0.12,10.5)
  for(let i=-5;i<=5;i++) box(g,2.8,0.4,0.55,'#ffffff',i*4.6,0.02,8.2)
  for(let i=-5;i<=5;i++) box(g,2.4,0.38,0.4,'#f2c14e',i*5.2,0.0,12.6)
  const cols=['#e8a0a0','#a0c8e8','#f2d38a','#a8d8a8','#e8b8d8']
  const brick=['#c96a5a','#6a9ac9','#d9a84e','#6ab87a','#c97ab8']
  const awnCols=[['#e8392c','#ffffff'],['#2e7d4f','#ffffff'],['#f2c14e','#e8392c'],['#3d8bfd','#ffffff'],['#ef5da8','#ffffff']]
  for(let i=0;i<5;i++){
    const bx=-21+i*10.5, bh=16+((i*7)%8)
    box(g,9,bh,7,cols[i],bx,bh/2,-14.5)
    box(g,9.6,1.1,7.6,brick[i],bx,bh+0.55,-14.5)
    for(let r=0;r<Math.floor(bh/3.2);r++)for(let c=0;c<3;c++)
      box(g,1.7,1.5,0.22,(r+c+i)%3?'#bfe0f4':'#ffe9a8',bx-2.7+c*2.7,6.8+r*3.2,-10.9)
    for(let r=0;r<Math.floor(bh/2.2);r++) box(g,9.1,0.16,0.14,brick[i],bx,2.4+r*2.2,-10.92)
    // etalase toko + awning garis di lantai dasar
    box(g,7.6,3.6,0.3,'#bfe0f4',bx,2.4,-10.85)
    box(g,7.6,0.4,0.34,brick[i],bx,4.35,-10.85)
    for(let s=0;s<6;s++){const aw=box(g,1.32,0.26,2.6,awnCols[i][s%2],bx-3.3+s*1.32,4.9,-9.7); aw.rotation.x=0.3}
    box(g,2.0,3.4,0.34,'#5a4632',bx+2.6,1.9,-10.82)}
  for(const px of[-23,-13.5,13.5,23]){box(g,0.55,4.4,0.55,'#7a5230',px,2.2,-4.6)
    const leaf=new T.Mesh(new T.SphereGeometry(2.5,14,10),mat('#3e9e4f')); leaf.position.set(px,6.5,-4.6); g.add(leaf)
    const leaf2=new T.Mesh(new T.SphereGeometry(1.65,14,10),mat('#57c96a')); leaf2.position.set(px+1.2,7.6,-4.6); g.add(leaf2)
    const pot=new T.Mesh(new T.CylinderGeometry(1.05,0.8,1.1,14),mat('#b03a2e')); pot.position.set(px,0.55,-4.6); g.add(pot)}
  const bulbs=[]
  for(const lx of[-8.8,7]){
    box(g,0.32,10.5,0.32,'#3c4656',lx,5.25,0.6); box(g,2.4,0.28,0.28,'#3c4656',lx+(lx<0?1:-1),10.4,0.6)
    const bulb=new T.Mesh(new T.SphereGeometry(0.55,14,10),new T.MeshBasicMaterial({color:'#fff3cf'})); bulb.position.set(lx+(lx<0?2.1:-2.1),10.1,0.6); g.add(bulb); bulbs.push(bulb)}
  const sun=new T.Mesh(new T.SphereGeometry(2.7,20,14),new T.MeshBasicMaterial({color:'#ffd94a'})); sun.position.set(-18,28,-17); g.add(sun)
  const sunGlow=new T.Mesh(new T.SphereGeometry(5.2,18,12),new T.MeshBasicMaterial({color:'#ffe98a',transparent:true,opacity:0.25})); sunGlow.position.copy(sun.position); g.add(sunGlow)
  const clouds=[]
  for(let i=0;i<6;i++){const cl=new T.Group()
    for(const [dx,dy,r] of [[0,0,2.1],[2.2,0.4,1.45],[-2.2,0.3,1.35]]){
      const s=new T.Mesh(new T.SphereGeometry(r,14,10),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.95}))
      s.position.set(dx,dy,0); s.scale.y=0.5; cl.add(s)}
    cl.position.set(-21+i*8.4,26+((i*37)%50)/10,-16); g.add(cl); clouds.push(cl)}
  const flags=[]
  for(let i=0;i<14;i++){const f=box(g,1.15,1.5,0.1,['#e8392c','#f2c14e','#57d977','#3d8bfd','#ef5da8'][i%5],-20+i*3.05,13.4-Math.sin(i/13*Math.PI)*1.1,-5.6)
    f.rotation.z=0.12; flags.push(f)}
  g.userData={carried:true,bulbs,clouds,sun,flags}
  texturize(g); return g
}

export default {
  async create({THREE,scene,render}){
    setThree(THREE); await loadFonts()
    await loadModels(['rumah_kampung','house_suburban','pagar_kebun','mailbox','flower_planter'])
    const w=world({kind:'suburb',theme:'day',seed:3131,clearStage:{x:0,z:0,rx:38,rz:30}})
    scene.add(w.root); w.root.visible=false; scene.fog=w.fog
    const S={mood:w.mood,mouth:await loadMouth(),world:w}
    const L=life(w,{people:0,cars:0,seed:313,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
    const C=(o)=>{const c=Classic(o); scene.add(c.root); return c}
    S.mamad=C({name:'mamad',skin:'#c98d5f',top:{kind:'hoodie',color:'#f06423'},pants:{kind:'jeans',color:'#2b3a55',shoes:'#f2f2f2',sole:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:0.95,seed:11})
    S.tini=C({name:'bu-tini',skin:'#d3ab88',top:{kind:'pedagang',color:'#3e9e4f'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'bob',color:'#2a1c14'},scale:0.92,seed:61})
    S.sinta=C({name:'sinta',skin:'#d3ab88',top:{kind:'tee',color:'#ef5da8'},pants:{kind:'skirt',color:'#7b2d8b',shoes:'#ffffff',sole:'#e8392c'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.95,seed:23})
    S.ibu=C({name:'ibu',skin:'#d3ab88',top:{kind:'pedagang',color:'#31556e'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'none'},scale:0.92,seed:91})
    S.ibu.wear('hijab','#7b8ba0')
    S.satpam=C({name:'satpam',skin:'#b98b68',top:{kind:'batik',color:'#31556e'},pants:{kind:'sarung',color:'#22242c'},hair:{style:'none'},body:'elder',scale:0.98,seed:43})
    S.satpam.wear('peci'); S.satpam.wear('glasses')
    S.budi=C({name:'budi',skin:'#c98d5f',top:{kind:'tee',color:'#3d8bfd'},pants:{kind:'jeans',color:'#3a3f4a',shoes:'#ffffff'},hair:{style:'messy',color:'#1d1a1c'},scale:0.94,seed:37})
    S.all=[S.mamad,S.tini,S.sinta,S.ibu,S.satpam,S.budi,...L.people]
    S.kota=kotaSet(); scene.add(S.kota)
    S.warung=warung(); scene.add(S.warung)
    S.lapak=lapak(); scene.add(S.lapak)
    S.kasur=kasur(); scene.add(S.kasur)
    S.kaleng=kalengKerupuk(); scene.add(S.kaleng)
    S.angkot=angkot(); scene.add(S.angkot)
    S.motor=motor(); scene.add(S.motor)
    S.kucing=kucing(); scene.add(S.kucing)
    S.bPagi=balonKata('PAGI','#ffd94a',2.1,{fg:'#b85c1e'}); scene.add(S.bPagi)
    S.bTeh=balonKata('TEH','#57d977',1.9,{fg:'#1e6b34'}); scene.add(S.bTeh)
    S.bHaha=balonKata('HAHA','#ef5da8',2.5,{fg:'#a4133c'}); scene.add(S.bHaha)
    S.bJujur=balonKata('JUJUR','#3d8bfd',2.7,{glow:true,fg:'#144a8a'}); scene.add(S.bJujur)
    S.bBohong=balonKata('bohong','#9aa3ad',1.25,{wrinkled:true,fg:'#5a626c'}); scene.add(S.bBohong)
    S.bMaaf=balonKata('MAAF','#f2b04e',2.2,{glow:true,fg:'#8a5a12'}); scene.add(S.bMaaf)
    S.bTolong=balonKata('TOLONG','#9b5de5',3.0,{fg:'#4a1e8a'}); scene.add(S.bTolong)
    S.bMurah=balonKata('MURAH!','#e8392c',3.6,{fg:'#b03a2e'}); scene.add(S.bMurah)
    S.bMeong=balonKata('MEONG','#f2a03c',1.3,{fg:'#8a5a12'}); scene.add(S.bMeong)
    S.bKopi=balonKata('KOPI','#8a5a3a',1.5); scene.add(S.bKopi)
    S.bNasi=balonKata('NASI','#57c9c0',1.5,{fg:'#14665e'}); scene.add(S.bNasi)
    S.bHalo=balonKata('HALO','#f06423',1.6,{fg:'#a83c12'}); scene.add(S.bHalo)
    S.bPermisi=balonKata('PERMISI','#7ab8e8',1.7,{fg:'#245a8a'}); scene.add(S.bPermisi)
    S.bRahasia=balonKata('KERUPUK BU TINI','#ffe98a',2.6,{glow:true,fg:'#b85c1e'}); scene.add(S.bRahasia)
    const key=new THREE.DirectionalLight(0xfff0d0,0.9); key.position.set(-14,24,14); scene.add(key)
    const fill=new THREE.DirectionalLight(0xffd9a0,0.45); fill.position.set(14,10,14); scene.add(fill)
    const rim=new THREE.DirectionalLight(0x8fb8e8,0.5); rim.position.set(0,18,-16); scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xcfe4ff,0x6a7a5a,0.65))
    const mkSign=(txt,bg,fg,w=9.6)=>{const s=sign(txt,w,2.0,bg,fg,165); s.userData.carried=true; scene.add(s); return s}
    S.signJudul=mkSign('KATA JADI BALON!','#e8392c','#ffffff',11)
    S.signWarung=mkSign('WARUNG BU TINI','#2e7d4f','#ffffff',10.5)
    S.signJujur=mkSign('JUJUR = BESAR TERANG','#3d8bfd','#ffffff',12.5)
    S.signBohong=mkSign('BOHONG = KECIL KERIPUT','#5a626c','#ffffff',13)
    S.signHati=mkSign('SEMUA HATI-HATI BICARA','#31556e','#ffe9a8',13)
    S.signRahasia=mkSign('RAHASIA KECIL GUE...','#14161c','#ffe9a8',12)
    S.props=[S.kota,S.warung,S.lapak,S.kasur,S.kaleng,S.angkot,S.motor,S.kucing,
      S.bPagi,S.bTeh,S.bHaha,S.bJujur,S.bBohong,S.bMaaf,S.bTolong,S.bMurah,S.bMeong,S.bKopi,S.bNasi,S.bHalo,S.bPermisi,S.bRahasia,
      S.signJudul,S.signWarung,S.signJujur,S.signBohong,S.signHati,S.signRahasia]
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
    const bob=(ph,amp=0.35)=>Math.sin(t*1.7+ph)*amp
    const balon=(p,x,y,z,ph,s=1)=>{put(p,x,y+bob(ph),z,Math.sin(t*0.9+ph)*6,s);p.rotation.z=Math.sin(t*1.3+ph)*0.07}
    const sway=(ph,amp=1)=>Math.sin(t*2.1+ph)*amp
    const breathe=(c,ph=0)=>{c.root.position.y+=0.035+Math.sin(t*1.9+ph)*0.035}
    const up=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[118+a,22],armR:[118-a,22],head:[-14+sway(1,2),ry,sway(2,2)],torso:[-3,sway(3,2),0]});breathe(c,ry)}
    const point=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[14+a,8],armR:[96+sway(1,5),-4],head:[-7+sway(2,2),ry,0],torso:[3,sway(3,3),0]});breathe(c,ry)}
    const pointL=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[96+sway(1,5),-4],armR:[14+a,8],head:[-7+sway(2,2),ry,0],torso:[3,sway(3,3),0]});breathe(c,ry)}
    const warn=(c,ry)=>{const a=Math.sin(t*3.4)*7;c.pose({armL:[16,9],armR:[104+a,-2],head:[2,ry,Math.sin(t*3.4)*3],torso:[4,0,0]});breathe(c,ry)}
    const shrug=(c,ry)=>{const a=sway(ry,5);c.pose({armL:[62+a,42],armR:[62-a,42],head:[4,ry,sway(1,4)],torso:[2,0,sway(2,2)]});breathe(c,ry)}
    const gest=(c,ry)=>{const a=sway(ry,6);c.pose({armL:[48+a,26],armR:[48-a,26],head:[-4+sway(1,3),ry,sway(2,3)],torso:[2,sway(3,3),0]});breathe(c,ry)}
    const cover=(c,ry)=>{const a=sway(ry,3);c.pose({armL:[72+a,14],armR:[72-a,14],head:[6,ry,sway(1,2)],torso:[5,0,0]});breathe(c,ry)}
    const acts=[['kota','balon'],['bangun','pagi'],['Balon','terbang'],['kejar','warung'],['warung','teh'],['teh','melayang'],['Pesanan','balon'],['Sinta','tertawa'],['Tawanya','terang'],['jujur','lurus'],['bohong','jatuh'],['maaf','keemasan'],['tolong','payung'],['murah','raksasa'],['Kucing','mengeong'],['orang','kata'],['diam','menutup'],['pulang','bicara'],['kembali','membawa'],['membisikkan','rahasia'],['Kemarin','kerupuk'],['terang','Sinta'],['berhenti','membacanya']]
    const n=d.cut(acts[k][0],acts[k][1])
    d.actionAt(acts[k][0],'a1x',()=>{}); d.actionAt(acts[k][1],'a2x',()=>{})
    put(S.kota,0,0,0)
    const K=S.kota.userData
    K.clouds.forEach((cl,i)=>{cl.position.x=-21+i*8.4+Math.sin(t*0.25+i*1.7)*1.3})
    K.flags.forEach((f,i)=>{f.rotation.z=0.12+Math.sin(t*3+i*0.9)*0.14})
    S.kucing.userData.tail.rotation.z=0.7+Math.sin(t*4.2)*0.22
    const wide=(side=1)=>cam([side*(4.2-bp*1.0),7.4-bp*0.5,19.8-bp*1.4],[side*bp*0.5,5.6,-1.5],62)
    const mid=(side=1)=>cam([side*(5.8-bp*1.2),6.2-bp*0.4,15.2-bp*1.2],[0.2,5.2,-0.6],58)

    if(k===0){put(S.signJudul,0,16.2,-6)
      balon(S.bPagi,-6.4,10.6,1.5,0); balon(S.bHalo,6.6,11.2,1.2,2); balon(S.bKopi,1.8,12.6,0.2,4,0.9)
      show(S.mamad,-2.8,0,4.6,14,F(n,['determined','oh','determined'])); gest(S.mamad,10)
      show(S.tini,-5.9,0,1.8,18,F(n,['smile','oh','smile'])); gest(S.tini,12)
      show(S.ibu,6.2,0,2.4,-16,F(n,['neutral','oh','smile'])); gest(S.ibu,-10)
      put(S.kucing,3.4,0,5.6,0,0.9)
      wide(-1)
    }else if(k===1){
      put(S.kasur,-6.6,0,2.6,6,0.95)
      show(S.mamad,-0.6,0,4.6,12,F(n,['oh','smile','happy'])); up(S.mamad,8)
      balon(S.bPagi,2.6,7.6+bp*2.4,3.2,1,0.8)
      show(S.sinta,6.4,0,2.2,-16,F(n,['smile','oh','smile'])); gest(S.sinta,-10)
      wide(1)
    }else if(k===2){
      balon(S.bPagi,4.6,10.8+bp*1.6,2.6,0,1.1)
      show(S.mamad,-3.2,0,4.6,16,F(n,['oh','shock','oh'])); point(S.mamad,26)
      show(S.budi,-6.6,0,1.9,18,F(n,['smile','oh','happy'])); gest(S.budi,12)
      wide(-1)
    }else if(k===3){
      put(S.warung,7.6,0,-1.6,-6,0.92)
      balon(S.bPagi,3.4+bp*3.4,10.4,2.8,2,0.95)
      show(S.mamad,-6.4+bp*4.6,0,4.6,80,F(n,['determined','oh','determined'])); S.mamad.walk(t*7.2,34); breathe(S.mamad,1)
      show(S.tini,4.9,0,1.8,-18,F(n,['smile','oh','smile'])); gest(S.tini,-12)
      wide(1)
    }else if(k===4){put(S.signWarung,1.5,16.2,-6)
      put(S.warung,5.9,0,-1.4,-6,1.0)
      show(S.tini,3.2,0,1.9,-16,F(n,['smile','happy','smile'])); gest(S.tini,-10)
      show(S.mamad,-2.8,0,4.6,16,F(n,['neutral','oh','smile'])); point(S.mamad,24)
      put(S.kucing,-6.8,0,5.2,0,0.9)
      wide(-1)
    }else if(k===5){
      put(S.warung,6.4,0,-1.6,-6,0.95)
      balon(S.bTeh,0.4,9.6+bp*1.8,3.4,3,1.05)
      show(S.mamad,-3.0,0,4.6,16,F(n,['oh','smile','happy'])); up(S.mamad,14)
      show(S.tini,3.4,0,1.9,-16,F(n,['smile','oh','happy'])); gest(S.tini,-10)
      wide(1)
    }else if(k===6){
      put(S.warung,6.8,0,-1.8,-6,0.9)
      balon(S.bTeh,-5.8,10.8,2.2,0); balon(S.bKopi,-1.6,12.4,1.4,2); balon(S.bNasi,2.6,11.0,2.4,4)
      balon(S.bHalo,6.4,12.8,1.0,1,0.95); balon(S.bPermisi,-8.6,12.6,0.6,3,0.9); balon(S.bPagi,0.6,14.2,-0.6,5,0.85)
      show(S.mamad,-3.2,0,4.6,14,F(n,['oh','shock','oh'])); up(S.mamad,12)
      show(S.tini,3.6,0,2.0,-16,F(n,['smile','oh','happy'])); gest(S.tini,-10)
      show(S.ibu,-7.2,0,2.2,18,F(n,['oh','smile','happy'])); gest(S.ibu,12)
      wide(-1)
    }else if(k===7){
      balon(S.bPagi,-3.0,9.9,4.4,1,0.85)
      show(S.sinta,2.8,0,3.4,-18,F(n,['smile','laugh','happy'])); gest(S.sinta,-12)
      show(S.mamad,-3.0,0,4.6,14,F(n,['oh','shock','oh'])); shrug(S.mamad,10)
      show(S.tini,-7.0,0,2.0,18,F(n,['smile','oh','happy'])); gest(S.tini,12)
      mid(1)
    }else if(k===8){
      balon(S.bHaha,4.4,11.0+bp*1.2,2.6,2,1.05)
      show(S.sinta,-0.4,0,3.6,-14,F(n,['laugh','happy','laugh'])); gest(S.sinta,-8)
      show(S.mamad,-4.4,0,4.6,16,F(n,['oh','smile','happy'])); point(S.mamad,24)
      wide(-1)
    }else if(k===9){put(S.signJujur,0,16.4,-6)
      balon(S.bJujur,4.8,11.2+bp*1.4,2.4,0,1.05)
      show(S.budi,-6.2,0,1.9,18,F(n,['smile','happy','smile'])); point(S.budi,26)
      show(S.mamad,-3.0,0,4.6,16,F(n,['oh','smile','happy'])); up(S.mamad,14)
      wide(1)
    }else if(k===10){put(S.signBohong,0,16.4,-6)
      balon(S.bBohong,5.2,2.2-bp*0.7,4.2,3,1.1)
      show(S.budi,-6.2,0,1.9,18,F(n,['oh','shock','sad'])); shrug(S.budi,12)
      show(S.mamad,-2.8,0,4.6,16,F(n,['oh','shock','oh'])); point(S.mamad,22)
      wide(-1)
    }else if(k===11){
      balon(S.bMaaf,4.6,10.6+bp*1.0,2.6,1,1.05)
      show(S.satpam,-5.6,0,2.2,16,F(n,['sad','oh','smile'])); gest(S.satpam,12)
      show(S.ibu,-2.2,0,4.4,12,F(n,['oh','smile','happy'])); gest(S.ibu,8)
      show(S.mamad,7.4,0,2.4,-18,F(n,['oh','smile','oh'])); gest(S.mamad,-12)
      wide(1)
    }else if(k===12){
      put(S.lapak,7.4,0,-2.2,-6,0.9)
      balon(S.bTolong,3.4,12.2+bp*0.8,2.2,4,1.0)
      show(S.ibu,-4.6,0,3.4,16,F(n,['oh','determined','smile'])); point(S.ibu,24)
      show(S.mamad,-1.2,0,4.6,12,F(n,['oh','shock','oh'])); up(S.mamad,10)
      wide(-1)
    }else if(k===13){
      put(S.lapak,6.2,0,-1.2,-4,0.95)
      balon(S.bMurah,5.4,9.8,3.4,0,1.05)
      show(S.budi,-5.4,0,2.4,18,F(n,['happy','laugh','happy'])); up(S.budi,16)
      show(S.mamad,-1.8,0,4.6,14,F(n,['oh','shock','oh'])); gest(S.mamad,12)
      wide(1)
    }else if(k===14){
      balon(S.bMeong,4.2,5.6+bp*1.6,4.6,2,1.0)
      put(S.kucing,1.6,0,5.6,-24,1.05)
      show(S.mamad,-3.2,0,4.6,16,F(n,['oh','shock','smile'])); point(S.mamad,24)
      show(S.sinta,-6.8,0,2.2,18,F(n,['oh','smile','happy'])); gest(S.sinta,12)
      mid(-1)
    }else if(k===15){put(S.signHati,0,16.4,-6)
      balon(S.bPermisi,-6.6,11.6,1.4,3,0.85); balon(S.bHalo,6.8,12.0,1.2,5,0.85)
      show(S.mamad,-3.4,0,4.6,14,F(n,['oh','determined','oh'])); gest(S.mamad,10)
      show(S.sinta,0.6,0,3.2,-12,F(n,['oh','determined','oh'])); gest(S.sinta,-8)
      show(S.ibu,-7.2,0,2.2,18,F(n,['oh','smile','oh'])); gest(S.ibu,12)
      show(S.budi,4.8,0,2.2,-16,F(n,['oh','smile','oh'])); gest(S.budi,-10)
      wide(1)
    }else if(k===16){
      show(S.sinta,2.6,0,3.6,-16,F(n,['oh','shock','oh'])); cover(S.sinta,-12)
      show(S.ibu,-5.8,0,2.4,18,F(n,['oh','shock','oh'])); cover(S.ibu,14)
      show(S.mamad,-1.6,0,4.6,12,F(n,['oh','determined','oh'])); cover(S.mamad,10)
      balon(S.bTeh,7.0,11.4,1.6,1,0.8)
      mid(-1)
    }else if(k===17){
      put(S.angkot,-11+bp*6,0,9.6,0,0.9); S.angkot.userData.wheels.forEach(w=>w.rotation.z-=0.2)
      show(S.mamad,3.4-bp*5.2,0,4.6,-80,F(n,['determined','oh','determined'])); S.mamad.walk(t*6.8,32); breathe(S.mamad,2)
      balon(S.bHalo,7.2,11.8,1.4,4,0.85); balon(S.bKopi,-7.4,12.4,1.0,0,0.85)
      show(S.tini,-7.0,0,2.0,18,F(n,['smile','oh','smile'])); gest(S.tini,12)
      wide(1)
    }else if(k===18){
      balon(S.bPagi,7.6-bp*4.6,11.6-bp*1.2,2.6,1,0.95)
      balon(S.bRahasia,4.4-bp*2.6,9.2-bp*0.6,3.4,3,0.55)
      show(S.mamad,-3.0,0,4.6,16,F(n,['oh','shock','oh'])); point(S.mamad,26)
      show(S.sinta,-7.0,0,2.2,18,F(n,['oh','smile','oh'])); gest(S.sinta,12)
      wide(-1)
    }else if(k===19){put(S.signRahasia,0,16.4,-6)
      balon(S.bRahasia,0.8,8.6+bp*1.4,3.8,2,0.7)
      show(S.mamad,-3.2,0,4.6,16,F(n,['oh','scared','oh'])); cover(S.mamad,14)
      show(S.sinta,6.8,0,2.4,-18,F(n,['oh','smile','oh'])); gest(S.sinta,-12)
      mid(1)
    }else if(k===20){
      put(S.kaleng,5.8,0,3.6,-6,1.0)
      balon(S.bRahasia,0.6,10.4+bp*1.0,3.2,0,0.9)
      show(S.mamad,-3.4,0,4.6,16,F(n,['scared','oh','scared'])); shrug(S.mamad,12)
      show(S.tini,-7.0,0,2.0,18,F(n,['oh','shock','determined'])); warn(S.tini,14)
      wide(-1)
    }else if(k===21){
      balon(S.bRahasia,-0.6+bp*4.4,10.6-bp*1.4,3.4,1,1.0)
      show(S.mamad,-5.2,0,4.6,18,F(n,['oh','shock','scared'])); point(S.mamad,28)
      show(S.sinta,6.6,0,3.2,-18,F(n,['oh','smile','oh'])); gest(S.sinta,-12)
      wide(1)
    }else{
      balon(S.bRahasia,3.1,8.4,3.8,0,1.0)
      show(S.sinta,6.6,0,3.4,-20,F(n,['oh','shock','oh'])); pointL(S.sinta,-24)
      show(S.mamad,-3.4,0,4.6,16,F(n,['oh','shock','smirk'])); shrug(S.mamad,14)
      show(S.tini,-7.2,0,2.0,18,F(n,['oh','shock','smile'])); gest(S.tini,12)
      if(n>=1)d.closeUp(S.mamad,{side:-14,tight:1.05}); else wide(-1)
    }
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(((t+i*1.31)%3.7)<0.12)})
    S.mood('day',[0,0,-2])
    S.tone='warm'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'warm',amount:0.35}); captions(env)},
}
