// Episode 22 "Lift ke Lantai yang Tidak Ada" Bagian 1 — interior lift + kota mundur, deadpan, lofi gelap, QC sinematik.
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
    S.satpam=C({name:'satpam',skin:'#b98b68',top:{kind:'batik',color:'#31556e'},pants:{kind:'sarung',color:'#22242c'},hair:{style:'none'},body:'elder',scale:0.98,seed:43})
    S.satpam.wear('peci'); S.satpam.wear('glasses')
    S.tini=C({name:'bu-tini',skin:'#d3ab88',top:{kind:'pedagang',color:'#3e9e4f'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'bob',color:'#2a1c14'},scale:0.92,seed:61})
    S.sinta=C({name:'sinta',skin:'#d3ab88',top:{kind:'tee',color:'#ef5da8'},pants:{kind:'skirt',color:'#7b2d8b',shoes:'#ffffff',sole:'#e8392c'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.95,seed:23})
    S.ibu=C({name:'ibu',skin:'#d3ab88',top:{kind:'pedagang',color:'#31556e'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'none'},scale:0.92,seed:91})
    S.ibu.wear('hijab','#7b8ba0')
    S.all=[S.mamad,S.mamad2,S.satpam,S.tini,S.sinta,S.ibu,...L.people]
    S.lift=liftSet(); scene.add(S.lift)
    S.gedung=gedung(); scene.add(S.gedung)
    S.kota=kotaMundur(); scene.add(S.kota)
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
    S.props=[S.lift,S.gedung,S.kota,S.mobil,S.mobil2,S.kucing,S.tas,S.sign12,S.sign13,S.signJangan,S.signAtap,S.signMundur,S.signWarung,S.sign14]
    if(render?.vivid||renderPreset().vivid) S.vividFx=vividize(scene,{world:w,cast:S.all.map(c=>c.root),night:true})
    return S
  },
  update(env){
    const {state:S,globalT:t,index:k,p:bp=0}=env
    const d=direct(env,S.all); const {show,cam,gest}=d
    if(S.vividFx) updateVivid(S.vividFx,t,S.all.map(c=>c.root))
    for(const p of S.props){p.visible=false;p.position.set(0,-80,0);p.rotation.set(0,0,0)}
    const F=(n,f)=>f[Math.min(n,f.length-1)]
    const put=(p,x,y,z,ry=0,s=1)=>{p.visible=true;p.position.set(x,y,z);p.rotation.y=D(ry);p.scale.setScalar(s)}
    // Gerakan natural & bertujuan (standar Achmad): napas halus, ayunan kecil mengikuti emosi,
    // tanpa hop/squash berlebihan; ekspresi wajah yang membawa emosi, badan tetap tenang.
    const sway=(ph,amp=1)=>Math.sin(t*2.1+ph)*amp
    const breathe=(c,ph=0)=>{c.root.position.y+=0.035+Math.sin(t*1.9+ph)*0.035}
    const hop=(c,amt=0.06)=>breathe(c,amt*37) // bekas hop -> bob napas halus, bukan lompat
    const up=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[118+a,22],armR:[118-a,22],legL:[4,3],legR:[-4,3],head:[-14+sway(1,2),ry,sway(2,2)],torso:[-3,sway(3,2),0]});breathe(c,ry)}
    const cheer=(c,ry)=>{const a=sway(ry,5);c.pose({armL:[132+a,30],armR:[132-a,30],head:[-12,ry,sway(1,3)],torso:[-3,0,sway(2,2)]});breathe(c,ry)}
    const sad=(c,ry)=>{const a=sway(ry,3);c.pose({armL:[8+a,10],armR:[8-a,10],legL:[3,3],legR:[-3,3],head:[17+sway(1,2),ry,sway(2,2)],torso:[7,0,0]});breathe(c,ry)}
    const point=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[14+a,8],armR:[96+sway(1,5),-4],legL:[7,3],legR:[-6,3],head:[-7+sway(2,2),ry,0],torso:[3,sway(3,3),0]});breathe(c,ry)}
    const warn=(c,ry)=>{const a=Math.sin(t*3.4)*7;c.pose({armL:[16,9],armR:[104+a,-2],legL:[6,3],legR:[-6,3],head:[2,ry,Math.sin(t*3.4)*3],torso:[4,0,0]});breathe(c,ry)}
    const backWalk=(c,ry,ph=0)=>{c.walk(t*6.4+ph,30);breathe(c,ph)}
    const acts=[['Lift','lantai'],['Tapi','tiga'],['Tombol','tengah'],['Kata','ditekan'],['Malam','sendiri'],['Pintunya','siapa-siapa'],['Tombol','gue'],['masuk','bergetar'],['Angka','belas'],['Tiga','langit'],['Lift','ada'],['Pintu','terbalik'],['Semua','mundur'],['Mobil','langit'],['Warung','keluar'],['Jam','belakang'],['melangkah','mundur'],['Lalu','sendiri'],['berjalan','gue'],['berhenti','pelan'],['jangan','mundur'],['belakangnya','sendiri'],['tombol','belas']]
    const n=d.cut(acts[k][0],acts[k][1])
    d.actionAt(acts[k][0],'a1x',()=>{}); d.actionAt(acts[k][1],'a2x',()=>{})
    // animasi set: pintu lift, tombol berkedip, hujan naik, jarum jam mundur, roda mobil
    const doorOpen=(amt)=>{S.lift.userData.doorL.position.x=-2.5-amt*4.4; S.lift.userData.doorR.position.x=2.5+amt*4.4}
    S.lift.userData.buttons.forEach((b,i)=>{const on=i===12?0.78+Math.sin(t*6)*0.22:i===13?(k>=22?0.78+Math.sin(t*7.5)*0.22:0.4):0.85; b.scale.setScalar(on)})
    S.lift.userData.dust.forEach((dd,i)=>{dd.position.y=3.5+((i*53)%95)/10+Math.sin(t*0.6+i*1.9)*0.22; dd.position.x=-11+((i*37)%22)+Math.cos(t*0.45+i)*0.18})
    S.gedung.userData.blink.material.color.set(Math.sin(t*4)>0?'#e8392c':'#5a1212')
    S.kota.userData.rain.forEach((r,i)=>{r.position.y=(((i*53)%150)/10+t*3.2)%16; r.rotation.z=0.12})
    S.kota.userData.handM.rotation.z=t*1.4; S.kota.userData.handH.rotation.z=t*0.22
    S.kucing.userData.tail.rotation.z=0.7+Math.sin(t*4.2)*0.22; if(S.kucing.visible)S.kucing.position.y=Math.abs(Math.sin(t*7))*0.09
    const wide=(side=1)=>cam([side*(4.6-bp*1.2),7.8-bp*0.5,23.5-bp*1.9],[side*bp*0.5,5.8,-1.5],62)
    const mid=(side=1)=>cam([side*(7.0-bp*1.4),6.4-bp*0.4,18.5-bp*1.6],[0.2,5.2,-0.6],58)
    const low=(side=1)=>cam([side*5.5,3.4-bp*0.3,19-bp*2],[0,7.5,-2],60) // low angle dominan lift/gedung
    const crowdBack=(faces)=>{const cs=[S.tini,S.sinta,S.ibu]; const xs=[-8.8,8.8,3.6]
      cs.forEach((c,i)=>{const drift=(bp*3.2)*(i===1?-1:1); show(c,xs[i]+drift*(i===1?1:-1)*0.6,0,i===2?2.6:0.8,(i===1?-95:95),F(n,faces[i])); backWalk(c,0,i*2.1)})}

    if(k<=1){ // eksterior gedung wide/low
      put(S.gedung,0,0,0); put(S.sign12,0,26.5,-3.2)
      if(k===1) put(S.sign13,0,21.5,-3.2)
      show(S.mamad,-4.2,0,5.2,16,F(n,['smile','oh','shock'])); point(S.mamad,20); hop(S.mamad,0.06,12)
      put(S.tas,-6.6,0,5.6,-14,0.85)
      if(k===0) low(-1); else {cam([-6+bp*3,8+bp*3,27-bp*2],[0,11+bp*3,-5],64)} // crane up ke lantai atas
    }else if(k<=11||k>=21){ // lobi + kabin lift
      put(S.lift,0,0,0)
      const shake=(k===7&&n>=1)?Math.sin(t*38)*0.14:0
      S.lift.position.x=shake
      if(k===2){put(S.sign13,0,19.6,-6.2); doorOpen(0.12)
        show(S.mamad,-3.8,0,3.6,14,F(n,['oh','shock','scared'])); point(S.mamad,22)
        if(n>=1) d.closeUp(S.mamad,{side:14,tight:1.05}); else mid(-1)
      }else if(k===3){put(S.signJangan,0,19.6,-6.2); doorOpen(0.1)
        show(S.satpam,-3.8,0,3.4,14,F(n,['determined','oh','determined'])); warn(S.satpam,14)
        show(S.mamad,3.8,0,3.8,-14,F(n,['oh','worried','scared'])); sad(S.mamad,-10)
        wide(1)
      }else if(k===4){doorOpen(0.15+bp*0.5)
        show(S.mamad,-4.4+bp*1.6,0,5.4-bp*1.2,10,F(n,['neutral','oh','shock'])); S.mamad.walk(t*6.8,30)
        put(S.tas,-6.8+bp*1.6,0,5.8-bp*1.2,-12,0.85)
        mid(-1)
      }else if(k===5){doorOpen(0.35+bp*0.6)
        show(S.mamad,4.6,0,4.6,-16,F(n,['oh','shock','scared'])); up(S.mamad,-18)
        if(n>=1) cam([4.5,6.8,17-bp*2],[0.5,6.8,-2],60); else mid(1) // dolly in ke kabin kosong
      }else if(k===6){doorOpen(1)
        show(S.mamad,-3.6,0,3.2,16,F(n,['shock','determined','oh'])); point(S.mamad,26)
        cam([-6+bp*2,6.4,18-bp*2],[0,7.0,-2],60) // tracking ke panel tombol
      }else if(k===7){doorOpen(Math.max(0,1-bp*1.4))
        show(S.mamad,bp*1.2,0,1.8-bp*2.6,8,F(n,['determined','oh','shock'])); point(S.mamad,24); hop(S.mamad,0.1,17)
        mid(-1)
      }else if(k===8){doorOpen(0.55)
        show(S.mamad,0.4,0,-1.6,6,F(n,['oh','shock','scared'])); up(S.mamad,8); hop(S.mamad,0.12,18)
        cam([0,6.2+bp*1.2,17-bp*1.5],[0,8.5+bp*1.5,-3],62) // tilt up indikator naik
      }else if(k===9){doorOpen(0.6); put(S.signAtap,0,19.8,-6.2)
        show(S.mamad,-1.2,0,-1.6,10,F(n,['shock','scared','oh'])); up(S.mamad,12); hop(S.mamad,0.13,19)
        low(1)
      }else if(k===10){doorOpen(bp*0.7)
        show(S.mamad,0.6,0,-3.2,4,F(n,['scared','oh','shock'])); sad(S.mamad,4)
        cam([3.5-bp*1.5,6.6,14.5-bp*2],[0,7.4,-3],56)
      }else if(k===11){doorOpen(1); put(S.signMundur,0,19.8,-6.2)
        show(S.mamad,-2.6,0,0.6,14,F(n,['shock','oh','scared'])); up(S.mamad,16); hop(S.mamad,0.09,15)
        crowdBack([['neutral','worried','oh'],['smile','oh','worried'],['neutral','oh','scared']])
        wide(-1)
      }else if(k===21){doorOpen(Math.max(0.15,1-bp*0.85))
        show(S.mamad,-3.2,0,4.4,16,F(n,['scared','shock','oh'])); up(S.mamad,18); hop(S.mamad,0.11,17)
        show(S.mamad2,5.2-bp*2.4,0,1.6,-95,F(n,['neutral','oh','neutral'])); backWalk(S.mamad2,0,1.3)
        mid(1)
      }else if(k===22){doorOpen(0.55); put(S.sign14,0,19.8,-6.2)
        show(S.mamad,-3.4,0,2.8,16,F(n,['oh','shock','scared'])); point(S.mamad,26)
        if(n>=1) d.closeUp(S.mamad,{side:16,tight:1.0}); else cam([-4+bp*2,6.4,14-bp*3],[2.5,8.2,-2.6],54) // extreme push ke tombol 14
      }
    }else{ // kota mundur 12-20
      put(S.kota,0,0,0)
      if(k===12){put(S.signMundur,0,15.8,-6.4)
        show(S.mamad,-3.8,0,3.4,14,F(n,['shock','oh','scared'])); up(S.mamad,16)
        crowdBack([['neutral','worried','oh'],['smile','oh','worried'],['neutral','oh','scared']])
        wide(-1)
      }else if(k===13){
        put(S.mobil,7.5-bp*9,0,5.6,180,0.92) // mobil mundur (hadap kanan, gerak kiri)
        S.mobil.userData.wheels.forEach(w=>w.rotation.z-=0.3)
        put(S.kucing,-3.5+bp*4.5,0,2.2,180,0.9) // kucing mundur
        show(S.mamad,-7.6,0,3.2,18,F(n,['oh','shock','oh'])); point(S.mamad,24)
        cam([5-bp*4,7.2,23-bp*1.5],[-1.5,5.4,1],64) // tracking mengikuti mobil mundur
      }else if(k===14){put(S.signWarung,-14.5,8.6,-4.6,0,0.82)
        show(S.tini,-9.8+bp*2.6,0,-0.6,95,F(n,['neutral','oh','neutral'])); backWalk(S.tini,0,0.7)
        show(S.sinta,-13.8+bp*2.2,0,0.8,95,F(n,['neutral','oh','neutral'])); backWalk(S.sinta,0,2.4)
        show(S.mamad,-3.4,0,3.6,20,F(n,['oh','shock','oh'])); point(S.mamad,24)
        mid(-1)
      }else if(k===15){
        show(S.mamad,-4.4,0,3.8,14,F(n,['oh','shock','scared'])); point(S.mamad,20)
        crowdBack([['neutral','worried','oh'],['smile','oh','worried'],['neutral','oh','scared']])
        cam([0,5.6+bp*2.5,24-bp*2],[0,9+bp*3.5,-6],64) // crane/tilt up ke jam menara
      }else if(k===16){
        show(S.mamad,-2.2-bp*3.4,0,2.8,95,F(n,['determined','oh','shock'])); S.mamad.walk(t*7.2,32)
        crowdBack([['neutral','worried','oh'],['smile','oh','worried'],['neutral','oh','scared']])
        cam([-7+bp*4,6.2,18.5],[ -2-bp*2,5.2,1],58) // tracking mundur
      }else if(k===17){
        show(S.mamad,-4.6,0,3.6,16,F(n,['oh','shock','scared'])); point(S.mamad,22)
        show(S.mamad2,6.4-bp*1.8,0,1.4,-95,F(n,['neutral','neutral','oh'])); backWalk(S.mamad2,0,1.3)
        crowdBack([['neutral','worried','oh'],['smile','oh','worried'],['neutral','oh','scared']])
        wide(1)
      }else if(k===18){
        show(S.mamad,-3.4,0,3.2,18,F(n,['oh','shock','scared'])); up(S.mamad,18); hop(S.mamad,0.12,18)
        show(S.mamad2,3.6-bp*4.6,0,2.4,-95,F(n,['neutral','oh','neutral'])); backWalk(S.mamad2,0,1.3)
        mid(-1)
      }else if(k===19){
        show(S.mamad,-3.2,0,3.2,16,F(n,['scared','oh','shock'])); sad(S.mamad,10)
        show(S.mamad2,1.9,0,2.2,-18,F(n,['neutral','determined','neutral'])); point(S.mamad2,-14)
        if(n>=1) d.closeUp(S.mamad2,{side:-16,tight:1.05}); else mid(1) // OTS-ish close-up bisikan
      }else if(k===20){
        show(S.mamad,-3.6,0,3.4,14,F(n,['shock','scared','oh'])); up(S.mamad,16); hop(S.mamad,0.11,17)
        show(S.mamad2,1.6+bp*4.2,0,2.0,-95,F(n,['neutral','oh','neutral'])); backWalk(S.mamad2,0,1.3)
        if(n>=1) d.closeUp(S.mamad,{side:14,tight:1.0}); else mid(-1)
      }
    }
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(k<22&&((t+i*1.31)%3.7)<0.12)}); S.mood('night',[0,0,-2]); S.tone='cool'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'cool',amount:0.5}); captions(env)},
}
