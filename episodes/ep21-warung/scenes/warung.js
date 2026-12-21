// Episode 21 "Warung Ini Menolak Uang!" interior warung padat, deadpan, lofi terang.
import { setThree, T, D, Classic, world, life, loadMouth, renderShot, loadFonts, mat, box, sign, direct, captions, grade, loadModels, texturize, vividize, updateVivid, renderPreset } from '../lib/blocky/index.js'

function piring(r=2.2, isi='#f4efe2', lauk='#c96a2e'){
  const g=new T.Group()
  const plate=new T.Mesh(new T.CylinderGeometry(r,r*0.75,0.35,24),mat('#eef2f4')); plate.position.y=0.2; g.add(plate)
  const rim=new T.Mesh(new T.TorusGeometry(r*0.92,0.14,10,28),mat('#3d8bfd')); rim.rotation.x=Math.PI/2; rim.position.y=0.38; g.add(rim)
  const nasi=new T.Mesh(new T.SphereGeometry(r*0.62,18,12),mat(isi)); nasi.scale.y=0.55; nasi.position.y=0.55; g.add(nasi)
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2; const m=new T.Mesh(new T.SphereGeometry(r*0.24,12,10),mat(lauk)); m.position.set(Math.cos(a)*r*0.55,0.62,Math.sin(a)*r*0.55); g.add(m)}
  const ker=new T.Mesh(new T.CylinderGeometry(r*0.42,r*0.42,0.1,18),mat('#f2c14e')); ker.position.set(r*0.7,0.75,-r*0.35); ker.rotation.z=0.5; g.add(ker)
  g.userData={carried:true}; texturize(g); return g
}
function mangkukBakso(r=2.4){
  const g=new T.Group()
  const bowl=new T.Mesh(new T.CylinderGeometry(r,r*0.62,1.5,24),mat('#eef2f4')); bowl.position.y=0.75; g.add(bowl)
  const stripe=new T.Mesh(new T.TorusGeometry(r*0.97,0.16,10,28),mat('#e8392c')); stripe.rotation.x=Math.PI/2; stripe.position.y=1.45; g.add(stripe)
  const soup=new T.Mesh(new T.CylinderGeometry(r*0.88,r*0.88,0.18,24),mat('#8a5a2e')); soup.position.y=1.52; g.add(soup)
  for(let i=0;i<7;i++){const a=i/7*Math.PI*2; const b=new T.Mesh(new T.SphereGeometry(r*0.27,14,10),mat('#a06a44')); b.position.set(Math.cos(a)*r*0.55,1.75,Math.sin(a)*r*0.55); g.add(b)}
  const c=new T.Mesh(new T.SphereGeometry(r*0.34,14,10),mat('#a06a44')); c.position.y=1.95; g.add(c)
  g.userData={carried:true}; texturize(g); return g
}
function uang(){const g=new T.Group(); for(let i=0;i<4;i++) box(g,2.6,0.08,1.4,i%2?'#7ec87e':'#a8d8a8',0,0.1+i*0.12,0).rotation.y=i*0.18; box(g,0.7,0.5,0.7,'#f2c14e',0,0.55,0); g.userData={carried:true}; texturize(g); return g}
function dompet(){const g=new T.Group(); box(g,2.4,1.6,0.45,'#5a3a22',0,0.8,0); box(g,2.0,0.9,0.5,'#7ec87e',0,1.75,0); box(g,0.5,0.5,0.55,'#f2c14e',0.7,0.8,0); g.userData={carried:true}; texturize(g); return g}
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
function tas(){const g=new T.Group(); box(g,2.2,2.6,1.1,'#31556e',0,1.3,0); box(g,2.3,0.7,1.2,'#24425a',0,2.75,0); box(g,1.2,0.9,0.25,'#f2c14e',0,1.2,0.65); g.userData={carried:true}; texturize(g); return g}
function sandal(){const g=new T.Group(); for(const dx of[-0.8,0.8]){box(g,1.1,0.22,2.6,'#3d8bfd',dx,0.12,0); box(g,0.9,0.5,0.22,'#e8392c',dx,0.45,-0.5)} g.userData={carried:true}; texturize(g); return g}

function mejaKursi(g,x,z,ry=0){
  const m=new T.Group(); m.position.set(x,0,z); m.rotation.y=D(ry); g.add(m)
  box(m,6.4,0.35,3.0,'#a8763e',0,3.0,0)
  box(m,6.6,0.18,3.2,'#c98d4e',0,3.25,0)
  for(const dx of[-2.9,2.9])for(const dz of[-1.25,1.25]) box(m,0.32,3.0,0.32,'#7a5a30',dx,1.5,dz)
  // gelas teh, sambal, tisu di meja
  for(let i=0;i<3;i++){const cup=new T.Mesh(new T.CylinderGeometry(0.34,0.27,0.7,12),mat('#f4efe2')); cup.position.set(-2.2+i*2.2,3.7,0.9); m.add(cup);
    const teh=new T.Mesh(new T.CylinderGeometry(0.3,0.3,0.08,12),mat('#b06a28')); teh.position.set(-2.2+i*2.2,4.05,0.9); m.add(teh)}
  box(m,0.7,0.9,0.7,'#e8392c',2.6,3.8,-0.9)
  box(m,1.1,0.7,0.8,'#f4efe2',-2.6,3.7,-0.9)
  for(const dx of[-2.1,0,2.1]){
    box(m,1.9,0.26,1.8,'#3e9e4f',dx,1.95,2.6); box(m,1.9,2.0,0.26,'#358a43',dx,3.4,3.42)
    for(const lx of[-0.8,0.8])for(const lz of[1.9,3.3]) box(m,0.16,1.95,0.16,'#9aa4ae',dx+lx,0.97,lz)
  }
  return m
}

function warung(){
  const g=new T.Group()
  // lantai keramik hijau-krem
  box(g,34,0.3,22,'#c9b896',0,-0.15,1)
  for(let i=-7;i<=7;i++) box(g,0.14,0.34,22,'#a8946e',i*2.3,-0.13,1)
  for(let i=-4;i<=4;i++) box(g,34,0.34,0.14,'#a8946e',0,-0.13,1+i*2.3)
  // dinding belakang kuning hangat + lis hijau, samping
  box(g,34,26,0.6,'#e8c98a',0,13,-8)
  box(g,34,4.6,0.7,'#2e7d4f',0,2.3,-7.95)
  box(g,0.6,26,22,'#dcb878',-15,13,1); box(g,0.6,26,22,'#dcb878',15,13,1)
  // jendela pagi terang + tirai + pohon luar
  for(const wx of[-11,11]){
    box(g,5.4,6.4,0.3,'#bfe0f4',wx,10.2,-7.6)
    box(g,5.9,0.45,0.5,'#7a5a30',wx,13.6,-7.5); box(g,5.9,0.45,0.5,'#7a5a30',wx,6.8,-7.5)
    box(g,0.4,6.4,0.5,'#7a5a30',wx,10.2,-7.5); box(g,5.4,0.4,0.5,'#7a5a30',wx,10.2,-7.5)
    box(g,1.1,6.8,0.25,'#e8392c',wx-3.1,10.2,-7.4); box(g,1.1,6.8,0.25,'#e8392c',wx+3.1,10.2,-7.4)
    const sun=new T.Mesh(new T.SphereGeometry(0.75,14,10),new T.MeshBasicMaterial({color:'#ffe9a8'})); sun.position.set(wx-1.4,12.2,-7.35); g.add(sun)
    box(g,0.5,2.6,0.3,'#7a5a30',wx+1.6,8.2,-7.35)
    const leaf=new T.Mesh(new T.SphereGeometry(1.5,14,10),mat('#3e9e4f')); leaf.position.set(wx+1.6,10.4,-7.35); g.add(leaf)
  }
  // etalase kaca tengah-belakang: rangka, kaca transparan, rak lauk warna-warni
  box(g,13,0.4,3.2,'#8a6a42',0,3.1,-5.6)
  box(g,13,2.9,2.9,'#a8763e',0,1.45,-5.6)
  for(let i=0;i<6;i++) box(g,1.7,2.2,0.25,i%2?'#7a5a30':'#96703f',-5.4+i*2.16,1.45,-4.05)
  const glass=new T.Mesh(new T.BoxGeometry(12.6,4.6,0.18),new T.MeshBasicMaterial({color:'#cfeaf8',transparent:true,opacity:0.28}))
  glass.position.set(0,5.7,-4.35); g.add(glass)
  box(g,13,0.4,3.2,'#8a6a42',0,8.1,-5.6)
  for(const dx of[-6.3,6.3]) box(g,0.4,5.0,0.4,'#8a6a42',dx,5.7,-4.35)
  const laukCols=['#c96a2e','#8a4a22','#e8a83c','#b03a2e','#6aa84f','#d98a4e']
  for(let shelf=0;shelf<2;shelf++){
    box(g,12.2,0.22,2.5,'#d8c9a8',0,4.35+shelf*2.0,-5.5)
    for(let i=0;i<6;i++){
      const tray=new T.Mesh(new T.CylinderGeometry(0.85,0.7,0.35,16),mat('#cfd6dd')); tray.position.set(-5+i*2,4.65+shelf*2.0,-5.5); g.add(tray)
      const food=new T.Mesh(new T.SphereGeometry(0.68,14,10),mat(laukCols[(i+shelf*3)%6])); food.scale.y=0.6; food.position.set(-5+i*2,4.95+shelf*2.0,-5.5); g.add(food)
    }
  }
  // rak dinding kiri: piring, gelas, toples kerupuk
  for(let s=0;s<3;s++){
    box(g,7.5,0.28,1.6,'#8a6a42',-11,6.2+s*2.4,-7.1)
    for(let i=0;i<5;i++){
      if(s===2){const jar=new T.Mesh(new T.CylinderGeometry(0.62,0.62,1.5,14),new T.MeshBasicMaterial({color:'#f8e8c8',transparent:true,opacity:0.75})); jar.position.set(-14+i*1.55,7.15+s*2.4,-7.1); g.add(jar);
        const lid=new T.Mesh(new T.CylinderGeometry(0.66,0.66,0.25,14),mat('#e8392c')); lid.position.set(-14+i*1.55,8.0+s*2.4,-7.1); g.add(lid)}
      else if(s===1){const cup=new T.Mesh(new T.CylinderGeometry(0.36,0.29,0.8,12),mat(i%2?'#3d8bfd':'#f4efe2')); cup.position.set(-14+i*1.55,6.85+s*2.4,-7.1); g.add(cup)}
      else {const pl=new T.Mesh(new T.CylinderGeometry(0.72,0.55,0.18,16),mat('#eef2f4')); pl.position.set(-14+i*1.55,6.5+s*2.4,-7.1); g.add(pl)}
    }
  }
  // kaleng kerupuk raksasa kanan + dispenser galon + termos
  const kaleng=new T.Mesh(new T.CylinderGeometry(1.7,1.7,4.6,20),new T.MeshBasicMaterial({color:'#e8f0f4',transparent:true,opacity:0.55}))
  kaleng.position.set(12.6,2.3,-5.4); g.add(kaleng)
  for(let i=0;i<6;i++){const k=new T.Mesh(new T.CylinderGeometry(1.25,1.25,0.22,18),mat('#f2c14e')); k.position.set(12.6,0.7+i*0.68,-5.4); k.rotation.x=(i%3-1)*0.14; g.add(k)}
  const lid2=new T.Mesh(new T.CylinderGeometry(1.78,1.78,0.4,20),mat('#2e7d4f')); lid2.position.set(12.6,4.8,-5.4); g.add(lid2)
  box(g,2.2,4.6,2.0,'#cfd6dd',-12.8,2.3,-4.6)
  const galon=new T.Mesh(new T.CylinderGeometry(1.0,1.05,2.6,18),mat('#3d8bfd')); galon.position.set(-12.8,5.9,-4.6); g.add(galon)
  box(g,0.5,0.5,0.3,'#e8392c',-13.2,3.6,-3.5); box(g,0.5,0.5,0.3,'#3d8bfd',-12.4,3.6,-3.5)
  const termos=new T.Mesh(new T.CylinderGeometry(0.7,0.75,2.2,16),mat('#e8392c')); termos.position.set(9.8,4.4,-5.2); g.add(termos)
  // kompor + panci besar beruap kanan belakang
  box(g,4.6,2.6,3.4,'#4a5058',10.6,1.3,-1.8)
  const panci=new T.Mesh(new T.CylinderGeometry(2.0,1.8,2.2,22),mat('#b8c2ca')); panci.position.set(10.6,3.8,-1.8); g.add(panci)
  const kuah=new T.Mesh(new T.CylinderGeometry(1.8,1.8,0.2,22),mat('#c97a3a')); kuah.position.set(10.6,4.95,-1.8); g.add(kuah)
  const flames=[]
  for(let i=0;i<5;i++){const f=new T.Mesh(new T.ConeGeometry(0.32,0.9,10),new T.MeshBasicMaterial({color:i%2?'#ff8a3c':'#ffd23e'})); f.position.set(9.6+i*0.5,2.85,-0.35); g.add(f); flames.push(f)}
  const steam=[]
  for(let i=0;i<6;i++){const s=new T.Mesh(new T.SphereGeometry(0.55,12,10),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.45})); s.position.set(10.6,5.6,-1.8); g.add(s); steam.push(s)}
  // meja-kursi pelanggan
  mejaKursi(g,-9.2,2.2,184); mejaKursi(g,9.2,2.2,176)
  // bangku panjang + tanaman pot + jam dinding + kalender
  box(g,9,0.35,2.0,'#8a6a42',-10.4,2.2,7.8)
  for(const dx of[-4,4]) box(g,0.35,2.2,1.7,'#7a5a30',-10.4+dx,1.1,7.8)
  for(const px of[-14,14]){const pot=new T.Mesh(new T.CylinderGeometry(0.95,0.75,1.5,14),mat('#b05a3a')); pot.position.set(px,0.75,6.8); g.add(pot);
    const leaf=new T.Mesh(new T.SphereGeometry(1.45,14,10),mat('#3e9e4f')); leaf.position.set(px,2.7,6.8); g.add(leaf)}
  const clock=new T.Mesh(new T.CylinderGeometry(1.7,1.7,0.35,24),mat('#f4efe2')); clock.rotation.x=Math.PI/2; clock.position.set(6.8,13.4,-7.55); g.add(clock)
  box(g,0.16,1.15,0.15,'#22242c',6.8,13.85,-7.3); box(g,0.85,0.16,0.15,'#22242c',7.2,13.4,-7.3)
  box(g,3.2,4.2,0.2,'#f4efe2',-6.8,12.6,-7.6); box(g,3.2,1.0,0.25,'#e8392c',-6.8,14.2,-7.55)
  for(let r=0;r<3;r++)for(let i=0;i<4;i++) box(g,0.5,0.5,0.1,'#9aa4ae',-7.9+i*0.75,13.2-r*0.85,-7.45)
  // lampu gantung kuning hangat x3
  const bulbs=[]
  for(const lx of[-8,0,8]){
    box(g,0.14,3.6,0.14,'#22242c',lx,16.2,0.5)
    const shade=new T.Mesh(new T.ConeGeometry(2.0,1.5,18,1,true),mat('#2e7d4f')); shade.position.set(lx,14.2,0.5); g.add(shade)
    const bulb=new T.Mesh(new T.SphereGeometry(0.62,14,10),new T.MeshBasicMaterial({color:'#ffd98a'})); bulb.position.set(lx,13.65,0.5); g.add(bulb); bulbs.push(bulb)
    const glow=new T.Mesh(new T.SphereGeometry(3.0,18,12),new T.MeshBasicMaterial({color:'#ffca6a',transparent:true,opacity:0.14})); glow.position.copy(bulb.position); g.add(glow); bulbs.push(glow)
  }
  // contact shadow / AO discs under furniture (depth, consistent light from upper-left windows)
  for(const [sx,sz,sr] of [[0,-5.4,7.5],[-9.2,2.2,4.2],[9.2,2.2,4.2],[10.6,-1.8,3.0],[12.6,-5.4,2.2],[-12.8,-4.6,2.0]]){
    const sh=new T.Mesh(new T.CircleGeometry(sr,24),new T.MeshBasicMaterial({color:'#3a2c18',transparent:true,opacity:0.28}))
    sh.rotation.x=-Math.PI/2; sh.position.set(sx+0.7,0.04,sz+0.5); sh.scale.y=0.55; g.add(sh)}
  // dust motes drifting in window light (atmosphere, proportional)
  const dust=[]
  for(let i=0;i<26;i++){const d=new T.Mesh(new T.SphereGeometry(0.09,8,6),new T.MeshBasicMaterial({color:'#ffe9b8',transparent:true,opacity:0.55}))
    d.position.set(-12+((i*37)%24),4+((i*53)%90)/10,-5+((i*29)%80)/10); g.add(d); dust.push(d)}
  g.userData={carried:true,bulbs,steam,flames,dust}; texturize(g); return g
}

export default {
  async create({THREE,scene,render}){
    setThree(THREE); await loadFonts()
    await loadModels(['rumah_kampung','house_suburban','pagar_kebun','mailbox','flower_planter'])
    const w=world({kind:'suburb',theme:'day',seed:2121,clearStage:{x:0,z:0,rx:30,rz:24}})
    scene.add(w.root); scene.fog=w.fog
    const S={mood:w.mood,mouth:await loadMouth(),world:w}
    const L=life(w,{people:0,cars:0,seed:212,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
    const C=(o)=>{const c=Classic(o); scene.add(c.root); return c}
    S.mamad=C({name:'mamad',skin:'#c98d5f',top:{kind:'hoodie',color:'#f06423'},pants:{kind:'jeans',color:'#2b3a55',shoes:'#f2f2f2',sole:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:0.95,seed:11})
    S.tini=C({name:'bu-tini',skin:'#d3ab88',top:{kind:'pedagang',color:'#3e9e4f'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'bob',color:'#2a1c14'},scale:0.92,seed:61})
    S.rt=C({name:'pak-rt',skin:'#b98b68',top:{kind:'batik',color:'#8a4a22'},pants:{kind:'sarung',color:'#31456b'},hair:{style:'none'},body:'elder',scale:0.98,seed:43})
    S.rt.wear('peci'); S.rt.wear('glasses')
    S.sinta=C({name:'sinta',skin:'#d3ab88',top:{kind:'tee',color:'#ef5da8'},pants:{kind:'skirt',color:'#7b2d8b',shoes:'#ffffff',sole:'#e8392c'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.95,seed:23})
    S.ibu=C({name:'ibu',skin:'#d3ab88',top:{kind:'pedagang',color:'#31556e'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'none'},scale:0.92,seed:91})
    S.ibu.wear('hijab','#7b8ba0')
    S.all=[S.mamad,S.tini,S.rt,S.sinta,S.ibu,...L.people]
    S.warung=warung(); scene.add(S.warung)
    // QC lighting: warm key from left windows, cool fill right, practicals at hanging lamps, soft ambient
    const key=new THREE.DirectionalLight(0xffe2b0,0.85); key.position.set(-14,18,10); scene.add(key)
    const fill=new THREE.DirectionalLight(0xbcd8f0,0.32); fill.position.set(14,10,14); scene.add(fill)
    const rim=new THREE.DirectionalLight(0xffc98a,0.45); rim.position.set(0,16,-14); scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xfff2dc,0x6a5a42,0.5))
    for(const lx of[-8,0,8]){const pl=new THREE.PointLight(0xffd98a,0.55,26,1.6); pl.position.set(lx,13.4,0.5); scene.add(pl)}
    S.piringKecil=piring(1.15); scene.add(S.piringKecil)
    S.piring=piring(2.2); scene.add(S.piring)
    S.piringBesar=piring(3.4); scene.add(S.piringBesar)
    S.piringRaksasa=piring(4.6,'#f4efe2','#b03a2e'); scene.add(S.piringRaksasa)
    S.bakso=mangkukBakso(2.5); scene.add(S.bakso)
    S.bakso2=mangkukBakso(1.8); scene.add(S.bakso2)
    S.uang=uang(); scene.add(S.uang); S.dompet=dompet(); scene.add(S.dompet)
    S.kucing=kucing(); scene.add(S.kucing); S.tas=tas(); scene.add(S.tas); S.sandal=sandal(); scene.add(S.sandal)
    const mkSign=(txt,bg,fg)=>{const s=sign(txt,9.2,2.0,bg,fg,165); s.userData.carried=true; scene.add(s); return s}
    S.signWarung=mkSign('WARUNG BU TINI','#2e7d4f','#ffe9a8')
    S.signCerita=mkSign('BAYAR CERITA LUCU','#e8392c','#ffffff')
    S.signMenu=mkSign('NASI = 1 LELUCON','#f4efe2','#7a3a1a')
    S.signGratis=mkSign('GRATIS!','#f2c14e','#7a3a1a')
    S.signMaaf=mkSign('BESOK: MAAF','#31556e','#ffffff')
    S.props=[S.warung,S.piringKecil,S.piring,S.piringBesar,S.piringRaksasa,S.bakso,S.bakso2,S.uang,S.dompet,S.kucing,S.tas,S.sandal,S.signWarung,S.signCerita,S.signMenu,S.signGratis,S.signMaaf]
    if(render?.vivid||renderPreset().vivid) S.vividFx=vividize(scene,{world:w,cast:S.all.map(c=>c.root),night:false})
    return S
  },
  update(env){
    const {state:S,globalT:t,index:k,p:bp=0}=env
    const d=direct(env,S.all); const {show,cam,hop,gest}=d
    if(S.vividFx) updateVivid(S.vividFx,t,S.all.map(c=>c.root))
    for(const p of S.props){p.visible=false;p.position.set(0,-60,0);p.rotation.set(0,0,0)}
    const F=(n,f)=>f[Math.min(n,f.length-1)]
    const put=(p,x,y,z,ry=0,s=1)=>{p.visible=true;p.position.set(x,y,z);p.rotation.y=D(ry);p.scale.setScalar(s)}
    const up=(c,ry)=>c.pose({armL:[55,6],armR:[55,6],head:[-12,ry,0]})
    const cheer=(c,ry)=>c.pose({armL:[55,-32],armR:[55,-32],head:[-12,ry,0]})
    const laughPose=(c,ry)=>c.pose({armL:[55,-18],armR:[55,-42],head:[-20,ry,8]})
    const sad=(c,ry)=>c.pose({armL:[55,18],armR:[55,18],head:[16,ry,0]})
    const point=(c,ry)=>c.pose({armL:[55,-6],armR:[55,-6],head:[-6,ry,0]})
    put(S.warung,0,0,0)
    // uap + api hidup
    S.warung.userData.steam.forEach((s,i)=>{const ph=((t*0.35+i/6)%1); s.position.set(10.6+Math.sin(t*2+i)*0.35,5.5+ph*3.4,-1.8); const sc=0.7+ph*1.3; s.scale.setScalar(sc); s.material.opacity=0.5*(1-ph)})
    S.warung.userData.flames.forEach((f,i)=>{f.scale.y=1+Math.sin(t*13+i*1.7)*0.35})
    S.kucing.userData.tail.rotation.z=0.7+Math.sin(t*6)*0.25
    S.warung.userData.dust.forEach((d,i)=>{d.position.y+=Math.sin(t*0.7+i*1.9)*0.0035; d.position.x+=Math.cos(t*0.5+i)*0.0028})
    const acts=[['Pagi','menolak'],['cuma','lucu'],['Makin','besar'],['Papan','lelucon'],['Ayam','Rendang'],['Pak','sandal'],['Semua','raksasa'],['Sinta','kucingnya'],['Bu','dobel'],['Giliran','kosong'],['Gue','tertawa'],['Gue','menguap'],['Piring','kerupuk'],['Perut','menoleh'],['Terpaksa','bakso'],['Empat','warung'],['Setiap','muncul'],['Bu','membesar'],['Lalu','keras'],['Semua','bergetar'],['Porsi','kepala'],['Gratis','terbaik'],['Besok','panik']]
    const n=d.cut(acts[k][0],acts[k][1])
    d.actionAt(acts[k][0],'a1x',()=>{}); d.actionAt(acts[k][1],'a2x',()=>{})
    const laughFaces=[['smile','grin','smile'],['grin','smile','grin'],['smile','grin','smile']]
    const crowd=(faces,poseFn)=>{const cs=[S.rt,S.sinta,S.ibu]; const xs=[-8.6,8.6,-3.4];
      cs.forEach((c,i)=>{show(c,xs[i],0,i===2?1.2:0.6,(1-i)*10,F(n,faces[i])); (poseFn||up)(c,(1-i)*10); hop(c,0.07,13+i*2)})}
    const wide=(side=1)=>cam([side*(4.4-bp*1.1),7.4-bp*0.5,22.5-bp*1.8],[side*bp*0.5,5.4,-1.2],62) // slow dolly-in + pan
    const mid=(side=1)=>cam([side*(6.8-bp*1.3),6.2-bp*0.4,18-bp*1.5],[0.2,5.0,-0.4],58) // tracking push-in

    if(k===0){put(S.signWarung,0,15.6,-7.4); put(S.uang,-0.6,4.6,3.2,15,1.15)
      show(S.mamad,-3.8,0,3.8,14,F(n,['smile','oh','shock'])); point(S.mamad,18); hop(S.mamad,0.06,12)
      show(S.tini,3.4,0,-0.6,-14,F(n,['smile','determined','grin'])); point(S.tini,-24); hop(S.tini,0.05,11)
      if(n>=1) d.closeUp(S.tini,{side:-14,tight:1.05}); else mid(-1)
    }else if(k===1){put(S.signCerita,0,15.4,-7.4)
      show(S.tini,-3.4,0,2.6,12,F(n,['grin','smile','grin'])); gest(S.tini); hop(S.tini,0.07,13)
      show(S.mamad,3.6,0,3.4,-12,F(n,['oh','shock','worried'])); up(S.mamad,-16)
      crowd([['oh','smile','grin'],['oh','smile','grin'],['smile','oh','grin']],up); wide(-1)
    }else if(k===2){put(S.piringKecil,-6.4,3.5,4.2,0,0.9); if(n>=1)put(S.piringBesar,5.6,3.5,4.0,0,1.0)
      show(S.tini,0,0,-0.8,0,F(n,['grin','smile','grin'])); cheer(S.tini,0); hop(S.tini,0.08,14)
      show(S.mamad,-3.6,0,3.6,12,F(n,['oh','smile','grin'])); up(S.mamad,12)
      show(S.sinta,8.4,0,1.0,-12,F(n,['smile','grin','grin'])); cheer(S.sinta,-12); hop(S.sinta,0.08,15)
      wide(1)
    }else if(k===3){put(S.signMenu,0,15.2,-7.4); put(S.piring,-5.8,3.5,4.4)
      show(S.mamad,-3.4,0,3.8,12,F(n,['oh','determined','smile'])); point(S.mamad,20)
      show(S.tini,3.6,0,-0.4,-12,F(n,['grin','smile','grin'])); gest(S.tini)
      show(S.rt,8.4,0,0.8,-14,F(n,['smile','oh','grin'])); up(S.rt,-14); wide(-1)
    }else if(k===4){put(S.piring,-6.2,3.5,4.4); put(S.piringBesar,6.0,3.5,4.2,0,0.95)
      show(S.tini,0,0,-0.8,0,F(n,['grin','smile','grin'])); point(S.tini,-18); hop(S.tini,0.07,13)
      show(S.mamad,-3.8,0,3.8,12,F(n,['oh','shock','worried'])); up(S.mamad,14)
      show(S.sinta,3.8,0,3.6,-10,F(n,['smile','grin','grin'])); cheer(S.sinta,-10); hop(S.sinta,0.08,15); wide(1)
    }else if(k===5){put(S.sandal,-0.4,4.8,2.8,20,1.2)
      show(S.rt,-3.8,0,3.4,14,F(n,['grin','smile','grin'])); gest(S.rt); hop(S.rt,0.08,13)
      show(S.tini,3.8,0,-0.2,-14,F(n,['smile','grin','grin'])); laughPose(S.tini,-14); hop(S.tini,0.09,15)
      show(S.sinta,8.2,0,1.2,-16,F(n,['smile','grin','grin'])); laughPose(S.sinta,-16); hop(S.sinta,0.09,16); mid(-1)
    }else if(k===6){put(S.piringRaksasa,0,3.5,4.6,0,0.92)
      show(S.rt,-8.4,0,1.0,12,F(n,['grin','grin','grin'])); cheer(S.rt,12); hop(S.rt,0.1,14)
      show(S.tini,4.2,0,-0.4,-12,F(n,['grin','grin','grin'])); laughPose(S.tini,-12); hop(S.tini,0.1,15)
      show(S.sinta,8.6,0,1.2,-14,F(n,['grin','grin','grin'])); laughPose(S.sinta,-14); hop(S.sinta,0.1,16)
      show(S.mamad,-3.6,0,3.8,10,F(n,['oh','smile','grin'])); up(S.mamad,10); wide(1)
    }else if(k===7){put(S.tas,0.2,3.2,4.4,-12,0.8); if(n>=1)put(S.kucing,0.2,5.6,4.4,-25,0.75)
      show(S.sinta,-3.8,0,3.6,14,F(n,['grin','smile','grin'])); gest(S.sinta); hop(S.sinta,0.08,14)
      show(S.tini,4.0,0,-0.2,-14,F(n,['smile','grin','grin'])); laughPose(S.tini,-14); hop(S.tini,0.09,15)
      show(S.mamad,8.4,0,1.2,-14,F(n,['oh','smile','grin'])); up(S.mamad,-14); mid(1)
    }else if(k===8){put(S.piring,-6.0,3.5,4.4); put(S.piringBesar,6.0,3.5,4.4,0,0.85)
      show(S.tini,-3.6,0,2.8,12,F(n,['grin','grin','grin'])); laughPose(S.tini,12); hop(S.tini,0.11,16)
      show(S.sinta,3.8,0,3.6,-12,F(n,['grin','grin','grin'])); cheer(S.sinta,-12); hop(S.sinta,0.1,15)
      if(n>=1) d.closeUp(S.tini,{side:12,tight:1.05}); else mid(-1)
    }else if(k===9){put(S.dompet,0.4,4.8,3.4,15,1.2); put(S.uang,-1.8,4.2,3.6,-10,1.0)
      show(S.mamad,-3.8,0,3.8,14,F(n,['determined','oh','worried'])); point(S.mamad,18)
      show(S.tini,3.8,0,-0.2,-14,F(n,['smile','determined','smile'])); gest(S.tini)
      crowd([['smile','oh','neutral'],['smile','oh','neutral'],['smile','oh','neutral']],up); wide(-1)
    }else if(k===10){
      show(S.mamad,-3.8,0,3.8,14,F(n,['grin','smile','worried'])); gest(S.mamad); hop(S.mamad,0.07,13)
      show(S.tini,3.8,0,-0.2,-14,F(n,['neutral','neutral','neutral'])); sad(S.tini,-10)
      show(S.rt,8.4,0,1.0,-14,F(n,['neutral','neutral','neutral'])); sad(S.rt,-10)
      show(S.sinta,-8.4,0,1.0,14,F(n,['neutral','neutral','neutral'])); sad(S.sinta,10); wide(1)
    }else if(k===11){
      show(S.mamad,-3.8,0,3.8,14,F(n,['smile','determined','worried'])); gest(S.mamad)
      show(S.tini,3.6,0,-0.2,-14,F(n,['neutral','oh','neutral'])); sad(S.tini,-8)
      if(n>=1) d.closeUp(S.tini,{side:-14,tight:1.05}); else mid(-1)
    }else if(k===12){put(S.piringKecil,0,3.5,4.6,0,0.85)
      show(S.mamad,-3.6,0,3.8,12,F(n,['oh','worried','scared'])); sad(S.mamad,10)
      show(S.tini,3.8,0,-0.2,-12,F(n,['neutral','smile','neutral'])); gest(S.tini)
      show(S.sinta,8.4,0,1.2,-14,F(n,['smile','oh','neutral'])); up(S.sinta,-12); mid(1)
    }else if(k===13){put(S.piringKecil,0,3.5,4.6,0,0.8)
      show(S.mamad,-3.6,0,3.8,10,F(n,['worried','shock','scared'])); sad(S.mamad,6); hop(S.mamad,0.12,18)
      crowd([['oh','shock','oh'],['oh','shock','oh'],['oh','shock','oh']],up); wide(-1)
    }else if(k===14){if(n>=1)put(S.bakso,0.2,3.5,4.6,0,0.9)
      show(S.mamad,-3.8,0,3.8,14,F(n,['determined','oh','worried'])); gest(S.mamad); hop(S.mamad,0.07,13)
      show(S.tini,3.8,0,-0.2,-14,F(n,['oh','determined','oh'])); point(S.tini,-20)
      show(S.rt,8.4,0,1.0,-14,F(n,['oh','smile','oh'])); up(S.rt,-14); mid(-1)
    }else if(k===15){put(S.bakso,-6.0,3.5,4.4,0,0.95); put(S.bakso2,6.2,3.5,4.4,0,1.0)
      show(S.mamad,-3.6,0,3.8,12,F(n,['determined','oh','grin'])); cheer(S.mamad,12); hop(S.mamad,0.09,15)
      crowd([['oh','shock','grin'],['oh','shock','grin'],['oh','shock','grin']],up); wide(1)
    }else if(k===16){put(S.bakso,0.2,3.5,4.6,0,1.0)
      show(S.mamad,-3.8,0,3.8,14,F(n,['grin','smile','grin'])); gest(S.mamad); hop(S.mamad,0.08,14)
      show(S.tini,4.0,0,-0.2,-14,F(n,['oh','shock','grin'])); point(S.tini,-22)
      show(S.sinta,8.4,0,1.2,-14,F(n,['oh','grin','grin'])); laughPose(S.sinta,-14); hop(S.sinta,0.09,15); mid(1)
    }else if(k===17){
      show(S.tini,-3.4,0,2.8,12,F(n,['determined','oh','shock'])); point(S.tini,20)
      show(S.mamad,3.8,0,3.8,-12,F(n,['worried','oh','scared'])); sad(S.mamad,-8)
      if(n>=1) d.closeUp(S.tini,{side:12,tight:1.08}); else mid(-1)
    }else if(k===18){
      show(S.tini,-3.6,0,2.8,12,F(n,['grin','grin','grin'])); laughPose(S.tini,12); hop(S.tini,0.13,17)
      show(S.mamad,3.8,0,3.8,-12,F(n,['oh','smile','grin'])); up(S.mamad,-12); hop(S.mamad,0.08,14)
      crowd(laughFaces,laughPose); wide(-1)
    }else if(k===19){put(S.piring,0,3.5+Math.abs(Math.sin(t*9))*0.35,4.6)
      show(S.mamad,-3.8,0,3.8,12,F(n,['grin','grin','grin'])); cheer(S.mamad,12); hop(S.mamad,0.12,16)
      show(S.tini,4.0,0,-0.2,-12,F(n,['grin','grin','grin'])); laughPose(S.tini,-12); hop(S.tini,0.13,17)
      crowd(laughFaces,laughPose); wide(1)
    }else if(k===20){put(S.piringRaksasa,2.8,3.5,4.8,0,0.9)
      show(S.mamad,-4.6,0,3.8,14,F(n,['oh','shock','grin'])); cheer(S.mamad,14); hop(S.mamad,0.11,16)
      show(S.tini,5.2,0,-0.2,-14,F(n,['grin','grin','grin'])); point(S.tini,-24); hop(S.tini,0.09,15)
      if(n>=1) d.closeUp(S.mamad,{side:14,tight:1.0}); else mid(-1)
    }else if(k===21){put(S.signGratis,0,15.4,-7.4); put(S.piringRaksasa,0.2,3.5,4.8,0,0.95)
      show(S.tini,-4.4,0,2.6,12,F(n,['grin','grin','grin'])); gest(S.tini); hop(S.tini,0.09,15)
      show(S.mamad,4.6,0,3.8,-12,F(n,['grin','grin','grin'])); cheer(S.mamad,-12); hop(S.mamad,0.11,16)
      crowd(laughFaces,laughPose); wide(-1)
    }else if(k===22){put(S.signMaaf,0,15.4,-7.4); put(S.piringKecil,0.2,3.5,4.6,0,0.9)
      show(S.mamad,-3.8,0,3.8,12,F(n,['smile','oh','scared'])); sad(S.mamad,8); hop(S.mamad,0.1,17)
      show(S.tini,3.8,0,-0.2,-12,F(n,['grin','smile','grin'])); gest(S.tini)
      crowd([['smile','grin','grin'],['smile','grin','grin'],['smile','grin','grin']],laughPose)
      if(n>=1) d.closeUp(S.mamad,{side:12,tight:1.05}); else wide(1)
    }
    S.mood('day',[0,0,-2]); S.tone='warm'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'warm',amount:0.5}); captions(env)},
}
