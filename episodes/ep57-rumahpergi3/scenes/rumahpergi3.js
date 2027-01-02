// Episode 57 Rumah Gue Pulang Bawa Kejutan Bagian 3 — reuni rumah di pohon pertama, rumah mungil + kucing menagih sewa.
import { setThree, T, D, Classic, world, life, loadMouth, renderShot, loadFonts, mat, box, sign, direct, captions, grade, loadModels, texturize, vividize, updateVivid, renderPreset } from '../lib/blocky/index.js'
function kucing(){
  const g=new T.Group(); const col='#e8933c'
  box(g,1.9,1.2,1.1,col,0,1.0,0); box(g,1.15,1.05,1.05,col,1.35,1.55,0)
  for(const dz of[-0.35,0.35]){const e=box(g,0.34,0.55,0.18,col,1.25,2.3,dz); e.rotation.z=-0.2}
  for(const dx of[-0.7,0.7])for(const dz of[-0.35,0.35]) box(g,0.34,1.0,0.34,col,dx,0.5,dz)
  const tail=box(g,1.5,0.3,0.3,col,-1.55,1.7,0); tail.rotation.z=0.7
  box(g,0.16,0.22,0.1,'#14161c',1.95,1.65,-0.28); box(g,0.16,0.22,0.1,'#14161c',1.95,1.65,0.28)
  box(g,0.14,0.14,0.2,'#ef5da8',1.98,1.35,0)
  for(let i=0;i<3;i++) box(g,0.28,1.24,1.14,'#c96a2e',-0.5+i*0.55,1.0,0)
  g.userData={carried:true,tail}; texturize(g); return g
}
function rumahKaki(wall,roof,trim){
  const g=new T.Group()
  const legs=[]
  for(const dx of[-2.2,2.2])for(const dz of[-1.6,1.6]){
    const leg=new T.Group(); leg.position.set(dx,2.6,dz); g.add(leg)
    box(leg,0.85,2.6,0.85,'#8a5f33',0,-1.3,0)
    box(leg,1.35,0.5,1.7,'#6d4a26',0,-2.45,0.25)
    box(leg,0.95,0.35,0.95,'#a8763e',0,-0.7,0)
    legs.push(leg)}
  box(g,6.6,5.2,5.2,wall,0,5.2,0)
  for(let r=0;r<4;r++) box(g,6.7,0.22,5.3,trim,0,3.2+r*1.25,0)
  for(const dx of[-3.15,3.15]) box(g,0.45,5.3,5.3,trim,dx,5.2,0)
  const r1=box(g,4.6,0.55,6.2,roof,-1.85,8.9,0); r1.rotation.z=0.62
  const r2=box(g,4.6,0.55,6.2,roof,1.85,8.9,0); r2.rotation.z=-0.62
  box(g,0.7,0.7,6.3,trim,0,10.15,0)
  for(let i=0;i<5;i++){const t1=box(g,0.5,0.62,0.5,trim,-3.1+i*0.75,8.05+i*0.46,3.05); const t2=box(g,0.5,0.62,0.5,trim,3.1-i*0.75,8.05+i*0.46,3.05)}
  box(g,1.1,2.6,1.1,'#b8bcc4',2.1,10.2,-1.2); box(g,1.4,0.45,1.4,'#8a8f9a',2.1,11.6,-1.2)
  const smoke=new T.Mesh(new T.SphereGeometry(0.75,12,10),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.75})); smoke.position.set(2.1,12.6,-1.2); g.add(smoke)
  box(g,1.9,3.6,0.35,'#7a5230',0,4.4,2.65)
  box(g,1.5,3.2,0.4,trim,0,4.4,2.68)
  const knob=new T.Mesh(new T.SphereGeometry(0.28,10,8),mat('#c9a24a',0.35)); knob.position.set(0.55,4.4,2.95); g.add(knob)
  const wins=[]
  for(const dx of[-2.15,2.15]){
    box(g,1.7,1.9,0.3,'#ffffff',dx,6.1,2.62)
    const win=box(g,1.35,1.55,0.34,'#ffe9a8',dx,6.1,2.64); win.material=new T.MeshBasicMaterial({color:'#ffe9a8'}); wins.push(win)
    box(g,0.18,1.55,0.38,'#7a5230',dx,6.1,2.66); box(g,1.35,0.18,0.38,'#7a5230',dx,6.1,2.66)
    box(g,1.9,0.4,0.7,'#c96a2e',dx,4.95,2.8)
    for(let f=0;f<3;f++){const fl=new T.Mesh(new T.SphereGeometry(0.3,10,8),mat(['#ef5da8','#e8392c','#ffd94a'][f])); fl.position.set(dx-0.55+f*0.55,5.45,2.85); g.add(fl)}}
  const lamp=new T.Mesh(new T.SphereGeometry(0.42,12,10),new T.MeshBasicMaterial({color:'#ffe9a8'})); lamp.position.set(0,7.6,2.95); g.add(lamp)
  g.userData={carried:true,legs,wins,smoke}; texturize(g); return g
}
function lapanganSet(){
  const g=new T.Group()
  box(g,60,0.4,36,'#57b85e',0,-0.2,3)
  for(let i=0;i<40;i++) box(g,1.6,0.46,0.5,i%2?'#3e9e4f':'#6fca72',-26+((i*53)%520)/10,-0.14,-8+((i*37)%240)/10)
  box(g,7,0.5,34,'#e8d8a8',0,-0.12,4)
  for(let i=0;i<8;i++) box(g,5.6,0.54,0.7,'#d9c48a',0,-0.1,-9+i*3.6)
  // bukit + pohon latar berlapis
  for(const [hx,hr,hc] of [[-22,11,'#3e9e4f'],[22,13,'#2e7d4f'],[0,16,'#57b85e']]){
    const hill=new T.Mesh(new T.SphereGeometry(hr,18,12),mat(hc)); hill.scale.y=0.42; hill.position.set(hx,0,-24); g.add(hill)}
  for(const px of[-19,-13.5,13.5,19,-25,25]){
    box(g,0.7,5.2,0.7,'#7a5230',px,2.6,-13)
    const l1=new T.Mesh(new T.SphereGeometry(2.9,14,10),mat('#2e7d4f')); l1.position.set(px,7.6,-13); g.add(l1)
    const l2=new T.Mesh(new T.SphereGeometry(2.0,14,10),mat('#57c96a')); l2.position.set(px+1.4,9.0,-13); g.add(l2)}
  // pagar kayu + bunga foreground
  for(const sx of[-1,1]){for(let i=0;i<7;i++) box(g,0.35,2.6,0.35,'#a8763e',sx*(9+i*2.2),1.3,10.5)
    box(g,14,0.32,0.32,'#8a5f33',sx*15.6,2.2,10.5); box(g,14,0.32,0.32,'#8a5f33',sx*15.6,1.0,10.5)}
  const flowers=[]
  for(let i=0;i<26;i++){const fx=-24+((i*61)%480)/10, fz=6+((i*29)%90)/10
    if(Math.abs(fx)<5) continue
    box(g,0.14,0.9,0.14,'#2e7d4f',fx,0.45,fz)
    const fl=new T.Mesh(new T.SphereGeometry(0.42,10,8),mat(['#ef5da8','#ffd94a','#e8392c','#ffffff'][i%4])); fl.position.set(fx,1.05,fz); g.add(fl); flowers.push(fl)}
  // POHON RAKSASA rumah pertama
  const trunk=new T.Group(); trunk.position.set(0,0,-11); g.add(trunk)
  const tb=new T.Mesh(new T.CylinderGeometry(3.4,5.2,17,18),mat('#7a5230')); tb.position.y=8.5; trunk.add(tb)
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2
    const stripe=box(trunk,0.55,15.5,0.4,'#5a3a22',Math.sin(a)*4.15,8.2,Math.cos(a)*4.15); stripe.rotation.y=a}
  for(let i=0;i<7;i++){const a=i/7*Math.PI*2+0.3
    const root=box(trunk,1.5,1.6,6.5,'#6d4a26',Math.sin(a)*5.6,0.7,Math.cos(a)*5.6); root.rotation.y=a; root.rotation.x=0.18}
  // lubang pintu bercahaya di batang + ketukan ring
  box(trunk,3.4,5.6,0.6,'#5a3a22',0,3.6,4.35)
  const hollow=box(trunk,2.6,4.8,0.65,'#ffd98a',0,3.6,4.4); hollow.material=new T.MeshBasicMaterial({color:'#ffd98a'})
  const ring=new T.Mesh(new T.TorusGeometry(2.1,0.22,10,32),new T.MeshBasicMaterial({color:'#fff3cf',transparent:true,opacity:0.9})); ring.position.set(0,4.2,5.1); trunk.add(ring)
  for(const [bx,by,bz,br] of [[-6,15.5,0,1.5],[6,16,0,1.6],[-3,18.5,-1,1.3],[3.5,19,-1,1.4],[0,20.5,0,1.5]]){
    const brn=box(trunk,br,7,br,'#6d4a26',bx*0.55,by-2.5,bz); brn.rotation.z=bx>0?-0.7:0.7}
  const canopy=[]
  for(const [cx,cy,cz,cr,cc] of [[0,22,0,8.5,'#2e7d4f'],[-7.5,19.5,0,5.6,'#3e9e4f'],[7.5,19.5,0,5.6,'#57b85e'],[-4,24.5,0,5.2,'#57c96a'],[4.5,24.8,0,5.4,'#3e9e4f'],[0,19,2.5,5.0,'#6fca72']]){
    const s=new T.Mesh(new T.SphereGeometry(cr,18,12),mat(cc)); s.position.set(cx,cy,cz); s.scale.y=0.78; trunk.add(s); canopy.push(s)}
  const seeds=[]
  for(let i=0;i<18;i++){const a=i/18*Math.PI*2
    const sd=new T.Mesh(new T.SphereGeometry(0.55,12,10),new T.MeshBasicMaterial({color:'#ffd94a'}))
    sd.position.set(Math.cos(a)*(5+((i*37)%50)/10),16.5+((i*53)%60)/10,2.8); trunk.add(sd); seeds.push(sd)
    box(trunk,0.12,1.4,0.12,'#2e7d4f',sd.position.x,sd.position.y+0.9,2.8)}
  const sun=new T.Mesh(new T.SphereGeometry(2.7,20,14),new T.MeshBasicMaterial({color:'#ffd94a'})); sun.position.set(19,27,-18); g.add(sun)
  const sunGlow=new T.Mesh(new T.SphereGeometry(5.2,18,12),new T.MeshBasicMaterial({color:'#ffe98a',transparent:true,opacity:0.25})); sunGlow.position.copy(sun.position); g.add(sunGlow)
  const clouds=[]
  for(let i=0;i<6;i++){const cl=new T.Group();
    for(const [dx,dy,r] of [[0,0,2.1],[2.2,0.4,1.45],[-2.2,0.3,1.35]]){
      const s=new T.Mesh(new T.SphereGeometry(r,14,10),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.95}))
      s.position.set(dx,dy,0); s.scale.y=0.5; cl.add(s)}
    cl.position.set(-21+i*8.4,26+((i*37)%50)/10,-16); g.add(cl); clouds.push(cl)}
  const birds=[]
  for(let i=0;i<5;i++){const bd=new T.Group()
    const w1=box(bd,1.5,0.16,0.5,'#31556e',-0.75,0,0); w1.rotation.z=0.45
    const w2=box(bd,1.5,0.16,0.5,'#31556e',0.75,0,0); w2.rotation.z=-0.45
    bd.position.set(-16+i*7,21+((i*31)%40)/10,-12); g.add(bd); birds.push(bd)}
  g.userData={carried:true,clouds,sun,ring,seeds,canopy,flowers,birds,hollow}
  texturize(g); return g
}
function kotaSoreSet(){
  const g=new T.Group()
  box(g,60,0.4,32,'#4a4f5e',0,-0.2,5)
  for(let i=-5;i<=5;i++) box(g,2.8,0.46,0.55,'#ffffff',i*4.8,-0.12,8.5)
  for(let i=-5;i<=5;i++) box(g,2.2,0.46,0.4,'#f2c14e',i*4.8+2.4,-0.12,12.5)
  box(g,60,0.5,6.5,'#c9b8a8',0,0.05,-2.8)
  for(let i=-9;i<=9;i++) box(g,0.16,0.55,6.5,'#a89888',i*3,0.08,-2.8)
  const cols=['#e8a0a0','#a0c8e8','#f2d38a','#a8d8a8','#e8b8d8']
  const brick=['#c96a5a','#6a9ac9','#d9a84e','#6ab87a','#c97ab8']
  for(let i=0;i<5;i++){
    const bx=-22+i*11, bh=14+((i*7)%8)
    box(g,9.4,bh,7,cols[i],bx,bh/2,-11.5)
    box(g,10,1.1,7.6,brick[i],bx,bh+0.55,-11.5)
    for(let r=0;r<Math.floor(bh/3.2);r++)for(let c=0;c<3;c++)
      box(g,1.7,1.5,0.22,(r+c+i)%3?'#ffe9a8':'#ffb36b',bx-2.7+c*2.7,3.2+r*3.2,-7.9).material=new T.MeshBasicMaterial({color:(r+c+i)%3?'#ffe9a8':'#ffb36b'})
    for(let s=0;s<5;s++){const aw=box(g,1.8,0.28,3.2,s%2?'#ffffff':brick[i],bx-3.6+s*1.8,5.9,-6.1); aw.rotation.x=0.3}
    box(g,7.8,3.6,0.25,'#fff3cf',bx,3.4,-7.85)}
  const ws=sign('WARUNG BU TINI',8.6,1.6,'#2e7d4f','#ffffff',150); ws.position.set(-22,8.4,-7.7); g.add(ws)
  const ps=sign('POS SATPAM',7.4,1.5,'#1f3a5f','#ffe9a8',150); ps.position.set(22,9.2,-7.7); g.add(ps)
  const bulbs=[]
  for(const lx of[-16.5,-5.5,5.5,16.5]){
    box(g,0.32,10.5,0.32,'#3c4656',lx,5.25,-0.6); box(g,2.4,0.28,0.28,'#3c4656',lx+(lx<0?1:-1),10.4,-0.6)
    const bulb=new T.Mesh(new T.SphereGeometry(0.62,14,10),new T.MeshBasicMaterial({color:'#ffe9a8'})); bulb.position.set(lx+(lx<0?2.1:-2.1),10.1,-0.6); g.add(bulb); bulbs.push(bulb)
    const glow=new T.Mesh(new T.SphereGeometry(2.2,14,10),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.16})); glow.position.copy(bulb.position); g.add(glow)}
  for(const px of[-11,0,11]){box(g,0.55,4.4,0.55,'#7a5230',px,2.2,-1.6);
    const leaf=new T.Mesh(new T.SphereGeometry(2.4,14,10),mat('#3e9e4f')); leaf.position.set(px,6.4,-1.6); g.add(leaf);
    const leaf2=new T.Mesh(new T.SphereGeometry(1.6,14,10),mat('#57c96a')); leaf2.position.set(px+1.2,7.5,-1.6); g.add(leaf2)}
  const sun=new T.Mesh(new T.SphereGeometry(3.4,20,14),new T.MeshBasicMaterial({color:'#ff9a3c'})); sun.position.set(-17,13,-18); g.add(sun)
  const sunGlow=new T.Mesh(new T.SphereGeometry(6.5,18,12),new T.MeshBasicMaterial({color:'#ffb36b',transparent:true,opacity:0.3})); sunGlow.position.copy(sun.position); g.add(sunGlow)
  const clouds=[]
  for(let i=0;i<5;i++){const cl=new T.Group();
    for(const [dx,dy,r] of [[0,0,2.3],[2.4,0.4,1.6],[-2.4,0.3,1.5]]){
      const s=new T.Mesh(new T.SphereGeometry(r,14,10),new T.MeshBasicMaterial({color:'#ffd9c9',transparent:true,opacity:0.95}))
      s.position.set(dx,dy,0); s.scale.y=0.5; cl.add(s)}
    cl.position.set(-20+i*10,24+((i*37)%40)/10,-16); g.add(cl); clouds.push(cl)}
  g.userData={carried:true,bulbs,clouds,sun}
  texturize(g); return g
}
function kamarMalam(){
  const g=new T.Group()
  box(g,52,0.4,30,'#8a6a4a',0,-0.2,2)
  for(let i=-6;i<=6;i++) box(g,0.22,0.46,28,'#75583c',i*3.8,-0.16,2)
  box(g,20,0.5,10,'#31556e',0,0.05,3.5); box(g,18,0.55,8,'#7b5ea7',0,0.08,3.5)
  box(g,52,30,1.2,'#3d4a7a',0,15,-9)
  for(let r=0;r<5;r++) box(g,52,0.35,0.3,'#2e3a63',0,3+r*5.4,-8.3)
  box(g,8.4,10,0.5,'#7a5230',-13,16.5,-8.2)
  box(g,7.2,9,0.55,'#1f2a5e',-13,16.5,-8.1).material=new T.MeshBasicMaterial({color:'#24306e'})
  box(g,0.45,9,0.6,'#7a5230',-13,16.5,-8.05); box(g,7.2,0.45,0.6,'#7a5230',-13,16.5,-8.05)
  const moon=new T.Mesh(new T.SphereGeometry(1.5,16,12),new T.MeshBasicMaterial({color:'#fff3cf'})); moon.position.set(-11.4,19.4,-7.8); g.add(moon)
  for(let i=0;i<12;i++){const st=new T.Mesh(new T.SphereGeometry(0.2,8,6),new T.MeshBasicMaterial({color:'#ffffff'})); st.position.set(-16+((i*37)%60)/10,13.5+((i*53)%60)/10,-7.85); g.add(st)}
  // kasur + selimut + bantal
  box(g,12,1.6,5.6,'#7a5230',-12.5,1.4,-5.2)
  box(g,11.6,1.1,5.2,'#ffffff',-12.5,2.7,-5.2)
  box(g,7.8,0.95,5.3,'#f06423',-10.7,3.15,-5.2)
  box(g,3.4,1.05,3.8,'#fff3cf',-16.6,3.55,-5.2)
  box(g,0.7,7,5.6,'#8a5f33',-18.8,4.8,-5.2)
  // pintu + poster + rak
  box(g,7.4,13,0.8,'#7a5230',12.5,6.5,-8.0); box(g,6.2,12,0.7,'#a8763e',12.5,6.0,-7.85)
  const knob=new T.Mesh(new T.SphereGeometry(0.55,12,10),mat('#c9a24a',0.35)); knob.position.set(9.9,6.0,-7.3); g.add(knob)
  const poster=sign('RUMAHKU SAYANG',8.4,2.1,'#2e7d4f','#ffe9a8',150); poster.position.set(2.5,18.5,-8.1); g.add(poster)
  box(g,8,10,1.8,'#5a3a22',3.5,8,-7.6)
  const bookCols=['#e8392c','#3d8bfd','#57d977','#f2c14e','#ef5da8','#f28c28']
  for(let r=0;r<3;r++){box(g,7.4,0.4,2.0,'#7a5230',3.5,4.6+r*3.1,-7.4)
    for(let c=0;c<6;c++) box(g,0.85,2.2,1.5,bookCols[(r+c)%6],0.6+c*1.15,5.9+r*3.1,-7.4)}
  // meja lampu hangat + jam weker
  box(g,4.6,0.5,3.2,'#a8763e',-4.5,3.4,-6.4)
  for(const dx of[-1.9,1.9]) box(g,0.45,3.4,0.45,'#7a5230',-4.5+dx,1.7,-6.4)
  const shade=new T.Mesh(new T.ConeGeometry(1.3,1.4,16),mat('#f2c14e',0.5)); shade.position.set(-5.6,5.7,-6.4); g.add(shade)
  box(g,0.25,1.9,0.25,'#5a4630',-5.6,4.5,-6.4)
  const lampGlow=new T.Mesh(new T.SphereGeometry(3.4,16,12),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.18})); lampGlow.position.set(-5.6,5.4,-6.2); g.add(lampGlow)
  const clock=new T.Mesh(new T.CylinderGeometry(1.05,1.05,0.5,20),mat('#e8392c')); clock.rotation.x=Math.PI/2; clock.position.set(-3.4,4.8,-6.4); g.add(clock)
  const cface=new T.Mesh(new T.CylinderGeometry(0.85,0.85,0.55,20),mat('#ffffff')); cface.rotation.x=Math.PI/2; cface.position.set(-3.4,4.8,-6.35); g.add(cface)
  g.userData={carried:true,moon,lampGlow}
  texturize(g); return g
}
function halamanPagi(){
  const g=new T.Group()
  box(g,60,0.4,36,'#57b85e',0,-0.2,3)
  for(let i=0;i<34;i++) box(g,1.7,0.46,0.5,i%2?'#3e9e4f':'#6fca72',-26+((i*47)%520)/10,-0.14,-8+((i*31)%240)/10)
  box(g,6.5,0.5,26,'#e8d8a8',2.5,-0.12,5)
  for(let i=0;i<7;i++) box(g,5.2,0.54,0.7,'#d9c48a',2.5,-0.1,-4+i*3.4)
  // pagar putih + gerbang
  for(let i=0;i<13;i++){if(i>5&&i<8)continue; box(g,0.4,3.0,0.4,'#ffffff',-21+i*3.5,1.5,9.5)}
  box(g,44,0.35,0.35,'#f2f2f2',0,2.6,9.5); box(g,44,0.35,0.35,'#f2f2f2',0,1.2,9.5)
  // kotak surat + pohon kecil + semak bunga
  box(g,0.4,3.2,0.4,'#7a5230',9.5,1.6,8.6)
  box(g,2.4,1.5,1.6,'#3d8bfd',9.5,3.9,8.6); box(g,2.6,0.4,1.8,'#e8392c',9.5,4.8,8.6)
  box(g,0.8,6,0.8,'#7a5230',-17,3,-6)
  const l1=new T.Mesh(new T.SphereGeometry(3.6,16,12),mat('#2e7d4f')); l1.position.set(-17,9,-6); g.add(l1)
  const l2=new T.Mesh(new T.SphereGeometry(2.5,14,10),mat('#57c96a')); l2.position.set(-15.2,10.6,-6); g.add(l2)
  for(const bx of[-11,-6,12,17]){const bush=new T.Mesh(new T.SphereGeometry(1.9,14,10),mat('#3e9e4f')); bush.position.set(bx,1.4,6.5); bush.scale.y=0.75; g.add(bush)
    for(let f=0;f<5;f++){const fl=new T.Mesh(new T.SphereGeometry(0.34,10,8),mat(['#ef5da8','#ffd94a','#e8392c'][f%3])); fl.position.set(bx-1.2+f*0.6,2.4,7.6); g.add(fl)}}
  for(let i=0;i<22;i++){const fx=-23+((i*59)%460)/10, fz=-2+((i*23)%100)/10
    if(Math.abs(fx-2.5)<4) continue
    box(g,0.14,0.9,0.14,'#2e7d4f',fx,0.45,fz)
    const fl=new T.Mesh(new T.SphereGeometry(0.42,10,8),mat(['#ef5da8','#ffd94a','#ffffff','#e8392c'][i%4])); fl.position.set(fx,1.05,fz); g.add(fl)}
  const sun=new T.Mesh(new T.SphereGeometry(2.8,20,14),new T.MeshBasicMaterial({color:'#ffd94a'})); sun.position.set(18,26,-17); g.add(sun)
  const sunGlow=new T.Mesh(new T.SphereGeometry(5.4,18,12),new T.MeshBasicMaterial({color:'#ffe98a',transparent:true,opacity:0.25})); sunGlow.position.copy(sun.position); g.add(sunGlow)
  const clouds=[]
  for(let i=0;i<6;i++){const cl=new T.Group();
    for(const [dx,dy,r] of [[0,0,2.1],[2.2,0.4,1.45],[-2.2,0.3,1.35]]){
      const s=new T.Mesh(new T.SphereGeometry(r,14,10),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.95}))
      s.position.set(dx,dy,0); s.scale.y=0.5; cl.add(s)}
    cl.position.set(-21+i*8.4,25+((i*37)%50)/10,-16); g.add(cl); clouds.push(cl)}
  g.userData={carried:true,clouds,sun}
  texturize(g); return g
}
function bijiGlow(){
  const g=new T.Group()
  const s=new T.Mesh(new T.SphereGeometry(1.15,18,14),new T.MeshBasicMaterial({color:'#ffd94a'})); s.scale.y=1.35; g.add(s)
  const core=new T.Mesh(new T.SphereGeometry(0.55,12,10),new T.MeshBasicMaterial({color:'#ffffff'})); core.position.set(-0.3,0.45,0.75); g.add(core)
  const glow=new T.Mesh(new T.SphereGeometry(2.4,18,12),new T.MeshBasicMaterial({color:'#ffd94a',transparent:true,opacity:0.2})); g.add(glow)
  const sprout=box(g,0.22,1.6,0.22,'#2e7d4f',0,1.9,0); sprout.rotation.z=0.25
  const leaf=box(g,1.3,0.35,0.7,'#57c96a',0.65,2.75,0); leaf.rotation.z=0.5
  g.userData={carried:true,s,glow}; return g
}
function rumahMungil(){
  const g=new T.Group()
  box(g,3.6,3.0,3.2,'#fff3cf',0,1.9,0)
  for(let r=0;r<3;r++) box(g,3.7,0.18,3.3,'#e8a83c',0,0.9+r*1.0,0)
  const r1=box(g,2.7,0.4,3.9,'#e8392c',-1.05,4.25,0); r1.rotation.z=0.62
  const r2=box(g,2.7,0.4,3.9,'#e8392c',1.05,4.25,0); r2.rotation.z=-0.62
  box(g,0.5,0.5,4.0,'#b03a2e',0,5.05,0)
  box(g,0.7,1.5,0.7,'#b8bcc4',1.15,5.0,-0.7)
  const doorPivot=new T.Group(); doorPivot.position.set(-0.75,0.4,1.65); g.add(doorPivot)
  box(doorPivot,1.5,2.6,0.28,'#7a5230',0.75,1.3,0)
  const knob=new T.Mesh(new T.SphereGeometry(0.2,10,8),mat('#c9a24a',0.35)); knob.position.set(1.25,1.3,0.25); doorPivot.add(knob)
  box(g,1.7,2.8,0.2,'#3a2c1c',0,1.8,1.58)
  const win=box(g,1.05,1.05,0.3,'#ffe9a8',1.15,2.6,1.62); win.material=new T.MeshBasicMaterial({color:'#ffe9a8'})
  box(g,0.14,1.05,0.34,'#7a5230',1.15,2.6,1.64)
  for(const dx of[-1.35,1.35])for(const dz of[-1.15,1.15]) box(g,0.5,0.9,0.5,'#8a5f33',dx,0.25,dz)
  const mat1=box(g,2.2,0.22,1.3,'#2e7d4f',0,0.12,2.6)
  g.userData={carried:true,doorPivot,win}; texturize(g); return g
}
function koinStack(){
  const g=new T.Group()
  for(let i=0;i<5;i++){const c=new T.Mesh(new T.CylinderGeometry(1.05,1.05,0.42,20),mat('#f2c14e',0.3)); c.position.set((i%2?0.16:-0.16),0.25+i*0.45,0); g.add(c)}
  const top=new T.Mesh(new T.CylinderGeometry(1.05,1.05,0.42,20),mat('#ffd94a',0.3)); top.position.set(1.9,0.25,0.7); top.rotation.z=0.15; g.add(top)
  g.userData={carried:true}; texturize(g); return g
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
export default {
  async create({THREE,scene,render}){
    setThree(THREE); await loadFonts()
    await loadModels(['rumah_kampung','house_suburban','pagar_kebun','mailbox','flower_planter'])
    const w=world({kind:'suburb',theme:'day',seed:5757,clearStage:{x:0,z:0,rx:38,rz:30}})
    scene.add(w.root); w.root.visible=false; scene.fog=w.fog
    const S={mood:w.mood,mouth:await loadMouth(),world:w}
    const L=life(w,{people:0,cars:0,seed:57,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
    const C=(o)=>{const c=Classic(o); scene.add(c.root); return c}
    S.mamad=C({name:'mamad',skin:'#c98d5f',top:{kind:'hoodie',color:'#f06423'},pants:{kind:'jeans',color:'#2b3a55',shoes:'#f2f2f2',sole:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:0.95,seed:11})
    S.tini=C({name:'bu-tini',skin:'#d3ab88',top:{kind:'pedagang',color:'#3e9e4f'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'bob',color:'#2a1c14'},scale:0.92,seed:61})
    S.sinta=C({name:'sinta-guru',skin:'#d3ab88',top:{kind:'tee',color:'#ef5da8'},pants:{kind:'skirt',color:'#7b2d8b',shoes:'#ffffff',sole:'#e8392c'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.95,seed:23})
    S.budi=C({name:'budi-sopir',skin:'#c98d5f',top:{kind:'tee',color:'#3d8bfd'},pants:{kind:'jeans',color:'#3a3f4a',shoes:'#ffffff'},hair:{style:'messy',color:'#1d1a1c'},scale:0.94,seed:37})
    S.satpam=C({name:'pak-satpam',skin:'#b98b68',top:{kind:'ojek',color:'#1f3a5f'},pants:{kind:'jeans',color:'#22242c',shoes:'#14161c',sole:'#ffffff'},hair:{style:'none'},scale:1.0,seed:47})
    S.satpam.wear('cap','#1f3a5f')
    S.all=[S.mamad,S.tini,S.sinta,S.budi,S.satpam,...L.people]
    S.lapangan=lapanganSet(); scene.add(S.lapangan)
    S.kota=kotaSoreSet(); scene.add(S.kota)
    S.kamar=kamarMalam(); scene.add(S.kamar)
    S.halaman=halamanPagi(); scene.add(S.halaman)
    S.rumahGue=rumahKaki('#fff3cf','#e8392c','#c96a2e'); scene.add(S.rumahGue)
    S.rumahA=rumahKaki('#bfe0f4','#31556e','#6a9ac9'); scene.add(S.rumahA)
    S.rumahB=rumahKaki('#f2d38a','#2e7d4f','#d9a84e'); scene.add(S.rumahB)
    S.rumahC=rumahKaki('#f4c6d8','#7b2d8b','#c97ab8'); scene.add(S.rumahC)
    S.rumahD=rumahKaki('#c9e8c9','#b03a2e','#6ab87a'); scene.add(S.rumahD)
    S.rumahKecil=rumahKaki('#ffe2a8','#f28c28','#c96a2e'); scene.add(S.rumahKecil)
    S.houses=[S.rumahGue,S.rumahA,S.rumahB,S.rumahC,S.rumahD,S.rumahKecil]
    S.biji1=bijiGlow(); scene.add(S.biji1)
    S.biji2=bijiGlow(); scene.add(S.biji2)
    S.biji3=bijiGlow(); scene.add(S.biji3)
    S.mungil=rumahMungil(); scene.add(S.mungil)
    S.koin=koinStack(); scene.add(S.koin)
    S.spark=sparkleBesar(); scene.add(S.spark)
    S.confetti=confetti(); scene.add(S.confetti)
    S.kucing=kucing(); scene.add(S.kucing)
    const key=new THREE.DirectionalLight(0xfff0d0,0.95); key.position.set(-14,24,14); scene.add(key)
    const fill=new THREE.DirectionalLight(0xffd9a0,0.5); fill.position.set(14,10,14); scene.add(fill)
    const rim=new THREE.DirectionalLight(0x8fb8e8,0.5); rim.position.set(0,18,-16); scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xcfe4ff,0x6a7a5a,0.65))
    const mkSign=(txt,bg,fg,w=12)=>{const s=sign(txt,w,2.0,bg,fg,165); s.userData.carried=true; scene.add(s); return s}
    S.s0=mkSign('KETUKAN DARI DALAM POHON!','#2e7d4f','#ffe9a8',13.5)
    S.s1=mkSign('SEMUA RUMAH MENUNDUK','#31556e','#ffffff',12.5)
    S.s2=mkSign('RUMAH PERTAMA KOTA KAMI','#2e7d4f','#ffe9a8',13.5)
    S.s3=mkSign('TUMBUH DARI BIJINYA','#0e7c86','#ffffff',12)
    S.s4=mkSign('REUNI RUMAH SEKOTA!','#ef5da8','#ffffff',12.5)
    S.s5=mkSign('JENDELA LAGI NGOBROL','#7b5ea7','#ffffff',12.5)
    S.s6=mkSign('DIPELUK RUMAH BESAR','#f28c28','#ffffff',12.5)
    S.s7=mkSign('SALING MENYAPA HANGAT','#2e7d4f','#ffe9a8',13)
    S.s8=mkSign('BIJI BERCAHAYA JATUH!','#d9a84e','#ffffff',13)
    S.s9=mkSign('BERDENYUT SEPERTI JANTUNG','#b03a2e','#ffe9a8',13.5)
    S.s10=mkSign('PALING LAMA TIDAK PULANG','#31556e','#bfe8ff',13.5)
    S.s11=mkSign('DIA MENGAJAK GUE JALAN','#e8392c','#ffffff',13)
    S.s12=mkSign('DUDUK DI ATAP RUMAH','#31556e','#ffe9a8',12.5)
    S.s13=mkSign('ROMBONGAN JALAN PULANG','#f28c28','#ffffff',13.5)
    S.s14=mkSign('MELAMBAI DARI ATAP!','#ef5da8','#ffffff',12.5)
    S.s15=mkSign('KAKI KAYU SEPERTI DRUM','#7a5230','#ffe9a8',13.5)
    S.s16=mkSign('KOTA KEMBALI UTUH','#2e7d4f','#ffffff',12)
    S.s17=mkSign('PULANG KE TEMPAT LAMA','#31556e','#ffe9a8',13)
    S.s18=mkSign('TIDUR NYENYAK SEKALI','#31556e','#bfe8ff',12)
    S.s19=mkSign('TUMBUH RUMAH MUNGIL!','#2e7d4f','#ffe9a8',12.5)
    S.s20=mkSign('SEUKURAN KUCING!','#e8392c','#ffffff',11.5)
    S.s21=mkSign('KUCING SUDAH PINDAH!','#e8933c','#ffffff',12.5)
    S.s22=mkSign('DIA MENAGIH SEWA!','#b03a2e','#ffe9a8',12)
    S.signs=[S.s0,S.s1,S.s2,S.s3,S.s4,S.s5,S.s6,S.s7,S.s8,S.s9,S.s10,S.s11,S.s12,S.s13,S.s14,S.s15,S.s16,S.s17,S.s18,S.s19,S.s20,S.s21,S.s22]
    S.props=[S.lapangan,S.kota,S.kamar,S.halaman,...S.houses,S.biji1,S.biji2,S.biji3,S.mungil,S.koin,S.spark,S.confetti,S.kucing,...S.signs]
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
    const acts=[['Ketukan','pohon'],['berhenti','menunduk'],['Pohon','pertama'],['tumbuh','bijinya'],['setahun','reuni'],['Jendela','berkedip'],['kecil','dipeluk'],['condong','menyapa'],['menjatuhkan','biji'],['halaman','berdenyut'],['paling','pulang'],['mengajak','sekalian'],['duduk','mendengar'],['Sore','pulang'],['melambai','tertawa-tawa'],['Kaki-kaki','mengetuk'],['magrib','utuh'],['berhenti','tempatnya'],['tidur','nyenyak'],['Paginya','mungil'],['seukuran','terbuka'],['Kucing','masuk'],['menagih','sewa']]
    const n=d.cut(acts[k][0],acts[k][1])
    d.actionAt(acts[k][0],'a1x',()=>{}); d.actionAt(acts[k][1],'a2x',()=>{})
    // latar hidup + reset rumah
    for(const set of [S.lapangan,S.kota,S.halaman]) set.userData.clouds?.forEach((cl,i)=>{cl.position.x=-21+i*8.4+Math.sin(t*0.25+i*1.7)*1.3})
    const LP=S.lapangan.userData
    LP.ring.scale.setScalar(1+Math.sin(t*5)*0.22); LP.ring.material.opacity=0.65+Math.sin(t*5)*0.3
    LP.seeds.forEach((sd,i)=>{sd.scale.setScalar(1+Math.sin(t*4+i*1.3)*0.3)})
    LP.birds.forEach((bd,i)=>{bd.position.x=-16+i*7+Math.sin(t*0.6+i*2)*2.2; bd.position.y=21+((i*31)%40)/10+Math.sin(t*2.4+i)*0.5})
    S.kucing.userData.tail.rotation.z=0.7+Math.sin(t*4.2)*0.22
    S.spark.userData.parts.forEach(s=>{const u=s.userData,rr=u.r*(0.82+0.18*Math.sin(t*3.4+u.ph))
      s.position.set(Math.cos(u.a)*rr,Math.sin(u.a)*rr,0); s.scale.setScalar(0.8+0.4*Math.sin(t*6+u.ph))})
    S.spark.userData.core.scale.setScalar(1+Math.sin(t*5)*0.22)
    S.confetti.userData.bits.forEach(b=>{const u=b.userData
      b.position.set(u.x+Math.sin(t*1.4+u.ph)*0.8,20-((u.ph+t*u.sp)%19),u.z)
      b.rotation.set(t*2.2+u.rot,t*1.7+u.rot,u.rot)})
    const walkLegs=(h,ph=0,amp=0.55)=>{h.userData.legs.forEach((leg,i)=>{leg.rotation.x=Math.sin(t*7+ph+(i%2?Math.PI:0)+(i>1?0.5:0))*amp})}
    const stillLegs=(h)=>{h.userData.legs.forEach(leg=>{leg.rotation.x=0})}
    S.houses.forEach((h,i)=>{stillLegs(h); h.userData.smoke.position.y=12.6+Math.sin(t*1.8+i*2)*0.35; h.userData.smoke.scale.setScalar(1+Math.sin(t*2.2+i)*0.25)
      h.userData.wins.forEach(win=>{win.scale.set(1,1,1)})})
    const blinkWins=(h,ph=0)=>{h.userData.wins.forEach((win,i)=>{const on=Math.sin(t*6+ph+i*2.4)>0; win.scale.set(on?1.25:0.55,on?1.25:0.55,1)})}
    const wide=(side=1)=>cam([side*1.1-bp*0.4*side,7.4-bp*0.4,24.5-bp*1.2],[-0.4,6.4,-1.5],62)
    const inCam=(side=1)=>cam([side*0.7-bp*0.4*side-0.4,7.0-bp*0.3,20.5-bp*1.0],[-0.5,6.4,-2],62)
    const lap=(sg)=>{put(S.lapangan,0,0,0); if(sg)put(sg,-0.8,15.4,-4.5,0,0.95)}
    const bobY=Math.sin(t*2.2)*0.25
    // lingkaran rumah mengelilingi pohon (arc)
    const circle=(bow=0)=>{
      put(S.rumahA,-12.5,0,-3.5,18,0.92); put(S.rumahB,-6.2,0,-5.5,8,0.95)
      put(S.rumahC,6.2,0,-5.5,-8,0.95); put(S.rumahD,12.5,0,-3.5,-18,0.92)
      put(S.rumahKecil,-16.5,0,1.5,26,0.62)
      for(const h of [S.rumahA,S.rumahB,S.rumahC,S.rumahD,S.rumahKecil]) h.rotation.x=bow}
    if(k===0){lap(S.s0); circle(0.02)
      put(S.rumahGue,10.8,0,2.2,-14,1.0); put(S.spark,0,5.2,-5.2,0,0.9)
      show(S.mamad,-2.4,0,7.4,14,F(n,['oh','shock','scared'])); up(S.mamad,12)
      show(S.tini,3.2,0,5.6,-14,F(n,['oh','shock','oh'])); gest(S.tini,-12)
      wide(-1)
    }else if(k===1){lap(S.s1); circle(0.05+bp*0.13)
      put(S.rumahGue,10.8,0,2.2,-14,1.0); S.rumahGue.rotation.x=0.05+bp*0.15
      show(S.mamad,-2.6,0,7.4,14,F(n,['oh','shock','oh'])); lookUp(S.mamad,12)
      wide(1)
    }else if(k===2){lap(S.s2); circle(0.1)
      put(S.rumahGue,-11.5,0,1.8,16,0.95); S.rumahGue.rotation.x=0.1
      put(S.spark,0,12,-5.5,0,1.1)
      show(S.mamad,1.8,0,7.6,-10,F(n,['oh','smile','happy'])); point(S.mamad,-16)
      wide(-1)
    }else if(k===3){lap(S.s3); circle(0.06)
      put(S.biji1,-5.5,13-bp*7,-3.5,0,1.0); put(S.biji2,0.5,14.5-bp*8,-3.0,0,1.15); put(S.biji3,6,13-bp*7,-3.5,0,1.0)
      put(S.spark,0.5,10,-2.0,0,0.8)
      show(S.mamad,-2.2,0,7.4,14,F(n,['oh','shock','happy'])); up(S.mamad,12)
      wide(1)
    }else if(k===4){lap(S.s4); circle(0.08); put(S.confetti,0,0,4.5)
      put(S.rumahGue,0,0,-0.5,0,1.02); S.rumahGue.rotation.x=0.08
      show(S.mamad,-6.0,0,7.4,16,F(n,['smile','happy','laugh'])); wave(S.mamad,14)
      show(S.tini,-1.8,0,5.6,10,F(n,['happy','laugh','happy'])); clap(S.tini,8)
      show(S.budi,2.4,0,7.4,-12,F(n,['happy','smile','happy'])); wave(S.budi,-10)
      show(S.sinta,6.4,0,5.6,-16,F(n,['smile','happy','laugh'])); wave(S.sinta,-14)
      wide(-1)
    }else if(k===5){lap(S.s5)
      put(S.rumahA,-7.2,0,-2.5,12,1.05); put(S.rumahB,0,0,-4.5,0,1.1); put(S.rumahC,7.2,0,-2.5,-12,1.05)
      blinkWins(S.rumahA,0); blinkWins(S.rumahB,1.6); blinkWins(S.rumahC,3.2)
      show(S.mamad,-2.4,0,7.6,14,F(n,['oh','smile','happy'])); gest(S.mamad,12)
      show(S.tini,3.4,0,5.8,-14,F(n,['smile','happy','smile'])); gest(S.tini,-12)
      wide(1)
    }else if(k===6){lap(S.s6)
      put(S.rumahB,5.8,0,-3.5,-6,1.18)
      put(S.rumahKecil,-2.2,0,-1.5,10,0.72); S.rumahKecil.rotation.z=-0.10-bp*0.10
      put(S.rumahA,-11.5,0,-4.5,16,0.9)
      show(S.mamad,-3.8,0,7.4,16,F(n,['oh','smile','happy'])); gest(S.mamad,14)
      wide(-1)
    }else if(k===7){lap(S.s7); circle(0.05)
      S.rumahB.rotation.z=-0.07; S.rumahC.rotation.z=0.07
      blinkWins(S.rumahB,0.8); blinkWins(S.rumahC,2.4)
      show(S.mamad,-3.0,0,7.4,14,F(n,['smile','happy','smile'])); wave(S.mamad,12)
      show(S.sinta,2.8,0,5.6,-14,F(n,['happy','smile','happy'])); wave(S.sinta,-12)
      wide(1)
    }else if(k===8){lap(S.s8); circle(0.06)
      put(S.biji1,-9,12.5-bp*9,0.5,0,0.95); put(S.biji2,-1,14-bp*10,1.2,0,1.1); put(S.biji3,7.5,12.5-bp*9,0.5,0,0.95)
      put(S.rumahGue,11.5,0,1.8,-16,0.95)
      show(S.mamad,-3.4,0,7.6,16,F(n,['oh','shock','happy'])); up(S.mamad,14)
      show(S.budi,2.4,0,5.8,-14,F(n,['oh','happy','smile'])); lookUp(S.budi,-12)
      wide(-1)
    }else if(k===9){lap(S.s9)
      put(S.rumahGue,-8.5,0,-3.5,14,1.05)
      const pulse=1.25+Math.sin(t*5)*0.22
      put(S.biji1,3.6,2.2+bobY*0.5,4.6,0,pulse); put(S.spark,3.6,2.4,5.8,0,0.65)
      show(S.mamad,-1.8,0,7.4,16,F(n,['oh','shock','smile'])); point(S.mamad,22)
      wide(1)
    }else if(k===10){lap(S.s10)
      put(S.rumahGue,6.6,0,-2.5,-10,1.08); S.rumahGue.rotation.z=0.05
      put(S.rumahA,-12.5,0,-5.5,18,0.85); put(S.rumahC,-6.5,0,-6.5,8,0.85)
      show(S.mamad,1.6,0,7.6,-12,F(n,['oh','sad','oh'])); sad(S.mamad,-10)
      wide(-1)
    }else if(k===11){lap(S.s11)
      put(S.rumahGue,6.5-bp*2.5,Math.abs(Math.sin(t*7))*0.35,-2.0,-12,1.1); walkLegs(S.rumahGue,0)
      put(S.rumahB,-10.5,0,-5.5,16,0.9)
      show(S.mamad,-2.8,0,7.4,16,F(n,['oh','shock','happy'])); point(S.mamad,22)
      wide(1)
    }else if(k===12){lap(null); put(S.s12,6.2,16.8,-4.5,0,0.75); circle(0.07)
      put(S.rumahGue,0,0,-1.0,0,1.12)
      show(S.mamad,0,11.6,0.6,6,F(n,['smile','happy','smile'])); gest(S.mamad,4); S.mamad.airborne=true; S.mamad.touching=true
      show(S.tini,-5.6,0,6.4,16,F(n,['smile','happy','smile'])); wave(S.tini,14)
      show(S.budi,5.8,0,6.4,-16,F(n,['happy','smile','happy'])); clap(S.budi,-14)
      wide(-1)
    }else if(k===13){put(S.kota,0,0,0); put(S.s13,0,15.8,-4)
      put(S.rumahGue,-8+bp*5,Math.abs(Math.sin(t*7))*0.3,1.2,72,0.95); walkLegs(S.rumahGue,0)
      put(S.rumahA,0.5+bp*5,Math.abs(Math.sin(t*7+2))*0.3,0.2,72,0.9); walkLegs(S.rumahA,2)
      put(S.rumahB,8.5+bp*4,Math.abs(Math.sin(t*7+4))*0.3,1.2,72,0.9); walkLegs(S.rumahB,4)
      show(S.mamad,-3.6,0,7.6,16,F(n,['smile','happy','smile'])); wave(S.mamad,14)
      wide(1)
    }else if(k===14){put(S.kota,0,0,0); put(S.s14,-3.6,16.4,-4,0,0.85); put(S.confetti,0,0,4.5)
      put(S.rumahGue,-6.2,0,0.5,10,0.98); put(S.rumahA,1.5,0,-1.5,-6,0.95); put(S.rumahC,8.6,0,0.5,-14,0.9)
      show(S.mamad,-6.2,10.6,1.6,12,F(n,['happy','laugh','happy'])); wave(S.mamad,10); S.mamad.airborne=true; S.mamad.touching=true
      show(S.tini,1.5,10.2,-0.4,-8,F(n,['laugh','happy','laugh'])); wave(S.tini,-6); S.tini.airborne=true; S.tini.touching=true
      show(S.budi,-2.6,0,7.6,14,F(n,['happy','laugh','happy'])); clap(S.budi,12)
      show(S.sinta,5.8,0,7.6,-14,F(n,['smile','happy','laugh'])); wave(S.sinta,-12)
      wide(-1)
    }else if(k===15){put(S.kota,0,0,0); put(S.s15,0,15.8,-4)
      put(S.rumahGue,-6.5+bp*3,Math.abs(Math.sin(t*8))*0.4,2.2,66,1.12); walkLegs(S.rumahGue,0,0.7)
      put(S.rumahA,4.5+bp*3,Math.abs(Math.sin(t*8+2.4))*0.4,1.2,66,1.0); walkLegs(S.rumahA,2.4,0.7)
      show(S.mamad,-1.6,0,8.2,12,F(n,['oh','shock','happy'])); gest(S.mamad,10)
      wide(1)
    }else if(k===16){put(S.kota,0,0,0); put(S.s16,0,15.8,-4); put(S.confetti,0,0,4.5)
      put(S.rumahGue,-9.5,0,-0.5,8,0.95); put(S.rumahA,0,0,-2.0,0,0.95); put(S.rumahC,9.5,0,-0.5,-8,0.95)
      show(S.mamad,-5.8,0,7.4,16,F(n,['smile','happy','laugh'])); wave(S.mamad,14)
      show(S.tini,-1.4,0,5.6,10,F(n,['happy','smile','happy'])); wave(S.tini,8)
      show(S.satpam,3.4,0,7.4,-12,F(n,['smile','happy','smile'])); clap(S.satpam,-10)
      show(S.sinta,7.8,0,5.6,-16,F(n,['happy','laugh','happy'])); wave(S.sinta,-14)
      wide(-1)
    }else if(k===17){put(S.halaman,0,0,0); put(S.s17,0,15.6,-4)
      put(S.rumahGue,-5.2,Math.max(0,(1-bp))*0.8,-3.0,10,1.15)
      put(S.biji1,5.6,1.8+bobY*0.4,7.6,0,1.0)
      show(S.mamad,1.8,0,10.2,-12,F(n,['smile','happy','smile'])); gest(S.mamad,-10)
      wide(1)
    }else if(k===18){put(S.kamar,0,0,0); put(S.s18,1.4,14.8,-4.5,0,0.92)
      show(S.mamad,-1.8,0,7.4,14,F(n,['oh','smile','happy'])); sleepy(S.mamad,12)
      put(S.kucing,2.2,0,8.6,-30,1.2)
      put(S.biji1,5.4,8.6+bobY,1.2,0,0.8)
      inCam(1)
    }else if(k===19){put(S.halaman,0,0,0); put(S.s19,0,15.6,-4)
      put(S.rumahGue,-7.6,0,-4.0,14,1.08)
      const grow=0.35+bp*0.75
      put(S.mungil,4.2,0,8.2,-10,grow*1.45); put(S.spark,4.2,4.6,9.6,0,0.8)
      show(S.mamad,-2.4,0,10.0,16,F(n,['oh','shock','scared'])); up(S.mamad,14)
      wide(-1)
    }else if(k===20){put(S.halaman,0,0,0); put(S.s20,0,15.6,-4)
      put(S.rumahGue,-7.8,0,-4.2,16,1.02)
      put(S.mungil,4.0,0,6.8,-8,1.55); S.mungil.userData.doorPivot.rotation.y=-bp*1.9
      put(S.kucing,8.2,0,9.6,-35,1.3)
      show(S.mamad,-2.6,0,10.0,16,F(n,['oh','shock','oh'])); point(S.mamad,22)
      wide(1)
    }else if(k===21){put(S.halaman,0,0,0); put(S.s21,0,15.6,-4)
      put(S.rumahGue,-7.8,0,-4.2,16,1.02)
      put(S.mungil,4.2,0,6.4,-8,1.6); S.mungil.userData.doorPivot.rotation.y=-1.9
      put(S.kucing,4.2,0.4,10.0,-15,1.45)
      show(S.mamad,-2.8,0,10.0,16,F(n,['oh','shock','scared'])); shrug(S.mamad,14)
      wide(-1)
    }else{put(S.halaman,0,0,0); put(S.s22,0,15.6,-4); put(S.confetti,0,0,4.5)
      put(S.rumahGue,-7.8,0,-4.2,16,1.02)
      put(S.mungil,5.8,0,5.6,-10,1.55); S.mungil.userData.doorPivot.rotation.y=-1.9
      put(S.kucing,1.6,0,9.8,-20,1.35)
      put(S.koin,-0.7,0,10.6,0,1.05)
      show(S.mamad,-3.6,0,9.6,16,F(n,['oh','smirk','happy'])); shrug(S.mamad,14)
      show(S.tini,7.6,0,8.8,-16,F(n,['smirk','laugh','happy'])); point(S.tini,-22)
      wide(1)
    }
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(((t+i*1.31)%3.7)<0.12)})
    S.mood('day',[0,0,-2])
    S.tone=(k>=13&&k<=17)?'sunset':(k===18?'night':'warm'); S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'warm',amount:0.35}); captions(env)},
}
