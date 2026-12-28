// Episode 41 "Awan Kotaku Penuh Ikan!" Bagian 2 — danau langit penuh ikan,
// nelayan mancing ke atas, perahu terbalik, kota terbalik di balik danau.
// Deadpan, lofi, Visual QC + zaylento.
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

// ---------- IKAN blocky ----------
function ikan(col='#f28c28',s=1){
  const g=new T.Group()
  const body=new T.Mesh(new T.SphereGeometry(1.55,20,14),mat(col,0.4)); body.scale.set(1.35,0.82,0.55); g.add(body)
  const belly=new T.Mesh(new T.SphereGeometry(1.35,18,12),mat('#fff3cf',0.45)); belly.scale.set(1.25,0.62,0.58); belly.position.set(0.1,-0.42,0.08); g.add(belly)
  for(let i=0;i<3;i++){const stripe=new T.Mesh(new T.TorusGeometry(1.08-i*0.14,0.16,8,22),mat('#ffffff',0.45))
    stripe.position.x=-0.75+i*0.72; stripe.scale.set(1,1,0.62); stripe.rotation.y=Math.PI/2; g.add(stripe)}
  const tail=box(g,1.35,1.9,0.28,col,-2.35,0,0); tail.rotation.z=0.0
  const tail2=box(g,1.1,1.15,0.3,col,-2.75,0.75,0); tail2.rotation.z=0.65
  const tail3=box(g,1.1,1.15,0.3,col,-2.75,-0.75,0); tail3.rotation.z=-0.65
  const fin=box(g,1.25,0.85,0.24,col,-0.25,1.25,0); fin.rotation.z=-0.35
  const fin2=box(g,0.95,0.7,0.22,col,0.55,-1.05,0.45); fin2.rotation.z=0.7
  for(const dz of[-0.72,0.72]){const eye=new T.Mesh(new T.SphereGeometry(0.34,12,10),new T.MeshBasicMaterial({color:'#ffffff'}))
    eye.position.set(1.55,0.38,dz); g.add(eye)
    const pupil=new T.Mesh(new T.SphereGeometry(0.17,10,8),new T.MeshBasicMaterial({color:'#14161c'}))
    pupil.position.set(1.72,0.38,dz*1.12); g.add(pupil)}
  const mouth=new T.Mesh(new T.TorusGeometry(0.34,0.1,8,16),mat('#b03a2e',0.4))
  mouth.position.set(2.08,-0.35,0.55); g.add(mouth)
  g.scale.setScalar(s); g.userData={carried:true,tail,tail2,tail3,fin}
  texturize(g); return g
}
// ---------- DANAU LANGIT: slab air transparan + ikan + gelembung ----------
function danauLangit(){
  const g=new T.Group()
  const water=new T.Mesh(new T.CylinderGeometry(16.5,15.2,4.9,44),
    new T.MeshBasicMaterial({color:'#35b6e8',transparent:true,opacity:0.42}))
  water.scale.z=0.52; g.add(water)
  const deep=new T.Mesh(new T.CylinderGeometry(14.6,13.6,3.4,40),
    new T.MeshBasicMaterial({color:'#1478b8',transparent:true,opacity:0.34}))
  deep.scale.z=0.5; deep.position.y=-0.35; g.add(deep)
  const rim=new T.Mesh(new T.TorusGeometry(16.1,0.42,10,52),
    new T.MeshBasicMaterial({color:'#bfefff',transparent:true,opacity:0.9}))
  rim.rotation.x=Math.PI/2; rim.scale.set(1,0.52,1); rim.position.y=2.42; g.add(rim)
  const rim2=rim.clone(); rim2.position.y=-2.42; rim2.material=new T.MeshBasicMaterial({color:'#7fd8ff',transparent:true,opacity:0.85}); g.add(rim2)
  const ripples=[]
  for(let i=0;i<5;i++){const r=new T.Mesh(new T.TorusGeometry(3.2+i*2.7,0.13,8,44),
      new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.55-i*0.07}))
    r.rotation.x=Math.PI/2; r.scale.set(1,0.52,1); r.position.y=-2.55; r.userData.ph=i*1.3; g.add(r); ripples.push(r)}
  const bubbles=[]
  for(let i=0;i<26;i++){const b=new T.Mesh(new T.SphereGeometry(0.28+((i*23)%30)/55,10,8),
      new T.MeshBasicMaterial({color:'#eaf9ff',transparent:true,opacity:0.75}))
    b.userData={x:-13+((i*47)%260)/10,z:((i*31)%60)/10-3,ph:i*0.83,sp:0.5+((i*17)%40)/60}
    g.add(b); bubbles.push(b)}
  const drops=[]
  for(let i=0;i<18;i++){const d=new T.Mesh(new T.SphereGeometry(0.34,10,8),
      new T.MeshBasicMaterial({color:'#7fd8ff',transparent:true,opacity:0.9}))
    d.scale.y=1.7; d.userData={x:-14+i*1.65,ph:i*0.61}; d.position.y=-3.3; g.add(d); drops.push(d)}
  // retakan permukaan (muncul beat 17-19)
  const cracks=new T.Group()
  const crackPts=[[0,0],[3.4,0.8],[6.2,0.2],[9.4,1.2],[12.6,0.6]]
  for(let i=0;i<crackPts.length-1;i++){const [x1,y1]=crackPts[i],[x2,y2]=crackPts[i+1]
    const len=Math.hypot(x2-x1,y2-y1), seg=box(cracks,len,0.3,0.3,'#ffffff',(x1+x2)/2,(y1+y2)/2,4.6)
    seg.rotation.z=Math.atan2(y2-y1,x2-x1)}
  for(const [x,y,a] of [[3.4,0.8,0.9],[6.2,0.2,-1.0],[9.4,1.2,0.8],[1.2,0.3,-0.8],[-3,0.6,0.7],[-6.5,0.1,-0.9]]){
    const seg=box(cracks,3.0,0.26,0.28,'#dff6ff',x+Math.cos(a)*1.4,y+Math.sin(a)*1.4,4.6); seg.rotation.z=a}
  const segL=box(cracks,11,0.3,0.3,'#ffffff',-5.5,0.45,4.6); segL.rotation.z=0.06
  cracks.visible=false; g.add(cracks)
  g.userData={carried:true,water,deep,rim,rim2,ripples,bubbles,drops,cracks}
  return g
}
function sekolahIkan(){
  const g=new T.Group(); const fish=[]
  const cols=['#f28c28','#ef5da8','#ffd94a','#57d977','#3d8bfd','#ff7a5c','#b388ff','#2ee6c8']
  for(let i=0;i<15;i++){const f=ikan(cols[i%8],0.95+((i*29)%50)/75)
    f.userData.home={x:-12.5+((i*53)%250)/10,y:-1.35+((i*37)%28)/10,z:2.4+((i*41)%22)/10,ph:i*1.37,dir:i%3===0?-1:1,sp:0.55+((i*19)%40)/70}
    g.add(f); fish.push(f)}
  g.userData={carried:true,fish}; return g
}
function tanggaTinggi(h=14){
  const g=new T.Group()
  for(const dx of[-1.55,1.55]) box(g,0.42,h,0.42,'#8a6a42',dx,h/2,0)
  for(let i=0;i<Math.floor(h/1.35);i++) box(g,3.5,0.34,0.9,i%2?'#a8763e':'#c98d4e',0,0.9+i*1.35,0)
  box(g,4.6,0.5,2.6,'#7a5230',0,h+0.2,0)
  for(const dx of[-2.1,2.1]) box(g,0.3,2.2,0.3,'#7a5230',dx,h+1.2,0)
  box(g,4.5,0.3,0.3,'#7a5230',0,h+2.25,0)
  const flag=box(g,2.2,1.25,0.16,'#e8392c',3.2,h+1.8,0)
  g.userData={carried:true,flag}; texturize(g); return g
}
function payung(col='#e8392c'){
  const g=new T.Group()
  const canopy=new T.Mesh(new T.ConeGeometry(3.4,1.7,14),mat(col,0.45)); canopy.position.y=3.4; g.add(canopy)
  for(let i=0;i<7;i++){const a=i/7*Math.PI*2
    const rib=box(g,0.16,0.16,3.3,'#ffffff',Math.sin(a)*1.55,3.15,Math.cos(a)*1.55); rib.rotation.y=a; rib.rotation.x=0.42}
  box(g,0.22,3.6,0.22,'#5a4630',0,1.6,0)
  const hook=new T.Mesh(new T.TorusGeometry(0.55,0.14,8,16,Math.PI),mat('#5a4630',0.5))
  hook.position.set(0.55,-0.25,0); hook.rotation.z=Math.PI; g.add(hook)
  const tip=new T.Mesh(new T.SphereGeometry(0.34,10,8),mat('#ffd94a',0.35)); tip.position.y=4.45; g.add(tip)
  g.userData={carried:true,canopy}; texturize(g); return g
}
function perahu(){
  const g=new T.Group()
  const hull=box(g,9.5,2.0,3.6,'#b03a2e',0,1.2,0)
  const bow=box(g,3.2,1.8,3.2,'#c94a3a',5.4,1.7,0); bow.rotation.z=0.42
  const stern=box(g,2.6,1.8,3.3,'#a83a2e',-5.2,1.6,0); stern.rotation.z=-0.35
  box(g,9.7,0.55,3.9,'#f2d38a',0,2.4,0)
  box(g,8.2,0.5,2.9,'#7a5230',0,2.75,0)
  for(const dx of[-3,0,3]) box(g,1.9,0.4,2.7,'#a8763e',dx,3.1,0)
  box(g,0.35,6.4,0.35,'#7a5230',0.6,5.6,0)
  const sail=box(g,4.6,4.4,0.18,'#fff3cf',2.9,6.2,0); sail.rotation.z=-0.12
  const stripe=box(g,4.6,0.9,0.22,'#3d8bfd',2.9,7.6,0); stripe.rotation.z=-0.12
  const flag=box(g,1.9,1.0,0.16,'#ef5da8',1.75,8.9,0)
  for(const dx of[-3.6,3.6]){const ring=new T.Mesh(new T.TorusGeometry(0.95,0.34,10,22),mat('#ffffff',0.45))
    ring.position.set(dx,1.5,1.95); g.add(ring)
    for(let i=0;i<4;i++){const a=i*Math.PI/2+0.4
      box(g,0.62,0.62,0.3,'#e8392c',dx+Math.cos(a)*0.95,1.5+Math.sin(a)*0.95,2.05)}}
  g.userData={carried:true,sail,flag}; texturize(g); return g
}
function ember(){
  const g=new T.Group()
  const body=new T.Mesh(new T.CylinderGeometry(1.85,1.35,2.9,20),mat('#3d8bfd',0.45)); body.position.y=1.45; g.add(body)
  const rim=new T.Mesh(new T.TorusGeometry(1.85,0.24,10,26),mat('#bfe0f4',0.4)); rim.rotation.x=Math.PI/2; rim.position.y=2.9; g.add(rim)
  const inner=new T.Mesh(new T.CylinderGeometry(1.62,1.62,0.25,20),mat('#1f3a5f',0.5)); inner.position.y=2.78; g.add(inner)
  const handle=new T.Mesh(new T.TorusGeometry(1.8,0.16,8,24,Math.PI),mat('#cfd6dd',0.4)); handle.position.y=2.9; g.add(handle)
  g.userData={carried:true,handle}; texturize(g); return g
}
function pancing(){
  const g=new T.Group()
  const rod=box(g,0.28,11,0.28,'#7a5230',0,5.5,0); rod.rotation.z=-0.38
  const tip=new T.Mesh(new T.SphereGeometry(0.3,10,8),mat('#e8392c')); tip.position.set(2.05,10.55,0); g.add(tip)
  box(g,0.09,5.6,0.09,'#ffffff',2.05,7.7,0)
  const bobber=new T.Mesh(new T.SphereGeometry(0.52,12,10),mat('#e8392c',0.4)); bobber.position.set(2.05,6.6,0); g.add(bobber)
  const bobber2=new T.Mesh(new T.SphereGeometry(0.52,12,10),mat('#ffffff',0.4)); bobber2.scale.y=0.55; bobber2.position.set(2.05,6.35,0); g.add(bobber2)
  const hook=new T.Mesh(new T.TorusGeometry(0.42,0.11,8,16,Math.PI*1.4),mat('#cfd6dd',0.35))
  hook.position.set(2.05,4.75,0); hook.rotation.z=2.4; g.add(hook)
  const bait=new T.Mesh(new T.SphereGeometry(0.42,10,8),mat('#f2d38a',0.45)); bait.scale.set(1.3,0.8,0.8); bait.position.set(2.3,5.05,0); g.add(bait)
  const reel=new T.Mesh(new T.CylinderGeometry(0.72,0.72,0.5,16),mat('#22242c',0.45))
  reel.rotation.x=Math.PI/2; reel.position.set(0.55,1.5,0.45); g.add(reel)
  g.userData={carried:true,bobber,hook}; texturize(g); return g
}
function pelampung(){
  const g=new T.Group()
  const ring=new T.Mesh(new T.TorusGeometry(2.7,0.95,14,30),mat('#f06423',0.42)); ring.rotation.x=Math.PI/2; g.add(ring)
  for(let i=0;i<6;i++){const a=i/6*Math.PI*2
    const seg=box(g,1.25,1.05,1.25,'#ffffff',Math.cos(a)*2.7,0,Math.sin(a)*2.7); seg.rotation.y=-a}
  g.userData={carried:true}; texturize(g); return g
}
function hujanNaik(){
  const g=new T.Group(); const drops=[]
  for(let i=0;i<42;i++){const d=box(g,0.17,1.55,0.17,i%3?'#7fd8ff':'#bfefff',0,0,0)
    d.userData={x:-15+((i*61)%300)/10,z:-1+((i*37)%70)/10,ph:(i*0.37)%1,sp:0.55+((i*13)%40)/70}
    g.add(d); drops.push(d)}
  g.userData={carried:true,drops}; return g
}
function kotaTerbalik(){
  const g=new T.Group()
  // jalan menggantung di atas
  box(g,44,1.1,9,'#3a3f4a',0,10.6,0)
  for(let i=-5;i<=5;i++) box(g,2.6,0.5,0.6,'#f2c14e',i*4.2,10.0,1.8)
  box(g,44,0.8,3.4,'#b8bcc4',0,10.2,-3.4)
  const cols=['#e8a0a0','#a0c8e8','#f2d38a','#a8d8a8','#e8b8d8']
  const brick=['#c96a5a','#6a9ac9','#d9a84e','#6ab87a','#c97ab8']
  for(let i=0;i<5;i++){const bx=-17.5+i*8.75,bh=7.5+((i*5)%5)
    box(g,7.6,bh,6,cols[i],bx,10-bh/2,-2.5)
    box(g,8.1,0.9,6.5,brick[i],bx,10-bh-0.35,-2.5)
    for(let r=0;r<3;r++)for(let c=0;c<3;c++)
      box(g,1.4,1.25,0.22,(r+c+i)%3?'#ffe9a8':'#bfe0f4',bx-2.2+c*2.2,8.2-r*2.4,0.62)
    for(let s=0;s<4;s++){const aw=box(g,1.65,0.26,2.6,s%2?'#ffffff':brick[i],bx-2.6+s*1.72,10-bh+1.15,0.9); aw.rotation.x=-0.32}}
  // warung terbalik tengah + papan terbalik
  box(g,8.4,5.6,5.2,'#ffe2a8',0,7.2,2.2)
  box(g,9.1,0.5,6.0,'#2e7d4f',0,4.25,2.2)
  const ws=sign('WARUNG BU TINI',7.8,1.5,'#2e7d4f','#ffffff',150)
  ws.position.set(0,3.15,3.4); ws.rotation.z=Math.PI; g.add(ws)
  for(const lx of[-13,13]){box(g,0.32,7.5,0.32,'#3c4656',lx,6.4,2.6)
    const bulb=new T.Mesh(new T.SphereGeometry(0.62,12,10),new T.MeshBasicMaterial({color:'#ffe9a8'}))
    bulb.position.set(lx,2.55,2.6); g.add(bulb)}
  for(const px of[-9.5,9.5]){box(g,0.55,3.6,0.55,'#7a5230',px,8.3,2.4)
    const leaf=new T.Mesh(new T.SphereGeometry(2.15,14,10),mat('#3e9e4f')); leaf.position.set(px,5.6,2.4); g.add(leaf)}
  const glow=new T.Mesh(new T.SphereGeometry(9,18,12),new T.MeshBasicMaterial({color:'#bfefff',transparent:true,opacity:0.14}))
  glow.position.set(0,5.5,0); glow.scale.y=0.62; g.add(glow)
  g.userData={carried:true}; texturize(g); return g
}
export default {
  async create({THREE,scene,render}){
    setThree(THREE); await loadFonts()
    await loadModels(['rumah_kampung','house_suburban','pagar_kebun','mailbox','flower_planter'])
    const w=world({kind:'suburb',theme:'day',seed:4141,clearStage:{x:0,z:0,rx:38,rz:30}})
    scene.add(w.root); w.root.visible=false; scene.fog=w.fog
    const S={mood:w.mood,mouth:await loadMouth(),world:w}
    const L=life(w,{people:0,cars:0,seed:411,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
    const C=(o)=>{const c=Classic(o); scene.add(c.root); return c}
    const mamadLook={name:'mamad',skin:'#c98d5f',top:{kind:'hoodie',color:'#f06423'},pants:{kind:'jeans',color:'#2b3a55',shoes:'#f2f2f2',sole:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:0.95,seed:11}
    S.mamad=C(mamadLook)
    S.mamad2=C({...mamadLook,name:'mamad-lain'})
    S.sinta=C({name:'sinta',skin:'#d3ab88',top:{kind:'tee',color:'#ef5da8'},pants:{kind:'skirt',color:'#7b2d8b',shoes:'#ffffff',sole:'#e8392c'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.95,seed:23})
    S.tini=C({name:'bu-tini',skin:'#d3ab88',top:{kind:'pedagang',color:'#3e9e4f'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'bob',color:'#2a1c14'},scale:0.92,seed:61})
    S.nelayan=C({name:'nelayan',skin:'#b98b68',top:{kind:'stripes',color:'#0e7c86',inner:'#ffffff'},pants:{kind:'shorts',color:'#5a4630',shoes:'#3a2c20'},hair:{style:'none'},scale:0.96,seed:71})
    S.nelayan.wear('bucket','#f2d38a')
    S.satpam=C({name:'pak-satpam',skin:'#b98b68',top:{kind:'ojek',color:'#1f3a5f'},pants:{kind:'jeans',color:'#22242c',shoes:'#14161c',sole:'#ffffff'},hair:{style:'none'},scale:1.0,seed:47})
    S.satpam.wear('cap','#1f3a5f')
    S.ibu=C({name:'ibu',skin:'#d3ab88',top:{kind:'pedagang',color:'#31556e'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'none'},scale:0.92,seed:91})
    S.ibu.wear('hijab','#7b8ba0')
    S.penumpang=C({name:'penumpang',skin:'#c98d5f',top:{kind:'tee',color:'#3d8bfd'},pants:{kind:'jeans',color:'#3a3f4a',shoes:'#ffffff'},hair:{style:'none'},scale:0.94,seed:37})
    S.penumpang.wear('cap','#ffd94a')
    S.all=[S.mamad,S.mamad2,S.sinta,S.tini,S.nelayan,S.satpam,S.ibu,S.penumpang,...L.people]
    S.kota=kotaSet(); scene.add(S.kota)
    S.danau=danauLangit(); scene.add(S.danau)
    S.sekolah=sekolahIkan(); scene.add(S.sekolah)
    S.ikanBesar=ikan('#f28c28',1.35); scene.add(S.ikanBesar)
    S.tangga=tanggaTinggi(13.5); scene.add(S.tangga)
    S.tanggaKecil=tanggaTinggi(9.5); scene.add(S.tanggaKecil)
    S.angkot=angkot(); scene.add(S.angkot)
    S.pelampung=pelampung(); scene.add(S.pelampung)
    S.kucing=kucing(); scene.add(S.kucing)
    S.payungMerah=payung('#e8392c'); scene.add(S.payungMerah)
    S.payungBiru=payung('#3d8bfd'); scene.add(S.payungBiru)
    S.payungKuning=payung('#f2c14e'); scene.add(S.payungKuning)
    S.perahu=perahu(); scene.add(S.perahu)
    S.ember=ember(); scene.add(S.ember)
    S.pancing=pancing(); scene.add(S.pancing)
    S.hujan=hujanNaik(); scene.add(S.hujan)
    S.kotaBalik=kotaTerbalik(); scene.add(S.kotaBalik)
    const key=new THREE.DirectionalLight(0xfff0d0,0.95); key.position.set(-14,24,14); scene.add(key)
    const fill=new THREE.DirectionalLight(0xffd9a0,0.5); fill.position.set(14,10,14); scene.add(fill)
    const rim=new THREE.DirectionalLight(0x8fb8e8,0.55); rim.position.set(0,18,-16); scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xcfe4ff,0x6a7a5a,0.65))
    const mkSign=(txt,bg,fg,w=10.5)=>{const s=sign(txt,w,2.0,bg,fg,165); s.userData.carried=true; scene.add(s); return s}
    S.signDanau=mkSign('DANAU LANGIT!','#0e7c86','#ffffff',10)
    S.signIkan=mkSign('PENUH IKAN!','#f06423','#ffffff',9.5)
    S.signMenatap=mkSign('DIA MENATAP...','#31556e','#ffe9a8',10)
    S.signMancing=mkSign('MANCING KE ATAS!','#0e7c86','#ffe9a8',11)
    S.signNyambar=mkSign('NYAMBAR!','#e8392c','#ffffff',8.5)
    S.signBasah=mkSign('BASAH DARI BAWAH!','#3d8bfd','#ffffff',11.5)
    S.signPelampung=mkSign('PAKAI PELAMPUNG!','#f06423','#ffffff',11)
    S.signMinggir=mkSign('IKAN MINGGIR!','#f2c14e','#22242c',10)
    S.signPayung=mkSign('PAYUNG TERBANG!','#ef5da8','#ffffff',11)
    S.signPerahu=mkSign('PERAHU TERBALIK!','#b03a2e','#ffffff',11)
    S.signLalu=mkSign('LALU LINTAS IKAN','#1f3a5f','#ffe9a8',11.5)
    S.signRetak=mkSign('DANAUNYA RETAK!','#b03a2e','#ffffff',11)
    S.signTumpah=mkSign('MAU TUMPAH!','#b03a2e','#ffe9a8',9.5)
    S.signSama=mkSign('KOTA YANG SAMA!','#7b5ea7','#ffffff',11)
    S.signBalik=mkSign('KOTANYA TERBALIK!','#7b5ea7','#ffe9a8',11.5)
    S.signLambai=mkSign('DIA MELAMBAI!','#e8392c','#ffffff',10)
    S.props=[S.kota,S.danau,S.sekolah,S.ikanBesar,S.tangga,S.tanggaKecil,S.angkot,S.pelampung,S.kucing,
      S.payungMerah,S.payungBiru,S.payungKuning,S.perahu,S.ember,S.pancing,S.hujan,S.kotaBalik,
      S.signDanau,S.signIkan,S.signMenatap,S.signMancing,S.signNyambar,S.signBasah,S.signPelampung,S.signMinggir,
      S.signPayung,S.signPerahu,S.signLalu,S.signRetak,S.signTumpah,S.signSama,S.signBalik,S.signLambai]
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
    const up=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[118+a,22],armR:[118-a,22],head:[-10+sway(1,2),ry,sway(2,2)],torso:[-3,sway(3,2),0]});breathe(c,ry)}
    const lookUp=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[30+a,16],armR:[30-a,16],head:[-12+sway(1,2),ry,sway(2,2)],torso:[-4,sway(3,2),0]});breathe(c,ry)}
    const point=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[14+a,8],armR:[112+sway(1,5),4],head:[-8+sway(2,2),ry,0],torso:[3,sway(3,3),0]});breathe(c,ry)}
    const shrug=(c,ry)=>{const a=sway(ry,5);c.pose({armL:[62+a,42],armR:[62-a,42],head:[4,ry,sway(1,4)],torso:[2,0,sway(2,2)]});breathe(c,ry)}
    const gest=(c,ry)=>{const a=sway(ry,6);c.pose({armL:[48+a,26],armR:[48-a,26],head:[-4+sway(1,3),ry,sway(2,3)],torso:[2,sway(3,3),0]});breathe(c,ry)}
    const clap=(c,ry)=>{const a=Math.sin(t*9+ry)*16;c.pose({armL:[86+a,20],armR:[86-a,20],head:[-8+sway(1,2),ry,0],torso:[2,0,0]});breathe(c,ry)}
    const wave=(c,ry)=>{const a=Math.sin(t*7+ry)*26;c.pose({armL:[16+sway(1,3),10],armR:[158+a,18],head:[-10+sway(1,2),ry,sway(2,3)],torso:[2,sway(3,2),0]});breathe(c,ry)}
    const acts=[['Pagi','penuh'],['Ikan','berenang'],['Satu','menatap'],['Nelayan','memancing'],['Kailnya','menyambar'],['tertawa','ember'],['Sinta','naik'],['basah','hujan'],['Angkot','pelampung'],['Klakson','minggir'],['Hujan','payung'],['Payung','terbang'],['Perahu','terbalik'],['memegang','jatuh'],['Satpam','peluit'],['besar','menyeberang'],['bergetar','retak'],['bergoyang','tumpah'],['diam','menatap'],['naik','menyentuh'],['balik','sama'],['terbalik','menggantung'],['Diriku','melambai']]
    const n=d.cut(acts[k][0],acts[k][1])
    d.actionAt(acts[k][0],'a1x',()=>{}); d.actionAt(acts[k][1],'a2x',()=>{})
    const K=S.kota.userData
    K.clouds.forEach((cl,i)=>{cl.position.x=-21+i*8.4+Math.sin(t*0.25+i*1.7)*1.3})
    K.handM.rotation.z=-0.8+Math.sin(t*0.7)*0.05; K.handH.rotation.z=-0.2
    K.bell.rotation.z=Math.sin(t*1.5)*0.04
    K.tLights.green.material.color.set('#57d977')
    K.warungGlow.material.opacity=0.14+Math.sin(t*4)*0.04
    S.kucing.userData.tail.rotation.z=0.7+Math.sin(t*4.2)*0.22
    // danau langit hidup: gelembung naik, riak, tetes menggantung di bawah
    const shake=(k===16||k===17)?0.16:(k===18?0.07:0)
    const danauY=13.6+Math.sin(t*0.9)*0.2
    const danauAt=(x=0,z=-3.5,s=1)=>{put(S.danau,x+Math.sin(t*24)*shake,danauY,z,0,s)
      S.danau.rotation.z=Math.sin(t*0.7)*0.012+Math.sin(t*20)*shake*0.05
      put(S.sekolah,x+Math.sin(t*24)*shake,danauY,z,0,s); S.sekolah.rotation.z=S.danau.rotation.z}
    const DN=S.danau.userData
    DN.cracks.visible=(k>=16&&k<=19)
    DN.bubbles.forEach(b=>{const u=(t*0.14*b.userData.sp+b.userData.ph)%1
      b.position.set(b.userData.x,-2.1+u*4.2,b.userData.z); b.scale.setScalar(0.7+u*0.7)})
    DN.ripples.forEach(r=>{const u=(t*0.35+r.userData.ph)%1
      r.scale.set(0.75+u*0.45,(0.75+u*0.45)*0.52,1); r.material.opacity=0.5*(1-u)})
    DN.drops.forEach(dr=>{const u=(t*0.5+dr.userData.ph)%1
      dr.position.set(dr.userData.x,-3.0-u*1.5,2.8); dr.scale.set(1,1.5+u*0.9,1); dr.material.opacity=0.9*(1-u*0.55)})
    DN.water.material.opacity=0.4+Math.sin(t*2.2)*0.05
    // ikan berenang: meluncur bolak-balik + ekor bergoyang
    const fishMode=(k===9||k===15)?'baris':(k===18||k===19?'tatap':'renang')
    S.sekolah.userData.fish.forEach((f,i)=>{const h=f.userData.home
      if(fishMode==='baris'){f.position.set(-11+i*1.55,-0.7+Math.sin(t*3+i)*0.14,3.4); f.rotation.y=0}
      else if(fishMode==='tatap'){f.position.set(-11+i*1.55,-0.9+Math.sin(t*2.4+i*1.2)*0.18,3.8); f.rotation.y=D(-38)}
      else{const xx=h.x+Math.sin(t*h.sp+h.ph)*3.4*h.dir
        f.position.set(xx,h.y+Math.sin(t*2.6+h.ph)*0.3,h.z)
        f.rotation.y=(Math.cos(t*h.sp+h.ph)*h.dir>=0)?0:Math.PI}
      f.rotation.z=Math.sin(t*5.2+h.ph)*0.09
      const wag=Math.sin(t*8+h.ph)*0.42
      f.userData.tail.rotation.y=wag; f.userData.tail2.rotation.y=wag; f.userData.tail3.rotation.y=wag})
    const bigWag=Math.sin(t*7)*0.4
    S.ikanBesar.userData.tail.rotation.y=bigWag; S.ikanBesar.userData.tail2.rotation.y=bigWag; S.ikanBesar.userData.tail3.rotation.y=bigWag
    S.ikanBesar.rotation.z=Math.sin(t*4.6)*0.07
    // hujan naik
    S.hujan.userData.drops.forEach(dr=>{const u=(t*0.22*dr.userData.sp+dr.userData.ph)%1
      dr.position.set(dr.userData.x,1+u*12.5,dr.userData.z); dr.rotation.z=0.12})
    S.tangga.userData.flag.rotation.y=Math.sin(t*4)*0.3
    S.tanggaKecil.userData.flag.rotation.y=Math.sin(t*4+2)*0.3
    const wide=(side=1)=>cam([side*(3.6-bp*0.8),7.6-bp*0.4,23.5-bp*1.6],[side*bp*0.4,7.8,-2],68)
    const sky=(side=1)=>cam([side*(3.2-bp*0.8),7.4,25-bp*1.6],[0,8.8,-2],68)
    const mid=(side=1)=>cam([side*(4.6-bp*1.0),6.6-bp*0.3,19-bp*1.3],[0.2,7.0,-0.6],64)
    const raised=(c,x,y,z,ry,face)=>{show(c,x,y,z,ry,face); c.airborne=true}

    if(k===0){put(S.kota,0,0,0); danauAt(); put(S.signDanau,-2.0,10.0,-4)
      show(S.mamad,-4.6,0,6.2,14,F(n,['oh','shock','oh'])); lookUp(S.mamad,12)
      show(S.sinta,1.4,0,4.6,-12,F(n,['oh','shock','oh'])); point(S.sinta,-22)
      show(S.ibu,7.2,0,3.0,-16,F(n,['oh','scared','oh'])); gest(S.ibu,-14)
      put(S.kucing,-9.6,0,4.6,10,0.95)
      sky(1)
    }else if(k===1){put(S.kota,0,0,0); danauAt(); put(S.signIkan,2.0,10.0,-4)
      show(S.mamad,-5.2,0,6.0,14,F(n,['oh','smile','oh'])); lookUp(S.mamad,12)
      show(S.sinta,0.4,0,4.8,-12,F(n,['happy','oh','happy'])); up(S.sinta,-10)
      show(S.tini,6.4,0,3.4,-14,F(n,['oh','laugh','happy'])); clap(S.tini,-12)
      sky(-1)
    }else if(k===2){put(S.kota,0,0,0); danauAt()
      put(S.ikanBesar,-1.2,12.2+Math.sin(t*2.6)*0.3,2.6,-24,1.3)
      put(S.signMenatap,-2.0,10.0,-4)
      show(S.mamad,-3.4,0,6.4,16,F(n,['oh','shock','scared'])); lookUp(S.mamad,14)
      show(S.sinta,3.4,0,4.8,-14,F(n,['oh','shock','oh'])); point(S.sinta,-24)
      mid(1)
    }else if(k===3){put(S.kota,0,0,0); danauAt(); put(S.signMancing,2.0,10.0,-4)
      put(S.tanggaKecil,-7.4,0,0.6,0,0.92); raised(S.nelayan,-7.4,8.9,1.4,20,F(n,['determined','oh','determined']))
      S.nelayan.pose({armL:[96+sway(1,4),14],armR:[128+sway(2,4),10],head:[-18,20,sway(2,2)],torso:[-4,0,0]}); breathe(S.nelayan,2)
      put(S.pancing,-5.9,8.9,1.8,-8,0.85)
      show(S.tini,-8.6,0,4.4,16,F(n,['oh','smile','happy'])); gest(S.tini,14)
      show(S.mamad,-2.2,0,6.2,12,F(n,['oh','shock','oh'])); lookUp(S.mamad,10)
      wide(-1)
    }else if(k===4){put(S.kota,0,0,0); danauAt(); put(S.signNyambar,2.0,10.0,-4)
      put(S.tanggaKecil,-7.4,0,0.6,0,0.92); raised(S.nelayan,-7.4,8.9,1.4,20,F(n,['oh','shock','happy']))
      S.nelayan.pose({armL:[110+sway(1,5),16],armR:[142+sway(2,5),12],head:[-20,20,sway(2,2)],torso:[-6,0,0]}); breathe(S.nelayan,2)
      put(S.pancing,-5.9,8.9,1.8,-8,0.85)
      put(S.ikanBesar,-4.2,11.2+bp*1.4,2.2,-30,1.1)
      show(S.mamad,-3.0,0,6.2,14,F(n,['oh','shock','happy'])); point(S.mamad,24)
      show(S.sinta,3.2,0,4.6,-14,F(n,['oh','laugh','happy'])); clap(S.sinta,-12)
      wide(1)
    }else if(k===5){put(S.kota,0,0,0); danauAt()
      show(S.tini,-3.9,0,5.8,16,F(n,['laugh','happy','laugh']))
      S.tini.pose({armL:[128+sway(1,5),24],armR:[128-sway(1,5),24],head:[-12,14,sway(2,3)],torso:[-3,0,sway(3,2)]}); breathe(S.tini,1)
      put(S.ember,-3.9,5.15+Math.sin(t*3)*0.16,6.7,0,0.78)
      show(S.mamad,1.2,0,6.2,-12,F(n,['oh','laugh','happy'])); gest(S.mamad,-10)
      show(S.nelayan,5.9,0,4.6,-16,F(n,['happy','laugh','happy'])); clap(S.nelayan,-14)
      mid(-1)
    }else if(k===6){put(S.kota,0,0,0); danauAt()
      put(S.tanggaKecil,5.6,0,1.8,0,1)
      raised(S.sinta,5.6,4.6+bp*3.4,2.6,-14,F(n,['determined','oh','determined']))
      S.sinta.pose({armL:[132+sway(1,6),16],armR:[96-sway(1,6),16],head:[-18,-12,sway(2,2)],torso:[-4,0,0]})
      S.sinta.legL; breathe(S.sinta,3)
      show(S.mamad,-3.8,0,6.2,14,F(n,['oh','shock','oh'])); lookUp(S.mamad,12)
      show(S.ibu,10.6,0,4.4,-16,F(n,['oh','scared','oh'])); gest(S.ibu,-14)
      wide(1)
    }else if(k===7){put(S.kota,0,0,0); danauAt(); put(S.signBasah,-2.0,10.0,-4)
      put(S.tanggaKecil,5.6,0,1.8,0,1); put(S.hujan,0,0,0)
      raised(S.sinta,5.6,8.6,2.6,-14,F(n,['oh','shock','scared']))
      S.sinta.pose({armL:[86+sway(1,5),30],armR:[86-sway(1,5),30],head:[14,-12,sway(2,3)],torso:[6,0,0]}); breathe(S.sinta,3)
      show(S.mamad,-3.6,0,6.2,14,F(n,['oh','shock','oh'])); point(S.mamad,24)
      wide(-1)
    }else if(k===8){put(S.kota,0,0,0); danauAt(); put(S.signPelampung,-2.0,10.0,-4)
      put(S.angkot,-1.5+bp*3.2,0,7.6,0,0.92); S.angkot.userData.wheels.forEach(w=>w.rotation.z=-t*2.6)
      put(S.pelampung,-1.5+bp*3.2,4.95+Math.sin(t*3.2)*0.14,7.6,0,0.68)
      show(S.mamad,-6.6,0,5.6,18,F(n,['oh','shock','happy'])); point(S.mamad,26)
      show(S.sinta,6.0,0,5.0,-16,F(n,['oh','laugh','happy'])); clap(S.sinta,-14)
      wide(1)
    }else if(k===9){put(S.kota,0,0,0); danauAt(); put(S.signMinggir,2.0,10.0,-4)
      put(S.angkot,1.8,0,7.6,0,0.92); put(S.pelampung,1.8,4.95,7.6,0,0.68)
      show(S.satpam,-6.2,0,4.8,16,F(n,['oh','determined','oh'])); point(S.satpam,24)
      show(S.mamad,-10.6,0,7.2,18,F(n,['oh','shock','happy'])); gest(S.mamad,16)
      wide(-1)
    }else if(k===10){put(S.kota,0,0,0); danauAt(); put(S.hujan,0,0,0)
      put(S.payungBiru,-8.5,4.5+bp*6.5,3.5,20,0.9); S.payungBiru.rotation.z=0.35+Math.sin(t*3)*0.14
      put(S.payungKuning,7.8,5.5+bp*5.5,2.8,-18,0.85); S.payungKuning.rotation.z=-0.3+Math.sin(t*2.6)*0.14
      show(S.ibu,-5.2,0,5.6,14,F(n,['oh','shock','scared'])); up(S.ibu,12)
      show(S.mamad,0.8,0,6.4,-12,F(n,['oh','shock','oh'])); lookUp(S.mamad,-10)
      show(S.sinta,6.0,0,4.6,-14,F(n,['oh','shock','oh'])); point(S.sinta,-24)
      sky(1)
    }else if(k===11){put(S.kota,0,0,0); danauAt(); put(S.signPayung,2.0,10.0,-4); put(S.hujan,0,0,0)
      put(S.payungMerah,-2.4+bp*3.5,6.2+bp*6.8,4.2,16,0.95); S.payungMerah.rotation.z=0.4+Math.sin(t*3.4)*0.16
      show(S.mamad,-3.6,0,6.4,14,F(n,['oh','sad','oh'])); wave(S.mamad,12)
      show(S.sinta,3.6,0,4.8,-14,F(n,['oh','laugh','happy'])); clap(S.sinta,-12)
      sky(-1)
    }else if(k===12){put(S.kota,0,0,0); danauAt(); put(S.signPerahu,-2.0,10.0,-4)
      put(S.perahu,1.2+Math.sin(t*0.8)*1.4,9.7+Math.sin(t*1.7)*0.22,2.2,0,0.85)
      S.perahu.rotation.z=Math.PI+Math.sin(t*1.5)*0.045
      show(S.mamad,-4.6,0,6.4,14,F(n,['oh','shock','oh'])); point(S.mamad,24)
      show(S.ibu,5.6,0,5.2,-16,F(n,['oh','shock','scared'])); gest(S.ibu,-14)
      wide(1)
    }else if(k===13){put(S.kota,0,0,0); danauAt()
      put(S.perahu,0.5,9.9+Math.sin(t*1.7)*0.22,2.2,0,0.88); S.perahu.rotation.z=Math.PI+Math.sin(t*1.5)*0.05
      raised(S.penumpang,0.5,6.55,3.4,-10,F(n,['scared','shock','scared']))
      S.penumpang.root.rotation.z=Math.PI
      S.penumpang.pose({armL:[158+sway(1,4),12],armR:[158-sway(1,4),12],head:[8,-10,sway(2,3)],torso:[4,0,0]})
      show(S.mamad,-6.0,0,6.2,16,F(n,['oh','shock','oh'])); lookUp(S.mamad,14)
      show(S.sinta,6.2,0,4.6,-14,F(n,['oh','scared','oh'])); gest(S.sinta,-12)
      wide(-1)
    }else if(k===14){put(S.kota,0,0,0); danauAt(); put(S.signLalu,0.0,10.0,-4)
      show(S.satpam,-3.2,0,6.2,14,F(n,['determined','oh','determined']))
      S.satpam.pose({armL:[118+Math.sin(t*6)*20,26],armR:[52-Math.sin(t*6)*20,26],head:[-14,12,sway(2,2)],torso:[2,0,0]}); breathe(S.satpam,2)
      show(S.mamad,3.4,0,5.4,-14,F(n,['oh','smile','happy'])); gest(S.mamad,-12)
      show(S.sinta,8.6,0,3.8,-16,F(n,['oh','laugh','happy'])); clap(S.sinta,-14)
      mid(1)
    }else if(k===15){put(S.kota,0,0,0); danauAt()
      put(S.ikanBesar,-6.4,12.9+Math.sin(t*2.4)*0.2,3.6,0,1.35)
      show(S.satpam,-3.4,0,6.0,14,F(n,['determined','oh','happy'])); point(S.satpam,22)
      show(S.mamad,2.8,0,6.2,-12,F(n,['oh','shock','happy'])); gest(S.mamad,-10)
      show(S.tini,8.2,0,4.2,-16,F(n,['oh','laugh','happy'])); clap(S.tini,-14)
      wide(-1)
    }else if(k===16){put(S.kota,0,0,0); danauAt(); put(S.signRetak,0.0,10.0,-4)
      show(S.mamad,-4.8,0,6.2,14,F(n,['shock','scared','shock'])); up(S.mamad,12)
      show(S.sinta,0.8,0,5.0,-12,F(n,['shock','scared','shock'])); up(S.sinta,-10)
      show(S.satpam,6.2,0,3.8,-16,F(n,['shock','scared','shock'])); gest(S.satpam,-14)
      sky(1)
    }else if(k===17){put(S.kota,0,0,0); danauAt(0,-3.5,1.06); put(S.signTumpah,-2.0,10.0,-4)
      show(S.mamad,-4.6,0,6.4,14,F(n,['scared','shock','scared'])); up(S.mamad,12)
      show(S.ibu,1.2,0,5.0,-12,F(n,['scared','shock','scared'])); up(S.ibu,-10)
      show(S.tini,6.8,0,3.8,-16,F(n,['scared','shock','scared'])); gest(S.tini,-14)
      put(S.ember,9.8,0,5.4,0,0.9)
      sky(-1)
    }else if(k===18){put(S.kota,0,0,0); danauAt()
      show(S.mamad,-6.4,0,5.8,12,F(n,['oh','scared','oh'])); lookUp(S.mamad,10)
      show(S.sinta,-1.2,0,4.8,-10,F(n,['oh','scared','oh'])); lookUp(S.sinta,-8)
      show(S.satpam,4.2,0,4.2,-14,F(n,['oh','scared','oh'])); lookUp(S.satpam,-12)
      show(S.tini,9.2,0,3.4,-16,F(n,['oh','scared','oh'])); gest(S.tini,-14)
      wide(1)
    }else if(k===19){put(S.kota,0,0,0); danauAt()
      put(S.tangga,4.8,0,2.0,0,1)
      raised(S.mamad,4.8,7.6+bp*3.9,2.9,-14,F(n,['determined','oh','determined']))
      S.mamad.pose({armL:[140+sway(1,5),16],armR:[104-sway(1,5),16],head:[-20,-12,sway(2,2)],torso:[-5,0,0]}); breathe(S.mamad,2)
      show(S.sinta,-3.4,0,6.0,14,F(n,['oh','shock','oh'])); lookUp(S.sinta,12)
      show(S.satpam,10.4,0,4.4,-16,F(n,['oh','shock','oh'])); gest(S.satpam,-14)
      cam([6.0-bp*1.2,9.0+bp*1.2,23-bp*1.8],[1.2,9.8,-1],66)
    }else if(k===20){put(S.kota,0,0,0); danauAt(0,-3.5,0.92)
      put(S.kotaBalik,0,15.4,-6.5,0,0.92)
      put(S.tangga,4.8,0,2.0,0,1); put(S.signSama,-2.0,10.0,-4)
      raised(S.mamad,4.8,11.7,2.9,-14,F(n,['oh','shock','oh']))
      S.mamad.pose({armL:[96+sway(1,4),20],armR:[150+sway(2,4),14],head:[-22,-12,sway(2,2)],torso:[-5,0,0]}); breathe(S.mamad,2)
      show(S.sinta,-4.2,0,6.0,14,F(n,['oh','shock','oh'])); point(S.sinta,24)
      cam([-3.2+bp*1.0,10.0,25-bp*1.6],[0.5,11.6,-2],68)
    }else if(k===21){put(S.kota,0,0,0); danauAt(0,-3.5,0.88)
      put(S.kotaBalik,0,15.0,-5.5,0,0.98); put(S.signBalik,0.0,10.0,-4)
      put(S.tangga,6.2,0,2.0,0,0.92)
      raised(S.mamad,6.2,11.4,2.9,-16,F(n,['oh','shock','scared']))
      S.mamad.pose({armL:[86+sway(1,4),26],armR:[132+sway(2,4),14],head:[-20,-14,sway(2,2)],torso:[-4,0,0]}); breathe(S.mamad,2)
      show(S.sinta,-3.8,0,6.4,14,F(n,['oh','shock','oh'])); point(S.sinta,24)
      cam([3.0-bp*0.9,9.8,25-bp*1.6],[0.4,11.6,-2],68)
    }else{put(S.kota,0,0,0); danauAt(0,-3.5,0.88)
      put(S.kotaBalik,0,15.0,-5.5,0,0.98); put(S.signLambai,-2.0,10.0,-4)
      put(S.tangga,6.2,0,2.0,0,0.92)
      raised(S.mamad,6.2,11.4,2.9,-16,F(n,['oh','shock','happy']))
      S.mamad.pose({armL:[86+sway(1,4),26],armR:[132+sway(2,4),14],head:[-20,-14,sway(2,2)],torso:[-4,0,0]}); breathe(S.mamad,2)
      raised(S.mamad2,-2.9,18.7,1.8,8,F(n,['happy','smile','happy']))
      S.mamad2.root.rotation.z=Math.PI
      S.mamad2.pose({armL:[16+sway(1,3),10],armR:[158+Math.sin(t*7)*26,18],head:[10,8,sway(2,3)],torso:[2,0,0]})
      show(S.sinta,-5.6,0,6.0,14,F(n,['oh','shock','happy'])); point(S.sinta,24)
      if(n>=1)cam([1.8,11.2,23],[0.6,12.6,-1],66); else cam([3.0,9.8,25],[0.4,11.6,-2],68)
    }
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(((t+i*1.31)%3.7)<0.12)})
    S.mood('day',[0,0,-2])
    S.tone='warm'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'warm',amount:0.35}); captions(env)},
}
