// Episode 23 "Kota Mundur, Gue Terjebak" Bagian 2 — kota mundur, warung interior, pintu lift di jalan, ruang tamu. Deadpan, lofi gelap, Visual QC + zaylento.
import { setThree, T, D, Classic, world, life, loadMouth, renderShot, loadFonts, mat, box, sign, direct, captions, grade, loadModels, texturize, vividize, updateVivid, renderPreset } from '../lib/blocky/index.js'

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
function tas(){const g=new T.Group(); box(g,2.2,2.6,1.1,'#31556e',0,1.3,0); box(g,2.3,0.7,1.2,'#24425a',0,2.75,0); box(g,1.2,0.9,0.25,'#f2c14e',0,1.2,0.65); g.userData={carried:true}; texturize(g); return g}

// ---------- SET A: lobi + kabin lift interior beneran ----------
function liftSet(){
  const g=new T.Group()
  // lantai marmer lobi + karpet merah ke lift
  box(g,36,0.3,24,'#8d94a6',0,-0.15,2)
  for(let i=-7;i<=7;i++) box(g,0.14,0.34,24,'#6d7488',i*2.4,-0.13,2)
  for(let i=-4;i<=4;i++) box(g,36,0.34,0.14,'#6d7488',0,-0.13,2+i*2.4)
  box(g,7,0.18,16,'#8e2432',0,0.06,4)
  box(g,7.6,0.14,16,'#c9a24a',0,0.02,4)
  // dinding lobi biru gelap malam + lis kayu
  box(g,36,28,0.6,'#2c3550',0,14,-8)
  box(g,36,4.2,0.7,'#5a4632',0,2.1,-7.95)
  box(g,0.6,28,24,'#252e46',-16,14,2); box(g,0.6,28,24,'#252e46',16,14,2)
  // jendela lobi malam + bulan + gedung jauh
  for(const wx of[-12,12]){
    box(g,5.6,8.4,0.3,'#101a33',wx,11,-7.6)
    box(g,6.1,0.45,0.5,'#c9a24a',wx,15.4,-7.5); box(g,6.1,0.45,0.5,'#c9a24a',wx,6.6,-7.5)
    box(g,0.4,8.4,0.5,'#c9a24a',wx,11,-7.5)
    const moon=new T.Mesh(new T.SphereGeometry(0.8,14,10),new T.MeshBasicMaterial({color:'#f4ecd2'})); moon.position.set(wx-1.5,13.4,-7.35); g.add(moon)
    for(let i=0;i<8;i++) box(g,0.32,0.32,0.1,'#ffe9a8',wx-2+((i*37)%40)/10,8+((i*53)%55)/10,-7.35)
    box(g,1.6,4.4,0.25,'#1a2440',wx+1.7,8.8,-7.35)
    for(let r=0;r<4;r++) box(g,0.4,0.5,0.1,'#ffd98a',wx+1.7,7.4+r*0.95,-7.2)
  }
  // mailbox dinding kiri + papan pengumuman kanan + tanaman
  for(let r=0;r<4;r++)for(let i=0;i<3;i++){box(g,1.5,1.1,0.4,(r+i)%2?'#7a8698':'#93a2b4',-13.6+i*1.75,5.4+r*1.35,-7.4); box(g,0.5,0.14,0.15,'#22242c',-13.6+i*1.75,5.4+r*1.35,-7.15)}
  box(g,5.6,6.4,0.3,'#e8ddc2',12.4,8.6,-7.55); box(g,5.6,1.0,0.35,'#e8392c',12.4,11.3,-7.5)
  for(let r=0;r<4;r++)for(let i=0;i<3;i++) box(g,1.3,1.0,0.12,i%2?'#ffffff':'#f2c14e',10.9+i*1.55,9.8-r*1.3,-7.35)
  for(const px of[-14.5,14.5]){const pot=new T.Mesh(new T.CylinderGeometry(1.05,0.82,1.7,14),mat('#8a4a32')); pot.position.set(px,0.85,5.5); g.add(pot);
    const leaf=new T.Mesh(new T.SphereGeometry(1.7,14,10),mat('#2e6b3e')); leaf.position.set(px,3.1,5.5); g.add(leaf);
    const leaf2=new T.Mesh(new T.SphereGeometry(1.15,14,10),mat('#3e8a4f')); leaf2.position.set(px+0.9,4.0,5.5); g.add(leaf2)}
  // jam dinding lobi
  const clock=new T.Mesh(new T.CylinderGeometry(1.6,1.6,0.35,24),mat('#f4efe2')); clock.rotation.x=Math.PI/2; clock.position.set(-7.4,14.6,-7.55); g.add(clock)
  box(g,0.16,1.1,0.15,'#22242c',-7.4,15.05,-7.3); box(g,0.8,0.16,0.15,'#22242c',-7.05,14.6,-7.3)
  // rangka lift baja + kabin interior (dinding belakang cermin, samping panel kayu, plafon lampu)
  box(g,11.6,17.5,0.7,'#9aa4ae',0,8.75,-7.2)              // frame luar
  box(g,10.4,16.2,0.5,'#141a2c',0,8.1,-6.9)              // bukaan gelap
  box(g,9.6,15.4,0.4,'#5d6b7d',0,7.7,-6.55)              // dinding belakang kabin
  box(g,6.8,9.5,0.2,'#a8c4d8',-0.9,9.3,-6.3)             // cermin kabin
  box(g,7.2,0.35,0.25,'#c9a24a',-0.9,14.25,-6.25); box(g,7.2,0.35,0.25,'#c9a24a',-0.9,4.35,-6.25)
  box(g,0.5,15.4,4.6,'#7a5a3a',-4.9,7.7,-4.4)            // panel kayu kiri kabin
  box(g,0.5,15.4,4.6,'#7a5a3a',4.9,7.7,-4.4)             // panel kayu kanan kabin
  box(g,10.4,0.6,4.8,'#3c4656',0,15.6,-4.4)              // plafon kabin
  const ceil=new T.Mesh(new T.BoxGeometry(6.4,0.25,2.6),new T.MeshBasicMaterial({color:'#ffe9b8'})); ceil.position.set(0,15.25,-4.4); g.add(ceil)
  const ceilGlow=new T.Mesh(new T.SphereGeometry(4.2,18,12),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.16})); ceilGlow.position.set(0,14.2,-4.2); g.add(ceilGlow)
  box(g,9.8,0.35,4.8,'#4a3a2a',0,0.18,-4.4)              // lantai kabin
  // pegangan baja kabin
  for(const hx of[-4.4,4.4]){const rail=new T.Mesh(new T.CylinderGeometry(0.14,0.14,3.6,10),mat('#cfd6dd')); rail.rotation.x=Math.PI/2; rail.position.set(hx,5.6,-4.4); g.add(rail)}
  // pintu lift geser (animasi buka/tutup via userData)
  const doorL=box(g,4.9,15.6,0.45,'#b4bec8',-2.5,7.8,-2.05)
  const doorR=box(g,4.9,15.6,0.45,'#a8b2bc',2.5,7.8,-2.05)
  for(const dx of[-3.6,-1.4,1.4,3.6]) box(g,0.18,13.5,0.2,'#8d97a2',dx,7.8,-1.78)
  // panel tombol kanan kabin: 1-12 biasa, 13 merah menyala, 14 ungu (beat akhir)
  box(g,1.7,9.6,0.4,'#2c333e',4.15,8.2,-2.6)
  const buttons=[]
  for(let i=0;i<14;i++){
    const col=i===12?'#e8392c':i===13?'#8a4ae8':'#ffd98a'
    const b=new T.Mesh(new T.CylinderGeometry(0.34,0.34,0.22,16),new T.MeshBasicMaterial({color:col}))
    b.rotation.x=Math.PI/2; b.position.set(3.75+(i%2)*0.82,4.6+Math.floor(i/2)*1.08,-2.32); g.add(b); buttons.push(b)
  }
  // indikator lantai di atas pintu
  box(g,5.6,1.7,0.4,'#14161c',0,16.9,-6.6)
  const ind=new T.Mesh(new T.BoxGeometry(4.9,1.15,0.2),new T.MeshBasicMaterial({color:'#3a0d0d'})); ind.position.set(0,16.9,-6.35); g.add(ind)
  // lampu dinding lobi practicals
  const bulbs=[]
  for(const lx of[-9.5,9.5]){
    box(g,0.18,1.6,0.18,'#c9a24a',lx,13.8,-7.4)
    const bulb=new T.Mesh(new T.SphereGeometry(0.62,14,10),new T.MeshBasicMaterial({color:'#ffd98a'})); bulb.position.set(lx,14.9,-7.2); g.add(bulb); bulbs.push(bulb)
    const glow=new T.Mesh(new T.SphereGeometry(3.1,18,12),new T.MeshBasicMaterial({color:'#ffca6a',transparent:true,opacity:0.15})); glow.position.copy(bulb.position); g.add(glow); bulbs.push(glow)
  }
  // contact shadows
  for(const [sx,sz,sr] of [[0,-3.5,6.5],[-12.5,-6.5,3.6],[12.4,-6.5,3.6],[-14.5,5.5,2.0],[14.5,5.5,2.0]]){
    const sh=new T.Mesh(new T.CircleGeometry(sr,24),new T.MeshBasicMaterial({color:'#0c1020',transparent:true,opacity:0.4}))
    sh.rotation.x=-Math.PI/2; sh.position.set(sx+0.6,0.05,sz+0.4); sh.scale.y=0.55; g.add(sh)}
  // dust motes di cahaya lobi
  const dust=[]
  for(let i=0;i<24;i++){const d=new T.Mesh(new T.SphereGeometry(0.09,8,6),new T.MeshBasicMaterial({color:'#ffe9b8',transparent:true,opacity:0.5}))
    d.position.set(-11+((i*37)%22),3.5+((i*53)%95)/10,-5+((i*29)%85)/10); g.add(d); dust.push(d)}
  g.userData={carried:true,doorL,doorR,buttons,ind,bulbs,dust,ceilGlow}; texturize(g); return g
}

// gedung apartemen eksterior (beat 1-2 wide)
function gedung(){
  const g=new T.Group()
  box(g,17,34,10,'#4a5468',0,17,-9)
  box(g,18.4,1.6,11,'#39435a',0,34.6,-9)
  box(g,18.4,2.2,11,'#2e7d4f',0,1.1,-9)
  for(let r=0;r<12;r++)for(let i=0;i<4;i++){
    const lit=(r*4+i)%3!==0
    box(g,2.5,1.7,0.25,lit?'#ffd98a':'#1a2440',-6+i*4,3.6+r*2.55,-3.9)}
  // atap: tangki air, antena
  const tank=new T.Mesh(new T.CylinderGeometry(2.0,2.0,3.2,16),mat('#31556e')); tank.position.set(-5,37,-9); g.add(tank)
  box(g,0.22,7,0.22,'#9aa4ae',5.5,38.5,-9); box(g,3.4,0.18,0.18,'#9aa4ae',5.5,40.6,-9)
  const blink=new T.Mesh(new T.SphereGeometry(0.42,12,8),new T.MeshBasicMaterial({color:'#e8392c'})); blink.position.set(5.5,42.2,-9); g.add(blink)
  // jalan + lampu jalan + pohon
  box(g,44,0.3,14,'#2c3038',0,-0.15,4)
  for(let i=-4;i<=4;i++) box(g,2.6,0.36,0.5,'#f4efe2',i*4.6,-0.1,4)
  const bulbs=[]
  for(const lx of[-13,13]){
    box(g,0.35,10.5,0.35,'#3c4656',lx,5.25,0.5); box(g,2.6,0.3,0.3,'#3c4656',lx+(lx<0?1.1:-1.1),10.4,0.5)
    const bulb=new T.Mesh(new T.SphereGeometry(0.62,14,10),new T.MeshBasicMaterial({color:'#ffd98a'})); bulb.position.set(lx+(lx<0?2.3:-2.3),10.1,0.5); g.add(bulb); bulbs.push(bulb)
    const glow=new T.Mesh(new T.SphereGeometry(3.4,18,12),new T.MeshBasicMaterial({color:'#ffca6a',transparent:true,opacity:0.15})); glow.position.copy(bulb.position); g.add(glow); bulbs.push(glow)}
  for(const px of[-17,17]){box(g,0.6,4.4,0.6,'#5a4632',px,2.2,1.5);
    const leaf=new T.Mesh(new T.SphereGeometry(2.5,14,10),mat('#2e6b3e')); leaf.position.set(px,6.2,1.5); g.add(leaf)}
  const moon=new T.Mesh(new T.SphereGeometry(2.2,18,12),new T.MeshBasicMaterial({color:'#f4ecd2'})); moon.position.set(14,30,-13); g.add(moon)
  for(let i=0;i<26;i++) box(g,0.3,0.3,0.1,'#ffffff',-20+((i*41)%40),20+((i*31)%16),-14)
  g.userData={carried:true,bulbs,blink}; texturize(g); return g
}

// ---------- SET B: kota mundur sinematik ----------
function kotaMundur(){
  const g=new T.Group()
  box(g,48,0.3,26,'#232833',0,-0.15,2)                    // aspal malam
  for(let i=-5;i<=5;i++) box(g,2.8,0.36,0.55,'#f4efe2',i*4.4,-0.1,5.5)
  box(g,48,0.5,5,'#3d4350',0,0.1,-3.5)                    // trotoar
  for(let i=-9;i<=9;i++) box(g,0.16,0.55,5,'#2c313c',i*2.6,0.12,-3.5)
  // deretan gedung + warung + jam menara
  const cols=['#39435a','#4a3a52','#31556e','#5a4632','#2c4a44']
  for(let i=0;i<5;i++){
    const bx=-19+i*9.5, bh=15+((i*7)%9)
    if(i===2) continue // ruang jam menara tengah
    box(g,8.4,bh,7,cols[i],bx,bh/2,-10.5)
    box(g,9.0,1.0,7.6,'#222a3c',bx,bh+0.5,-10.5)
    for(let r=0;r<Math.floor(bh/3.4);r++)for(let c=0;c<3;c++)
      box(g,1.5,1.3,0.22,(r+c+i)%3?'#ffd98a':'#16203a',bx-2.5+c*2.5,3+r*3.4,-6.9)
  }
  // warung Bu Tini kiri: etalase, awning, lampu
  box(g,8.6,6.4,5.6,'#e8c98a',-14.5,3.2,-7.6)
  box(g,9.4,0.5,6.4,'#2e7d4f',-14.5,6.7,-7.6)
  const awn=box(g,9.2,0.3,3.4,'#e8392c',-14.5,5.6,-4.2); awn.rotation.x=0.32
  box(g,6.8,3.4,0.25,'#ffe9b8',-14.5,2.9,-4.75)
  for(let i=0;i<5;i++) box(g,0.9,1.1,0.2,['#c96a2e','#6aa84f','#e8a83c','#b03a2e','#d98a4e'][i],-16.9+i*1.25,2.2,-4.55)
  box(g,5.5,0.35,2.2,'#a8763e',-14.5,1.15,-3.6)
  // jam menara tengah (jarum animasi mundur)
  box(g,5.6,24,5.6,'#4a5468',0,12,-11)
  box(g,6.8,1.4,6.8,'#39435a',0,24.6,-11)
  const roof=new T.Mesh(new T.ConeGeometry(4.6,5.5,4),mat('#8e2432')); roof.position.set(0,28,-11); roof.rotation.y=D(45); g.add(roof)
  const face=new T.Mesh(new T.CylinderGeometry(2.5,2.5,0.4,28),mat('#f4efe2')); face.rotation.x=Math.PI/2; face.position.set(0,20.5,-8.05); g.add(face)
  const ring=new T.Mesh(new T.TorusGeometry(2.55,0.22,10,32),mat('#c9a24a')); ring.position.set(0,20.5,-7.95); g.add(ring)
  const handH=box(g,0.3,1.5,0.18,'#22242c',0,21.1,-7.8)
  const handM=box(g,0.22,2.1,0.18,'#e8392c',0,21.4,-7.75)
  const pin=new T.Mesh(new T.SphereGeometry(0.34,12,8),mat('#c9a24a')); pin.position.set(0,20.5,-7.7); g.add(pin)
  for(let r=0;r<4;r++) box(g,1.5,1.6,0.22,r%2?'#ffd98a':'#16203a',0,4.5+r*3.6,-8.15)
  // lampu jalan practicals
  const bulbs=[]
  for(const lx of[-17,-6,6,17]){
    box(g,0.32,10,0.32,'#3c4656',lx,5,-0.5); box(g,2.4,0.28,0.28,'#3c4656',lx+(lx<0?1:-1),9.9,-0.5)
    const bulb=new T.Mesh(new T.SphereGeometry(0.58,14,10),new T.MeshBasicMaterial({color:'#ffd98a'})); bulb.position.set(lx+(lx<0?2.1:-2.1),9.6,-0.5); g.add(bulb); bulbs.push(bulb)
    const glow=new T.Mesh(new T.SphereGeometry(3.2,18,12),new T.MeshBasicMaterial({color:'#ffca6a',transparent:true,opacity:0.15})); glow.position.copy(bulb.position); g.add(glow); bulbs.push(glow)}
  // pohon + pot + bangku
  for(const px of[-10.5,10.5]){box(g,0.55,4.2,0.55,'#5a4632',px,2.1,-2.2);
    const leaf=new T.Mesh(new T.SphereGeometry(2.3,14,10),mat('#2e6b3e')); leaf.position.set(px,6.0,-2.2); g.add(leaf);
    const leaf2=new T.Mesh(new T.SphereGeometry(1.5,14,10),mat('#3e8a4f')); leaf2.position.set(px+1.1,7.1,-2.2); g.add(leaf2)}
  box(g,5.5,0.35,1.9,'#8a6a42',13.5,2.0,-2.4)
  for(const dx of[-2.3,2.3]) box(g,0.35,2.0,1.6,'#7a5a30',13.5+dx,1.0,-2.4)
  // hujan naik (streak animasi ke atas)
  const rain=[]
  for(let i=0;i<70;i++){const r=new T.Mesh(new T.CylinderGeometry(0.045,0.045,1.15,6),new T.MeshBasicMaterial({color:'#a8d4f0',transparent:true,opacity:0.75}))
    r.position.set(-20+((i*37)%40),((i*53)%150)/10,-4+((i*29)%110)/10); g.add(r); rain.push(r)}
  // genangan refleksi lampu
  for(const [sx,sz] of [[-14,3.2],[0,4.2],[13,3.4],[-6,7.5],[8,7.8]]){
    const p=new T.Mesh(new T.CircleGeometry(2.6,22),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.22}))
    p.rotation.x=-Math.PI/2; p.position.set(sx,0.06,sz); p.scale.y=0.5; g.add(p)}
  const moon=new T.Mesh(new T.SphereGeometry(2.4,18,12),new T.MeshBasicMaterial({color:'#f4ecd2'})); moon.position.set(-16,27,-15); g.add(moon)
  for(let i=0;i<30;i++) box(g,0.3,0.3,0.1,'#ffffff',-22+((i*41)%44),19+((i*31)%13),-16)
  // fog plane jauh (atmosphere)
  const fog=new T.Mesh(new T.BoxGeometry(48,7,0.4),new T.MeshBasicMaterial({color:'#8fa4c8',transparent:true,opacity:0.13})); fog.position.set(0,3.5,-13.5); g.add(fog)
  g.userData={carried:true,bulbs,rain,handH,handM}; texturize(g); return g
}

// ---------- SET C: warung Bu Tini interior padat (lantai ubin, etalase, rak, meja) ----------
function warungInterior(){
  const g=new T.Group()
  box(g,38,0.3,24,'#c8b490',0,-0.15,1)
  for(let i=-8;i<=8;i++)for(let j=-5;j<=5;j++) if((i+j)%2===0) box(g,2.15,0.34,2.15,'#2e7d4f',i*2.2,-0.13,1+j*2.2)
  box(g,38,26,0.6,'#f0dcae',0,13,-9)
  box(g,38,3.4,0.7,'#2e7d4f',0,1.7,-8.95)
  box(g,0.6,26,24,'#e3cfa0',-17,13,1); box(g,0.6,26,24,'#e3cfa0',17,13,1)
  // jendela + tirai + malam di luar
  for(const wx of[-12.5,12.5]){
    box(g,5.4,7.6,0.3,'#16203a',wx,11,-8.6)
    box(g,5.9,0.45,0.5,'#8a6a42',wx,14.9,-8.5); box(g,5.9,0.45,0.5,'#8a6a42',wx,7.1,-8.5)
    box(g,1.1,7.6,0.35,'#e8392c',wx-2.2,11,-8.45); box(g,1.1,7.6,0.35,'#e8392c',wx+2.2,11,-8.45)
    const moon=new T.Mesh(new T.SphereGeometry(0.7,14,10),new T.MeshBasicMaterial({color:'#f4ecd2'})); moon.position.set(wx+1.2,13,-8.35); g.add(moon)}
  // etalase kaca + lauk berwarna
  box(g,15,4.6,3.2,'#a8763e',0,2.3,-6.2)
  box(g,14.2,3.0,0.25,'#cfe8f4',0,5.6,-5.0)
  box(g,15.4,0.4,3.6,'#8a5a30',0,7.25,-6.2)
  const lauk=['#c96a2e','#6aa84f','#e8a83c','#b03a2e','#d98a4e','#7a4a8a','#3e9e4f','#e8734a']
  for(let i=0;i<8;i++){const p=new T.Mesh(new T.CylinderGeometry(0.78,0.6,0.35,16),mat('#f4efe2')); p.position.set(-6.1+i*1.75,4.85,-5.6); g.add(p)
    const f=new T.Mesh(new T.SphereGeometry(0.58,12,8),mat(lauk[i])); f.scale.y=0.55; f.position.set(-6.1+i*1.75,5.1,-5.6); g.add(f)}
  for(let i=0;i<6;i++) box(g,1.0,1.4,0.9,lauk[i],-5.2+i*2.1,6.15,-6.3)
  // rak dinding: toples, botol, mie instan
  for(const sx of[-9.5,9.5]){box(g,6.4,0.35,1.4,'#8a6a42',sx,10.6,-8.3); box(g,6.4,0.35,1.4,'#8a6a42',sx,13.2,-8.3)
    for(let i=0;i<6;i++){box(g,0.85,1.5,0.85,lauk[(i+(sx>0?3:0))%8],sx-2.6+i*1.05,11.55,-8.3)
      const jar=new T.Mesh(new T.CylinderGeometry(0.42,0.42,1.3,12),mat(lauk[(i+2)%8])); jar.position.set(sx-2.6+i*1.05,14.05,-8.3); g.add(jar)}}
  // meja + bangku + piring/gelas (foreground-midground)
  const tables=[[-8.5,2.5],[8.5,2.5],[-8.5,7.5],[8.5,7.5]]
  for(const [tx,tz] of tables){
    box(g,6.4,0.4,3.4,'#a8763e',tx,3.1,tz)
    for(const dx of[-2.7,2.7]) box(g,0.4,3.1,2.8,'#8a5a30',tx+dx,1.55,tz)
    box(g,6.0,0.35,1.5,'#c98d5f',tx,1.9,tz+2.9); box(g,6.0,0.35,1.5,'#c98d5f',tx,1.9,tz-2.9)
    for(const dx of[-1.8,0.4,2.2]){const p=new T.Mesh(new T.CylinderGeometry(0.72,0.55,0.3,16),mat('#f4efe2')); p.position.set(tx+dx,3.45,tz-0.6); g.add(p)
      const tea=new T.Mesh(new T.CylinderGeometry(0.34,0.3,0.85,12),mat('#e8a83c')); tea.position.set(tx+dx+0.9,3.72,tz+0.8); g.add(tea)}}
  // lampu gantung practicals + kipas
  const bulbs=[]
  for(const lx of[-8,0,8]){box(g,0.14,3.4,0.14,'#22242c',lx,17.5,-2)
    const bulb=new T.Mesh(new T.SphereGeometry(0.85,14,10),new T.MeshBasicMaterial({color:'#ffe9b8'})); bulb.position.set(lx,15.6,-2); g.add(bulb); bulbs.push(bulb)
    const glow=new T.Mesh(new T.SphereGeometry(3.6,18,12),new T.MeshBasicMaterial({color:'#ffca6a',transparent:true,opacity:0.14})); glow.position.copy(bulb.position); g.add(glow); bulbs.push(glow)
    const shade=new T.Mesh(new T.ConeGeometry(1.7,1.2,18),mat('#2e7d4f')); shade.position.set(lx,16.6,-2); g.add(shade)}
  const fan=new T.Group(); fan.position.set(0,18.6,3)
  for(let i=0;i<3;i++){const bl=box(fan,5.6,0.16,1.1,'#9aa4ae',2.9,0,0); const holder=new T.Group(); holder.rotation.y=i*Math.PI*2/3; holder.add(bl); fan.add(holder)}
  g.add(fan)
  // poster menu + jam dinding (jarum mundur)
  box(g,4.6,5.6,0.25,'#ffffff',-15.8,11.5,-8.55); box(g,4.6,1.1,0.3,'#e8392c',-15.8,13.9,-8.5)
  for(let r=0;r<5;r++) box(g,3.6,0.4,0.12,r%2?'#31556e':'#f2c14e',-15.8,12.6-r*0.85,-8.38)
  const clock=new T.Mesh(new T.CylinderGeometry(1.7,1.7,0.35,24),mat('#f4efe2')); clock.rotation.x=Math.PI/2; clock.position.set(15.6,14.8,-8.55); g.add(clock)
  const handM=box(g,0.2,1.35,0.16,'#e8392c',15.6,15.35,-8.3)
  // uap masakan halus
  const steam=[]
  for(let i=0;i<12;i++){const s=new T.Mesh(new T.SphereGeometry(0.34,10,8),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.35}))
    s.position.set(-5+((i*37)%100)/10,5.6+((i*29)%30)/10,-5.6); g.add(s); steam.push(s)}
  g.userData={carried:true,bulbs,fan,steam,handM}; texturize(g); return g
}

// ---------- SET D: ruang tamu rumah Mamad (di dalam lift) ----------
function ruangTamu(){
  const g=new T.Group()
  box(g,34,0.3,22,'#8a6a42',0,-0.15,0)
  for(let i=-7;i<=7;i++) box(g,0.16,0.34,22,'#6d5230',i*2.3,-0.13,0)
  box(g,13,0.2,9,'#8e2432',0,0.05,1.5); box(g,13.6,0.14,9.6,'#c9a24a',0,0.01,1.5)
  box(g,34,24,0.6,'#3d4a66',0,12,-8)
  box(g,34,3.2,0.7,'#5a4632',0,1.6,-7.95)
  box(g,0.6,24,22,'#34425c',-15,12,0); box(g,0.6,24,22,'#34425c',15,12,0)
  // jendela malam + tirai
  for(const wx of[-10.5,10.5]){box(g,5.2,7.4,0.3,'#101a33',wx,11,-7.6)
    box(g,5.7,0.45,0.5,'#c9a24a',wx,14.9,-7.5); box(g,5.7,0.45,0.5,'#c9a24a',wx,7.1,-7.5)
    box(g,1.0,7.4,0.35,'#7b2d8b',wx-2.1,11,-7.45); box(g,1.0,7.4,0.35,'#7b2d8b',wx+2.1,11,-7.45)
    const moon=new T.Mesh(new T.SphereGeometry(0.65,14,10),new T.MeshBasicMaterial({color:'#f4ecd2'})); moon.position.set(wx-1,13,-7.35); g.add(moon)}
  // sofa besar tengah + bantal
  box(g,11,2.6,4.2,'#31556e',0,1.9,-3.4)
  box(g,11,4.6,1.6,'#2b4a63',0,4.6,-5.2)
  box(g,1.8,3.6,4.4,'#2b4a63',-5.9,3.4,-3.4); box(g,1.8,3.6,4.4,'#2b4a63',5.9,3.4,-3.4)
  for(const px of[-3.4,0,3.4]) box(g,3.1,0.7,3.6,'#3d6a8a',px,3.45,-3.3)
  box(g,2.0,2.0,0.7,'#f2c14e',-4.2,5.0,-4.4); box(g,2.0,2.0,0.7,'#e8734a',4.2,5.0,-4.4)
  // meja kopi + mug + remote + buku
  box(g,6.4,0.4,3.2,'#5a4632',0,2.2,1.8)
  for(const dx of[-2.8,2.8]) box(g,0.4,2.2,2.6,'#4a3a2a',dx,1.1,1.8)
  const mug=new T.Mesh(new T.CylinderGeometry(0.45,0.4,0.9,12),mat('#e8392c')); mug.position.set(-1.8,2.85,1.6); g.add(mug)
  box(g,1.7,0.25,0.7,'#22242c',1.4,2.52,2.0); box(g,2.0,0.35,1.5,'#2e7d4f',0.2,2.58,1.2)
  // TV menyala + rak buku + foto dinding
  box(g,8.6,5.0,0.4,'#14161c',-10.8,7.6,-7.55)
  const tv=new T.Mesh(new T.BoxGeometry(7.8,4.2,0.2),new T.MeshBasicMaterial({color:'#7ab8e8'})); tv.position.set(-10.8,7.6,-7.3); g.add(tv)
  box(g,5.2,9.5,1.6,'#5a4632',12.8,4.75,-7.0)
  const bookCols=['#e8392c','#f2c14e','#2e7d4f','#31556e','#7b2d8b','#e8734a']
  for(let r=0;r<4;r++){box(g,4.8,0.3,1.7,'#7a5a3a',12.8,2.4+r*2.3,-7.0)
    for(let i=0;i<6;i++) box(g,0.55,1.6,1.1,bookCols[(i+r)%6],11.1+i*0.68,3.35+r*2.3,-7.0)}
  for(const [fx,fy] of [[-3.6,13.6],[0,14.4],[3.6,13.6]]){box(g,2.6,3.2,0.25,'#c9a24a',fx,fy,-7.6); box(g,2.1,2.7,0.3,'#a8c4d8',fx,fy,-7.55)}
  // lampu lantai practical + tanaman
  box(g,0.3,8.5,0.3,'#22242c',-13.2,4.25,-4)
  const shade=new T.Mesh(new T.ConeGeometry(1.9,2.2,18),new T.MeshBasicMaterial({color:'#ffe9b8'})); shade.position.set(-13.2,9.4,-4); g.add(shade)
  const glow=new T.Mesh(new T.SphereGeometry(4.0,18,12),new T.MeshBasicMaterial({color:'#ffca6a',transparent:true,opacity:0.15})); glow.position.set(-13.2,9.2,-4); g.add(glow)
  const pot=new T.Mesh(new T.CylinderGeometry(1.05,0.82,1.7,14),mat('#8a4a32')); pot.position.set(13.4,0.85,-2.5); g.add(pot)
  const leaf=new T.Mesh(new T.SphereGeometry(1.8,14,10),mat('#2e6b3e')); leaf.position.set(13.4,3.3,-2.5); g.add(leaf)
  g.userData={carried:true,tv}; texturize(g); return g
}

// ---------- SET E: pintu lift berdiri di tengah jalan ----------
function pintuLiftJalan(){
  const g=new T.Group()
  box(g,12.6,18.5,1.0,'#9aa4ae',0,9.25,-4)
  box(g,11.2,17.2,0.6,'#141a2c',0,8.6,-3.6)
  box(g,10.2,16.2,0.4,'#5d6b7d',0,8.1,-3.25)
  box(g,7.2,10,0.2,'#a8c4d8',-0.9,9.8,-3.0)
  box(g,0.5,16.2,3.4,'#7a5a3a',-5.1,8.1,-1.9); box(g,0.5,16.2,3.4,'#7a5a3a',5.1,8.1,-1.9)
  box(g,11.2,0.6,3.6,'#3c4656',0,16.6,-1.9)
  const ceil=new T.Mesh(new T.BoxGeometry(6.8,0.25,2.4),new T.MeshBasicMaterial({color:'#ffe9b8'})); ceil.position.set(0,16.25,-1.9); g.add(ceil)
  const ceilGlow=new T.Mesh(new T.SphereGeometry(4.6,18,12),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.17})); ceilGlow.position.set(0,15,-1.6); g.add(ceilGlow)
  box(g,10.6,0.35,3.6,'#4a3a2a',0,0.18,-1.9)
  const doorL=box(g,5.2,16.4,0.45,'#b4bec8',-2.65,8.2,-0.15)
  const doorR=box(g,5.2,16.4,0.45,'#a8b2bc',2.65,8.2,-0.15)
  for(const dx of[-3.8,-1.5,1.5,3.8]) box(g,0.18,14.2,0.2,'#8d97a2',dx,8.2,0.12)
  box(g,1.7,9.6,0.4,'#2c333e',4.35,8.6,-0.75)
  const buttons=[]
  for(let i=0;i<14;i++){const col=i===13?'#8a4ae8':i===12?'#e8392c':'#ffd98a'
    const b=new T.Mesh(new T.CylinderGeometry(0.34,0.34,0.22,16),new T.MeshBasicMaterial({color:col}))
    b.rotation.x=Math.PI/2; b.position.set(3.95+(i%2)*0.82,4.9+Math.floor(i/2)*1.08,-0.47); g.add(b); buttons.push(b)}
  box(g,6.0,1.8,0.4,'#14161c',0,17.9,-3.7)
  const ind=new T.Mesh(new T.BoxGeometry(5.3,1.2,0.2),new T.MeshBasicMaterial({color:'#2a0d3a'})); ind.position.set(0,17.9,-3.45); g.add(ind)
  const sh=new T.Mesh(new T.CircleGeometry(7.5,24),new T.MeshBasicMaterial({color:'#0c1020',transparent:true,opacity:0.4}))
  sh.rotation.x=-Math.PI/2; sh.position.set(0.6,0.05,-1.2); sh.scale.y=0.55; g.add(sh)
  g.userData={carried:true,doorL,doorR,buttons,ind,ceilGlow}; texturize(g); return g
}
function tiangLampu(){
  const g=new T.Group()
  box(g,0.42,11,0.42,'#3c4656',0,5.5,0); box(g,2.8,0.32,0.32,'#3c4656',1.2,10.8,0)
  const bulb=new T.Mesh(new T.SphereGeometry(0.66,14,10),new T.MeshBasicMaterial({color:'#ffd98a'})); bulb.position.set(2.5,10.45,0); g.add(bulb)
  const glow=new T.Mesh(new T.SphereGeometry(3.4,18,12),new T.MeshBasicMaterial({color:'#ffca6a',transparent:true,opacity:0.16})); glow.position.copy(bulb.position); g.add(glow)
  const base=new T.Mesh(new T.CylinderGeometry(0.85,1.05,1.1,14),mat('#2c333e')); base.position.set(0,0.55,0); g.add(base)
  g.userData={carried:true,bulb}; texturize(g); return g
}
function kunciEmas(){
  const g=new T.Group()
  const ring=new T.Mesh(new T.TorusGeometry(0.55,0.16,10,22),mat('#f2c14e')); ring.position.set(0,0.9,0); g.add(ring)
  box(g,0.34,1.7,0.2,'#f2c14e',0,-0.35,0); box(g,0.7,0.34,0.2,'#f2c14e',0.3,-0.95,0); box(g,0.55,0.34,0.2,'#f2c14e',0.24,-0.45,0)
  const glow=new T.Mesh(new T.SphereGeometry(1.5,16,10),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.22})); glow.position.set(0,0,0); g.add(glow)
  g.userData={carried:true,glow}; texturize(g); return g
}
function piringNasi(){
  const g=new T.Group()
  const p=new T.Mesh(new T.CylinderGeometry(1.25,0.9,0.35,20),mat('#f4efe2')); p.position.y=0.18; g.add(p)
  const nasi=new T.Mesh(new T.SphereGeometry(0.92,16,10),mat('#ffffff')); nasi.scale.y=0.62; nasi.position.y=0.55; g.add(nasi)
  const lauk=new T.Mesh(new T.SphereGeometry(0.5,12,8),mat('#c96a2e')); lauk.scale.y=0.6; lauk.position.set(0.62,0.5,0.35); g.add(lauk)
  const steam=[]
  for(let i=0;i<5;i++){const s=new T.Mesh(new T.SphereGeometry(0.2,10,8),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.45}))
    s.position.set(-0.4+i*0.2,1.15+((i*29)%40)/40,0); g.add(s); steam.push(s)}
  g.userData={carried:true,nasi,steam}; texturize(g); return g
}
function dompetUang(){
  const g=new T.Group()
  box(g,2.0,1.35,0.45,'#5a3423',0,0,0)
  box(g,1.7,0.95,0.2,'#7ab86a',0.25,0.75,0.1)
  box(g,1.7,0.95,0.2,'#a8d89a',-0.2,0.95,-0.05)
  g.userData={carried:true}; texturize(g); return g
}


export default {
  async create({THREE,scene,render}){
    setThree(THREE); await loadFonts()
    await loadModels(['rumah_kampung','house_suburban','pagar_kebun','mailbox','flower_planter'])
    const w=world({kind:'suburb',theme:'night',seed:2222,clearStage:{x:0,z:0,rx:34,rz:26}})
    scene.add(w.root); scene.fog=w.fog
    const S={mood:w.mood,mouth:await loadMouth(),world:w}
    const L=life(w,{people:0,cars:0,seed:222,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
    const C=(o)=>{const c=Classic(o); scene.add(c.root); return c}
    S.mamad=C({name:'mamad',skin:'#c98d5f',top:{kind:'hoodie',color:'#f06423'},pants:{kind:'jeans',color:'#2b3a55',shoes:'#f2f2f2',sole:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:0.95,seed:11})
    S.mamad2=C({name:'mamad-mundur',skin:'#c98d5f',top:{kind:'hoodie',color:'#1f8a8a'},pants:{kind:'jeans',color:'#2b3a55',shoes:'#f2f2f2',sole:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:0.95,seed:11})
    S.satpam=C({name:'satpam-muda',skin:'#b98b68',top:{kind:'batik',color:'#31556e'},pants:{kind:'jeans',color:'#22242c',shoes:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:1.0,seed:44})
    S.tini=C({name:'bu-tini-muda',skin:'#d3ab88',top:{kind:'pedagang',color:'#ef5da8'},pants:{kind:'skirt',color:'#31556e',shoes:'#ffffff'},hair:{style:'ponytail',color:'#14161c'},scale:0.95,seed:62})
    S.sinta=C({name:'sinta',skin:'#d3ab88',top:{kind:'tee',color:'#ef5da8'},pants:{kind:'skirt',color:'#7b2d8b',shoes:'#ffffff',sole:'#e8392c'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.95,seed:23})
    S.ibu=C({name:'ibu',skin:'#d3ab88',top:{kind:'pedagang',color:'#31556e'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'none'},scale:0.92,seed:91})
    S.ibu.wear('hijab','#7b8ba0')
    S.all=[S.mamad,S.mamad2,S.satpam,S.tini,S.sinta,S.ibu,...L.people]
    S.lift=liftSet(); scene.add(S.lift)
    S.gedung=gedung(); scene.add(S.gedung)
    S.kota=kotaMundur(); scene.add(S.kota)
    S.warung=warungInterior(); scene.add(S.warung)
    S.tamu=ruangTamu(); scene.add(S.tamu)
    S.pintu=pintuLiftJalan(); scene.add(S.pintu)
    S.tiang=tiangLampu(); scene.add(S.tiang)
    S.kunci=kunciEmas(); scene.add(S.kunci)
    S.piring=piringNasi(); scene.add(S.piring)
    S.dompet=dompetUang(); scene.add(S.dompet)
    // QC lighting: cool moon key, warm practical fill, rim dari belakang lift/kota
    const key=new THREE.DirectionalLight(0xbcd4f0,0.8); key.position.set(-14,20,12); scene.add(key)
    const fill=new THREE.DirectionalLight(0xffd9a0,0.38); fill.position.set(14,10,14); scene.add(fill)
    const rim=new THREE.DirectionalLight(0x8fb8e8,0.55); rim.position.set(0,18,-16); scene.add(rim)
    scene.add(new THREE.HemisphereLight(0x8fa4c8,0x2c2a3a,0.55))
    for(const lx of[-9.5,9.5]){const pl=new THREE.PointLight(0xffd98a,0.55,28,1.6); pl.position.set(lx,14.6,0); scene.add(pl)}
    const cab=new THREE.PointLight(0xffe9b8,0.8,22,1.5); cab.position.set(0,14,-2.5); scene.add(cab)
    S.mobil=mobil(); scene.add(S.mobil)
    S.mobil2=mobil('#e8a83c'); scene.add(S.mobil2)
    S.kucing=kucing(); scene.add(S.kucing); S.tas=tas(); scene.add(S.tas)
    const mkSign=(txt,bg,fg,w=9.2)=>{const s=sign(txt,w,2.0,bg,fg,165); s.userData.carried=true; scene.add(s); return s}
    S.sign12=mkSign('12 LANTAI','#31556e','#ffe9a8')
    S.sign13=mkSign('LANTAI 13 ?','#e8392c','#ffffff')
    S.signJangan=mkSign('JANGAN DITEKAN!','#f2c14e','#7a1a1a')
    S.signAtap=mkSign('ATAP... LANGIT!','#31556e','#ffffff')
    S.signMundur=mkSign('SEMUA MUNDUR','#8a4ae8','#ffffff')
    S.signWarung=mkSign('WARUNG BU TINI','#2e7d4f','#ffe9a8')
    S.sign14=mkSign('TOMBOL 14 ?!','#8a4ae8','#ffffff')
    S.signTerjebak=mkSign('GUE TERJEBAK!','#e8392c','#ffffff')
    S.signMaju=mkSign('MAJU = MUNDUR','#31556e','#ffe9a8')
    S.signKemarin=mkSign('PULANG KE KEMARIN','#7b2d8b','#ffffff')
    S.signBesok=mkSign('LANTAI BESOK','#8a4ae8','#ffffff')
    S.signTamu=mkSign('RUANG TAMUKU?!','#e8392c','#ffffff')
    S.props=[S.lift,S.gedung,S.kota,S.warung,S.tamu,S.pintu,S.tiang,S.kunci,S.piring,S.dompet,S.mobil,S.mobil2,S.kucing,S.tas,S.sign12,S.sign13,S.signJangan,S.signAtap,S.signMundur,S.signWarung,S.sign14,S.signTerjebak,S.signMaju,S.signKemarin,S.signBesok,S.signTamu]
    if(render?.vivid||renderPreset().vivid) S.vividFx=vividize(scene,{world:w,cast:S.all.map(c=>c.root),night:true})
    return S
  },
  update(env){
    const {state:S,globalT:t,index:k,p:bp=0}=env
    const d=direct(env,S.all); const {show,cam,gest}=d
    if(S.vividFx) updateVivid(S.vividFx,t,S.all.map(c=>c.root))
    for(const [pi,p] of S.props.entries()){p.visible=false;p.position.set(300+pi*90,-80,300);p.rotation.set(0,0,0)}
    const F=(n,f)=>f[Math.min(n,f.length-1)]
    const put=(p,x,y,z,ry=0,s=1)=>{p.visible=true;p.position.set(x,y,z);p.rotation.y=D(ry);p.scale.setScalar(s)}
    // Gerakan natural & bertujuan (standar Achmad): napas halus, ayunan kecil mengikuti emosi,
    // tanpa hop/squash berlebihan; ekspresi wajah yang membawa emosi, badan tetap tenang.
    const sway=(ph,amp=1)=>Math.sin(t*2.1+ph)*amp
    const breathe=(c,ph=0)=>{c.root.position.y+=0.035+Math.sin(t*1.9+ph)*0.035}
    const hop=(c,amt=0.06)=>breathe(c,amt*37) // bekas hop -> bob napas halus, bukan lompat
    const up=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[118+a,22],armR:[118-a,22],head:[-14+sway(1,2),ry,sway(2,2)],torso:[-3,sway(3,2),0]});breathe(c,ry)}
    const cheer=(c,ry)=>{const a=sway(ry,5);c.pose({armL:[132+a,30],armR:[132-a,30],head:[-12,ry,sway(1,3)],torso:[-3,0,sway(2,2)]});breathe(c,ry)}
    const sad=(c,ry)=>{const a=sway(ry,3);c.pose({armL:[8+a,10],armR:[8-a,10],head:[17+sway(1,2),ry,sway(2,2)],torso:[7,0,0]});breathe(c,ry)}
    const point=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[14+a,8],armR:[96+sway(1,5),-4],head:[-7+sway(2,2),ry,0],torso:[3,sway(3,3),0]});breathe(c,ry)}
    const warn=(c,ry)=>{const a=Math.sin(t*3.4)*7;c.pose({armL:[16,9],armR:[104+a,-2],head:[2,ry,Math.sin(t*3.4)*3],torso:[4,0,0]});breathe(c,ry)}
    const backWalk=(c,ry,ph=0)=>{c.walk(t*6.4+ph,30);breathe(c,ph)}
    const acts=[['Tombol','empat'],['Liftnya','terjebak'],['maju','mundur'],['jalan','warung'],['jauh','dekat'],['mundur','menoleh'],['langkah','menabrak'],['menertawakan','Klakson'],['warung','muda'],['mundur','duduk'],['utuh','kunyah'],['bayar','dompet'],['bilang','kemarin'],['jalan','muncul'],['Satpam','apartemen'],['bilang','turun'],['lantai','besok'],['diriku','maju'],['Cuma','mundur'],['kunci','hangat'],['muncul','terbuka'],['kabin','ruang'],['sofa','menatap']]
    const n=d.cut(acts[k][0],acts[k][1])
    d.actionAt(acts[k][0],'a1x',()=>{}); d.actionAt(acts[k][1],'a2x',()=>{})
    // animasi set: pintu lift, tombol berkedip, hujan naik, jarum jam mundur, roda mobil
    const doorOpen=(amt)=>{S.lift.userData.doorL.position.x=-2.5-amt*4.4; S.lift.userData.doorR.position.x=2.5+amt*4.4}
    S.lift.userData.buttons.forEach((b,i)=>{const on=i===12?0.78+Math.sin(t*6)*0.22:i===13?(k>=22?0.78+Math.sin(t*7.5)*0.22:0.4):0.85; b.scale.setScalar(on)})
    S.lift.userData.dust.forEach((dd,i)=>{dd.position.y=3.5+((i*53)%95)/10+Math.sin(t*0.6+i*1.9)*0.22; dd.position.x=-11+((i*37)%22)+Math.cos(t*0.45+i)*0.18})
    S.gedung.userData.blink.material.color.set(Math.sin(t*4)>0?'#e8392c':'#5a1212')
    S.kota.userData.rain.forEach((r,i)=>{r.position.y=(((i*53)%150)/10+t*3.2)%16; r.rotation.z=0.12})
    S.kota.userData.handM.rotation.z=t*1.4; S.kota.userData.handH.rotation.z=t*0.22
    S.warung.userData.fan.rotation.y=t*7; S.warung.userData.handM.rotation.z=t*1.6
    S.warung.userData.steam.forEach((s,i)=>{s.position.y=5.6+((t*0.7+i*0.37)%1.6); s.material.opacity=0.35*(1-((t*0.7+i*0.37)%1.6)/1.6)})
    S.pintu.userData.buttons.forEach((b,i)=>{b.scale.setScalar(i===13?0.8+Math.sin(t*7.5)*0.22:0.85)})
    S.kunci.rotation.y=t*1.8; S.kunci.userData.glow.scale.setScalar(1+Math.sin(t*5)*0.18)
    S.piring.userData.steam.forEach((s,i)=>{s.position.y=1.1+((t*0.8+i*0.31)%0.9)})
    S.tamu.userData.tv.material?.color?.set(Math.sin(t*2.4)>0?'#7ab8e8':'#a8d4f0')
    S.kucing.userData.tail.rotation.z=0.7+Math.sin(t*4.2)*0.22; if(S.kucing.visible)S.kucing.position.y=Math.abs(Math.sin(t*7))*0.09
    const wide=(side=1)=>cam([side*(4.6-bp*1.2),7.8-bp*0.5,23.5-bp*1.9],[side*bp*0.5,5.8,-1.5],62)
    const mid=(side=1)=>cam([side*(7.0-bp*1.4),6.4-bp*0.4,18.5-bp*1.6],[0.2,5.2,-0.6],58)
    const low=(side=1)=>cam([side*5.5,3.4-bp*0.3,19-bp*2],[0,7.5,-2],60) // low angle dominan lift/gedung
    const crowdBack=(faces)=>{const cs=[S.tini,S.sinta,S.ibu]; const xs=[-8.8,11.6,-13.4]
      cs.forEach((c,i)=>{const drift=(bp*3.2)*(i===1?-1:1); show(c,xs[i]+drift*(i===1?1:-1)*0.6,0,i===2?2.8:0.8,(i===1?-95:95),F(n,faces[i])); backWalk(c,0,i*2.1)})}

    const doorP=(amt)=>{S.pintu.userData.doorL.position.x=-2.65-amt*4.7; S.pintu.userData.doorR.position.x=2.65+amt*4.7}
    const laughFace=(c)=>{/* ketawa = ekspresi saja, badan tenang (standar Achmad) */}
    if(k<=1){ // hook: tombol 14 + lift pergi, tokoh besar frame pertama
      put(S.lift,0,0,0); put(S.sign14,0,17.6,-6.2)
      if(k===0){doorOpen(0.45)
        show(S.mamad,-1.9,0,5.4,-6,F(n,['oh','shock','scared'])); point(S.mamad,-8)
        cam([-4.2+bp*1.6,7.0,20.5-bp*2.6],[0.4,7.2,-2.2],58) // push-in tombol 14, tokoh besar
      }else{doorOpen(Math.max(0,0.45-bp*0.45)); put(S.signTerjebak,0,17.6,-6.2)
        show(S.mamad,-2.8,0,4.6,14,F(n,['shock','scared','oh'])); up(S.mamad,16)
        crowdBack([['neutral','worried','oh'],['smile','oh','worried'],['neutral','oh','scared']])
        if(n>=1) d.closeUp(S.mamad,{side:14,tight:1.0}); else mid(-1)
      }
    }else if(k>=8&&k<=12){ // warung interior padat
      put(S.warung,0,0,0)
      if(k===8){put(S.signWarung,0,17.8,-8.2)
        show(S.tini,-3.4,0,-2.6,16,F(n,['smile','laugh','smile'])); cheer(S.tini,14)
        show(S.mamad,3.6,0,3.2,-16,F(n,['oh','shock','oh'])); point(S.mamad,-22)
        mid(1)
      }else if(k===9){
        show(S.tini,-4.6,0,-2.8,14,F(n,['smile','oh','smile'])); point(S.tini,18)
        // pelanggan mundur masuk lalu duduk
        if(bp<0.55){show(S.sinta,7.5-bp*6,0,4.6,95,F(n,['neutral','oh','neutral'])); backWalk(S.sinta,0,2.4)}
        else d.sit(S.sinta,8.5,3.55,5.2,0,F(n,['neutral','smile','neutral']))
        if(bp<0.55){show(S.ibu,-11+bp*4,0,6.4,-95,F(n,['neutral','oh','neutral'])); backWalk(S.ibu,0,0.9)}
        else d.sit(S.ibu,-8.5,3.55,6.8,0,F(n,['neutral','oh','neutral']))
        show(S.mamad,0.2,0,3.4,10,F(n,['oh','shock','oh'])); up(S.mamad,12)
        wide(-1)
      }else if(k===10){
        d.sit(S.mamad,-1.6,3.55,4.2,0,F(n,['determined','oh','shock']))
        put(S.piring,-1.6,3.35,6.3,0,1.35)
        S.piring.userData.nasi.scale.set(1,0.62,1)
        show(S.tini,4.8,0,-1.6,-16,F(n,['smile','laugh','smile'])); cheer(S.tini,-14)
        cam([-5.5+bp*1.5,6.4,17.5-bp*1.5],[-0.8,4.8,2.5],56) // meja+piring foreground, nasi utuh kebaca
      }else if(k===11){
        show(S.mamad,-3.2,0,2.8,16,F(n,['oh','shock','oh'])); point(S.mamad,22)
        put(S.dompet,-0.8+bp*1.8,6.3+Math.sin(bp*Math.PI)*0.9,3.4,bp*160,1.7) // uang kembali ke dompet
        show(S.tini,3.8,0,-1.8,-16,F(n,['smile','oh','smile'])); up(S.tini,-14)
        mid(1)
      }else{put(S.signKemarin,0,17.8,-8.2)
        show(S.tini,-3.6,0,-1.4,16,F(n,['determined','oh','determined'])); warn(S.tini,14)
        show(S.mamad,3.6,0,3.0,-16,F(n,['oh','worried','scared'])); sad(S.mamad,-10)
        d.sit(S.sinta,8.5,3.55,5.2,0,F(n,['neutral','oh','neutral']))
        if(n>=1) d.closeUp(S.tini,{side:14,tight:1.05}); else wide(1)
      }
    }else if(k>=21){ // cliffhanger ruang tamu di dalam lift
      if(k===21){put(S.kota,0,0,0);put(S.pintu,2.5,0,-1.5); doorP(bp*0.95); put(S.signTamu,0,14.6,-3.2)
        show(S.mamad,-3.9,0,4.6,20,F(n,['oh','shock','scared'])); point(S.mamad,26)
        cam([-5+bp*2,6.8,20-bp*2.4],[0.5,7.0,-2],60) // dolly ke pintu terbuka
      }else{
        put(S.tamu,0,0,-1)
        d.sit(S.mamad2,0.8,3.85,-3.4,0,F(n,['neutral','determined','neutral']))
        show(S.mamad,-5.6,0,7.4,22,F(n,['shock','scared','oh'])); up(S.mamad,20)
        cam([-1.5+bp*1.5,6.8-bp*0.5,18.5-bp*2.5],[0.2,5.6,-2.5],58) // push-in: ruang tamu + sofa + diriku besok
      }
    }else{ // kota mundur: aturan, komedi fisik, pintu di jalan, diriku besok
      put(S.kota,0,0,0)
      if(k===2){put(S.signMaju,0,15.8,-6.4)
        show(S.mamad,-3.6,0,3.6,16,F(n,['oh','determined','oh'])); point(S.mamad,22)
        crowdBack([['neutral','worried','oh'],['smile','oh','worried'],['neutral','oh','scared']])
        mid(-1)
      }else if(k===3){put(S.signWarung,-14.5,8.6,-4.6,0,0.82)
        show(S.mamad,2.5-bp*4.5,0,5.6,-95,F(n,['determined','oh','determined'])); S.mamad.walk(t*7.0,32)
        crowdBack([['neutral','worried','oh'],['smile','oh','worried'],['neutral','oh','scared']])
        cam([6-bp*4,6.4,19],[0,5.4,1],58)
      }else if(k===4){put(S.signWarung,-14.5-bp*3,8.6,-4.6-bp*1.5,0,0.82-bp*0.18)
        show(S.mamad,-1.5,0,4.0,18,F(n,['oh','shock','worried'])); up(S.mamad,18)
        show(S.tini,-12.5-bp*2,0,0.6,95,F(n,['neutral','oh','neutral'])); backWalk(S.tini,0,0.7)
        mid(-1)
      }else if(k===5){
        show(S.mamad,3.2-bp*4.2,0,3.6,95,F(n,['determined','oh','determined'])); backWalk(S.mamad,0,0.4)
        crowdBack([['neutral','worried','oh'],['smile','oh','worried'],['neutral','oh','scared']])
        cam([-6+bp*3.5,6.2,18.5],[-0.5-bp*2,5.2,1],58)
      }else if(k===6){
        put(S.tiang,-5.2,0,6.4)
        const hit=bp>0.62
        show(S.mamad,hit?-3.8:-1.4-bp*3.8,0,8.0,hit?38:95,F(n,['determined','oh','shock'])); if(!hit)backWalk(S.mamad,0,0.4); else up(S.mamad,30)
        cam([-6.5+bp*1.5,6.2,18.5],[-2.6,5.8,1.8],56)
      }else if(k===7){
        put(S.tiang,-5.2,0,6.4)
        show(S.mamad,-3.6,0,8.0,20,F(n,['oh','worried','oh'])); sad(S.mamad,14)
        show(S.sinta,3.4,0,2.6,-16,F(n,['laugh','laugh','smile']))
        show(S.ibu,8.2,0,3.4,-20,F(n,['laugh','smile','laugh']))
        show(S.tini,-9.2,0,1.8,18,F(n,['laugh','smile','laugh']))
        put(S.mobil,11-bp*7,0,7.2,180,0.9); S.mobil.userData.wheels.forEach(w=>w.rotation.z-=0.3)
        wide(1)
      }else if(k===13){put(S.pintu,1.5,0,-1.5); doorP(0.08+bp*0.35)
        show(S.mamad,-3.9,0,4.6,20,F(n,['oh','shock','scared'])); point(S.mamad,26)
        crowdBack([['neutral','worried','oh'],['smile','oh','worried'],['neutral','oh','scared']])
        cam([5-bp*3,7.0,21-bp*2],[0,7.0,-1],62)
      }else if(k===14){put(S.pintu,1.5,0,-1.5); doorP(0.45)
        show(S.satpam,5.4,0,3.2,14,F(n,['determined','oh','determined'])); warn(S.satpam,-16)
        show(S.mamad,-3.8,0,4.6,18,F(n,['oh','shock','oh'])); point(S.mamad,22)
        cam([2.5-bp*1.5,7.4,22-bp*1.5],[0.5,6.2,0],60)
      }else if(k===15){put(S.pintu,1.5,0,-1.5); doorP(0.45); put(S.sign14,1.5,20.6,-4.2)
        show(S.satpam,-3.8,0,3.2,16,F(n,['determined','oh','determined'])); warn(S.satpam,14)
        show(S.mamad,4.2,0,3.8,-16,F(n,['oh','worried','scared'])); sad(S.mamad,-10)
        mid(1)
      }else if(k===16){put(S.pintu,1.5,0,-1.5); doorP(0.45); put(S.signBesok,1.5,20.6,-4.2)
        show(S.satpam,-3.8,0,3.2,16,F(n,['neutral','determined','neutral'])); point(S.satpam,20)
        show(S.mamad,4.2,0,3.8,-16,F(n,['shock','oh','scared'])); up(S.mamad,-18)
        if(n>=1) d.closeUp(S.mamad,{side:-14,tight:1.05}); else mid(-1)
      }else if(k===17){
        show(S.mamad2,7.5-bp*4.5,0,2.8,-95,F(n,['neutral','determined','neutral'])); S.mamad2.walk(t*7.0,32)
        show(S.mamad,-4.6,0,3.8,18,F(n,['oh','shock','scared'])); point(S.mamad,24)
        crowdBack([['neutral','worried','oh'],['smile','oh','worried'],['neutral','oh','scared']])
        cam([6-bp*3.5,6.4,19],[0.5,5.4,1],58)
      }else if(k===18){
        show(S.mamad2,2.6-bp*1.6,0,2.8,-95,F(n,['determined','neutral','determined'])); S.mamad2.walk(t*7.0,32)
        show(S.mamad,-4.4,0,3.8,18,F(n,['shock','oh','scared'])); up(S.mamad,18)
        show(S.sinta,8.6+bp*2.2,0,4.4,95,F(n,['neutral','oh','neutral'])); backWalk(S.sinta,0,2.4)
        show(S.ibu,-7.4-bp*1.2,0,6.4,-95,F(n,['neutral','oh','neutral'])); backWalk(S.ibu,0,0.9)
        mid(-1)
      }else if(k===19){
        show(S.mamad,-3.4,0,3.4,18,F(n,['oh','shock','oh'])); point(S.mamad,22)
        show(S.mamad2,2.2,0,2.6,-20,F(n,['neutral','determined','neutral'])); point(S.mamad2,-24)
        put(S.kunci,-0.5,5.9+Math.sin(t*2.6)*0.12,3.2,0,1.15)
        if(n>=1) d.closeUp(S.mamad,{side:14,tight:1.0}); else mid(1)
      }else if(k===20){put(S.pintu,2.5,0,-1.5); doorP(bp*0.9)
        show(S.mamad,-3.9,0,4.6,20,F(n,['oh','shock','scared'])); up(S.mamad,18)
        show(S.mamad2,7.6,0,3.2,-18,F(n,['neutral','oh','neutral'])); point(S.mamad2,-20)
        cam([-6+bp*2,6.8,20-bp*2.4],[1.5,7.2,-2],60)
      }
    }
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(k<22&&((t+i*1.31)%3.7)<0.12)}); S.mood('night',[0,0,-2]); S.tone='cool'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'cool',amount:0.5}); captions(env)},
}
