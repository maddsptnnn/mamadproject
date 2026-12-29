// Episode 43 Tahun Baru di Kotaku Datang Kepagian! Bagian 1 — kota merayakan tahun baru di pagi 31 Desember.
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

// ---------- KEMBANG API ----------
function kembangApi(col='#ef5da8'){
  const g=new T.Group(); const sparks=[]
  const cols=[col,'#ffd94a','#57d977','#3d8bfd','#ffffff']
  for(let i=0;i<28;i++){
    const a=i/28*Math.PI*2, r=3.2+((i*37)%30)/10
    const s=new T.Mesh(new T.SphereGeometry(0.34,10,8),new T.MeshBasicMaterial({color:cols[i%5]}))
    s.userData={a,r,ph:i*0.35}; g.add(s); sparks.push(s)
    const trail=box(g,0.16,0.16,0.16,cols[i%5],0,0,0); trail.userData={a,r:r*0.62,ph:i*0.35,trail:true}; sparks.push(trail)}
  const core=new T.Mesh(new T.SphereGeometry(0.85,14,10),new T.MeshBasicMaterial({color:'#fff3cf',transparent:true,opacity:0.95})); g.add(core)
  const glow=new T.Mesh(new T.SphereGeometry(5.6,18,12),new T.MeshBasicMaterial({color:col,transparent:true,opacity:0.13})); g.add(glow)
  g.userData={carried:true,sparks,core}; return g
}
// ---------- CONFETTI ----------
function confetti(){
  const g=new T.Group(); const bits=[]
  const cols=['#e8392c','#f2c14e','#57d977','#3d8bfd','#ef5da8','#ffffff']
  for(let i=0;i<70;i++){
    const b=box(g,0.55,0.14,0.34,cols[i%6],0,0,0)
    b.userData={x:-19+((i*53)%380)/10,z:-2+((i*31)%110)/10,ph:((i*41)%200)/10,sp:2.2+((i*17)%20)/10,rot:i*0.7}
    bits.push(b)}
  g.userData={carried:true,bits}; return g
}
// ---------- KALENDER BESAR ----------
function kalender(){
  const g=new T.Group()
  box(g,10.5,12.5,0.7,'#ffffff',0,6.25,0)
  box(g,10.5,3.0,0.85,'#e8392c',0,11.0,0)
  for(let r=0;r<4;r++)for(let c=0;c<7;c++)
    box(g,1.05,1.05,0.2,(r*7+c)%5?'#bfe0f4':'#ffe9a8',-3.9+c*1.3,7.6-r*1.55,0.45)
  for(const dx of[-3.6,3.6]){const ring=new T.Mesh(new T.TorusGeometry(0.55,0.16,8,16),mat('#c9a24a',0.4)); ring.position.set(dx,12.9,0); g.add(ring)}
  box(g,11.4,0.6,1.6,'#7a5230',0,0.3,0)
  g.userData={carried:true}; texturize(g); return g
}
// ---------- HP BESAR ----------
function hpBesar(){
  const g=new T.Group()
  box(g,7.6,14.5,0.9,'#22242c',0,7.25,0)
  box(g,6.7,12.6,0.35,'#bfe8ff',0,7.4,0.55)
  box(g,6.7,2.2,0.4,'#31556e',0,12.6,0.6)
  for(let i=0;i<4;i++) box(g,1.15,1.15,0.25,['#e8392c','#57d977','#f2c14e','#ef5da8'][i],-2.3+i*1.55,3.4,0.75)
  const camDot=new T.Mesh(new T.SphereGeometry(0.3,10,8),mat('#14161c')); camDot.position.set(0,13.9,0.55); g.add(camDot)
  g.userData={carried:true}; texturize(g); return g
}
// ---------- TEROMPET ----------
function terompet(col='#f2c14e'){
  const g=new T.Group()
  const tube=new T.Mesh(new T.CylinderGeometry(0.34,0.5,5.2,12),mat(col,0.4)); tube.rotation.z=Math.PI/2; g.add(tube)
  const bell=new T.Mesh(new T.ConeGeometry(1.65,2.4,16,1,true),new T.MeshStandardMaterial({color:'#e8392c',side:T.DoubleSide,roughness:0.45}))
  bell.rotation.z=-Math.PI/2; bell.position.x=3.7; g.add(bell)
  const ring=new T.Mesh(new T.TorusGeometry(0.55,0.16,8,16),mat('#e8392c',0.4)); ring.rotation.y=Math.PI/2; ring.position.x=-1.6; g.add(ring)
  g.userData={carried:true}; texturize(g); return g
}
// ---------- SPANDUK ----------
function spanduk(){
  const g=new T.Group()
  box(g,16,3.4,0.35,'#e8392c',0,0,0)
  for(let i=0;i<8;i++) box(g,1.7,0.5,0.4,i%2?'#ffffff':'#f2c14e',-7+i*2,1.95,0)
  for(let i=0;i<8;i++) box(g,1.7,0.5,0.4,i%2?'#f2c14e':'#ffffff',-7+i*2,-1.95,0)
  const s=sign('TAHUN BARU!',14.5,2.6,'#e8392c','#ffe9a8',170); s.position.z=0.35; g.add(s)
  g.userData={carried:true}; texturize(g); return g
}
// ---------- NASI / MENU ----------
function nasiBungkus(){
  const g=new T.Group()
  const bowl=new T.Mesh(new T.CylinderGeometry(3.0,1.9,1.9,20),mat('#3d8bfd',0.45)); bowl.position.y=1.0; g.add(bowl)
  const rice=new T.Mesh(new T.SphereGeometry(2.55,16,12),mat('#ffffff',0.6)); rice.scale.y=0.55; rice.position.y=2.0; g.add(rice)
  for(let i=0;i<7;i++){const egg=new T.Mesh(new T.SphereGeometry(0.55,10,8),mat(i%2?'#f2c14e':'#e8392c',0.5))
    egg.position.set(Math.sin(i*2.2)*1.5,2.85,Math.cos(i*1.8)*1.5); g.add(egg)}
  box(g,7.6,0.5,5.6,'#a8763e',0,0.25,0)
  g.userData={carried:true}; texturize(g); return g
}
export default {
  async create({THREE,scene,render}){
    setThree(THREE); await loadFonts()
    await loadModels(['rumah_kampung','house_suburban','pagar_kebun','mailbox','flower_planter'])
    const w=world({kind:'suburb',theme:'day',seed:4343,clearStage:{x:0,z:0,rx:38,rz:30}})
    scene.add(w.root); w.root.visible=false; scene.fog=w.fog
    const S={mood:w.mood,mouth:await loadMouth(),world:w}
    const L=life(w,{people:0,cars:0,seed:434,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
    const C=(o)=>{const c=Classic(o); scene.add(c.root); return c}
    S.mamad=C({name:'mamad',skin:'#c98d5f',top:{kind:'hoodie',color:'#f06423'},pants:{kind:'jeans',color:'#2b3a55',shoes:'#f2f2f2',sole:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:0.95,seed:11})
    S.tini=C({name:'bu-tini',skin:'#d3ab88',top:{kind:'pedagang',color:'#3e9e4f'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'bob',color:'#2a1c14'},scale:0.92,seed:61})
    S.sinta=C({name:'sinta',skin:'#d3ab88',top:{kind:'tee',color:'#ef5da8'},pants:{kind:'skirt',color:'#7b2d8b',shoes:'#ffffff',sole:'#e8392c'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.88,seed:23})
    S.ibu=C({name:'ibu',skin:'#d3ab88',top:{kind:'pedagang',color:'#31556e'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'none'},scale:0.92,seed:91})
    S.ibu.wear('hijab','#7b8ba0')
    S.budi=C({name:'budi',skin:'#c98d5f',top:{kind:'tee',color:'#3d8bfd'},pants:{kind:'jeans',color:'#3a3f4a',shoes:'#ffffff'},hair:{style:'messy',color:'#1d1a1c'},scale:0.88,seed:37})
    S.satpam=C({name:'pak-satpam',skin:'#b98b68',top:{kind:'ojek',color:'#1f3a5f'},pants:{kind:'jeans',color:'#22242c',shoes:'#14161c',sole:'#ffffff'},hair:{style:'none'},scale:1.0,seed:47})
    S.satpam.wear('cap','#1f3a5f')
    S.penjaga=C({name:'penjaga-menara',skin:'#d3ab88',body:'elder',top:{kind:'pedagang',color:'#4a3a5e'},pants:{kind:'jeans',color:'#2e2a3a',shoes:'#14161c',sole:'#ffffff'},hair:{style:'short',color:'#e8e8e8'},scale:0.94,seed:99})
    S.penjaga.wear('beard','#f2f2f2')
    S.all=[S.mamad,S.tini,S.sinta,S.ibu,S.budi,S.satpam,S.penjaga,...L.people]
    S.kota=kotaSet(); scene.add(S.kota)
    S.api1=kembangApi('#ef5da8'); scene.add(S.api1)
    S.api2=kembangApi('#3d8bfd'); scene.add(S.api2)
    S.api3=kembangApi('#57d977'); scene.add(S.api3)
    S.confetti=confetti(); scene.add(S.confetti)
    S.kalender=kalender(); scene.add(S.kalender)
    S.hp=hpBesar(); scene.add(S.hp)
    S.terompet1=terompet('#f2c14e'); scene.add(S.terompet1)
    S.terompet2=terompet('#ef5da8'); scene.add(S.terompet2)
    S.spanduk=spanduk(); scene.add(S.spanduk)
    S.nasi=nasiBungkus(); scene.add(S.nasi)
    S.toples=toplesKerupuk(); scene.add(S.toples)
    S.angkot=angkot(); scene.add(S.angkot)
    S.kucing=kucing(); scene.add(S.kucing)
    const key=new THREE.DirectionalLight(0xfff0d0,0.95); key.position.set(-14,24,14); scene.add(key)
    const fill=new THREE.DirectionalLight(0xffd9a0,0.5); fill.position.set(14,10,14); scene.add(fill)
    const rim=new THREE.DirectionalLight(0x8fb8e8,0.5); rim.position.set(0,18,-16); scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xcfe4ff,0x6a7a5a,0.65))
    const mkSign=(txt,bg,fg,w=10.5)=>{const s=sign(txt,w,2.0,bg,fg,165); s.userData.carried=true; scene.add(s); return s}
    S.signKepagian=mkSign('TAHUN BARU KEPAGIAN!','#e8392c','#ffe9a8',13)
    S.sign31=mkSign('31 DESEMBER','#31556e','#ffffff',10.5)
    S.signKembang=mkSign('KEMBANG API PAGI!','#7b2d8b','#ffe9a8',12)
    S.signConfetti=mkSign('CONFETTI DI JALAN!','#ef5da8','#ffffff',12)
    S.signSelamat=mkSign('SELAMAT TAHUN BARU!','#e8392c','#ffffff',13)
    S.sign1Jan=mkSign('1 JANUARI?!','#e8392c','#ffe9a8',10.5)
    S.signBelumGanti=mkSign('BELUM DIGANTI!','#31556e','#ffe9a8',11)
    S.signTengahMalam=mkSign('LEWAT TENGAH MALAM?!','#1f3a5f','#ffe9a8',13)
    S.signMatahari=mkSign('MATAHARI TERANG!','#f2a81c','#ffffff',11.5)
    S.signHpBerubah=mkSign('TANGGAL BERUBAH!','#31556e','#bfe8ff',11.5)
    S.signKedip=mkSign('KEDIP = GANTI TAHUN','#7b2d8b','#ffffff',12.5)
    S.signSetahun=mkSign('MAJU SETAHUN!','#e8392c','#ffe9a8',11)
    S.signMelotot=mkSign('MELOTOT... BERHENTI','#2e7d4f','#ffffff',12)
    S.signSisa=mkSign('SISA TAHUN DEPAN','#2e7d4f','#ffe9a8',11.5)
    S.signMenuBesok=mkSign('MENU BESOK','#2e7d4f','#ffffff',10)
    S.signSpanduk=mkSign('SPANDUK RAKSASA!','#e8392c','#ffffff',11.5)
    S.signKlakson=mkSign('KLAKSON TAHUN BARU!','#f2a81c','#ffffff',12.5)
    S.signTerompet=mkSign('TEROMPET PAGI!','#ef5da8','#ffffff',11)
    S.signHitung=mkSign('HITUNG MUNDUR: 10','#1f3a5f','#ffe9a8',12)
    S.signNol=mkSign('NOL!!!','#e8392c','#ffe9a8',8.5)
    S.signPagiCerah=mkSign('CUMA PAGI CERAH','#f2a81c','#ffffff',11.5)
    S.signDentangLagi=mkSign('BERDENTANG LAGI!','#1f3a5f','#ffe9a8',11.5)
    S.signJarumMundur=mkSign('JARUM MUNDUR!','#b03a2e','#ffe9a8',11)
    S.signHp2026=mkSign('2026','#31556e','#ffffff',6)
    S.signHp2027=mkSign('2027','#7b2d8b','#ffe9a8',6)
    S.signHp2028=mkSign('2028','#e8392c','#ffffff',6)
    S.props=[S.kota,S.api1,S.api2,S.api3,S.confetti,S.kalender,S.hp,S.terompet1,S.terompet2,S.spanduk,
      S.nasi,S.toples,S.angkot,S.kucing,
      S.signKepagian,S.sign31,S.signKembang,S.signConfetti,S.signSelamat,S.sign1Jan,S.signBelumGanti,
      S.signTengahMalam,S.signMatahari,S.signHpBerubah,S.signKedip,S.signSetahun,S.signMelotot,S.signSisa,
      S.signMenuBesok,S.signSpanduk,S.signKlakson,S.signTerompet,S.signHitung,S.signNol,S.signPagiCerah,
      S.signDentangLagi,S.signJarumMundur,S.signHp2026,S.signHp2027,S.signHp2028]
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
    const acts=[['tahun','kepagian'],['Pagi','Desember'],['kembang','meledak'],['Confetti','menutupi'],['bersorak','tertawa'],['Kalender','Januari'],['kemarin','menggantinya'],['berdentang','malam'],['matahari','terang'],['cek','berubah'],['berkedip','berganti'],['kedip','setahun'],['melotot','berhenti'],['warung','depan'],['Nasi','besok'],['Angkot','spanduk'],['klakson','malam'],['meniup','terompet'],['menghitung','sepuluh'],['berteriak','nol'],['malam','cerah'],['berdentang','lagi'],['berputar','dalam']]
    const n=d.cut(acts[k][0],acts[k][1])
    d.actionAt(acts[k][0],'a1x',()=>{}); d.actionAt(acts[k][1],'a2x',()=>{})
    const K=S.kota.userData
    K.clouds.forEach((cl,i)=>{cl.position.x=-21+i*8.4+Math.sin(t*0.25+i*1.7)*1.3})
    K.tLights.green.material.color.set('#57d977')
    K.warungGlow.material.opacity=0.14+Math.sin(t*4)*0.04
    // jam menara: tengah malam, beat terakhir berputar mundur
    if(k===22){K.handH.rotation.z=t*1.4; K.handM.rotation.z=t*2.6}
    else if(k===7||k===21){K.handH.rotation.z=Math.sin(t*7)*0.06; K.handM.rotation.z=Math.sin(t*7+1)*0.08}
    else{K.handH.rotation.z=0; K.handM.rotation.z=0}
    K.bell.rotation.z=(k===7||k===21||k===22)?Math.sin(t*7)*0.28:Math.sin(t*1.6)*0.05
    K.bell.position.x=(k===7||k===21||k===22)?Math.sin(t*7)*0.35:0
    S.kucing.userData.tail.rotation.z=0.7+Math.sin(t*4.2)*0.22
    for(const api of [S.api1,S.api2,S.api3]){
      const pulse=0.82+0.3*Math.abs(Math.sin(t*2.2+api.position.x))
      api.userData.sparks.forEach(s=>{const u=s.userData
        s.position.set(Math.cos(u.a)*u.r*pulse,Math.sin(u.a)*u.r*pulse*0.92,Math.sin(u.ph)*0.6)})
      api.userData.core.scale.setScalar(0.8+0.45*Math.abs(Math.sin(t*3.1)))}
    S.confetti.userData.bits.forEach(b=>{const u=b.userData
      const yy=((u.ph-t*u.sp)%20+20)%20
      b.position.set(u.x+Math.sin(t*2+u.rot)*0.8,yy,u.z)
      b.rotation.set(t*2.4+u.rot,t*1.7+u.rot,u.rot)})
    S.angkot.userData.wheels.forEach(w=>{w.rotation.z=-t*3.2})
    const wide=(side=1)=>cam([side*(4.2-bp*1.0),7.4-bp*0.5,21.5-bp*1.6],[side*bp*0.5,5.6,-1.5],62)
    const mid=(side=1)=>cam([side*(5.8-bp*1.2),6.2-bp*0.4,16.5-bp*1.4],[0.2,5.2,-0.6],58)
    const sky=(side=1)=>cam([side*(3.5-bp*0.8),7.2,24-bp*1.6],[0,10.5,-2],66)

    if(k===0){put(S.kota,0,0,0); put(S.signKepagian,0,16.2,-4); put(S.api1,-7.5,20.5,-6,0,1.15); put(S.api2,8,22,-7,0,0.95); put(S.confetti,0,0,3)
      show(S.mamad,-2.6,0,6.0,12,F(n,['oh','shock','oh'])); shrug(S.mamad,10)
      show(S.sinta,3.8,0,4.2,-14,F(n,['happy','laugh','happy'])); clap(S.sinta,-12)
      show(S.budi,7.6,0,3.2,-16,F(n,['happy','smile','happy'])); up(S.budi,-14)
      sky(-1)
    }else if(k===1){put(S.kota,0,0,0); put(S.sign31,-1,15.6,-5); put(S.kalender,5.2,0,0.5,-8,0.92)
      show(S.mamad,-4.8,0,5.8,14,F(n,['oh','sad','oh'])); gest(S.mamad,12)
      show(S.ibu,-0.2,0,3.8,-12,F(n,['oh','smile','oh'])); gest(S.ibu,-10)
      wide(1)
    }else if(k===2){put(S.kota,0,0,0); put(S.signKembang,0,15.4,-4); put(S.api1,-6.5,21,-6,0,1.35); put(S.api2,6.8,23,-7,0,1.1); put(S.api3,0.5,25.5,-8,0,0.85)
      show(S.mamad,-4.4,0,5.8,16,F(n,['oh','shock','scared'])); point(S.mamad,22)
      show(S.sinta,2.8,0,4.4,-14,F(n,['oh','shock','happy'])); lookUp(S.sinta,-12)
      put(S.kucing,7.4,0,3.6,-12,0.95)
      sky(1)
    }else if(k===3){put(S.kota,0,0,0); put(S.signConfetti,0,15.6,-4); put(S.confetti,0,0,4)
      show(S.mamad,-3.2,0,6.0,12,F(n,['oh','shock','oh'])); shrug(S.mamad,10)
      show(S.budi,3.4,0,4.6,-14,F(n,['happy','laugh','happy'])); clap(S.budi,-12)
      put(S.kucing,-8.2,0,3.8,10,0.95)
      wide(-1)
    }else if(k===4){put(S.kota,0,0,0); put(S.signSelamat,0,15.8,-4); put(S.confetti,0,0,2); put(S.api3,8.2,21,-7,0,0.9)
      show(S.sinta,-6.2,0,4.6,16,F(n,['happy','laugh','happy'])); clap(S.sinta,14)
      show(S.budi,-1.6,0,5.4,10,F(n,['laugh','happy','laugh'])); up(S.budi,8)
      show(S.ibu,3.2,0,4.4,-12,F(n,['happy','laugh','happy'])); clap(S.ibu,-10)
      show(S.mamad,7.2,0,5.6,-16,F(n,['oh','shock','oh'])); shrug(S.mamad,-14)
      wide(1)
    }else if(k===5){put(S.kota,0,0,0); put(S.sign1Jan,-2.5,15.6,-5); put(S.kalender,4.6,0,0.8,-8,1.0)
      show(S.mamad,-5.0,0,5.8,16,F(n,['oh','shock','scared'])); point(S.mamad,22)
      show(S.tini,-0.4,0,3.8,-12,F(n,['oh','smile','oh'])); gest(S.tini,-10)
      wide(-1)
    }else if(k===6){put(S.kota,0,0,0); put(S.signBelumGanti,-2.5,15.6,-5); put(S.kalender,4.8,0,0.8,-8,0.95)
      show(S.mamad,-4.8,0,5.8,14,F(n,['oh','sad','oh'])); shrug(S.mamad,12)
      show(S.ibu,0.2,0,4.0,-12,F(n,['oh','sad','oh'])); shy(S.ibu,-10)
      wide(1)
    }else if(k===7){put(S.kota,0,0,0); put(S.signTengahMalam,0,15.2,-4)
      show(S.mamad,-4.6,0,5.8,14,F(n,['oh','shock','scared'])); lookUp(S.mamad,12)
      show(S.satpam,3.6,0,4.2,-14,F(n,['oh','shock','oh'])); point(S.satpam,-20)
      sky(-1)
    }else if(k===8){put(S.kota,0,0,0); put(S.signMatahari,-2,15.6,-5)
      show(S.mamad,-4.6,0,5.8,18,F(n,['oh','shock','oh'])); point(S.mamad,26)
      show(S.sinta,1.6,0,4.4,-12,F(n,['happy','smile','happy'])); up(S.sinta,-10)
      show(S.budi,6.4,0,3.6,-16,F(n,['happy','laugh','happy'])); clap(S.budi,-14)
      sky(1)
    }else if(k===9){put(S.kota,0,0,0); put(S.signHpBerubah,-2.5,15.8,-5); put(S.hp,4.4,0,1.2,-8,0.92)
      if(n>=1) put(S.signHp2027,4.4,9.6,2.2); else put(S.signHp2026,4.4,9.6,2.2)
      show(S.mamad,-5.2,0,5.8,16,F(n,['oh','shock','oh'])); gest(S.mamad,14)
      wide(-1)
    }else if(k===10){put(S.kota,0,0,0); put(S.signKedip,0,15.8,-4); put(S.hp,4.6,0,1.2,-8,0.92)
      if(bp<0.4) put(S.signHp2026,4.6,9.6,2.2); else if(bp<0.75) put(S.signHp2027,4.6,9.6,2.2); else put(S.signHp2028,4.6,9.6,2.2)
      show(S.mamad,-5.0,0,5.8,14,F(n,['oh','shock','scared'])); shrug(S.mamad,12)
      show(S.sinta,-0.4,0,4.0,-12,F(n,['oh','shock','oh'])); gest(S.sinta,-10)
      wide(1)
    }else if(k===11){put(S.kota,0,0,0); put(S.signSetahun,-2.5,15.8,-5); put(S.hp,4.6,0,1.2,-8,0.98)
      put(S.signHp2028,4.6,10.0,2.2); put(S.api3,8.6,20,-6,0,0.8)
      show(S.mamad,-5.2,0,5.8,16,F(n,['oh','shock','scared'])); point(S.mamad,22)
      wide(-1)
    }else if(k===12){put(S.kota,0,0,0); put(S.signMelotot,0.5,15.4,-5); put(S.hp,5.6,0,0.6,-10,0.9)
      put(S.signHp2028,5.6,9.4,1.6)
      show(S.mamad,-2.8,0,5.6,12,F(n,['determined','shock','determined']))
      S.mamad.pose({armL:[58+sway(1,2),26],armR:[58-sway(1,2),26],head:[-6,12,0],torso:[9,0,0]}); breathe(S.mamad,2)
      if(n>=1)d.closeUp(S.mamad,{side:-14,tight:1.05}); else mid(-1)
    }else if(k===13){put(S.kota,0,0,0); put(S.signSisa,-1,15.4,-5); put(S.toples,-9.5,0,3.4,0,0.95); put(S.nasi,2.8,0,6.4,0,0.9)
      show(S.tini,-5.6,0,4.8,16,F(n,['happy','smile','happy'])); gest(S.tini,14)
      show(S.mamad,6.6,0,5.4,-16,F(n,['oh','shock','oh'])); shrug(S.mamad,-14)
      wide(1)
    }else if(k===14){put(S.kota,0,0,0); put(S.signMenuBesok,-2,15.4,-5); put(S.nasi,0.8,0,6.2,0,1.05)
      show(S.tini,-5.4,0,4.8,16,F(n,['happy','laugh','happy'])); gest(S.tini,14)
      show(S.mamad,6.4,0,5.4,-16,F(n,['oh','sad','oh'])); shrug(S.mamad,-14)
      wide(-1)
    }else if(k===15){put(S.kota,0,0,0); put(S.signSpanduk,0,16.0,-4)
      const ax=-9+bp*13; put(S.angkot,ax,0,7.6,0,0.92); put(S.spanduk,ax,7.6,7.6,0,0.72)
      show(S.budi,ax-1.5,2.2,8.6,8,F(n,['happy','smile','happy'])); wave(S.budi,6); S.budi.airborne=true
      show(S.mamad,-7.6,0,4.6,16,F(n,['oh','shock','oh'])); point(S.mamad,22)
      wide(1)
    }else if(k===16){put(S.kota,0,0,0); put(S.signKlakson,0,16.0,-4)
      put(S.angkot,1.5,0,7.4,0,0.95); put(S.spanduk,1.5,7.8,7.4,0,0.75)
      show(S.budi,0.2,2.2,8.4,8,F(n,['happy','laugh','happy']))
      S.budi.pose({armL:[72+sway(1,4),22],armR:[72-sway(1,4),22],head:[-6,8,sway(2,2)],torso:[6,0,0]}); breathe(S.budi,3); S.budi.airborne=true
      show(S.mamad,-7.8,0,4.8,16,F(n,['oh','shock','oh'])); shrug(S.mamad,14)
      wide(-1)
    }else if(k===17){put(S.kota,0,0,0); put(S.signTerompet,0,15.6,-4); put(S.confetti,0,0,2)
      show(S.sinta,-4.6,0,5.0,18,F(n,['happy','laugh','happy']))
      S.sinta.pose({armL:[78+sway(1,3),20],armR:[78-sway(1,3),20],head:[-8,16,sway(2,2)],torso:[4,0,0]}); breathe(S.sinta,1)
      put(S.terompet1,-2.2,6.6,5.6,0,0.9); S.terompet1.rotation.z=0.18
      show(S.budi,2.8,0,4.6,-14,F(n,['happy','smile','happy']))
      S.budi.pose({armL:[78+sway(2,3),20],armR:[78-sway(2,3),20],head:[-8,-12,sway(1,2)],torso:[4,0,0]}); breathe(S.budi,2)
      put(S.terompet2,5.0,6.4,5.2,0,0.9); S.terompet2.rotation.z=0.18; S.terompet2.rotation.y=D(180)
      show(S.mamad,8.0,0,5.6,-16,F(n,['oh','shock','oh'])); shrug(S.mamad,-14)
      wide(1)
    }else if(k===18){put(S.kota,0,0,0); put(S.signHitung,0,15.8,-4)
      show(S.satpam,-3.4,0,5.4,14,F(n,['determined','oh','determined'])); point(S.satpam,20)
      show(S.sinta,2.4,0,4.4,-12,F(n,['happy','smile','happy'])); up(S.sinta,-10)
      show(S.budi,6.6,0,3.8,-16,F(n,['happy','laugh','happy'])); clap(S.budi,-14)
      show(S.mamad,-8.0,0,5.0,16,F(n,['oh','shock','oh'])); lookUp(S.mamad,14)
      wide(-1)
    }else if(k===19){put(S.kota,0,0,0); put(S.signNol,0,15.8,-4); put(S.api1,-7,20.5,-6,0,1.2); put(S.api2,7.5,22,-7,0,1.0); put(S.confetti,0,0,3)
      show(S.sinta,-5.8,0,4.8,16,F(n,['happy','laugh','happy'])); up(S.sinta,14)
      show(S.budi,-1.2,0,5.6,10,F(n,['laugh','happy','laugh'])); up(S.budi,8)
      show(S.ibu,3.4,0,4.6,-12,F(n,['happy','laugh','happy'])); clap(S.ibu,-10)
      show(S.mamad,7.6,0,5.8,-16,F(n,['oh','shock','oh'])); shrug(S.mamad,-14)
      sky(1)
    }else if(k===20){put(S.kota,0,0,0); put(S.signPagiCerah,-1.5,15.6,-5)
      show(S.mamad,-3.6,0,6.0,12,F(n,['oh','sad','oh'])); shrug(S.mamad,10)
      show(S.sinta,2.6,0,4.4,-12,F(n,['oh','sad','oh'])); shy(S.sinta,-10)
      show(S.budi,6.8,0,3.8,-16,F(n,['oh','sad','oh'])); sad(S.budi,-14)
      put(S.kucing,-8.4,0,3.8,10,0.95)
      wide(-1)
    }else if(k===21){put(S.kota,0,0,0); put(S.signDentangLagi,0,15.2,-4)
      show(S.mamad,-4.6,0,5.8,14,F(n,['oh','shock','scared'])); lookUp(S.mamad,12)
      show(S.satpam,3.8,0,4.2,-14,F(n,['oh','shock','oh'])); point(S.satpam,-20)
      sky(1)
    }else{put(S.kota,0,0,0); put(S.signJarumMundur,-1,15.2,-4)
      show(S.penjaga,0,13.5,-6.2,10,F(n,['determined','oh','determined']))
      S.penjaga.pose({armL:[96+Math.sin(t*3.2)*22,18],armR:[96-Math.sin(t*3.2)*22,18],head:[-10,10,sway(2,2)],torso:[6,0,0]}); breathe(S.penjaga,4); S.penjaga.airborne=true
      show(S.mamad,-4.8,0,5.8,16,F(n,['oh','shock','scared'])); point(S.mamad,22)
      show(S.sinta,4.2,0,4.4,-14,F(n,['oh','shock','scared'])); lookUp(S.sinta,-12)
      if(n>=1)cam([3.2-bp*0.7,8.6,21-bp*1.6],[0,11.5,-2],62); else sky(-1)
    }
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(((t+i*1.31)%3.7)<0.12)})
    S.mood('day',[0,0,-2])
    S.tone='warm'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'warm',amount:0.35}); captions(env)},
}
