// TES "Pohon Pepaya Gue Tumbuh Ngikutin Tinggi Pemiliknya" — sawah cerah berlapis,
// struktur/visual grammar dari breakdown rea-video @zaynp_edia, cerita+karakter original Mamad.
import { setThree, T, D, Classic, world, life, loadMouth, renderShot, loadFonts, mat, box, sign, direct, captions, grade, texturize, vividize, updateVivid, renderPreset } from '../lib/blocky/index.js'

function daun(g,x,y,z,s=1,ry=0){
  const leaf=new T.Mesh(new T.SphereGeometry(1.9,12,8),mat('#2e8a3e'))
  leaf.scale.set(1.5*s,0.22*s,0.55*s); leaf.position.set(x,y,z); leaf.rotation.y=ry; leaf.rotation.z=-0.35
  g.add(leaf); return leaf
}
function buah(g,x,y,z,matang=true,s=1){
  const f=new T.Mesh(new T.SphereGeometry(0.62,14,12),mat(matang?'#f28c28':'#7ab648'))
  f.scale.set(0.85*s,1.35*s,0.85*s); f.position.set(x,y,z); g.add(f)
  const stem=new T.Mesh(new T.CylinderGeometry(0.09,0.09,0.7,8),mat('#5a4632')); stem.position.set(x,y+0.95*s,z); g.add(stem)
  return f
}
function mahkota(g,x,y,z,s=1){
  const leaves=[]
  for(let i=0;i<9;i++){const a=i/9*Math.PI*2
    leaves.push(daun(g,x+Math.cos(a)*2.1*s,y+((i%3)*0.35)*s,z+Math.sin(a)*1.4*s,s,a))}
  const c=new T.Mesh(new T.SphereGeometry(1.5,14,10),mat('#3e9e4f')); c.scale.set(1.3*s,0.7*s,1.1*s); c.position.set(x,y+0.5*s,z); g.add(c)
  return leaves
}
// pohon pepaya tegak: batang beruas + mahkota + buah di bawah mahkota
function papayaTegak(h=12,matang=true){
  const g=new T.Group()
  const trunk=new T.Mesh(new T.CylinderGeometry(0.42,0.62,h,12),mat('#8a9a5b')); trunk.position.y=h/2; g.add(trunk)
  for(let i=1;i<Math.floor(h/1.6);i++){const r=new T.Mesh(new T.TorusGeometry(0.5,0.09,8,16),mat('#6d7d45')); r.rotation.x=Math.PI/2; r.position.y=i*1.6; g.add(r)}
  const leaves=mahkota(g,0,h+0.6,0,Math.min(1.25,h/10))
  const fruits=[]
  for(let i=0;i<6;i++){const a=i/6*Math.PI*2; fruits.push(buah(g,Math.cos(a)*1.05,h-1.5-((i%2)*0.9),Math.sin(a)*0.8,matang&&i%2===0,1))}
  g.userData={carried:true,leaves,fruits}; texturize(g); return g
}
// pohon bengkok: tunggul tegak + batang menyamping disangga kayu + buah setinggi pinggang
function papayaBengkok(){
  const g=new T.Group()
  const stub=new T.Mesh(new T.CylinderGeometry(0.45,0.65,3.4,12),mat('#8a9a5b')); stub.position.y=1.7; g.add(stub)
  const bend=new T.Mesh(new T.SphereGeometry(0.72,14,10),mat('#7d8f52')); bend.position.set(0.3,3.4,0); g.add(bend)
  const horiz=new T.Mesh(new T.CylinderGeometry(0.4,0.48,9.5,12),mat('#8a9a5b'))
  horiz.rotation.z=Math.PI/2-0.06; horiz.position.set(5.0,3.75,0); g.add(horiz)
  for(let i=1;i<6;i++){const r=new T.Mesh(new T.TorusGeometry(0.46,0.08,8,16),mat('#6d7d45')); r.rotation.y=Math.PI/2; r.position.set(i*1.6,3.55+i*0.1,0); g.add(r)}
  for(const sx of[3.4,7.6]){ // sangga kayu miring + palang
    const stake=new T.Mesh(new T.CylinderGeometry(0.22,0.28,5.2,10),mat('#7a5230'))
    stake.rotation.z=0.42; stake.position.set(sx,1.9,0.9); g.add(stake)
    const stake2=new T.Mesh(new T.CylinderGeometry(0.22,0.28,5.2,10),mat('#8a5f36'))
    stake2.rotation.z=-0.42; stake2.position.set(sx,1.9,-0.9); g.add(stake2)
    box(g,0.5,0.4,2.4,'#5a4632',sx,3.55,0)}
  const leaves=mahkota(g,10.0,4.6,0,1.05)
  const fruits=[]
  for(let i=0;i<7;i++) fruits.push(buah(g,2.2+i*1.25,2.55-((i%2)*0.35),(i%2?0.75:-0.75),true,1.05))
  g.userData={carried:true,leaves,fruits}; texturize(g); return g
}
function bibit(){
  const g=new T.Group()
  const mound=new T.Mesh(new T.SphereGeometry(1.15,14,10),mat('#5a4030')); mound.scale.y=0.4; mound.position.y=0.15; g.add(mound)
  const stem=new T.Mesh(new T.CylinderGeometry(0.14,0.2,2.2,10),mat('#7ab648')); stem.position.y=1.3; g.add(stem)
  const leaves=[daun(g,0.8,2.6,0,0.55,0.4),daun(g,-0.8,2.9,0,0.5,2.6),daun(g,0,3.2,0.4,0.45,1.4)]
  g.userData={carried:true,leaves}; texturize(g); return g
}
function tangga(){
  const g=new T.Group()
  for(const dz of[-1.05,1.05]) box(g,0.42,13,0.42,'#a8763e',0,6.5,dz)
  for(let i=0;i<9;i++) box(g,0.36,0.36,2.5,'#c98d4f',0,1.1+i*1.35,0)
  g.userData={carried:true}; texturize(g); return g
}
function ember(){
  const g=new T.Group()
  const body=new T.Mesh(new T.CylinderGeometry(1.35,1.0,2.0,18),mat('#3d8bfd')); body.position.y=1.0; g.add(body)
  const rim=new T.Mesh(new T.TorusGeometry(1.35,0.14,8,24),mat('#2b6cb8')); rim.rotation.x=Math.PI/2; rim.position.y=2.0; g.add(rim)
  const handle=new T.Mesh(new T.TorusGeometry(1.25,0.1,8,24,Math.PI),mat('#cfd6dd')); handle.position.y=2.0; g.add(handle)
  box(g,1.9,0.5,0.3,'#ffffff',0,1.15,1.22)
  g.userData={carried:true}; texturize(g); return g
}
function rumahKampung(x,z,col,roofCol,s=1){
  const g=new T.Group(); g.position.set(x,0,z); g.scale.setScalar(s)
  box(g,10,6.5,7,col,0,3.25,0)
  const roof=new T.Mesh(new T.ConeGeometry(7.6,4.2,4),mat(roofCol)); roof.rotation.y=Math.PI/4; roof.scale.z=0.72; roof.position.y=8.6; g.add(roof)
  box(g,2.2,4.2,0.4,'#5a4632',-2.2,2.1,3.6)
  for(const wx of[1.8,4.0]){box(g,1.9,2.2,0.35,'#bfe0f4',wx,3.9,3.6); box(g,2.2,0.35,0.45,'#7a5230',wx,5.15,3.65)}
  box(g,10.6,0.5,2.6,'#c96a2e',0,5.6,4.4) // awning teras
  for(const px of[-4.8,4.8]) box(g,0.4,5.4,0.4,'#7a5230',px,2.7,5.4)
  g.userData={carried:true}; texturize(g); return g
}
function sawahSet(){
  const g=new T.Group()
  // langit + matahari + awan bergerak
  const sky=box(g,150,70,1,'#7ec8f7',0,26,-46); sky.userData.tex='none'
  const sun=new T.Mesh(new T.SphereGeometry(4.2,20,14),new T.MeshBasicMaterial({color:'#ffd94a'})); sun.position.set(-24,30,-44); g.add(sun)
  const sunGlow=new T.Mesh(new T.SphereGeometry(7,20,14),new T.MeshBasicMaterial({color:'#ffe9a8',transparent:true,opacity:0.35})); sunGlow.position.copy(sun.position); g.add(sunGlow)
  const clouds=[]
  for(let i=0;i<7;i++){const cl=new T.Group()
    for(const [dx,dy,r] of [[0,0,3.2],[3.4,0.5,2.3],[-3.4,0.3,2.1],[1.2,1.1,2.0]]){
      const s=new T.Mesh(new T.SphereGeometry(r,14,10),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.95}))
      s.position.set(dx,dy,0); s.scale.y=0.5; cl.add(s)}
    cl.position.set(-34+i*11,25+((i*37)%70)/10,-42); g.add(cl); clouds.push(cl)}
  // bukit jauh + rumah kampung berlapis
  for(const [hx,hz,hs,col] of [[-30,-38,17,'#4e9e5f'],[2,-40,21,'#3e8a4f'],[32,-38,16,'#57ab68']]){
    const hill=new T.Mesh(new T.SphereGeometry(hs,18,12),mat(col)); hill.scale.y=0.42; hill.position.set(hx,0,hz); g.add(hill)}
  g.add(rumahKampung(-19,-20,'#f2d8a8','#b03a2e',1.05))
  g.add(rumahKampung(17,-21,'#f7e8c8','#8a4a32',0.95))
  g.add(rumahKampung(29,-17,'#d8ecf7','#31556e',0.8))
  g.add(rumahKampung(-30,-16,'#f7d8d8','#7a3a4a',0.78))
  // palem latar
  const palms=[]
  for(const [px,pz,ph] of [[-13,-15,15],[12,-16,17],[24,-13,13],[-25,-12,12]]){
    const palm=new T.Group(); palm.position.set(px,0,pz)
    const trunk=new T.Mesh(new T.CylinderGeometry(0.4,0.6,ph,10),mat('#8a6b42')); trunk.position.y=ph/2; trunk.rotation.z=px>0?-0.07:0.07; palm.add(trunk)
    const lv=mahkota(palm,px>0?-1.1:1.1,ph+0.6,0,1.35); palms.push(...lv)
    for(let i=0;i<4;i++){const nut=new T.Mesh(new T.SphereGeometry(0.55,12,10),mat('#6d8a3e')); nut.position.set((px>0?-1.1:1.1)+Math.cos(i*1.7)*0.9,ph-0.7,Math.sin(i*1.7)*0.7); palm.add(nut)}
    g.add(palm)}
  // tanah dasar + pematang tanah tengah (panggung) + jalan tanah
  box(g,110,0.4,70,'#69b84f',0,-0.35,-6)
  box(g,64,0.55,10,'#9a7a4a',0,-0.27,1.8)
  for(let i=-14;i<=14;i++) box(g,0.3,0.6,10,'#8a6b42',i*2.3,-0.3,1.8)
  box(g,64,0.7,1.4,'#7a5230',0,0.12,9.2); box(g,64,0.7,1.4,'#7a5230',0,0.12,-4.2)
  // petak sawah foreground + midground: air + barisan rumpun padi
  const rice=[]
  const petak=(cx,cz,w,d)=>{
    box(g,w,0.35,d,'#a8d8e8',cx,0.02,cz)
    box(g,w+0.8,0.55,0.8,'#7a9a4a',cx,0.1,cz-d/2); box(g,w+0.8,0.55,0.8,'#7a9a4a',cx,0.1,cz+d/2)
    for(let ix=0;ix<Math.floor(w/2.4);ix++)for(let iz=0;iz<Math.floor(d/2.2);iz++){
      const tuft=new T.Mesh(new T.ConeGeometry(0.62,1.9,7),mat((ix+iz)%2?'#4ecb5f':'#3eb84f'))
      tuft.position.set(cx-w/2+1.4+ix*2.4,0.95,cz-d/2+1.3+iz*2.2); g.add(tuft); rice.push(tuft)}}
  petak(-17,15,30,10); petak(17,15,30,10)
  petak(-21,-9.5,34,8); petak(21,-9.5,34,8)
  // tiang listrik kanan + kabel melintang
  const pole=new T.Group(); pole.position.set(15.5,0,-6); g.add(pole)
  const pp=new T.Mesh(new T.CylinderGeometry(0.42,0.55,27,12),mat('#6d5a42')); pp.position.y=13.5; pole.add(pp)
  box(pole,7.5,0.55,0.55,'#5a4632',0,24.6,0); box(pole,5.6,0.5,0.5,'#5a4632',0,22.4,0)
  for(const dx of[-3.4,-1.2,1.2,3.4]){const ins=new T.Mesh(new T.SphereGeometry(0.34,10,8),mat('#cfd6dd')); ins.position.set(dx,25.2,0); pole.add(ins)}
  const cables=[]
  for(const [cy,cz] of [[25.2,0],[22.9,0.4]]){
    const cable=new T.Mesh(new T.CylinderGeometry(0.09,0.09,72,6),mat('#22242c'))
    cable.rotation.z=Math.PI/2; cable.position.set(0,cy,-6+cz); g.add(cable); cables.push(cable)}
  // pagar bambu + semak + bunga foreground
  for(let i=0;i<16;i++){box(g,0.32,2.6,0.32,'#c9a86a',-24+i*1.7,1.3,-5.6)}
  box(g,27,0.3,0.3,'#a8763e',-11.5,2.15,-5.6)
  const flowers=[]
  for(let i=0;i<26;i++){const fx=-26+((i*53)%52),fz=8.6+((i*29)%30)/10
    const fl=new T.Mesh(new T.SphereGeometry(0.22,10,8),mat(['#ef5da8','#f2c14e','#ffffff','#e8392c'][i%4]))
    fl.position.set(fx,0.55,fz); g.add(fl); flowers.push(fl)
    box(g,0.14,0.8,0.14,'#2e8a3e',fx,0.4,fz)}
  // burung latar bergerak
  const birds=[]
  for(let i=0;i<5;i++){const b=new T.Group()
    for(const s of[-1,1]){const wing=box(b,1.5,0.14,0.5,'#31556e',s*0.8,0,0); wing.rotation.z=s*0.45}
    b.position.set(-30+i*9,21+i*1.6,-34); g.add(b); birds.push(b)}
  g.userData={carried:true,clouds,rice,flowers,birds,palms,sunGlow}
  texturize(g); return g
}
function kucing(){
  const g=new T.Group(); const col='#e8933c'
  box(g,1.9,1.2,1.1,col,0,1.0,0); box(g,1.15,1.05,1.05,col,1.35,1.55,0)
  for(const dz of[-0.35,0.35]){const e=box(g,0.34,0.55,0.18,col,1.25,2.3,dz); e.rotation.z=-0.2}
  for(const dx of[-0.7,0.7])for(const dz of[-0.35,0.35]) box(g,0.34,1.0,0.34,col,dx,0.5,dz)
  const tail=box(g,1.5,0.3,0.3,col,-1.55,1.7,0); tail.rotation.z=0.7
  box(g,0.16,0.22,0.1,'#14161c',1.95,1.65,-0.28); box(g,0.16,0.22,0.1,'#14161c',1.95,1.65,0.28)
  g.userData={carried:true,tail}; texturize(g); return g
}

export default {
  async create({THREE,scene,render}){
    setThree(THREE); await loadFonts()
    const w=world({kind:'farm',theme:'day',seed:7311,clearStage:{x:0,z:0,rx:40,rz:30}})
    scene.add(w.root); w.root.visible=false; scene.fog=w.fog
    const S={mood:w.mood,mouth:await loadMouth(),world:w}
    const L=life(w,{people:0,cars:0,seed:73,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
    const C=(o)=>{const c=Classic(o); scene.add(c.root); return c}
    S.mamad=C({name:'mamad',skin:'#c98d5f',top:{kind:'hoodie',color:'#f06423'},pants:{kind:'jeans',color:'#2b3a55',shoes:'#f2f2f2',sole:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:0.95,seed:11})
    S.pakrt=C({name:'pak-rt',skin:'#b98b68',top:{kind:'batik',color:'#2e7d4f'},pants:{kind:'sarung',color:'#31556e'},hair:{style:'none'},body:'elder',scale:0.98,seed:47})
    S.pakrt.wear('peci')
    S.tini=C({name:'bu-tini',skin:'#d3ab88',top:{kind:'pedagang',color:'#ef5da8'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'bob',color:'#2a1c14'},scale:0.92,seed:61})
    S.sinta=C({name:'sinta',skin:'#d3ab88',top:{kind:'tee',color:'#3d8bfd'},pants:{kind:'skirt',color:'#f2c14e',shoes:'#ffffff',sole:'#e8392c'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.95,seed:23})
    S.all=[S.mamad,S.pakrt,S.tini,S.sinta,...L.people]
    S.sawah=sawahSet(); scene.add(S.sawah)
    S.bibit=bibit(); scene.add(S.bibit)
    S.pohonMuda=papayaTegak(7.5,false); scene.add(S.pohonMuda)
    S.pohonTinggi=papayaTegak(24,true); scene.add(S.pohonTinggi)
    S.pohonBengkok=papayaBengkok(); scene.add(S.pohonBengkok)
    S.tangga=tangga(); scene.add(S.tangga)
    S.ember=ember(); scene.add(S.ember)
    S.buahJatuh=buah(new T.Group(),0,0,0,true,1.25); scene.add(S.buahJatuh)
    S.galah=new T.Group()
    const gp=new T.Mesh(new T.CylinderGeometry(0.16,0.16,13,10),mat('#a8763e')); gp.position.y=6.5; S.galah.add(gp)
    const hook=new T.Mesh(new T.TorusGeometry(0.55,0.12,8,18,Math.PI*1.3),mat('#8d97a2')); hook.position.y=13.1; S.galah.add(hook)
    S.galah.userData={carried:true}; scene.add(S.galah)
    S.kucing=kucing(); scene.add(S.kucing)
    const key=new THREE.DirectionalLight(0xfff2d8,0.95); key.position.set(-16,26,16); scene.add(key)
    const fill=new THREE.DirectionalLight(0xcfe4ff,0.45); fill.position.set(16,12,16); scene.add(fill)
    const rim=new THREE.DirectionalLight(0xffe9a8,0.5); rim.position.set(0,20,-18); scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xcfe4ff,0x4a7a3a,0.65))
    const mkSign=(txt,bg,fg,w2=11)=>{const s=sign(txt,w2,2.2,bg,fg,170); s.userData.carried=true; scene.add(s); return s}
    S.signTiang=mkSign('SETINGGI TIANG!','#e8392c','#ffffff')
    S.signSujud=mkSign('POHONNYA SUJUD?!','#8a4ae8','#ffffff')
    S.signPinggang=mkSign('SETINGGI PINGGANG','#2e7d4f','#ffffff')
    S.signKrek=mkSign('KREK!','#e8392c','#ffffff',7)
    S.signIkut=mkSign('NGIKUTIN PULANG','#f06423','#ffffff')
    S.props=[S.sawah,S.bibit,S.pohonMuda,S.pohonTinggi,S.pohonBengkok,S.tangga,S.ember,S.buahJatuh,S.galah,S.kucing,S.signTiang,S.signSujud,S.signPinggang,S.signKrek,S.signIkut]
    if(render?.vivid||renderPreset().vivid) S.vividFx=vividize(scene,{world:w,cast:S.all.map(c=>c.root),night:false})
    return S
  },
  update(env){
    const {state:S,globalT:t,index:k,p:bp=0,raw=0,dur=4}=env
    const d=direct(env,S.all); const {show,cam}=d
    if(S.vividFx) updateVivid(S.vividFx,t,S.all.map(c=>c.root))
    for(const [pi,p] of S.props.entries()){p.visible=false;p.position.set(300+pi*90,-80,300);p.rotation.set(0,0,0);p.scale.setScalar(1)}
    const F=(n,f)=>f[Math.min(n,f.length-1)]
    const put=(p,x,y,z,ry=0,s=1)=>{p.visible=true;p.position.set(x,y,z);p.rotation.y=D(ry);p.scale.setScalar(s)}
    const sway=(ph,amp=1)=>Math.sin(t*2.1+ph)*amp
    const breathe=(c,ph=0)=>{c.root.position.y+=0.035+Math.sin(t*1.9+ph)*0.035}
    const gest=(c,ry0)=>{const ry=ry0*0.35;const a=sway(ry,6);c.pose({armL:[48+a,26],armR:[48-a,26],head:[-4+sway(1,3),ry,sway(2,3)],torso:[2,sway(3,3),0]});breathe(c,ry)}
    const point=(c,ry0)=>{const ry=ry0*0.4;const a=sway(ry,4);c.pose({armL:[14+a,8],armR:[96+sway(1,5),-4],head:[-7+sway(2,2),ry,0],torso:[3,sway(3,3),0]});breathe(c,ry)}
    const pointL=(c,ry0)=>{const ry=ry0*0.4;const a=sway(ry,4);c.pose({armL:[96+sway(1,5),-4],armR:[14+a,8],head:[-7+sway(2,2),ry,0],torso:[3,sway(3,3),0]});breathe(c,ry)}
    const up=(c,ry0)=>{const ry=ry0*0.35;const a=sway(ry,4);c.pose({armL:[118+a,22],armR:[118-a,22],head:[-14+sway(1,2),ry,sway(2,2)],torso:[-3,sway(3,2),0]});breathe(c,ry)}
    const sad=(c,ry0)=>{const ry=ry0*0.35;const a=sway(ry,3);c.pose({armL:[8+a,10],armR:[8-a,10],head:[17+sway(1,2),ry,sway(2,2)],torso:[7,0,0]});breathe(c,ry)}
    const shrug=(c,ry0)=>{const ry=ry0*0.35;const a=sway(ry,5);c.pose({armL:[62+a,42],armR:[62-a,42],head:[4,ry,sway(1,4)],torso:[2,0,sway(2,2)]});breathe(c,ry)}
    const laughFace=(c,ry0)=>{const ry=ry0*0.35; // ketawa = ekspresi saja, badan tenang (aturan Achmad)
      c.pose({armL:[22+sway(ry,3),14],armR:[22-sway(ry,3),14],head:[-6+sway(1,2),ry,sway(2,2)],torso:[1,sway(3,2),0]});breathe(c,ry)}
    const acts=[['pepaya','pemiliknya'],['nanam','ketawa'],['tiang','turun'],['naik','kabel'],['tangga','doa'],['jatuh','kabur'],['pendek','pemiliknya'],['bengkokkan','sangga'],['sujud','tanah'],['pinggang','tangan'],['duduk','drama'],['krek','patah'],['diajari','tinggi'],['ngikutin','jalan']]
    const n=d.cut(acts[k][0],acts[k][1])
    d.actionAt(acts[k][0],'a1x',()=>{}); d.actionAt(acts[k][1],'a2x',()=>{})
    // latar hidup deterministik
    const W=S.sawah.userData
    W.clouds.forEach((cl,i)=>{cl.position.x=-34+i*11+Math.sin(t*0.16+i*1.7)*2.2})
    W.rice.forEach((r,i)=>{r.rotation.z=Math.sin(t*1.8+i*0.7)*0.07})
    W.flowers.forEach((f,i)=>{f.position.y=0.55+Math.sin(t*2.4+i)*0.05})
    W.birds.forEach((b,i)=>{b.position.x=-32+((t*2.2+i*13)%64); b.position.y=21+i*1.6+Math.sin(t*2+i)*0.5})
    W.palms.forEach((l,i)=>{l.rotation.z=-0.35+Math.sin(t*1.6+i)*0.06})
    S.kucing.userData.tail.rotation.z=0.7+Math.sin(t*4.2)*0.22
    const swayLeaves=(tree,amp=0.05)=>{tree.userData.leaves?.forEach((l,i)=>{l.rotation.z=-0.35+Math.sin(t*2.0+i*1.3)*amp})}
    // set selalu tampil; pohon sesuai fase cerita
    put(S.sawah,0,0,0)
    const tallX=8.5,tallZ=-2.2,madX=-7.5,madZ=-1.6
    if(k<=1){put(S.bibit,k===0?-0.6:madX+2.6,0,k===0?2.4:madZ+2.4,0,k===0?1.35:1.1); swayLeaves(S.bibit)}
    if(k>=2&&k<=7){put(S.pohonMuda,madX,0.3,madZ,0,k===2?0.55+bp*0.3:0.85); swayLeaves(S.pohonMuda)}
    if(k<=11){put(S.pohonTinggi,tallX,0.3,tallZ,0,k<3?0.82:1); swayLeaves(S.pohonTinggi,k===11?0.22:0.05)}
    if(k===11){ // roboh saat "patah"
      const fall=n>=1?Math.min(1,bp*1.9):0
      put(S.pohonTinggi,tallX,0.3,tallZ,0,1); S.pohonTinggi.rotation.z=-fall*1.32; swayLeaves(S.pohonTinggi,0.25)}
    if(k>=12){put(S.pohonTinggi,tallX,0.3,tallZ,0,1); S.pohonTinggi.rotation.z=-1.32}
    if(k>=7&&k<=12){put(S.pohonBengkok,madX-1.5,0.3,madZ,0,k===7?0.4+bp*0.6:1); swayLeaves(S.pohonBengkok)}
    if(k===13){const tx=-13+bp*17; put(S.pohonBengkok,tx-8.5,0.3,madZ,0,1); S.pohonBengkok.position.y=0.3+Math.abs(Math.sin(t*6))*0.22; swayLeaves(S.pohonBengkok,0.09)}
    // figuran latar hidup: Bu Tini + Sinta jalan berlawanan fase di pematang belakang
    const bgWalk=(c,x0,dir,face,ph)=>{const x=x0+dir*bp*7; show(c,x,0,-4.9,dir>0?95:-95,face); c.walk(t*6.4+ph,30); breathe(c,ph)}
    const mid=(side=1)=>cam([side*(4.2-bp*0.9),6.2-bp*0.4,16.8-bp*1.5],[side*0.4,4.6,0],56)
    const wide=(side=1)=>cam([side*(3.0-bp*1.2),8.2-bp*0.6,23-bp*2],[0,6.0,-2],60)

    if(k===0){ // hook: bibit kecil vs pohon raksasa
      show(S.mamad,-2.7,0,4.6,14,F(n,['smile','oh','determined'])); gest(S.mamad,16)
      show(S.pakrt,2.7,0,4.4,-14,F(n,['smile','happy','smile'])); point(S.pakrt,24)
      bgWalk(S.tini,-13,1,F(n,['neutral','smile','neutral']),2)
      mid(-1)
    }else if(k===1){ // nanam, Pak RT ketawa (ekspresi saja)
      d.kneel(S.mamad,madX+2.6,1.05,madZ+2.6,32,F(n,['determined','oh','smile'])); breathe(S.mamad,1)
      S.mamad.pose({legL:[88,4],legR:[-8,4],armL:[72+sway(1,8),18],armR:[72-sway(1,8),18],head:[16,10,0],torso:[14,0,0]})
      show(S.pakrt,2.8,0,4.2,-24,F(n,['happy','laugh','laugh'])); laughFace(S.pakrt,-20)
      bgWalk(S.sinta,13,-1,F(n,['smile','oh','happy']),5)
      cam([-4.5+bp*2.5,6.2,18.5-bp*1.6],[-1.5,4.4,1],57)
    }else if(k===2){ d.allowEmpty() // setinggi tiang: tilt up
      put(S.signTiang,2,19.5,-5)
      show(S.pakrt,2.6,0,4.6,-14,F(n,['happy','smile','determined'])); point(S.pakrt,38)
      show(S.mamad,-4.4,0,4.8,16,F(n,['oh','shock','oh'])); up(S.mamad,20)
      cam([-3+bp*2,6.4+bp*7.5,22-bp*2],[3.5,7+bp*10,-3],60)
    }else if(k===3){ d.allowEmpty() // nyentuh kabel
      show(S.mamad,-4.6,0,4.8,18,F(n,['shock','oh','scared'])); up(S.mamad,24)
      show(S.pakrt,2.4,0,4.4,-16,F(n,['oh','worried','shock'])); up(S.pakrt,-10)
      if(n>=1)d.burst('sparkle',acts[k][1],[10.5,24.6,-4.5],{n:16,size:1.6,color:'#ffe94a'})
      cam([0,10+bp*6,25-bp*2],[4,12+bp*8,-4],62)
    }else if(k===4){ // tangga + galah + doa
      put(S.tangga,tallX-2.6,0.3,1.6,0,1); S.tangga.rotation.z=0.16
      put(S.galah,tallX-1.2,5.2,1.8,0,1); S.galah.rotation.z=-0.34+Math.sin(t*2.2)*0.03
      show(S.pakrt,tallX-3.4,5.6,1.7,-30,F(n,['determined','oh','worried'])); S.pakrt.airborne=true
      S.pakrt.pose({armL:[96,10],armR:[118,14],head:[-18,-20,0],torso:[-4,0,0]}); breathe(S.pakrt,2)
      show(S.mamad,-4.2,0,4.8,16,F(n,['oh','smile','oh'])); gest(S.mamad,14)
      bgWalk(S.tini,13,-1,F(n,['oh','smile','oh']),3)
      cam([-1+bp*2,7.8+bp*1.6,23.5-bp*1.6],[1.8,7.6+bp*2.2,-1],60)
    }else if(k===5){ // buah jatuh -> ember kabur
      const fallT=Math.min(1,bp*2.2), bucketX=2.9+(n>=1?Math.min(1,bp*1.8)*7.5:0)
      put(S.ember,bucketX,0.35,4.6,0,1); if(n>=1)S.ember.rotation.z=-Math.min(1,bp*1.8)*0.9
      const fy=21-(21-2.6)*fallT*fallT
      put(S.buahJatuh,fallT<1?4.4:bucketX,Math.max(2.4,fy),4.4,0,1)
      show(S.mamad,-4.4,0,4.8,20,F(n,['oh','shock','happy'])); point(S.mamad,30)
      show(S.pakrt,0.8,0,4.2,-20,F(n,['shock','oh','scared'])); up(S.pakrt,-14)
      put(S.kucing,-8.5+bp*4,0.35,6.4,0,0.9); S.kucing.position.y=0.35+Math.abs(Math.sin(t*7))*0.09
      cam([-3+bp*6,7.2,20.5-bp*1.4],[1+bp*4,5.6,1],58)
    }else if(k===6){ // pohon gue pendek = pemiliknya pendek (kontras)
      show(S.mamad,madX+3.4,0,3.4,14,F(n,['neutral','oh','smile'])); shrug(S.mamad,10)
      show(S.pakrt,4.2,0,4.4,-18,F(n,['smile','happy','smile'])); pointL(S.pakrt,-26)
      wide(-1)
    }else if(k===7){ // bengkokkan + sangga
      show(S.mamad,madX+1.8,0,3.6,42,F(n,['determined','oh','determined']))
      S.mamad.pose({armL:[88+sway(1,6),12],armR:[88-sway(1,6),12],head:[-6,34,0],torso:[16,0,0]}); breathe(S.mamad,1)
      show(S.pakrt,4.4,0,4.4,-20,F(n,['oh','shock','oh'])); pointL(S.pakrt,-28)
      bgWalk(S.sinta,-13,1,F(n,['oh','smile','oh']),4)
      cam([-6+bp*2,6.4,18-bp*1.8],[-4.5,4.2,0],56)
    }else if(k===8){ // sujud
      put(S.signSujud,-2,14.5,-5)
      show(S.pakrt,3.8,0,4.4,-22,F(n,['laugh','laugh','happy'])); laughFace(S.pakrt,-18)
      show(S.mamad,-3.2,0,4.8,16,F(n,['neutral','oh','smirk'])); shrug(S.mamad,12)
      mid(1)
    }else if(k===9){ // buah setinggi pinggang close-up
      put(S.signPinggang,-2,11.6,-5)
      show(S.mamad,0.6,0,4.6,22,F(n,['oh','smile','happy'])); point(S.mamad,18)
      show(S.pakrt,6.4,0,3.8,-24,F(n,['shock','oh','oh'])); pointL(S.pakrt,-30)
      if(n>=1)d.burst('sparkle',acts[k][1],[-3.4,3.4,1.5],{n:14,size:1.3,color:'#ffd94a'})
      cam([-1.5+bp*1.2,5.6,16.5-bp*2.2],[-1.8,4.0,0.5],54)
    }else if(k===10){ // panen sambil duduk
      d.sit(S.mamad,-1.8,2.1,4.4,18,F(n,['happy','smile','happy'])); breathe(S.mamad,1)
      S.mamad.pose({armL:[64+sway(1,7),20],armR:[84-sway(1,7),16],head:[-4,14,sway(2,2)],torso:[4,0,0]})
      put(S.ember,1.8,0.35,5.2,0,1)
      show(S.pakrt,6.2,0,4.0,-22,F(n,['oh','worried','oh'])); sad(S.pakrt,-14)
      bgWalk(S.tini,13,-1,F(n,['smile','happy','smile']),6)
      mid(-1)
    }else if(k===11){ // krek patah
      put(S.signKrek,4,16,-5)
      show(S.mamad,-4.4,0,4.8,20,F(n,['oh','shock','oh'])); up(S.mamad,18)
      show(S.pakrt,1.2,0,4.4,-18,F(n,['scared','shock','sad'])); up(S.pakrt,-12)
      if(n>=1)d.shake(acts[k][1],0.55)
      wide(1)
    }else if(k===12){ // minta diajari
      show(S.pakrt,1.6,0,4.6,-16,F(n,['sad','oh','worried'])); sad(S.pakrt,-10)
      show(S.mamad,-3.8,0,4.8,16,F(n,['neutral','oh','smile'])); gest(S.mamad,14)
      bgWalk(S.sinta,13,-1,F(n,['oh','neutral','oh']),1)
      mid(1)
    }else{ // ngikutin pulang
      put(S.signIkut,0,14.5,-5)
      const mx=-9+bp*17
      show(S.mamad,mx,0,4.8,95,F(n,['smile','oh','happy'])); S.mamad.walk(t*6.8,30); breathe(S.mamad,1)
      S.mamad.pose({armL:[64+Math.sin(t*6.8)*18,20],armR:[84-Math.sin(t*6.8)*18,16],head:[-4,64,0],torso:[3,0,0]})
      show(S.pakrt,-12.5,0,3.6,28,F(n,['oh','smile','happy'])); gest(S.pakrt,20)
      put(S.kucing,mx-4.5,0.35,6.6,0,0.9); S.kucing.position.y=0.35+Math.abs(Math.sin(t*8))*0.1
      cam([mx*0.55,6.8,20.5-bp*1.6],[mx*0.7,4.8,1],58)
    }
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(((t+i*1.31)%3.7)<0.12)})
    S.mood('day',[0,0,0]); S.tone='warm'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'warm',amount:0.32}); captions(env)},
}
