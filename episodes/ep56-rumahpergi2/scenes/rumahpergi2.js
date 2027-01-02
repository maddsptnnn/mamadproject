// Episode 56 Semua Rumah Kotaku Ikut Jalan! Bagian 2 — rombongan rumah berkaki kayu, macet kota, pohon tua raksasa.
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
// Rumah berkaki kayu: badan, atap, pintu berengsel, jendela berkedip, 4 kaki melangkah, dek atap.
function rumah(wall,roofCol,opts={}){
  const g=new T.Group(); const W=opts.w||7.8, H=6.4, legH=3.4
  const legs=[]
  for(const dx of[-W/2+0.9,W/2-0.9])for(const dz of[-2.1,2.1]){
    const hip=new T.Group(); hip.position.set(dx,legH,dz); g.add(hip)
    box(hip,1.15,legH,1.15,'#8a5f33',0,-legH/2,0)
    box(hip,1.8,0.55,2.0,'#6d4525',0,-legH+0.28,0.25)
    box(hip,0.95,0.5,0.95,'#a8763e',0,-0.7,0)
    legs.push(hip)}
  box(g,W+0.5,0.6,6.4,'#7a5230',0,legH+0.3,0) // lantai kayu
  box(g,W,H,5.8,wall,0,legH+0.6+H/2,0)
  for(let r=0;r<4;r++) box(g,W+0.08,0.18,0.16,roofCol,0,legH+1.4+r*1.35,2.92)
  for(const dx of[-W/2+0.35,W/2-0.35]) box(g,0.7,H,6.0,'#ffffff',dx,legH+0.6+H/2,0)
  // atap pelana: dua bidang miring + bubungan + dek depan
  const r1=box(g,W+1.6,0.45,4.6,roofCol,0,legH+0.6+H+1.15,1.55); r1.rotation.x=0.62
  const r2=box(g,W+1.6,0.45,4.6,roofCol,0,legH+0.6+H+1.15,-1.55); r2.rotation.x=-0.62
  box(g,W+1.7,0.55,0.8,'#5a3a22',0,legH+0.6+H+2.35,0)
  for(let i=0;i<6;i++){const t=box(g,0.55,0.52,4.7,'#5a3a22',-W/2+0.6+i*(W-1.2)/5,legH+0.6+H+1.2,1.55); t.rotation.x=0.62}
  box(g,W-0.8,0.45,1.9,'#a8763e',0,legH+0.6+H+0.15,3.55) // dek atap depan
  for(let i=0;i<7;i++) box(g,0.28,1.15,0.28,'#7a5230',-W/2+1.1+i*(W-2.2)/6,legH+0.6+H+0.85,4.35)
  box(g,W-1.4,0.3,0.3,'#7a5230',0,legH+0.6+H+1.42,4.35)
  box(g,1.1,2.6,1.1,'#c96a5a',W/2-1.5,legH+0.6+H+2.2,-1.2) // cerobong
  const smoke=new T.Mesh(new T.SphereGeometry(0.7,12,10),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.75}))
  smoke.position.set(W/2-1.5,legH+0.6+H+3.9,-1.2); g.add(smoke)
  // pintu berengsel + cahaya dalam
  const glow=box(g,2.5,4.3,0.2,'#ffe9a8',0,legH+2.75,2.95); glow.material=new T.MeshBasicMaterial({color:'#ffe9a8'})
  const doorPivot=new T.Group(); doorPivot.position.set(-1.25,legH+0.6,3.05); g.add(doorPivot)
  box(doorPivot,2.5,4.4,0.3,'#7a4a26',1.25,2.2,0)
  box(doorPivot,1.7,0.4,0.34,'#5a3a22',1.05,3.1,0); box(doorPivot,1.7,0.4,0.34,'#5a3a22',1.05,0.7,0)
  const knob=new T.Mesh(new T.SphereGeometry(0.3,12,10),mat('#c9a24a',0.35)); knob.position.set(1.75,1.85,0.35); doorPivot.add(knob)
  box(g,3.0,0.4,1.2,'#a8763e',0,legH+0.35,3.5) // teras kecil
  // jendela berkedip
  const windows=[]
  for(const dx of[-W/2+1.9,W/2-1.9]){
    box(g,1.9,2.0,0.3,'#ffffff',dx,legH+3.9,2.95)
    const win=box(g,1.55,1.65,0.34,'#bfe0f4',dx,legH+3.9,2.97)
    win.material=new T.MeshBasicMaterial({color:'#bfe0f4'}); windows.push(win)
    box(g,0.22,1.65,0.38,'#ffffff',dx,legH+3.9,2.98); box(g,1.55,0.22,0.38,'#ffffff',dx,legH+3.9,2.98)
    box(g,2.1,0.35,0.9,'#c96a5a',dx,legH+2.75,3.2)
    for(let f=0;f<3;f++){const fl=new T.Mesh(new T.SphereGeometry(0.34,10,8),mat(['#ef5da8','#e8392c','#ffd94a'][f])); fl.position.set(dx-0.6+f*0.6,legH+3.25,3.25); g.add(fl)}}
  if(opts.awning){ // warung Bu Tini
    const aw=box(g,W+0.6,0.3,3.4,'#e8392c',0,legH+5.15,4.3); aw.rotation.x=0.34
    for(let s=0;s<6;s++){const st=box(g,(W+0.6)/6,0.34,3.4,s%2?'#ffffff':'#e8392c',-(W+0.6)/2+(s+0.5)*(W+0.6)/6,legH+5.17,4.3); st.rotation.x=0.34}
    const ws=sign(opts.awning,W-0.4,1.25,'#2e7d4f','#ffffff',150); ws.position.set(0,legH+6.15,3.4); g.add(ws)
    for(let i=0;i<5;i++){const jar=new T.Mesh(new T.CylinderGeometry(0.42,0.42,0.95,12),mat(['#f2c14e','#ef5da8','#57d977','#3d8bfd','#f28c28'][i])); jar.position.set(-2.4+i*1.2,legH+1.55,3.35); g.add(jar)}
    box(g,W-1.2,0.4,1.1,'#a8763e',0,legH+1.0,3.35)}
  if(opts.board){ // papan tulis guru
    box(g,4.6,3.0,0.35,'#7a5230',0,legH+3.6,3.6)
    box(g,4.1,2.5,0.4,'#1f4a3a',0,legH+3.6,3.62)
    for(let r=0;r<3;r++) box(g,3.2-r*0.5,0.22,0.44,'#ffffff',-0.2,legH+4.35-r*0.75,3.64)
    const bs=sign('KELAS JALAN',4.4,0.95,'#31556e','#ffe9a8',150); bs.position.set(0,legH+5.65,3.6); g.add(bs)}
  if(opts.sign){const ss=sign(opts.sign,W-0.6,1.2,'#1f3a5f','#ffe9a8',150); ss.position.set(0,legH+6.0,3.3); g.add(ss)}
  g.userData={carried:true,legs,doorPivot,windows,smoke,phase:opts.phase||0,topY:legH+0.6+H+2.6}
  texturize(g); return g
}
function kotaSet(){
  const g=new T.Group()
  box(g,60,0.3,32,'#3a3f4a',0,-0.15,5)
  for(let i=-6;i<=6;i++) box(g,2.8,0.36,0.55,'#ffffff',i*4.6,-0.1,8.5)
  for(let i=-6;i<=6;i++) box(g,2.2,0.36,0.4,'#f2c14e',i*4.6+2.3,-0.1,13)
  box(g,60,0.5,6.0,'#b8bcc4',0,0.1,-2.6)
  for(let i=-10;i<=10;i++) box(g,0.16,0.55,6.0,'#9aa0aa',i*2.8,0.12,-2.6)
  const cols=['#e8a0a0','#a0c8e8','#f2d38a','#a8d8a8','#e8b8d8','#f2b88a']
  const brick=['#c96a5a','#6a9ac9','#d9a84e','#6ab87a','#c97ab8','#d97a4e']
  for(let i=0;i<6;i++){
    const bx=-26+i*10.4, bh=14+((i*7)%10)
    box(g,9,bh,7,cols[i],bx,bh/2,-12.5)
    box(g,9.6,1.1,7.6,brick[i],bx,bh+0.55,-12.5)
    for(let r=0;r<Math.floor(bh/3.2);r++)for(let c=0;c<3;c++)
      box(g,1.7,1.5,0.22,(r+c+i)%3?'#bfe0f4':'#ffe9a8',bx-2.7+c*2.7,3.2+r*3.2,-8.9)
    for(let r=0;r<Math.floor(bh/2.2);r++) box(g,9.1,0.16,0.14,brick[i],bx,1.6+r*2.2,-8.92)
    for(let s=0;s<5;s++){const aw=box(g,1.7,0.28,3.2,s%2?'#ffffff':brick[i],bx-3.4+s*1.7,5.9,-7.1); aw.rotation.x=0.3}
    box(g,7.6,3.6,0.25,'#dff2ff',bx,3.4,-8.85)}
  const toko=sign('TOKO JAYA',7.6,1.6,'#b03a2e','#ffe9a8',150); toko.position.set(-15.6,12.4,-8.7); g.add(toko)
  const pasar=sign('PASAR KOTA',7.6,1.6,'#2e7d4f','#ffffff',150); pasar.position.set(15.6,13.2,-8.7); g.add(pasar)
  const bulbs=[]
  for(const lx of[-20,-9,9,20]){
    box(g,0.32,10.5,0.32,'#3c4656',lx,5.25,-0.4); box(g,2.4,0.28,0.28,'#3c4656',lx+(lx<0?1:-1),10.4,-0.4)
    const bulb=new T.Mesh(new T.SphereGeometry(0.55,14,10),new T.MeshBasicMaterial({color:'#fff3cf'})); bulb.position.set(lx+(lx<0?2.1:-2.1),10.1,-0.4); g.add(bulb); bulbs.push(bulb)}
  const traffic=new T.Group(); traffic.position.set(11.5,0,2.2); g.add(traffic)
  box(traffic,0.4,11,0.4,'#3c4656',0,5.5,0); box(traffic,2.0,5.6,1.1,'#22242c',0,12.6,0)
  const tLights={}
  for(const [id,dy,col] of [['red',14.4,'#e8392c'],['yellow',12.6,'#f2c14e'],['green',10.8,'#57d977']]){
    const l=new T.Mesh(new T.CylinderGeometry(0.68,0.68,0.4,18),new T.MeshBasicMaterial({color:col}))
    l.rotation.x=Math.PI/2; l.position.set(0,dy,0.65); traffic.add(l); tLights[id]=l}
  for(const px of[-12,12,-24,24]){box(g,0.55,4.4,0.55,'#7a5230',px,2.2,-1.6);
    const leaf=new T.Mesh(new T.SphereGeometry(2.4,14,10),mat('#3e9e4f')); leaf.position.set(px,6.4,-1.6); g.add(leaf);
    const leaf2=new T.Mesh(new T.SphereGeometry(1.6,14,10),mat('#57c96a')); leaf2.position.set(px+1.2,7.5,-1.6); g.add(leaf2)}
  const sun=new T.Mesh(new T.SphereGeometry(2.7,20,14),new T.MeshBasicMaterial({color:'#ffd94a'})); sun.position.set(19,28,-18); g.add(sun)
  const sunGlow=new T.Mesh(new T.SphereGeometry(5.2,18,12),new T.MeshBasicMaterial({color:'#ffe98a',transparent:true,opacity:0.25})); sunGlow.position.copy(sun.position); g.add(sunGlow)
  const clouds=[]
  for(let i=0;i<6;i++){const cl=new T.Group();
    for(const [dx,dy,r] of [[0,0,2.1],[2.2,0.4,1.45],[-2.2,0.3,1.35]]){
      const s=new T.Mesh(new T.SphereGeometry(r,14,10),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.95}))
      s.position.set(dx,dy,0); s.scale.y=0.5; cl.add(s)}
    cl.position.set(-23+i*9.2,26+((i*37)%50)/10,-17); g.add(cl); clouds.push(cl)}
  g.userData={carried:true,bulbs,clouds,sun,tLights}
  texturize(g); return g
}
function gangSet(){
  const g=new T.Group()
  box(g,16,0.3,34,'#8a8f9a',0,-0.15,4)
  for(let i=0;i<8;i++) box(g,15,0.36,0.4,'#6d7488',0,-0.1,-8+i*3.6)
  for(const side of[-1,1]){
    box(g,7,26,30,side<0?'#e8b8a0':'#a0c8e8',side*11.5,13,-2)
    for(let r=0;r<6;r++)for(let c=0;c<4;c++)
      box(g,0.25,1.8,1.6,(r+c)%3?'#bfe0f4':'#ffe9a8',side*7.9,4+r*3.8,-12+c*6.5)
    for(let r=0;r<10;r++) box(g,0.2,0.18,30,side<0?'#c97a5a':'#6a9ac9',side*7.92,2+r*2.5,-2)}
  const gs=sign('GANG SEMPIT',9,1.9,'#b03a2e','#ffe9a8',150); gs.position.set(0,19.8,-6); g.add(gs)
  const lamps=[]
  for(let i=0;i<4;i++){box(g,15.6,0.22,0.22,'#3c4656',0,15.5-i*0.4,-8+i*5.5)
    const lamp=new T.Mesh(new T.SphereGeometry(0.65,14,10),new T.MeshBasicMaterial({color:'#ffe9a8'})); lamp.position.set(i%2?2.5:-2.5,14.4-i*0.4,-8+i*5.5); g.add(lamp); lamps.push(lamp)}
  for(const [cx,cz,col] of [[-6.2,7,'#a8763e'],[6.4,5,'#57a86a'],[-6.4,1,'#c96a5a'],[6.2,-3,'#d9a84e']]){
    box(g,2.6,2.6,2.6,col,cx,1.3,cz); box(g,2.0,2.0,2.0,col,cx,3.6,cz)}
  for(const px of[-6.6,6.6]){const pot=new T.Mesh(new T.CylinderGeometry(0.9,0.65,1.2,12),mat('#c96a5a')); pot.position.set(px,0.6,10.5); g.add(pot)
    const leaf=new T.Mesh(new T.SphereGeometry(1.25,12,10),mat('#3e9e4f')); leaf.position.set(px,2.2,10.5); g.add(leaf)}
  box(g,30,20,2,'#f2d38a',0,10,-19)
  for(let r=0;r<4;r++)for(let c=0;c<6;c++) box(g,2.2,2.0,0.25,'#bfe0f4',-12.5+c*5,5+r*4,-17.9)
  g.userData={carried:true,lamps}
  texturize(g); return g
}
function jembatanSet(){
  const g=new T.Group()
  box(g,64,0.4,16,'#3d8bfd',0,-0.2,10) // sungai depan
  for(let i=0;i<10;i++){const wv=box(g,3.6,0.5,0.7,'#bfe8ff',-26+i*5.8,0.12,7+(i%3)*3.4); wv.material=new T.MeshBasicMaterial({color:'#bfe8ff'})}
  box(g,64,1.2,10,'#57a86a',0,0.2,-4) // tepi seberang
  box(g,64,1.0,6,'#57a86a',0,0.1,17)
  // dek jembatan melengkung
  for(let i=0;i<11;i++){const x=-25+i*5, y=2.2+Math.sin(i/10*Math.PI)*2.6
    box(g,5.3,0.8,7.5,'#a8763e',x,y,2)
    box(g,0.45,2.6,0.45,'#7a5230',x,y+1.6,-1.4); box(g,0.45,2.6,0.45,'#7a5230',x,y+1.6,5.4)}
  for(let i=0;i<10;i++){const x=-22.5+i*5, y=3.6+Math.sin((i+0.5)/10*Math.PI)*2.6
    const r1=box(g,5.4,0.35,0.35,'#c96a5a',x,y+2.2,-1.4); const r2=box(g,5.4,0.35,0.35,'#c96a5a',x,y+2.2,5.4)}
  for(const px of[-18,-6,6,18]) box(g,2.2,4.6,5.5,'#8a8f9a',px,0.4,2)
  const cols=['#e8a0a0','#a0c8e8','#f2d38a','#a8d8a8']
  for(let i=0;i<4;i++){const bx=-21+i*14,bh=13+i*2
    box(g,10,bh,7,cols[i],bx,bh/2,-13)
    for(let r=0;r<4;r++)for(let c=0;c<3;c++) box(g,1.8,1.6,0.25,(r+c)%3?'#bfe0f4':'#ffe9a8',bx-3+c*3,3.4+r*3.2,-9.4)
    const rf=new T.Mesh(new T.ConeGeometry(7.6,4.2,4),mat('#b03a2e')); rf.position.set(bx,bh+2.1,-13); rf.rotation.y=D(45); g.add(rf)}
  for(const px of[-26,26,-13,13]){box(g,0.6,5,0.6,'#7a5230',px,2.5,-5.5);
    const leaf=new T.Mesh(new T.SphereGeometry(2.8,14,10),mat('#3e9e4f')); leaf.position.set(px,7.4,-5.5); g.add(leaf)}
  const js=sign('JEMBATAN KOTA',11,1.9,'#31556e','#ffe9a8',150); js.position.set(-16,16.5,-8); g.add(js)
  const sun=new T.Mesh(new T.SphereGeometry(2.6,20,14),new T.MeshBasicMaterial({color:'#ffd94a'})); sun.position.set(20,26,-18); g.add(sun)
  g.userData={carried:true,sun}
  texturize(g); return g
}
function lapanganSet(){
  const g=new T.Group()
  box(g,70,0.35,40,'#57b86a',0,-0.18,2)
  for(let i=0;i<14;i++) box(g,4.5,0.42,3.2,i%2?'#4aa85c':'#63c476',-29+i*4.6,-0.12,10-(i%3)*6)
  const ring=new T.Mesh(new T.TorusGeometry(15.5,0.55,10,48),mat('#e8d8a8')); ring.rotation.x=Math.PI/2; ring.position.set(0,0.25,-4); g.add(ring)
  for(let i=0;i<26;i++){const a=i/26*Math.PI*2
    const fl=new T.Mesh(new T.SphereGeometry(0.42,10,8),mat(['#ef5da8','#ffd94a','#ffffff','#f28c28'][i%4]))
    fl.position.set(Math.cos(a)*18.5,0.55,-4+Math.sin(a)*11); g.add(fl)}
  // bukit + pohon jauh
  for(const [hx,hz,hr] of [[-28,-22,13],[28,-22,15],[0,-27,17]]){
    const hill=new T.Mesh(new T.SphereGeometry(hr,18,12),mat('#3e9e4f')); hill.scale.y=0.42; hill.position.set(hx,0,hz); g.add(hill)}
  for(const px of[-24,-18,18,24]){box(g,0.7,5.5,0.7,'#7a5230',px,2.75,-13);
    const leaf=new T.Mesh(new T.SphereGeometry(3.2,14,10),mat('#2e7d4f')); leaf.position.set(px,8.2,-13); g.add(leaf);
    const leaf2=new T.Mesh(new T.SphereGeometry(2.1,14,10),mat('#57c96a')); leaf2.position.set(px+1.6,9.6,-13); g.add(leaf2)}
  // pagar lapangan
  for(let i=0;i<13;i++) box(g,0.4,2.6,0.4,'#a8763e',-27+i*4.5,1.3,15.5)
  box(g,56,0.35,0.35,'#a8763e',0,2.5,15.5)
  const sun=new T.Mesh(new T.SphereGeometry(2.8,20,14),new T.MeshBasicMaterial({color:'#ffd94a'})); sun.position.set(-21,27,-19); g.add(sun)
  const clouds=[]
  for(let i=0;i<5;i++){const cl=new T.Group();
    for(const [dx,dy,r] of [[0,0,2.3],[2.4,0.4,1.6],[-2.4,0.3,1.5]]){
      const s=new T.Mesh(new T.SphereGeometry(r,14,10),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.95}))
      s.position.set(dx,dy,0); s.scale.y=0.5; cl.add(s)}
    cl.position.set(-24+i*12,25+((i*29)%40)/10,-18); g.add(cl); clouds.push(cl)}
  g.userData={carried:true,clouds,sun}
  texturize(g); return g
}
function pohonRaksasa(){
  const g=new T.Group()
  const trunk=new T.Mesh(new T.CylinderGeometry(2.6,4.4,17,14),mat('#6d4525')); trunk.position.y=8.5; g.add(trunk)
  const trunk2=new T.Mesh(new T.CylinderGeometry(1.9,2.8,9,12),mat('#7a5230')); trunk2.position.set(1.2,19,-0.5); trunk2.rotation.z=-0.16; g.add(trunk2)
  for(let i=0;i<7;i++){const a=i/7*Math.PI*2
    const root=box(g,1.3,1.1,5.2,'#5a3a22',Math.sin(a)*4.2,0.55,Math.cos(a)*4.2); root.rotation.y=a}
  for(let i=0;i<6;i++){const a=i/6*Math.PI*2+0.4
    const br=new T.Mesh(new T.CylinderGeometry(0.55,1.05,9,10),mat('#6d4525'))
    br.position.set(Math.sin(a)*4.6,20.5,Math.cos(a)*3.4); br.rotation.z=Math.sin(a)*0.95; br.rotation.x=-Math.cos(a)*0.7; g.add(br)}
  const canopy=[]
  for(const [dx,dy,dz,r,col] of [[0,25,0,7.6,'#2e7d4f'],[-6,22.5,1,5.2,'#3e9e4f'],[6.2,23,-1,5.6,'#357a45'],[-3.4,27.5,-2,4.6,'#57c96a'],[3.8,27.8,1.5,4.4,'#4aa85c'],[0,21.5,3.4,4.2,'#3e9e4f']]){
    const s=new T.Mesh(new T.SphereGeometry(r,18,13),mat(col)); s.position.set(dx,dy,dz); s.scale.y=0.78; g.add(s); canopy.push(s)}
  for(let i=0;i<22;i++){const a=i*2.4, rr=4+((i*37)%55)/10
    const fr=new T.Mesh(new T.SphereGeometry(0.5,10,8),new T.MeshBasicMaterial({color:i%2?'#ffd94a':'#ef5da8'}))
    fr.position.set(Math.cos(a)*rr,22.5+((i*53)%60)/10,Math.sin(a)*rr*0.7+1); g.add(fr)}
  // rongga pintu di batang + cahaya dalam
  box(g,3.4,5.6,0.6,'#3a2614',0,3.4,3.55)
  const inner=box(g,3.1,5.2,0.65,'#ffd98a',0,3.4,3.6); inner.material=new T.MeshBasicMaterial({color:'#ffd98a'})
  const arch=new T.Mesh(new T.TorusGeometry(1.9,0.42,10,24),mat('#8a5f33')); arch.position.set(0,5.9,3.7); g.add(arch)
  const flies=[]
  for(let i=0;i<14;i++){const f=new T.Mesh(new T.SphereGeometry(0.3,10,8),new T.MeshBasicMaterial({color:'#fff3a8'}))
    f.userData={ph:i*1.37,r:5.5+((i*31)%40)/10,h:3+((i*43)%90)/10}; g.add(f); flies.push(f)}
  g.userData={carried:true,canopy,flies,inner}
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
function knockRings(){
  const g=new T.Group(); const rings=[]
  for(let i=0;i<3;i++){
    const r=new T.Mesh(new T.TorusGeometry(1.6,0.22,10,32),new T.MeshBasicMaterial({color:'#ffd94a',transparent:true,opacity:0.9}))
    r.userData={ph:i/3}; g.add(r); rings.push(r)}
  g.userData={carried:true,rings}; return g
}

export default {
  async create({THREE,scene,render}){
    setThree(THREE); await loadFonts()
    await loadModels(['rumah_kampung','house_suburban','pagar_kebun','mailbox','flower_planter'])
    const w=world({kind:'suburb',theme:'day',seed:5656,clearStage:{x:0,z:0,rx:40,rz:32}})
    scene.add(w.root); w.root.visible=false; scene.fog=w.fog
    const S={mood:w.mood,mouth:await loadMouth(),world:w}
    const L=life(w,{people:0,cars:0,seed:565,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
    const C=(o)=>{const c=Classic(o); scene.add(c.root); return c}
    S.mamad=C({name:'mamad',skin:'#c98d5f',top:{kind:'hoodie',color:'#f06423'},pants:{kind:'jeans',color:'#2b3a55',shoes:'#f2f2f2',sole:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:0.95,seed:11})
    S.tini=C({name:'bu-tini',skin:'#d3ab88',top:{kind:'pedagang',color:'#3e9e4f'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'bob',color:'#2a1c14'},scale:0.92,seed:61})
    S.sinta=C({name:'sinta-guru',skin:'#d3ab88',top:{kind:'tee',color:'#ef5da8'},pants:{kind:'skirt',color:'#7b2d8b',shoes:'#ffffff',sole:'#e8392c'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.95,seed:23})
    S.budi=C({name:'budi-sopir',skin:'#c98d5f',top:{kind:'tee',color:'#3d8bfd'},pants:{kind:'jeans',color:'#3a3f4a',shoes:'#ffffff'},hair:{style:'messy',color:'#1d1a1c'},scale:0.94,seed:37})
    S.satpam=C({name:'pak-satpam',skin:'#b98b68',top:{kind:'ojek',color:'#1f3a5f'},pants:{kind:'jeans',color:'#22242c',shoes:'#14161c',sole:'#ffffff'},hair:{style:'none'},scale:1.0,seed:47})
    S.satpam.wear('cap','#1f3a5f')
    S.all=[S.mamad,S.tini,S.sinta,S.budi,S.satpam,...L.people]
    S.kota=kotaSet(); scene.add(S.kota)
    S.gang=gangSet(); scene.add(S.gang)
    S.jembatan=jembatanSet(); scene.add(S.jembatan)
    S.lapangan=lapanganSet(); scene.add(S.lapangan)
    S.pohon=pohonRaksasa(); scene.add(S.pohon)
    S.hMamad=rumah('#ffe2a8','#e06423',{phase:0}); scene.add(S.hMamad)
    S.hTini=rumah('#d8f2d8','#2e7d4f',{phase:1.3,awning:'WARUNG BU TINI'}); scene.add(S.hTini)
    S.hGuru=rumah('#ffd9ec','#ef5da8',{phase:2.6,board:true}); scene.add(S.hGuru)
    S.hSatpam=rumah('#c8dcf2','#1f3a5f',{phase:3.9,sign:'POS SATPAM'}); scene.add(S.hSatpam)
    S.hKecil=rumah('#fff3a8','#f28c28',{phase:5.1,w:5.4}); scene.add(S.hKecil)
    S.hBesar=rumah('#b8d8f8','#31556e',{phase:0.7,w:9.6}); scene.add(S.hBesar)
    S.hA=rumah('#f8c8c8','#b03a2e',{phase:2.0}); scene.add(S.hA)
    S.hB=rumah('#d8c8f8','#7b5ea7',{phase:3.3}); scene.add(S.hB)
    S.hC=rumah('#c8f2e8','#0e7c86',{phase:4.6}); scene.add(S.hC)
    S.houses=[S.hMamad,S.hTini,S.hGuru,S.hSatpam,S.hKecil,S.hBesar,S.hA,S.hB,S.hC]
    S.angkot=angkot(); scene.add(S.angkot)
    S.bakso=mangkokBakso(); scene.add(S.bakso)
    S.spark=sparkleBesar(); scene.add(S.spark)
    S.confetti=confetti(); scene.add(S.confetti)
    S.knock=knockRings(); scene.add(S.knock)
    const key=new THREE.DirectionalLight(0xfff0d0,0.95); key.position.set(-14,24,14); scene.add(key)
    const fill=new THREE.DirectionalLight(0xffd9a0,0.5); fill.position.set(14,10,14); scene.add(fill)
    const rim=new THREE.DirectionalLight(0x8fb8e8,0.5); rim.position.set(0,18,-16); scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xcfe4ff,0x6a7a5a,0.65))
    const mkSign=(txt,bg,fg,w=12)=>{const s=sign(txt,w,2.0,bg,fg,165); s.userData.carried=true; scene.add(s); return s}
    S.s0=mkSign('BUKAN CUMA RUMAH GUE!','#b03a2e','#ffe9a8',13.5)
    S.s1=mkSign('SEMUA RUMAH BANGUN!','#f28c28','#ffffff',13)
    S.s2=mkSign('ROMBONGAN MUDIK RUMAH','#2e7d4f','#ffe9a8',13.5)
    S.s3=mkSign('WARUNGNYA IKUT DIBAWA!','#2e7d4f','#ffffff',13.5)
    S.s4=mkSign('RUMAH GURU ANTRE RAPI','#ef5da8','#ffffff',13)
    S.s5=mkSign('SATPAM JAGA PALING BELAKANG','#1f3a5f','#ffe9a8',14.5)
    S.s6=mkSign('MACET TOTAL, ISINYA RUMAH!','#b03a2e','#ffffff',14)
    S.s7=mkSign('ANGKOT TERJEBAK RUMAH NGOBROL','#e8933c','#ffffff',14.5)
    S.s8=mkSign('CUMA BISA KLAKSON!','#b03a2e','#ffe9a8',12)
    S.s9=mkSign('NYALIP LEWAT GANG SEMPIT','#f28c28','#ffffff',13.5)
    S.s10=mkSign('RUMAH BESAR MIRING DI JEMBATAN','#31556e','#ffe9a8',14.5)
    S.s11=mkSign('100 RUMAH SUDAH LEWAT!','#b03a2e','#ffe9a8',13)
    S.s12=mkSign('SERIBU LANGKAH KAYU!','#7a4a26','#ffe9a8',13)
    S.s13=mkSign('SARAPAN DI ATAP RUMAH','#f28c28','#ffffff',13)
    S.s14=mkSign('BAKSO DARI ATAP!','#e8392c','#ffe9a8',12)
    S.s15=mkSign('MENGAJAR DARI GENTENG','#ef5da8','#ffffff',13)
    S.s16=mkSign('PELUIT SATPAM BUNYI!','#1f3a5f','#ffe9a8',12.5)
    S.s17=mkSign('BERHENTI DI LAPANGAN LUAS','#2e7d4f','#ffffff',14)
    S.s18=mkSign('LINGKARAN MENGELILINGI POHON','#2e7d4f','#ffe9a8',14.5)
    S.s19=mkSign('POHON TUA RAKSASA!','#2e7d4f','#ffffff',13)
    S.s20=mkSign('SEMUA PINTU TERBUKA BERSAMAAN','#b03a2e','#ffe9a8',15)
    S.s21=mkSign('MENGHADAP POHON, MENUNGGU...','#7b5ea7','#ffffff',14)
    S.s22=mkSign('KETUKAN DARI DALAM POHON...','#31556e','#ffe9a8',14.5)
    S.props=[S.kota,S.gang,S.jembatan,S.lapangan,S.pohon,...S.houses,S.angkot,S.bakso,S.spark,S.confetti,S.knock,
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
    const point=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[14+a,8],armR:[112+sway(1,5),-4],head:[-13+sway(2,2),ry,0],torso:[3,sway(3,3),0]});breathe(c,ry)}
    const shrug=(c,ry)=>{const a=sway(ry,5);c.pose({armL:[62+a,42],armR:[62-a,42],head:[4,ry,sway(1,4)],torso:[2,0,sway(2,2)]});breathe(c,ry)}
    const gest=(c,ry)=>{const a=sway(ry,6);c.pose({armL:[48+a,26],armR:[48-a,26],head:[-4+sway(1,3),ry,sway(2,3)],torso:[2,sway(3,3),0]});breathe(c,ry)}
    const clap=(c,ry)=>{const a=Math.sin(t*9+ry)*16;c.pose({armL:[86+a,20],armR:[86-a,20],head:[-8+sway(1,2),ry,0],torso:[2,0,0]});breathe(c,ry)}
    const wave=(c,ry)=>{const a=Math.sin(t*7+ry)*18;c.pose({armL:[16,10],armR:[150+a,14],head:[-6+sway(1,2),ry,sway(2,3)],torso:[2,0,sway(3,2)]});breathe(c,ry)}
    const carry=(c,ry)=>{const a=sway(ry,2);c.pose({armL:[66+a,24],armR:[66-a,24],head:[-4+sway(1,2),ry,sway(2,2)],torso:[3,0,0]});breathe(c,ry)}
    const acts=[['Ternyata','jalan'],['Pagi','bersamaan'],['beriringan','mudik'],['Tini','warungnya'],['guru','papan'],['satpam','belakang'],['macet','rumah'],['Angkot','ngobrol'],['berkedip','klakson'],['kecil','gang'],['miring','jembatan'],['menghitung','seratus'],['Seribu','langkah'],['sarapan','atap'],['jualan','bakso'],['mengajar','genteng'],['peluit','nyalip'],['berhenti','lapangan'],['lingkaran','pohon'],['raksasa','lihat'],['pintu','terbuka'],['menghadap','menunggu'],['dalam','ketukan']]
    const n=d.cut(acts[k][0],acts[k][1])
    d.actionAt(acts[k][0],'a1x',()=>{}); d.actionAt(acts[k][1],'a2x',()=>{})
    const K=S.kota.userData
    K.clouds.forEach((cl,i)=>{cl.position.x=-23+i*9.2+Math.sin(t*0.25+i*1.7)*1.3})
    if(K.tLights.red.material&&K.tLights.red.material.color)K.tLights.red.material.color.set(k===6||k===7?'#ff5544':'#e8392c')
    S.lapangan.userData.clouds.forEach((cl,i)=>{cl.position.x=-24+i*12+Math.sin(t*0.22+i*1.9)*1.4})
    S.pohon.userData.canopy.forEach((c,i)=>{c.rotation.z=Math.sin(t*0.8+i*1.3)*0.02;c.scale.y=0.78+Math.sin(t*1.1+i)*0.02})
    S.pohon.userData.flies.forEach(f=>{const u=f.userData
      f.position.set(Math.cos(t*0.7+u.ph)*u.r,u.h+Math.sin(t*2.2+u.ph)*0.6,Math.sin(t*0.7+u.ph)*u.r*0.55+2)})
    S.spark.userData.parts.forEach(s=>{const u=s.userData,rr=u.r*(0.82+0.18*Math.sin(t*3.4+u.ph))
      s.position.set(Math.cos(u.a)*rr,Math.sin(u.a)*rr,0); s.scale.setScalar(0.8+0.4*Math.sin(t*6+u.ph))})
    S.spark.userData.core.scale.setScalar(1+Math.sin(t*5)*0.22)
    S.confetti.userData.bits.forEach(b=>{const u=b.userData
      b.position.set(u.x+Math.sin(t*1.4+u.ph)*0.8,20-((u.ph+t*u.sp)%19),u.z)
      b.rotation.set(t*2.2+u.rot,t*1.7+u.rot,u.rot)})
    S.knock.userData.rings.forEach(r=>{const u=(t*0.55+r.userData.ph)%1
      r.scale.setScalar(0.7+u*2.6); r.material.opacity=0.95*(1-u)})
    const wide=(side=1)=>cam([side*1.1-bp*0.4*side,7.4-bp*0.4,23.2-bp*1.2],[-0.4,6.2,-1.5],62)
    const kota=(sg)=>{put(S.kota,0,0,0); if(sg)put(sg,0,16.4,-4)}
    const lap=(sg)=>{put(S.lapangan,0,0,0); if(sg)put(sg,0,15.6,1.5)}
    if(k===0){kota(S.s0)
      put(S.hMamad,4.6+bp*2.2,0,0.5,-8,0.92); put(S.hA,-9.5,0,-3.5,6,0.8); put(S.hB,13.5,0,-4.5,-6,0.75)
      show(S.mamad,-3.6,0,7.6,16,F(n,['oh','shock','scared'])); point(S.mamad,24)
      wide(-1)
    }else if(k===1){kota(S.s1); put(S.confetti,0,0,4.5)
      put(S.hMamad,-11,0,-1,4,0.85); put(S.hTini,-3.8,0,-2.5,0,0.85); put(S.hGuru,3.6,0,-1,-4,0.85); put(S.hSatpam,11,0,-2.5,4,0.85)
      show(S.mamad,-1.2,0,8.2,10,F(n,['oh','shock','oh'])); up(S.mamad,8)
      wide(1)
    }else if(k===2){kota(S.s2)
      const off=-3+bp*6
      put(S.hMamad,-13+off,0,1.5,10,0.82); put(S.hTini,-5.5+off,0,-1.5,6,0.85); put(S.hGuru,2+off,0,1.2,2,0.85); put(S.hA,9.5+off,0,-2,-4,0.8); put(S.hSatpam,16.5+off,0,0.5,-8,0.78)
      show(S.mamad,-4.4,0,7.4,16,F(n,['oh','smile','happy'])); wave(S.mamad,14)
      wide(-1)
    }else if(k===3){kota(S.s3)
      put(S.hTini,2.2+bp*1.6,0,-0.5,-6,1.0); put(S.hA,-10.5,0,-3.5,8,0.78)
      show(S.tini,-4.4,0,7.4,16,F(n,['happy','laugh','happy'])); wave(S.tini,14)
      show(S.mamad,1.8,0,8.6,-12,F(n,['oh','shock','oh'])); point(S.mamad,-20)
      wide(1)
    }else if(k===4){kota(S.s4)
      put(S.hGuru,3.4+bp*1.4,0,-0.5,-6,0.98); put(S.hMamad,-6.5,0,-3,6,0.8); put(S.hB,12.5,0,-3.5,-8,0.76)
      show(S.sinta,-3.8,0,7.6,16,F(n,['smile','happy','smile'])); gest(S.sinta,14)
      show(S.mamad,1.2,0,8.8,-12,F(n,['oh','smile','oh'])); point(S.mamad,-18)
      wide(-1)
    }else if(k===5){kota(S.s5)
      put(S.hMamad,-12,0,-2,8,0.8); put(S.hTini,-4.5,0,-3.5,2,0.82); put(S.hGuru,3,0,-2,-4,0.82); put(S.hSatpam,11.5,0,0,-10,0.95)
      show(S.satpam,5.2,0,8.2,-16,F(n,['determined','smile','determined'])); point(S.satpam,-24)
      show(S.mamad,-3.2,0,8.8,14,F(n,['oh','smile','happy'])); gest(S.mamad,12)
      wide(1)
    }else if(k===6){kota(S.s6)
      put(S.hA,-12.5,0,-1,10,0.88); put(S.hMamad,-4.8,0,-3.2,2,0.88); put(S.hTini,3.2,0,-1.2,-6,0.88); put(S.hB,11.5,0,-3.4,-10,0.85)
      put(S.angkot,-0.6,0,4.6,4,0.72)
      show(S.mamad,-4.6,0,7.6,16,F(n,['oh','shock','scared'])); shrug(S.mamad,14)
      show(S.budi,4.4,0,7.6,-16,F(n,['oh','shock','oh'])); up(S.budi,-14)
      wide(-1)
    }else if(k===7){kota(S.s7)
      put(S.hA,-8.6,0,0.5,14,0.95); put(S.hB,8.8,0,0.5,-14,0.95); put(S.hC,0,0,-5.5,0,0.8)
      put(S.angkot,0.2,0,5.2,0,0.8)
      show(S.budi,-4.2,0,9.0,16,F(n,['oh','shock','sad'])); shrug(S.budi,14)
      show(S.mamad,4.6,0,9.2,-14,F(n,['oh','shock','oh'])); point(S.mamad,-20)
      wide(1)
    }else if(k===8){kota(S.s8)
      put(S.hA,-8.2,0,0.8,16,1.0); put(S.hB,8.6,0,0.8,-16,1.0)
      put(S.angkot,0.2,0,5.6,0,0.85)
      show(S.budi,-1.6,0,9.6,12,F(n,['shock','scared','shock'])); up(S.budi,10)
      show(S.mamad,4.8,0,9.4,-16,F(n,['oh','smirk','smile'])); gest(S.mamad,-14)
      wide(-1)
    }else if(k===9){put(S.gang,0,0,0); put(S.s9,0,14.6,1.5)
      put(S.hKecil,-1.5+bp*3.4,0,0.5,4,1.05); put(S.hBesar,0,0,-13,0,0.7)
      show(S.mamad,-4.4,0,8.2,18,F(n,['oh','shock','smile'])); point(S.mamad,24)
      show(S.tini,4.6,0,8.4,-18,F(n,['oh','happy','laugh'])); wave(S.tini,-16)
      wide(1)
    }else if(k===10){put(S.jembatan,0,0,0); put(S.s10,0,16.0,1.5)
      put(S.hBesar,-1+bp*4,4.3,1.8,-4,0.8); S.hBesar.rotation.z=0.17*Math.sin(bp*Math.PI)
      put(S.hKecil,-13.5,3.4,2,6,0.8)
      show(S.mamad,-3.8,0,9.8,16,F(n,['oh','shock','scared'])); up(S.mamad,14)
      show(S.satpam,4.8,0,10.0,-16,F(n,['determined','oh','determined'])); point(S.satpam,-22)
      wide(-1)
    }else if(k===11){kota(S.s11)
      const off=-4+bp*8
      put(S.hA,-15+off,0,-2,8,0.8); put(S.hMamad,-7.5+off,0,-3.5,4,0.82); put(S.hTini,0+off,0,-2,0,0.85); put(S.hGuru,7.5+off,0,-3.5,-4,0.82); put(S.hB,15+off,0,-2,-8,0.78)
      show(S.mamad,-3.6,0,7.8,16,F(n,['determined','oh','shock'])); point(S.mamad,22)
      show(S.budi,3.8,0,7.8,-14,F(n,['oh','smile','happy'])); gest(S.budi,-12)
      wide(1)
    }else if(k===12){kota(S.s12)
      put(S.hMamad,-9.5,0,1.5,10,0.95); put(S.hTini,0,0,-2.5,0,0.95); put(S.hGuru,9.5,0,1.5,-10,0.95); put(S.hSatpam,0,0,-6.5,0,0.8)
      show(S.mamad,-3.4,0,9.4,14,F(n,['oh','shock','oh'])); up(S.mamad,12)
      show(S.budi,3.8,0,9.6,-14,F(n,['oh','happy','laugh'])); clap(S.budi,-12)
      wide(-1)
    }else if(k===13){kota(S.s13)
      put(S.hTini,-8.8,0,-1,8,0.92); put(S.hGuru,0.4,0,-2.5,0,0.92); put(S.hMamad,9.4,0,-1,-8,0.92)
      show(S.tini,-8.8,9.3,2.4,10,F(n,['happy','laugh','happy'])); carry(S.tini,8); S.tini.airborne=true; S.tini.touching=true
      show(S.sinta,0.4,9.3,1.6,0,F(n,['smile','happy','smile'])); gest(S.sinta,0); S.sinta.airborne=true; S.sinta.touching=true
      show(S.budi,9.4,9.3,2.4,-10,F(n,['happy','smile','happy'])); wave(S.budi,-8); S.budi.airborne=true; S.budi.touching=true
      show(S.mamad,-2.6,0,9.4,14,F(n,['oh','smile','happy'])); lookUp(S.mamad,12)
      wide(1)
    }else if(k===14){kota(S.s14)
      put(S.hTini,1.8,0,-0.5,-6,1.02); put(S.hA,-11,0,-3.5,8,0.78)
      show(S.tini,1.8,10.4,2.9,-8,F(n,['happy','laugh','happy'])); carry(S.tini,-6); S.tini.airborne=true; S.tini.touching=true
      put(S.bakso,1.8,9.0,4.6,0,0.85); S.bakso.userData.steam.position.y=2.6+Math.sin(t*3)*0.25
      show(S.mamad,-4.6,0,8.8,16,F(n,['oh','happy','laugh'])); lookUp(S.mamad,14)
      wide(-1)
    }else if(k===15){kota(S.s15)
      put(S.hGuru,2.6,0,-0.5,-6,1.0); put(S.hMamad,-9.5,0,-3,8,0.8)
      show(S.sinta,2.6,10.2,2.9,-8,F(n,['smile','determined','smile'])); point(S.sinta,-16); S.sinta.airborne=true; S.sinta.touching=true
      show(S.mamad,-4.2,0,8.8,16,F(n,['oh','smile','happy'])); lookUp(S.mamad,14)
      show(S.budi,7.8,0,8.6,-16,F(n,['smile','happy','smile'])); clap(S.budi,-14)
      wide(1)
    }else if(k===16){kota(S.s16)
      put(S.hKecil,7.5-bp*3,0,2.5,-12,0.95); put(S.hTini,-4.5,0,-2.5,6,0.9); put(S.hSatpam,12.5,0,-3.5,-10,0.85)
      show(S.satpam,1.8,0,8.8,-12,F(n,['determined','shock','determined'])); point(S.satpam,-20)
      show(S.mamad,-7.8,0,9.0,16,F(n,['oh','shock','oh'])); gest(S.mamad,14)
      wide(-1)
    }else if(k===17){lap(S.s17)
      put(S.pohon,0,0,-11,0,0.82)
      put(S.hMamad,-11,0,-2,14,0.85); put(S.hTini,-3.8,0,-4.5,4,0.85); put(S.hGuru,3.8,0,-4.5,-4,0.85); put(S.hSatpam,11,0,-2,-14,0.85)
      show(S.mamad,-2.2,0,8.6,12,F(n,['oh','smile','oh'])); gest(S.mamad,10)
      show(S.tini,3.4,0,8.8,-12,F(n,['smile','happy','smile'])); wave(S.tini,-10)
      wide(1)
    }else if(k===18){lap(S.s18)
      put(S.pohon,0,0,-10,0,0.9)
      put(S.hMamad,-12.5,0,1,24,0.85); put(S.hTini,-7,0,-5,12,0.85); put(S.hGuru,7,0,-5,-12,0.85); put(S.hSatpam,12.5,0,1,-24,0.85); put(S.hA,0,0,-8.5,0,0.78)
      show(S.mamad,-3.0,0,9.2,14,F(n,['oh','shock','oh'])); lookUp(S.mamad,12)
      show(S.sinta,3.2,0,9.4,-14,F(n,['oh','smile','happy'])); gest(S.sinta,-12)
      wide(-1)
    }else if(k===19){lap(S.s19); put(S.spark,0,13,-3,0,1.1)
      put(S.pohon,0,0,-9,0,1.05)
      put(S.hMamad,-13,0,0,20,0.82); put(S.hTini,13,0,0,-20,0.82)
      show(S.mamad,-3.2,0,9.6,14,F(n,['oh','shock','scared'])); lookUp(S.mamad,12)
      show(S.tini,3.6,0,9.8,-14,F(n,['oh','shock','oh'])); lookUp(S.tini,-12)
      wide(1)
    }else if(k===20){lap(S.s20)
      put(S.pohon,0,0,-11,0,0.85)
      put(S.hMamad,-9.8,0,-1,16,0.92); put(S.hTini,0,0,-3.5,0,0.92); put(S.hGuru,9.8,0,-1,-16,0.92)
      show(S.mamad,-3.4,0,9.4,14,F(n,['oh','shock','scared'])); up(S.mamad,12)
      show(S.satpam,3.8,0,9.6,-14,F(n,['oh','determined','oh'])); point(S.satpam,-20)
      wide(-1)
    }else if(k===21){lap(S.s21); put(S.spark,0,8,-4,0,0.9)
      put(S.pohon,0,0,-10.5,0,0.92)
      put(S.hMamad,-11.5,0,0.5,26,0.88); put(S.hTini,-5.5,0,-4.5,12,0.88); put(S.hGuru,5.5,0,-4.5,-12,0.88); put(S.hSatpam,11.5,0,0.5,-26,0.88)
      show(S.mamad,-2.8,0,9.6,12,F(n,['oh','shock','oh'])); gest(S.mamad,10)
      show(S.tini,3.2,0,9.8,-12,F(n,['oh','smile','oh'])); lookUp(S.tini,-10)
      wide(1)
    }else{lap(S.s22)
      put(S.pohon,0,0,-9.5,0,1.0)
      put(S.knock,0,3.6,-5.2,0,1.15)
      put(S.hMamad,-12.5,0,0.5,24,0.85); put(S.hTini,12.5,0,0.5,-24,0.85)
      show(S.mamad,-3.2,0,9.8,14,F(n,['oh','shock','scared'])); up(S.mamad,12)
      show(S.satpam,3.6,0,10.0,-14,F(n,['oh','shock','determined'])); point(S.satpam,-20)
      show(S.tini,8.4,0,8.2,-18,F(n,['oh','scared','oh'])); gest(S.tini,-16)
      wide(-1)
    }
    // animasi rumah: kaki melangkah fase beda, badan bob/sway, jendela berkedip, pintu, asap
    const walking=k<17
    const amp=walking?0.52:0.05
    const blinkBeat=(k===7||k===8)
    for(const h of S.houses){
      if(!h.visible)continue
      const u=h.userData, ph=u.phase
      u.legs.forEach((leg,i)=>{leg.rotation.x=Math.sin(t*5.2+ph+(i%2)*Math.PI+(i>1?0.35:0))*amp})
      if(walking){h.position.y+=Math.abs(Math.sin(t*5.2+ph))*0.16; h.rotation.z+=Math.sin(t*5.2+ph)*0.018}
      u.windows.forEach((win,i)=>{
        const on=blinkBeat?(Math.sin(t*7+ph+i*2.1)>0):(Math.sin(t*1.6+ph+i)>-0.4)
        if(win.material&&win.material.color)win.material.color.set(on?'#ffe9a8':'#7fb8d8'); win.scale.setScalar(on?1.12:0.88)})
      const doorOpen=k>=20?Math.min(1,bp*1.6+(k-20)*0.4):0
      u.doorPivot.rotation.y=-doorOpen*1.9
      u.smoke.position.x=Math.sin(t*2.4+ph)*0.25
      u.smoke.scale.setScalar(1+Math.sin(t*3+ph)*0.18)
    }
    if(S.angkot.visible)S.angkot.userData.wheels.forEach(w=>{w.rotation.z=Math.sin(t*9)*0.12})
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(((t+i*1.31)%3.7)<0.12)})
    S.mood('day',[0,0,-2])
    S.tone='warm'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'warm',amount:0.35}); captions(env)},
}
