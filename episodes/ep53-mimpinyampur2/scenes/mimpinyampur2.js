// Episode 53 Mimpi Warga Bocor ke Jalanan! Bagian 2 — gelembung mimpi, bakso terbang, kucing raksasa, jam weker, perpustakaan tua.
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
  const lamp=new T.Mesh(new T.SphereGeometry(0.5,12,10),new T.MeshBasicMaterial({color:'#fff3cf'})); lamp.position.set(4.4,1.9,0); g.add(lamp)
  const glow=new T.Mesh(new T.SphereGeometry(2.6,16,12),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.16})); glow.position.set(4.8,1.9,0); g.add(glow)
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
  for(let i=0;i<3;i++) box(g,0.3,1.25,1.14,'#c96a2e',-0.6+i*0.6,1.0,0)
  g.userData={carried:true,tail}; texturize(g); return g
}
function kotaMalam(){
  const g=new T.Group()
  box(g,56,0.3,30,'#2a3049',0,-0.15,4)
  for(let i=-5;i<=5;i++) box(g,2.8,0.36,0.55,'#dfe8ff',i*4.6,-0.1,7.5)
  for(let i=-5;i<=5;i++) box(g,2.2,0.36,0.4,'#f2c14e',i*4.6+2.3,-0.1,11.5)
  box(g,56,0.5,6.0,'#4a5170',0,0.1,-2.6)
  for(let i=-9;i<=9;i++) box(g,0.16,0.55,6.0,'#39405e',i*2.8,0.12,-2.6)
  const cols=['#4a3a6e','#31556e','#5e3a5a','#2e5a4f','#6e4a3a']
  const trim=['#7b5ea7','#3d8bfd','#ef5da8','#57d977','#f28c28']
  for(let i=0;i<5;i++){
    const bx=-21+i*10.5, bh=15+((i*7)%9)
    if(i===2) continue
    box(g,9,bh,7,cols[i],bx,bh/2,-11.5)
    box(g,9.6,1.1,7.6,trim[i],bx,bh+0.55,-11.5)
    for(let r=0;r<Math.floor(bh/3.2);r++)for(let c=0;c<3;c++){
      const lit=(r+c+i)%3!==0
      const win=box(g,1.7,1.5,0.22,lit?'#ffe9a8':'#26315e',bx-2.7+c*2.7,3.2+r*3.2,-7.9)
      if(lit) win.material=new T.MeshBasicMaterial({color:(r+c)%2?'#ffe9a8':'#fff3cf'})}
    for(let r=0;r<Math.floor(bh/2.2);r++) box(g,9.1,0.16,0.14,trim[i],bx,1.6+r*2.2,-7.92)
    for(let s=0;s<5;s++){const aw=box(g,1.7,0.28,3.2,s%2?'#f4e8ff':trim[i],bx-3.4+s*1.7,5.9,-6.1); aw.rotation.x=0.3}
    box(g,7.6,3.6,0.25,'#ffe9a8',bx,3.4,-7.85).material=new T.MeshBasicMaterial({color:'#ffdf9e'})
  }
  const sk=sign('PASAR MALAM',7.6,1.7,'#2a1c4e','#ffe9a8',150); sk.position.set(21,12.6,-7.7); g.add(sk)
  // warung Bu Tini kiri, lampu hangat
  box(g,9.0,6.6,5.8,'#8a5f33',-15.5,3.3,-6.6)
  box(g,9.8,0.5,6.6,'#2e7d4f',-15.5,6.9,-6.6)
  const awn=box(g,9.6,0.3,3.6,'#e8392c',-15.5,5.8,-3.4); awn.rotation.x=0.32
  for(let s=0;s<6;s++){const st=box(g,1.55,0.34,3.6,s%2?'#ffffff':'#e8392c',-19.4+s*1.58,5.82,-3.4); st.rotation.x=0.32}
  box(g,7.2,3.6,0.25,'#fff3cf',-15.5,3.0,-3.65).material=new T.MeshBasicMaterial({color:'#fff0c4'})
  for(let i=0;i<6;i++) box(g,0.95,1.2,0.2,['#c96a2e','#6aa84f','#e8a83c','#b03a2e','#d98a4e','#57d977'][i],-18.2+i*1.1,2.3,-3.45)
  for(let i=0;i<4;i++){const jar=new T.Mesh(new T.CylinderGeometry(0.5,0.5,1.1,12),mat(['#f2c14e','#ef5da8','#57d977','#3d8bfd'][i])); jar.position.set(-17.6+i*1.45,4.15,-3.5); g.add(jar)}
  const ws=sign('WARUNG BU TINI',8.2,1.6,'#2e7d4f','#ffffff',150); ws.position.set(-15.5,7.9,-4.6); g.add(ws)
  const warungLamp=new T.Mesh(new T.SphereGeometry(0.62,14,10),new T.MeshBasicMaterial({color:'#ffe9a8'})); warungLamp.position.set(-15.5,5.1,-2.9); g.add(warungLamp)
  const warungGlow=new T.Mesh(new T.SphereGeometry(3.4,18,12),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.2})); warungGlow.position.copy(warungLamp.position); g.add(warungGlow)
  // menara jam tengah malam
  box(g,5.8,26,5.8,'#4a3a6e',0,13,-12.5)
  for(let r=0;r<8;r++) box(g,5.9,0.18,0.16,'#7b5ea7',0,2.4+r*3.0,-9.55)
  box(g,3.2,5.2,0.3,'#2a1c4e',0,2.6,-9.5)
  const roof=new T.Mesh(new T.ConeGeometry(4.8,5.8,4),mat('#31556e')); roof.position.set(0,30,-12.5); roof.rotation.y=D(45); g.add(roof)
  const face=new T.Mesh(new T.CylinderGeometry(2.6,2.6,0.4,28),mat('#fff3cf')); face.rotation.x=Math.PI/2; face.position.set(0,22.3,-9.55); g.add(face)
  face.material=new T.MeshBasicMaterial({color:'#fff3cf'})
  const ring=new T.Mesh(new T.TorusGeometry(2.65,0.24,10,32),mat('#c9a24a')); ring.position.set(0,22.3,-9.42); g.add(ring)
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2; box(g,0.22,0.5,0.15,'#22242c',Math.sin(a)*1.95,22.3+Math.cos(a)*1.95,-9.3)}
  const handH=box(g,0.32,1.6,0.18,'#22242c',0,22.9,-9.28)
  const handM=box(g,0.24,2.25,0.18,'#e8392c',0,23.25,-9.24)
  const bell=new T.Mesh(new T.SphereGeometry(1.05,16,12),mat('#c9a24a')); bell.scale.y=1.15; bell.position.set(0,26.9,-9.8); g.add(bell)
  // lapak pasar kanan + lentera gantung
  box(g,6.4,6.2,5.2,'#5e3a5a',14.8,3.1,-5.4)
  box(g,7.2,0.6,6.0,'#ef5da8',14.8,6.5,-5.4)
  box(g,4.6,2.8,0.25,'#fff3cf',14.8,3.9,-2.75).material=new T.MeshBasicMaterial({color:'#ffe9a8'})
  for(let i=0;i<5;i++){const fruit=new T.Mesh(new T.SphereGeometry(0.55,12,10),mat(['#f28c28','#e8392c','#57d977','#ffd94a','#ef5da8'][i])); fruit.position.set(12.9+i*0.95,2.2,-2.4); g.add(fruit)}
  const ps=sign('LAPAK BINTANG',6.6,1.5,'#2a1c4e','#ffe9a8',150); ps.position.set(14.8,7.6,-3.4); g.add(ps)
  const lanterns=[]
  for(let i=0;i<7;i++){
    const lx=-18+i*6, ly=12.5+Math.sin(i*1.2)*0.7
    box(g,0.1,2.2,0.1,'#39405e',lx,ly+1.6,-3.2)
    const lan=new T.Mesh(new T.SphereGeometry(0.62,14,10),new T.MeshBasicMaterial({color:['#ffd94a','#ef5da8','#57d977','#3d8bfd'][i%4]}))
    lan.scale.y=0.85; lan.position.set(lx,ly,-3.2); g.add(lan); lanterns.push(lan)}
  const bulbs=[]
  for(const lx of[-19,-8.8,7,19]){
    box(g,0.32,10.5,0.32,'#222a44',lx,5.25,-0.4); box(g,2.4,0.28,0.28,'#222a44',lx+(lx<0?1:-1),10.4,-0.4)
    const bulb=new T.Mesh(new T.SphereGeometry(0.55,14,10),new T.MeshBasicMaterial({color:'#fff3cf'})); bulb.position.set(lx+(lx<0?2.1:-2.1),10.1,-0.4); g.add(bulb); bulbs.push(bulb)
    const glow=new T.Mesh(new T.SphereGeometry(2.4,16,12),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.14})); glow.position.copy(bulb.position); g.add(glow)}
  for(const px of[-11,11,-23,23]){box(g,0.55,4.4,0.55,'#4a3520',px,2.2,-1.4);
    const leaf=new T.Mesh(new T.SphereGeometry(2.4,14,10),mat('#1f5a3c')); leaf.position.set(px,6.4,-1.4); g.add(leaf);
    const leaf2=new T.Mesh(new T.SphereGeometry(1.6,14,10),mat('#2e7d4f')); leaf2.position.set(px+1.2,7.5,-1.4); g.add(leaf2)}
  box(g,6.2,0.4,2.2,'#8a6a42',-6.5,1.9,-1.8)
  const back=box(g,6.2,2.4,0.35,'#8a6a42',-6.5,3.4,-2.8); back.rotation.x=-0.22
  for(const dx of[-2.6,2.6]) box(g,0.4,1.9,1.9,'#6d5330',-6.5+dx,0.95,-1.8)
  // bulan + bintang
  const moon=new T.Mesh(new T.SphereGeometry(2.5,20,14),new T.MeshBasicMaterial({color:'#fff3cf'})); moon.position.set(17,27,-17); g.add(moon)
  const moonGlow=new T.Mesh(new T.SphereGeometry(4.8,18,12),new T.MeshBasicMaterial({color:'#ffe9a8',transparent:true,opacity:0.22})); moonGlow.position.copy(moon.position); g.add(moonGlow)
  const stars=[]
  for(let i=0;i<46;i++){
    const s=new T.Mesh(new T.SphereGeometry(0.16+((i*13)%10)/40,8,6),new T.MeshBasicMaterial({color:i%3?'#ffffff':'#ffe9a8'}))
    s.position.set(-25+((i*67)%500)/10,17+((i*41)%150)/10,-17.5); g.add(s); stars.push(s)}
  const clouds=[]
  for(let i=0;i<5;i++){const cl=new T.Group();
    for(const [dx,dy,r] of [[0,0,2.1],[2.2,0.4,1.45],[-2.2,0.3,1.35]]){
      const s=new T.Mesh(new T.SphereGeometry(r,14,10),new T.MeshBasicMaterial({color:'#8a9cc9',transparent:true,opacity:0.75}))
      s.position.set(dx,dy,0); s.scale.y=0.5; cl.add(s)}
    cl.position.set(-19+i*9.5,24.5+((i*37)%50)/10,-16); g.add(cl); clouds.push(cl)}
  g.userData={carried:true,bulbs,handH,handM,bell,clouds,moon,stars,lanterns,warungGlow}
  texturize(g); return g
}
function gelembung(col='#8fd8ff',r=1.6){
  const g=new T.Group()
  const shell=new T.Mesh(new T.SphereGeometry(r,22,16),new T.MeshBasicMaterial({color:col,transparent:true,opacity:0.32}))
  g.add(shell)
  const rim=new T.Mesh(new T.TorusGeometry(r*0.99,0.07,8,36),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.75}))
  g.add(rim)
  const hi=new T.Mesh(new T.SphereGeometry(r*0.22,10,8),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.9}))
  hi.position.set(-r*0.42,r*0.45,r*0.78); g.add(hi)
  const core=new T.Mesh(new T.SphereGeometry(r*0.34,14,10),new T.MeshBasicMaterial({color:col}))
  g.add(core)
  g.userData={carried:true,shell,core}; return g
}
function warungAwan(){
  const g=new T.Group()
  for(const [dx,dy,r] of [[0,0,2.6],[2.6,0.3,1.8],[-2.6,0.2,1.7],[1.2,-0.7,1.9],[-1.3,-0.6,1.8]]){
    const s=new T.Mesh(new T.SphereGeometry(r,16,12),new T.MeshBasicMaterial({color:'#f4f8ff',transparent:true,opacity:0.96}))
    s.position.set(dx,dy,0); s.scale.y=0.55; g.add(s)}
  box(g,5.6,3.2,3.4,'#ffe2a8',0,2.6,-0.4)
  const roof=box(g,6.4,0.4,4.2,'#e8392c',0,4.5,-0.4); roof.rotation.z=0.04
  for(let s=0;s<5;s++){const st=box(g,1.25,0.42,4.2,s%2?'#ffffff':'#e8392c',-2.5+s*1.25,4.52,-0.4); st.rotation.z=0.04}
  box(g,4.4,2.0,0.25,'#fff3cf',0,2.7,1.35).material=new T.MeshBasicMaterial({color:'#fff0c4'})
  const pot=new T.Mesh(new T.CylinderGeometry(1.05,0.85,1.3,16),mat('#9aa0aa',0.4)); pot.position.set(-1.3,1.9,1.7); g.add(pot)
  for(let i=0;i<3;i++){const steam=new T.Mesh(new T.SphereGeometry(0.4,10,8),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.7}))
    steam.position.set(-1.7+i*0.45,3.0+i*0.35,1.8); g.add(steam)}
  const sg=sign('BAKSO AWAN',4.8,1.1,'#2e7d4f','#ffffff',150); sg.position.set(0,5.6,0.6); g.add(sg)
  g.userData={carried:true}; texturize(g); return g
}
function bakso(){
  const g=new T.Group()
  const ball=new T.Mesh(new T.SphereGeometry(1.05,18,14),mat('#a8763e')); g.add(ball)
  for(let i=0;i<6;i++){const a=i/6*Math.PI*2
    const dot=new T.Mesh(new T.SphereGeometry(0.16,8,6),mat('#6aa84f')); dot.position.set(Math.cos(a)*0.85,0.55,Math.sin(a)*0.85); g.add(dot)}
  const wingL=box(g,1.7,0.14,0.8,'#ffffff',-1.55,0.45,0); wingL.rotation.z=0.5
  const wingR=box(g,1.7,0.14,0.8,'#ffffff',1.55,0.45,0); wingR.rotation.z=-0.5
  box(g,0.18,0.26,0.1,'#14161c',-0.35,0.25,0.98); box(g,0.18,0.26,0.1,'#14161c',0.35,0.25,0.98)
  const smile=new T.Mesh(new T.TorusGeometry(0.34,0.08,8,18,Math.PI),mat('#5a3520')); smile.position.set(0,-0.05,0.98); smile.rotation.z=Math.PI; g.add(smile)
  g.userData={carried:true,wingL,wingR}; texturize(g); return g
}
function tanggaAwan(){
  const g=new T.Group()
  for(let i=0;i<8;i++){
    const step=box(g,3.4,0.42,1.7,i%2?'#bfe8ff':'#ffffff',0,0.8+i*1.55,-i*0.9)
    step.material=new T.MeshBasicMaterial({color:i%2?'#bfe8ff':'#ffffff'})}
  for(const dx of[-1.85,1.85]){
    const rail=box(g,0.28,13.5,0.28,'#ffd94a',dx,6.2,-3.1); rail.rotation.x=0.53}
  for(const [dx,dy,dz,r] of [[0,13.6,-7.2,2.4],[2.4,14.0,-7.2,1.6],[-2.4,13.9,-7.2,1.5]]){
    const s=new T.Mesh(new T.SphereGeometry(r,16,12),new T.MeshBasicMaterial({color:'#f4f8ff',transparent:true,opacity:0.96}))
    s.position.set(dx,dy,dz); s.scale.y=0.55; g.add(s)}
  g.userData={carried:true}; texturize(g); return g
}
function ikan(){
  const g=new T.Group()
  const body=new T.Mesh(new T.SphereGeometry(1.35,18,14),mat('#3d8bfd')); body.scale.set(1.55,0.85,0.6); g.add(body)
  const tail=box(g,1.3,1.7,0.22,'#f28c28',-2.35,0,0); tail.rotation.z=0.0
  const fin=box(g,1.1,0.9,0.18,'#f28c28',-0.2,1.15,0); fin.rotation.z=-0.4
  for(const dz of[-0.62,0.62]){const wing=box(g,1.5,0.14,0.85,'#bfe8ff',0.2,0.35,dz*1.5); wing.rotation.x=dz>0?-0.6:0.6}
  box(g,0.2,0.3,0.12,'#14161c',1.55,0.3,0.62); box(g,0.2,0.3,0.12,'#14161c',1.55,0.3,-0.62)
  for(let i=0;i<3;i++){const stripe=new T.Mesh(new T.TorusGeometry(0.95-i*0.14,0.12,8,24),mat('#ffd94a'))
    stripe.position.set(0.7-i*0.75,0,0); stripe.rotation.y=Math.PI/2; stripe.scale.y=0.9; g.add(stripe)}
  g.userData={carried:true,tail}; texturize(g); return g
}
function jamWeker(){
  const g=new T.Group()
  const body=new T.Mesh(new T.CylinderGeometry(3.1,3.1,1.3,30),mat('#e8392c')); body.rotation.x=Math.PI/2; body.position.y=4.6; g.add(body)
  const face=new T.Mesh(new T.CylinderGeometry(2.65,2.65,1.4,30),mat('#ffffff')); face.rotation.x=Math.PI/2; face.position.set(0,4.6,0.08); g.add(face)
  face.material=new T.MeshBasicMaterial({color:'#ffffff'})
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2; box(g,0.24,0.55,0.18,'#22242c',Math.sin(a)*2.05,4.6+Math.cos(a)*2.05,0.85)}
  const handH=box(g,0.34,1.7,0.2,'#22242c',0,5.25,0.88)
  const handM=box(g,0.26,2.3,0.2,'#e8392c',0,5.6,0.92)
  const bells=[]
  for(const dx of[-2.5,2.5]){
    const arm=box(g,0.3,2.0,0.3,'#9aa0aa',dx*0.82,7.9,0); arm.rotation.z=dx>0?-0.6:0.6
    const bell=new T.Mesh(new T.SphereGeometry(1.25,16,12),mat('#c9a24a',0.35)); bell.scale.y=0.8; bell.position.set(dx,8.9,0); g.add(bell); bells.push(bell)}
  const hammer=box(g,0.3,1.6,0.3,'#5a4630',0,8.4,0)
  const knob=new T.Mesh(new T.SphereGeometry(0.55,12,10),mat('#c9a24a',0.35)); knob.position.set(0,9.3,0); g.add(knob)
  const legs=[]
  for(const dx of[-1.7,1.7]){const leg=box(g,0.55,2.4,0.55,'#5a4630',dx,1.1,0); legs.push(leg)
    box(g,1.3,0.5,1.1,'#22242c',dx,0.25,0.25)}
  box(g,0.2,0.3,0.12,'#14161c',-0.75,4.95,0.85); box(g,0.2,0.3,0.12,'#14161c',0.75,4.95,0.85)
  g.userData={carried:true,bells,hammer,legs,handH,handM}; texturize(g); return g
}
function perpustakaan(){
  const g=new T.Group()
  box(g,17,15,6,'#4a3520',0,7.5,-3)
  box(g,18,1.2,7,'#2e7d4f',0,15.6,-3)
  const roof=new T.Mesh(new T.ConeGeometry(11.5,5.5,4),mat('#31556e')); roof.position.set(0,18.8,-3); roof.rotation.y=D(45); roof.scale.z=0.55; g.add(roof)
  for(let r=0;r<6;r++) box(g,17.1,0.2,0.16,'#6d5330',0,1.8+r*2.4,0.05)
  for(const wx of[-5.8,5.8]){
    box(g,3.6,5.4,0.4,'#2a1c14',wx,9.6,0.1)
    const win=box(g,2.9,4.7,0.45,'#ffe9a8',wx,9.6,0.15); win.material=new T.MeshBasicMaterial({color:'#ffe9a8'})
    box(g,0.35,4.7,0.5,'#2a1c14',wx,9.6,0.2); box(g,2.9,0.35,0.5,'#2a1c14',wx,9.6,0.2)
    for(let i=0;i<4;i++) box(g,0.55,1.7,0.3,['#e8392c','#3d8bfd','#57d977','#f2c14e'][i],wx-1.0+i*0.68,8.1,0.42)}
  const sg=sign('PERPUSTAKAAN',11,1.9,'#2a1c14','#ffe9a8',150); sg.position.set(0,13.6,0.5); g.add(sg)
  box(g,4.6,8.6,0.5,'#2a1c14',0,4.3,0.1)
  const glowDoor=box(g,3.8,8.0,0.55,'#ffd98a',0,4.0,0.16); glowDoor.material=new T.MeshBasicMaterial({color:'#ffd98a'})
  const door=box(g,3.8,8.0,0.35,'#7a5230',-1.9,4.0,0.55)
  box(g,0.9,1.4,0.2,'#c9a24a',0,0.7,0)
  const lampL=new T.Mesh(new T.SphereGeometry(0.6,14,10),new T.MeshBasicMaterial({color:'#ffe9a8'})); lampL.position.set(-3.4,8.6,0.8); g.add(lampL)
  const lampR=lampL.clone(); lampR.position.x=3.4; g.add(lampR)
  const glow=new T.Mesh(new T.SphereGeometry(5.2,18,12),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.18})); glow.position.set(0,6,1.6); g.add(glow)
  for(const px of[-8.6,8.6]){box(g,0.6,5.2,0.6,'#4a3520',px,2.6,0.6)
    const leaf=new T.Mesh(new T.SphereGeometry(2.5,14,10),mat('#1f5a3c')); leaf.position.set(px,7.4,0.6); g.add(leaf)}
  box(g,10,0.7,3.4,'#6d7488',0,0.35,2.2)
  g.userData={carried:true,door,glowDoor,glow}; texturize(g); return g
}
function jaring(){
  const g=new T.Group()
  const pole=box(g,0.28,7.5,0.28,'#8a6a42',0,3.2,0); pole.rotation.z=0.5
  const ring=new T.Mesh(new T.TorusGeometry(1.9,0.14,10,30),mat('#c9a24a',0.4)); ring.position.set(2.1,6.6,0); g.add(ring)
  for(let i=-2;i<=2;i++){box(g,0.07,3.6,0.07,'#ffffff',2.1+i*0.72,6.6,0.05); box(g,3.6,0.07,0.07,'#ffffff',2.1,6.6+i*0.72,0.05)}
  g.userData={carried:true}; texturize(g); return g
}
function kantong(){
  const g=new T.Group()
  const bag=new T.Mesh(new T.SphereGeometry(1.9,16,12),mat('#d9a84e')); bag.scale.set(1,1.2,0.85); bag.position.y=2.0; g.add(bag)
  const knot=new T.Mesh(new T.CylinderGeometry(0.55,0.85,1.0,12),mat('#a8763e')); knot.position.y=4.5; g.add(knot)
  const bub=new T.Mesh(new T.SphereGeometry(0.8,14,10),new T.MeshBasicMaterial({color:'#8fd8ff',transparent:true,opacity:0.55})); bub.position.set(0,3.4,1.2); g.add(bub)
  g.userData={carried:true}; texturize(g); return g
}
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
export default {
  async create({THREE,scene,render}){
    setThree(THREE); await loadFonts()
    await loadModels(['rumah_kampung','house_suburban','pagar_kebun','mailbox','flower_planter'])
    const w=world({kind:'suburb',theme:'night',seed:5353,clearStage:{x:0,z:0,rx:38,rz:30}})
    scene.add(w.root); w.root.visible=false; scene.fog=w.fog
    const S={mood:w.mood,mouth:await loadMouth(),world:w}
    const L=life(w,{people:0,cars:0,seed:53,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
    const C=(o)=>{const c=Classic(o); scene.add(c.root); return c}
    S.mamad=C({name:'mamad',skin:'#c98d5f',top:{kind:'hoodie',color:'#f06423'},pants:{kind:'jeans',color:'#2b3a55',shoes:'#f2f2f2',sole:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:0.95,seed:11})
    S.tini=C({name:'bu-tini',skin:'#d3ab88',top:{kind:'pedagang',color:'#3e9e4f'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'bob',color:'#2a1c14'},scale:0.92,seed:61})
    S.sinta=C({name:'sinta-guru',skin:'#d3ab88',top:{kind:'tee',color:'#ef5da8'},pants:{kind:'skirt',color:'#7b2d8b',shoes:'#ffffff',sole:'#e8392c'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.95,seed:23})
    S.budi=C({name:'budi-sopir',skin:'#c98d5f',top:{kind:'tee',color:'#3d8bfd'},pants:{kind:'jeans',color:'#3a3f4a',shoes:'#ffffff'},hair:{style:'messy',color:'#1d1a1c'},scale:0.94,seed:37})
    S.nelayan=C({name:'nelayan-tua',skin:'#b98b68',body:'elder',top:{kind:'tee',color:'#0e7c86'},pants:{kind:'jeans',color:'#4a3a2e',shoes:'#3a2c20',sole:'#ffffff'},hair:{style:'short',color:'#e8e8e8'},scale:0.94,seed:88})
    S.nelayan.wear('beard','#f2f2f2')
    S.pedagang=C({name:'pedagang-pasar',skin:'#d3ab88',top:{kind:'pedagang',color:'#f28c28'},pants:{kind:'jeans',color:'#31556e',shoes:'#ffffff'},hair:{style:'short',color:'#2a1c14'},scale:0.95,seed:71})
    S.all=[S.mamad,S.tini,S.sinta,S.budi,S.nelayan,S.pedagang,...L.people]
    S.kota=kotaMalam(); scene.add(S.kota)
    S.perpus=perpustakaan(); scene.add(S.perpus)
    S.warungAwan=warungAwan(); scene.add(S.warungAwan)
    S.bakso1=bakso(); scene.add(S.bakso1)
    S.bakso2=bakso(); scene.add(S.bakso2)
    S.tangga=tanggaAwan(); scene.add(S.tangga)
    S.ikan1=ikan(); scene.add(S.ikan1)
    S.ikan2=ikan(); scene.add(S.ikan2)
    S.weker=jamWeker(); scene.add(S.weker)
    S.angkot=angkot(); scene.add(S.angkot)
    S.kucing=kucing(); scene.add(S.kucing)
    S.jaring=jaring(); scene.add(S.jaring)
    S.kantong=kantong(); scene.add(S.kantong)
    S.spark=sparkleBesar(); scene.add(S.spark)
    S.bubbles=[gelembung('#8fd8ff',1.7),gelembung('#ffb8e0',1.35),gelembung('#ffe98a',1.5),gelembung('#a8ffc9',1.25),gelembung('#c9b8ff',1.45),gelembung('#ffc98a',1.2)]
    S.bubbles.forEach(b=>scene.add(b))
    const key=new THREE.DirectionalLight(0xfff0d0,1.05); key.position.set(-14,24,14); scene.add(key)
    const fill=new THREE.DirectionalLight(0xffd9a0,0.6); fill.position.set(14,10,14); scene.add(fill)
    const rim=new THREE.DirectionalLight(0x8fb8e8,0.65); rim.position.set(0,18,-16); scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xaebcff,0x3a3468,0.8))
    const mkSign=(txt,bg,fg,w=10.5)=>{const s=sign(txt,w,2.0,bg,fg,165); s.userData.carried=true; scene.add(s); return s}
    S.signs=[
      mkSign('MIMPI BOCOR KE JALANAN!','#2a1c4e','#ffe9a8',13),
      mkSign('GELEMBUNG MIMPI MELAYANG','#31556e','#bfe8ff',13),
      mkSign('BINTANG IKUT BINGUNG','#2a1c4e','#ffffff',12),
      mkSign('MIMPI BU TINI MENDARAT','#2e7d4f','#ffe9a8',12.5),
      mkSign('BAKSO BISA TERBANG!','#e8392c','#ffffff',11.5),
      mkSign('BAKSO NGEJAR SENDOK!','#b03a2e','#ffe9a8',12),
      mkSign('MIMPI SOPIR NUTUP JALAN','#31556e','#ffe9a8',13),
      mkSign('KUCING RAKSASA TIDUR','#e8933c','#ffffff',12.5),
      mkSign('SOPIR IKUT MENDENGKUR','#2a1c4e','#bfe8ff',12.5),
      mkSign('TANGGA MENUJU AWAN','#7b5ea7','#ffffff',12),
      mkSign('GURU NGAJAR BULAN','#ef5da8','#ffffff',11.5),
      mkSign('IKAN TERBANG KELUAR!','#0e7c86','#ffffff',12),
      mkSign('IKAN BERENANG DI PASAR','#31556e','#bfe8ff',13),
      mkSign('UMPAN DARI BINTANG','#f28c28','#ffffff',11.5),
      mkSign('JAM WEKER RAKSASA!','#e8392c','#ffe9a8',12),
      mkSign('MIMPI GUE NGEJAR GUE!','#b03a2e','#ffffff',12.5),
      mkSign('GUE LARI KELILING PASAR','#e8392c','#ffe9a8',13),
      mkSign('WARGA BANTU NANGKAP','#2e7d4f','#ffffff',12.5),
      mkSign('JARING + KANTONG!','#31556e','#ffe9a8',11.5),
      mkSign('KOTA MULAI TENANG','#2a1c4e','#bfe8ff',12),
      mkSign('GELEMBUNG KE PERPUSTAKAAN','#4a3520','#ffe9a8',14),
      mkSign('LAMPUNYA NYALA SENDIRI','#2a1c4e','#ffe9a8',13),
      mkSign('SIAPA MANGGIL NAMA GUE?','#b03a2e','#ffe9a8',13.5),
    ]
    S.props=[S.kota,S.perpus,S.warungAwan,S.bakso1,S.bakso2,S.tangga,S.ikan1,S.ikan2,S.weker,S.angkot,S.kucing,
      S.jaring,S.kantong,S.spark,...S.bubbles,...S.signs]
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
    const point=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[14+a,8],armR:[112+sway(1,5),-4],head:[-13+sway(2,2),ry,0],torso:[3,sway(3,3),0]});breathe(c,ry)}
    const shrug=(c,ry)=>{const a=sway(ry,5);c.pose({armL:[62+a,42],armR:[62-a,42],head:[4,ry,sway(1,4)],torso:[2,0,sway(2,2)]});breathe(c,ry)}
    const gest=(c,ry)=>{const a=sway(ry,6);c.pose({armL:[48+a,26],armR:[48-a,26],head:[-4+sway(1,3),ry,sway(2,3)],torso:[2,sway(3,3),0]});breathe(c,ry)}
    const clap=(c,ry)=>{const a=Math.sin(t*9+ry)*16;c.pose({armL:[86+a,20],armR:[86-a,20],head:[-8+sway(1,2),ry,0],torso:[2,0,0]});breathe(c,ry)}
    const wave=(c,ry)=>{const a=Math.sin(t*7+ry)*18;c.pose({armL:[16,10],armR:[150+a,14],head:[-6+sway(1,2),ry,sway(2,3)],torso:[2,0,sway(3,2)]});breathe(c,ry)}
    const sleepy=(c,ry)=>{const a=Math.sin(t*1.6)*7;c.pose({armL:[30+a,14],armR:[30-a,14],head:[14+a,ry,8+sway(2,3)],torso:[9,0,sway(3,3)]});breathe(c,ry)}
    const carry=(c,ry)=>{const a=sway(ry,2);c.pose({armL:[66+a,24],armR:[66-a,24],head:[-4+sway(1,2),ry,sway(2,2)],torso:[3,0,0]});breathe(c,ry)}
    const run=(c,ry)=>{const a=Math.sin(t*11)*38;c.pose({armL:[70+a,18],armR:[70-a,18],head:[-8+sway(1,2),ry,sway(2,2)],torso:[13,sway(3,3),0]})}
    const acts=[['mimpi','bocor'],['Gelembung','melayang'],['Bintang-bintang','bingung'],['mendarat','plaza'],['Warung','terbang'],['Bakso','mengejar'],['sopir','menutup'],['Kucing','tidur'],['berhenti','mendengkur'],['Tangga','awan'],['mengajar','bulan'],['Ikan','keluar'],['berenang','pasar'],['menjual','bintang'],['weker','berdering'],['mimpi','mengejar'],['lari','berteriak'],['membantu','menangkap'],['jaring','kantong'],['masuk','tenang'],['mengalir','perpustakaan'],['lampunya','menyala'],['terbuka','memanggil']]
    const n=d.cut(acts[k][0],acts[k][1])
    d.actionAt(acts[k][0],'a1x',()=>{}); d.actionAt(acts[k][1],'a2x',()=>{})
    const K=S.kota.userData
    K.clouds.forEach((cl,i)=>{cl.position.x=-19+i*9.5+Math.sin(t*0.25+i*1.7)*1.3})
    K.stars.forEach((s,i)=>{s.scale.setScalar(0.75+0.45*Math.abs(Math.sin(t*2.4+i*1.3)))})
    K.lanterns.forEach((l,i)=>{l.position.y=12.5+Math.sin(i*1.2)*0.7+Math.sin(t*1.8+i)*0.22})
    K.warungGlow.material.opacity=0.16+Math.sin(t*4)*0.05
    K.handM.rotation.z=-t*0.5; K.handH.rotation.z=-t*0.04
    S.kucing.userData.tail.rotation.z=0.7+Math.sin(t*4.2)*0.22
    for(const b of [S.bakso1,S.bakso2]){const f=Math.sin(t*16)*0.55;b.userData.wingL.rotation.z=0.5+f;b.userData.wingR.rotation.z=-0.5-f}
    S.ikan1.userData.tail.rotation.y=Math.sin(t*9)*0.4; S.ikan2.userData.tail.rotation.y=Math.sin(t*9+2)*0.4
    S.spark.userData.parts.forEach(s=>{const u=s.userData,rr=u.r*(0.82+0.18*Math.sin(t*3.4+u.ph))
      s.position.set(Math.cos(u.a)*rr,Math.sin(u.a)*rr,0); s.scale.setScalar(0.8+0.4*Math.sin(t*6+u.ph))})
    S.spark.userData.core.scale.setScalar(1+Math.sin(t*5)*0.22)
    S.bubbles.forEach((b,i)=>{b.userData.core.scale.setScalar(1+Math.sin(t*3+i*1.4)*0.18)})
    const wide=(side=1)=>cam([side*2.2-bp*0.6*side,7.4-bp*0.5,22-bp*1.6],[-0.8,5.8,-1.5],62)
    const inCam=(side=1)=>cam([side*1.0-bp*0.5*side-0.8,7.6-bp*0.3,24.5-bp*1.3],[-0.9,7.0,-2],62)
    const base=(sgn)=>{put(S.kota,0,0,0); put(S.signs[k],0,15.6,-4)}
    const floatBubbles=(list)=>{list.forEach(([i,x,y,z,s],j)=>put(S.bubbles[i],x+Math.sin(t*0.9+j*1.7)*0.7,y+Math.sin(t*1.6+j*2.1)*0.55,z,0,s))}

    if(k===0){base()
      floatBubbles([[0,-7,11.5,1,1],[1,5.5,13,0,0.9],[2,0.5,14.5,-2,0.8],[3,9.5,10.5,2,0.85]])
      show(S.mamad,-2.2,0,6.8,16,F(n,['oh','shock','scared'])); up(S.mamad,14)
      show(S.tini,3.4,0,5.2,-14,F(n,['oh','shock','oh'])); lookUp(S.tini,-12)
      show(S.budi,-7.6,0,5.4,18,F(n,['oh','shock','oh'])); gest(S.budi,16)
      wide(-1)
    }else if(k===1){base()
      floatBubbles([[0,-8.5,12.5,0,1.1],[1,-2.5,14.5,-2,1],[2,3.5,12,1,1.05],[3,8.5,14,-1,0.9],[4,0,10.8,2.5,0.85],[5,6.5,10.2,3,0.8]])
      show(S.mamad,-3.6,0,7.0,16,F(n,['oh','shock','oh'])); point(S.mamad,22)
      show(S.sinta,2.2,0,5.4,-14,F(n,['oh','happy','smile'])); lookUp(S.sinta,-12)
      wide(1)
    }else if(k===2){base()
      put(S.spark,8.5,19.5,-3,0,1.1)
      floatBubbles([[0,-6,12,0,0.9],[1,2,13.5,-1,0.85]])
      show(S.mamad,-2.6,0,6.8,14,F(n,['oh','shock','oh'])); shrug(S.mamad,12)
      show(S.tini,3.2,0,5.4,-14,F(n,['oh','shock','oh'])); lookUp(S.tini,-12)
      wide(-1)
    }else if(k===3){base()
      put(S.warungAwan,3.8,5.6-bp*1.6,-1.5,0,1.0)
      floatBubbles([[1,-6.5,12.5,0,0.9],[2,9,13,-2,0.8]])
      show(S.tini,-3.4,0,6.4,16,F(n,['oh','happy','laugh'])); wave(S.tini,14)
      show(S.mamad,-8.4,0,5.4,18,F(n,['oh','shock','oh'])); lookUp(S.mamad,16)
      wide(1)
    }else if(k===4){base()
      put(S.warungAwan,-4.6,5.2,-1.8,0,1.05)
      put(S.bakso1,2.6+Math.sin(t*2.2)*1.2,9.6+Math.sin(t*3.1)*0.7,2.2,0,1.0)
      put(S.bakso2,6.4+Math.cos(t*1.9)*1.0,7.8+Math.cos(t*2.7)*0.6,3.4,0,0.8)
      show(S.tini,0.6,0,6.2,-12,F(n,['happy','laugh','happy'])); gest(S.tini,-10)
      show(S.mamad,5.6,0,7.4,-16,F(n,['oh','shock','oh'])); lookUp(S.mamad,-14)
      wide(-1)
    }else if(k===5){base()
      put(S.bakso1,-1.5+bp*6.5,7.6+Math.sin(t*5)*0.6,3.6,0,1.15)
      put(S.bakso2,-4.5+bp*6.0,9.4+Math.cos(t*4.4)*0.5,1.6,0,0.85)
      show(S.mamad,3.4,Math.abs(Math.sin(t*10))*0.35,6.0,-18,F(n,['scared','shock','scared'])); run(S.mamad,-16)
      S.mamad.airborne=true; S.mamad.touching=true
      show(S.tini,-4.6,0,5.6,16,F(n,['oh','laugh','happy'])); clap(S.tini,14)
      wide(1)
    }else if(k===6){base()
      put(S.kucing,3.6,0,1.2,-18,2.6); S.kucing.rotation.z=0.05
      put(S.angkot,-8.6,0,3.2,0,0.85)
      show(S.budi,-3.2,0,7.2,16,F(n,['oh','shock','oh'])); gest(S.budi,14)
      show(S.mamad,8.8,0,6.6,-16,F(n,['oh','shock','oh'])); shrug(S.mamad,-14)
      wide(-1)
    }else if(k===7){base()
      put(S.kucing,3.4,0,0.8,-24,2.5); S.kucing.rotation.z=0.06
      floatBubbles([[3,7.5,11,0,0.9],[4,-7,12,-1,0.85]])
      show(S.mamad,-5.8,0,7.4,18,F(n,['oh','shock','oh'])); lookUp(S.mamad,16)
      show(S.budi,-1.0,0,5.4,-12,F(n,['oh','smile','happy'])); gest(S.budi,-10)
      wide(1)
    }else if(k===8){base()
      put(S.angkot,5.2,0,1.4,0,0.9)
      put(S.kucing,-4.8,0,1.8,-20,2.2)
      show(S.budi,0.6,0,7.0,10,F(n,['oh','sad','oh'])); sleepy(S.budi,8)
      show(S.mamad,8.2,0,7.2,-16,F(n,['oh','shock','oh'])); shrug(S.mamad,-14)
      wide(-1)
    }else if(k===9){base()
      put(S.tangga,4.6,0,-1.0,0,1.0)
      floatBubbles([[0,-7,12.5,0,0.9],[5,9.5,11,2,0.8]])
      show(S.sinta,-2.2,0,6.6,16,F(n,['oh','happy','smile'])); point(S.sinta,22)
      show(S.mamad,-7.4,0,5.4,18,F(n,['oh','shock','oh'])); lookUp(S.mamad,16)
      wide(1)
    }else if(k===10){base()
      put(S.tangga,5.4,0,-2.2,0,0.95)
      put(S.spark,10.5,16.5,-3,0,0.9)
      show(S.sinta,-1.6,0,6.6,14,F(n,['determined','smile','happy'])); gest(S.sinta,12)
      show(S.mamad,3.6,0,5.4,-12,F(n,['oh','smile','happy'])); lookUp(S.mamad,-10)
      show(S.tini,-7.0,0,5.6,16,F(n,['smile','happy','smile'])); clap(S.tini,14)
      wide(-1)
    }else if(k===11){base()
      put(S.ikan1,-2+bp*7,9.8+Math.sin(t*3.4)*0.8,2.6,-8,1.05)
      put(S.ikan2,-5.5+bp*6,12.2+Math.cos(t*2.9)*0.7,0.6,-8,0.8)
      floatBubbles([[2,7.5,13,-1,0.85]])
      show(S.nelayan,-5.2,0,6.4,16,F(n,['oh','happy','laugh'])); wave(S.nelayan,14)
      show(S.mamad,4.4,0,7.0,-16,F(n,['oh','shock','oh'])); lookUp(S.mamad,-14)
      wide(1)
    }else if(k===12){base()
      put(S.ikan1,Math.sin(t*1.5)*6.5,10.6+Math.sin(t*3)*0.7,2.4,Math.cos(t*1.5)>0?-14:166,1.0)
      put(S.ikan2,Math.cos(t*1.2)*7.5,13.0+Math.cos(t*2.6)*0.6,-0.6,Math.sin(t*1.2)>0?166:-14,0.78)
      show(S.pedagang,-4.6,0,6.4,16,F(n,['oh','happy','smile'])); gest(S.pedagang,14)
      show(S.mamad,1.4,0,5.4,-12,F(n,['oh','shock','oh'])); lookUp(S.mamad,-10)
      show(S.nelayan,6.6,0,7.2,-16,F(n,['smile','laugh','happy'])); clap(S.nelayan,-14)
      wide(-1)
    }else if(k===13){base()
      put(S.spark,5.8,10.8,1.4,0,0.95)
      put(S.ikan1,-5.5,11.6+Math.sin(t*3)*0.6,1.2,-10,0.85)
      show(S.pedagang,-1.8,0,6.6,14,F(n,['determined','smile','happy'])); gest(S.pedagang,12)
      show(S.mamad,3.8,0,5.4,-14,F(n,['oh','smile','happy'])); point(S.mamad,-20)
      show(S.tini,-7.4,0,5.6,16,F(n,['smile','happy','smile'])); wave(S.tini,14)
      wide(1)
    }else if(k===14){base()
      put(S.weker,4.4,0,1.6,-6,1.05)
      S.weker.rotation.z=Math.sin(t*14)*0.045
      S.weker.userData.hammer.rotation.z=Math.sin(t*18)*0.7
      S.weker.userData.bells.forEach((b,i)=>{b.position.y=8.9+Math.sin(t*18+i*Math.PI)*0.22})
      put(S.spark,4.4,13.6,1.2,0,0.8)
      show(S.mamad,-3.8,0,6.8,16,F(n,['oh','shock','scared'])); up(S.mamad,14)
      show(S.tini,-8.6,0,5.4,18,F(n,['oh','shock','oh'])); gest(S.tini,16)
      wide(-1)
    }else if(k===15){base()
      put(S.weker,-4.6+bp*3.4,0,1.8,-10,1.0)
      S.weker.rotation.z=Math.sin(t*14)*0.05
      S.weker.userData.hammer.rotation.z=Math.sin(t*18)*0.7
      S.weker.userData.legs[0].rotation.x=Math.sin(t*10)*0.5
      S.weker.userData.legs[1].rotation.x=Math.sin(t*10+Math.PI)*0.5
      show(S.mamad,4.6,Math.abs(Math.sin(t*10))*0.35,6.8,-18,F(n,['scared','shock','scared'])); run(S.mamad,-16)
      S.mamad.airborne=true; S.mamad.touching=true
      wide(1)
    }else if(k===16){base()
      put(S.weker,-7.6+bp*7.6,0,0.8,-8,0.95)
      S.weker.rotation.z=Math.sin(t*14)*0.05
      S.weker.userData.hammer.rotation.z=Math.sin(t*18)*0.7
      S.weker.userData.legs[0].rotation.x=Math.sin(t*11)*0.55
      S.weker.userData.legs[1].rotation.x=Math.sin(t*11+Math.PI)*0.55
      show(S.mamad,-3.2+bp*7.6,Math.abs(Math.sin(t*11))*0.4,6.2,-18,F(n,['scared','shock','scared'])); run(S.mamad,-16)
      S.mamad.airborne=true; S.mamad.touching=true
      show(S.pedagang,7.8,0,5.2,-16,F(n,['oh','shock','oh'])); gest(S.pedagang,-14)
      wide(-1)
    }else if(k===17){base()
      floatBubbles([[0,-6,11,1,0.95],[1,0.5,13,-1,0.9],[2,6.5,11.5,2,0.85],[3,9.5,13.5,0,0.75]])
      show(S.mamad,-4.4,0,6.8,16,F(n,['determined','oh','smile'])); up(S.mamad,14)
      show(S.tini,0.8,0,5.4,-12,F(n,['determined','smile','happy'])); gest(S.tini,-10)
      show(S.budi,5.8,0,7.0,-16,F(n,['oh','smile','happy'])); wave(S.budi,-14)
      show(S.sinta,-9.2,0,5.2,18,F(n,['smile','happy','smile'])); clap(S.sinta,16)
      wide(1)
    }else if(k===18){base()
      put(S.jaring,-3.4,0,5.6,0,1.0); S.jaring.rotation.z=Math.sin(t*3.2)*0.14
      put(S.kantong,4.6,0,6.4,0,0.95)
      floatBubbles([[0,-1.2,11.5,2,0.9],[1,7.8,12,0,0.85],[4,-8,13,-1,0.8]])
      show(S.mamad,-5.6,0,7.0,16,F(n,['determined','oh','smile'])); carry(S.mamad,14)
      show(S.tini,1.6,0,5.4,-14,F(n,['determined','smile','happy'])); carry(S.tini,-12)
      wide(-1)
    }else if(k===19){base()
      put(S.kantong,5.8,0,5.8,0,1.05)
      put(S.jaring,-6.2,0,4.6,0,0.9)
      floatBubbles([[0,1.5,10.5-bp*2.5,2,0.75],[3,8.6,12-bp*3,1,0.7]])
      show(S.mamad,-2.2,0,6.8,14,F(n,['oh','smile','happy'])); gest(S.mamad,12)
      show(S.tini,2.8,0,5.4,-14,F(n,['smile','happy','smile'])); wave(S.tini,-12)
      show(S.budi,-7.6,0,5.6,16,F(n,['smile','happy','smile'])); gest(S.budi,14)
      wide(1)
    }else if(k===20){put(S.kota,0,0,0); put(S.signs[k],-2.5,15.6,-4)
      put(S.perpus,10.8,0,-4.6,0,0.72)
      S.perpus.userData.door.rotation.y=-0.5
      for(let i=0;i<6;i++){
        const fx=-10+i*3.4+bp*7.5, fy=12.5-i*0.9-bp*2.2+Math.sin(t*2+i*1.6)*0.4
        put(S.bubbles[i],fx,fy,1.5-i*0.5,0,0.8)}
      show(S.mamad,-5.4,0,6.8,16,F(n,['oh','shock','oh'])); point(S.mamad,22)
      show(S.tini,-0.2,0,5.4,-12,F(n,['oh','shock','oh'])); lookUp(S.tini,-10)
      wide(-1)
    }else if(k===21){put(S.kota,0,0,0); put(S.signs[k],-3.5,15.6,-4)
      put(S.perpus,6.2,0,-4.2,0,0.88)
      S.perpus.userData.door.rotation.y=-0.35-bp*0.3
      S.perpus.userData.glow.material.opacity=0.14+Math.sin(t*3.4)*0.07
      floatBubbles([[0,-7.5,12,0,0.85],[2,-2,13.5,-1,0.8]])
      show(S.mamad,-4.8,0,6.8,16,F(n,['oh','shock','scared'])); gest(S.mamad,14)
      show(S.sinta,0.2,0,5.4,-12,F(n,['oh','shock','oh'])); lookUp(S.sinta,-10)
      inCam(1)
    }else{put(S.kota,0,0,0); put(S.signs[k],-2.5,15.6,-4)
      put(S.perpus,5.4,0,-4.0,0,0.95)
      S.perpus.userData.door.rotation.y=-0.25-bp*0.85
      S.perpus.userData.glow.material.opacity=0.16+bp*0.16
      put(S.spark,5.4,9.8,0.6,0,0.85)
      floatBubbles([[1,-8.5,12.5,0,0.8],[4,11,13,-1,0.75]])
      show(S.mamad,-3.4,0,7.0,14,F(n,['oh','shock','scared'])); up(S.mamad,12)
      show(S.tini,1.4,0,5.4,-14,F(n,['oh','shock','oh'])); gest(S.tini,-12)
      inCam(-1)
    }
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(((t+i*1.31)%3.7)<0.12)})
    S.mood('night',[0,0,-2])
    S.tone='warm'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'warm',amount:0.3}); captions(env)},
}
