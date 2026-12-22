// Episode 24 "Tombol 13 Hilang, Muncul Tombol 0" Bagian 3 (final) — ruang tamu di dalam lift,
// pilihan tombol 1 vs 13, turun ke kota pagi. Deadpan, lofi hangat, Visual QC + standar zaylento.
import { setThree, T, D, Classic, world, life, loadMouth, renderShot, loadFonts, mat, box, sign, direct, captions, grade, loadModels, texturize, vividize, updateVivid, renderPreset } from '../lib/blocky/index.js'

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
// Panel tombol lift: 0 (bawah, beat akhir), 1..12 biasa, 13 merah, 14 ungu redup
function panelProp(){
  const g=new T.Group()
  box(g,2.6,11.5,0.5,'#2c333e',0,5.75,0)
  box(g,2.9,0.5,0.6,'#c9a24a',0,11.7,0); box(g,2.9,0.5,0.6,'#c9a24a',0,-0.2,0)
  const btn={}
  const mk=(id,x,y,col,r=0.42)=>{
    const b=new T.Mesh(new T.CylinderGeometry(r,r,0.3,20),new T.MeshBasicMaterial({color:col}))
    b.rotation.x=Math.PI/2; b.position.set(x,y,0.42); g.add(b); btn[id]=b
    const ring=new T.Mesh(new T.TorusGeometry(r+0.12,0.07,8,24),mat('#cfd6dd')); ring.position.set(x,y,0.4); g.add(ring)
    return b}
  mk('0',0,1.1,'#57e6c9',0.52)
  for(let i=1;i<=12;i++) mk(String(i),-0.62+((i-1)%2)*1.24,2.6+Math.floor((i-1)/2)*1.12,i===1?'#57d977':'#ffd98a',i===1?0.5:0.38)
  mk('13',0,9.75,'#e8392c',0.56)
  mk('14',0,10.95,'#5a4a72',0.36)
  const glow=new T.Mesh(new T.SphereGeometry(2.6,18,12),new T.MeshBasicMaterial({color:'#ffe9b8',transparent:true,opacity:0.14}))
  glow.position.set(0,5.8,1.2); g.add(glow)
  g.userData={carried:true,btn,glow}; texturize(g); return g
}

// ---------- SET A: ruang tamu + dapur beneran di dalam lift ----------
function rumahSet(){
  const g=new T.Group()
  // lantai kayu plank + karpet motif
  box(g,38,0.3,26,'#9a6b42',0,-0.15,2)
  for(let i=-8;i<=8;i++) box(g,0.16,0.34,26,'#7a5230',i*2.2,-0.13,2)
  box(g,17,0.16,11,'#8e2432',-3,0.06,3.5); box(g,15.4,0.2,9.4,'#c9553e',-3,0.08,3.5)
  box(g,13,0.24,7.6,'#e8c98a',-3,0.1,3.5)
  // dinding belakang krem bata + wainscot + dinding samping
  box(g,38,27,0.6,'#e6d3ae',0,13.5,-8.5)
  for(let r=0;r<9;r++)for(let i=0;i<12;i++) box(g,2.7,0.18,0.14,'#d3ba8c',-16.5+i*3+(r%2)*1.5,3.2+r*2.7,-8.14)
  box(g,38,4.4,0.7,'#5a4632',0,2.2,-8.4)
  box(g,0.6,27,26,'#dcc49a',-17.5,13.5,2); box(g,0.6,27,26,'#dcc49a',17.5,13.5,2)
  // rangka pintu lift baja di foreground (kita di dalam lift yang isinya rumah)
  box(g,1.5,24,1.2,'#9aa4ae',-13.2,12,9.5); box(g,1.5,24,1.2,'#9aa4ae',13.2,12,9.5)
  box(g,28,2.2,1.2,'#8d97a2',0,23.2,9.5)
  for(const dx of[-13.2,13.2]) box(g,0.3,20,0.3,'#6d7488',dx,12,10.2)
  // jendela kiri + tirai + malam/bulan di luar
  box(g,6.4,9.6,0.3,'#101a33',-12.5,12.5,-8.1)
  box(g,7.0,0.5,0.5,'#7a5230',-12.5,17.6,-7.95); box(g,7.0,0.5,0.5,'#7a5230',-12.5,7.4,-7.95)
  box(g,0.45,9.6,0.5,'#7a5230',-12.5,12.5,-7.95); box(g,6.4,0.4,0.5,'#7a5230',-12.5,12.5,-7.95)
  const moon=new T.Mesh(new T.SphereGeometry(0.95,16,12),new T.MeshBasicMaterial({color:'#f4ecd2'})); moon.position.set(-14.2,15.4,-7.8); g.add(moon)
  for(let i=0;i<10;i++) box(g,0.3,0.3,0.1,'#ffe9a8',-15+((i*37)%52)/10,9+((i*53)%70)/10,-7.8)
  for(const cx of[-16.1,-8.9]){box(g,1.5,11,0.35,'#b03a2e',cx,12.3,-7.7);
    for(let i=0;i<5;i++) box(g,0.28,11,0.2,'#8e2432',cx-0.55+i*0.28,12.3,-7.48)}
  box(g,8.2,0.35,0.35,'#c9a24a',-12.5,18.3,-7.6)
  // sofa besar tengah-kanan + bantal warna
  const sofa=new T.Group(); sofa.position.set(3.2,0,-3.4); g.add(sofa)
  box(sofa,11,2.0,4.6,'#2e6b7a',0,1.55,0)
  box(sofa,11,4.6,1.5,'#275b68',0,4.2,-1.85)
  box(sofa,1.8,3.6,4.6,'#2e6b7a',-5.2,3.1,0); box(sofa,1.8,3.6,4.6,'#2e6b7a',5.2,3.1,0)
  for(const dx of[-3.4,0,3.4]) box(sofa,3.1,0.9,3.9,'#358294',dx,2.85,0.15)
  for(const [dx,col] of [[-4.1,'#f2c14e'],[-1.2,'#e8392c'],[2.2,'#ef5da8'],[4.3,'#57d977']]){
    const p=box(sofa,1.9,1.9,0.7,col,dx,4.15,-1.05); p.rotation.z=dx*0.03}
  for(const dx of[-4.8,4.8]) box(sofa,0.7,1.0,0.7,'#5a4632',dx,0.5,1.8)
  // meja kopi + teko + cangkir + aliran teh balik (animasi)
  box(g,7.2,0.45,3.6,'#7a5230',3.2,2.15,2.6)
  for(const dx of[-3.1,3.1])for(const dz of[-1.4,1.4]) box(g,0.5,2.0,0.5,'#5a4632',3.2+dx,1.0,2.6+dz)
  box(g,5.6,0.18,2.6,'#c9a24a',3.2,2.45,2.6)
  const teko=new T.Group(); teko.position.set(5.6,2.55,2.6); g.add(teko)
  const tb=new T.Mesh(new T.SphereGeometry(1.05,18,14),mat('#31556e')); tb.scale.y=0.82; tb.position.y=0.85; teko.add(tb)
  const spout=new T.Mesh(new T.CylinderGeometry(0.2,0.34,1.5,10),mat('#31556e')); spout.rotation.z=0.95; spout.position.set(-1.15,1.15,0); teko.add(spout)
  box(teko,0.55,0.5,0.55,'#24425a',0,1.85,0)
  const cup=new T.Group(); cup.position.set(1.2,2.55,2.6); g.add(cup)
  const cb=new T.Mesh(new T.CylinderGeometry(0.62,0.48,0.75,16),mat('#ffffff')); cb.position.y=0.38; cup.add(cb)
  const teaTop=new T.Mesh(new T.CylinderGeometry(0.52,0.52,0.12,16),new T.MeshBasicMaterial({color:'#c96a2e'})); teaTop.position.y=0.72; cup.add(teaTop)
  const stream=new T.Mesh(new T.CylinderGeometry(0.13,0.2,3.4,10),new T.MeshBasicMaterial({color:'#e8a83c',transparent:true,opacity:0.9}))
  stream.rotation.z=Math.PI/2-0.28; stream.position.set(3.35,3.85,2.6); g.add(stream)
  const drops=[]
  for(let i=0;i<7;i++){const dr=new T.Mesh(new T.SphereGeometry(0.17,10,8),new T.MeshBasicMaterial({color:'#f2c14e'})); g.add(dr); drops.push(dr)}
  // TV besar kiri-tengah di meja TV + layar animasi + speaker
  box(g,8.6,2.6,2.2,'#5a4632',-6.5,1.3,-6.9)
  for(const dx of[-3.4,-1.15,1.15,3.4]) box(g,1.9,1.7,0.2,'#7a5a3a',-6.5+dx,1.3,-5.72)
  box(g,9.4,5.6,0.5,'#14161c',-6.5,6.2,-7.1)
  const tv=new T.Mesh(new T.BoxGeometry(8.7,4.9,0.2),new T.MeshBasicMaterial({color:'#3d8bfd'})); tv.position.set(-6.5,6.2,-6.78); tv.userData.tex='none'; g.add(tv)
  box(g,3.2,1.1,0.22,'#57d977',-8.6,4.6,-6.62); box(g,1.4,2.2,0.22,'#f2c14e',-4.2,5.6,-6.62)
  for(const dx of[-11.6,-1.4]){box(g,1.5,4.4,1.7,'#22242c',dx,2.2,-6.6);
    const cone=new T.Mesh(new T.CylinderGeometry(0.5,0.5,0.25,16),mat('#57e6c9')); cone.rotation.x=Math.PI/2; cone.position.set(dx,3.1,-5.68); g.add(cone)}
  // foto dinding (makin muda: potret menyusut) + jam dinding jarum mundur
  const photos=[]
  for(const [px,py,col] of [[-1.5,14.6,'#f2c14e'],[2.6,15.4,'#ef5da8'],[6.4,14.6,'#57d977']]){
    box(g,3.1,3.9,0.3,'#7a5230',px,py,-8.05); box(g,2.6,3.4,0.2,'#f4efe2',px,py,-7.88)
    const head=box(g,1.25,1.35,0.2,'#c98d5f',px,py+0.55,-7.74)
    const body=box(g,1.8,1.5,0.2,col,px,py-0.85,-7.74)
    box(g,1.35,0.55,0.22,'#1d1a1c',px,py+1.28,-7.72)
    photos.push({head,body,py})}
  const clock=new T.Mesh(new T.CylinderGeometry(2.1,2.1,0.4,28),mat('#f4efe2')); clock.rotation.x=Math.PI/2; clock.position.set(11.8,15.6,-8.05); g.add(clock)
  const ring=new T.Mesh(new T.TorusGeometry(2.15,0.24,10,36),mat('#b03a2e')); ring.position.set(11.8,15.6,-7.9); g.add(ring)
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2; box(g,0.22,0.5,0.15,'#22242c',11.8+Math.sin(a)*1.65,15.6+Math.cos(a)*1.65,-7.8)}
  const handH=box(g,0.3,1.25,0.18,'#22242c',11.8,16.1,-7.72)
  const handM=box(g,0.22,1.75,0.18,'#e8392c',11.8,16.35,-7.68)
  // dapur kanan: kabinet, kulkas, kompor, wastafel, rak piring
  box(g,9.5,4.6,3.0,'#358294',12.6,2.3,-6.7)
  box(g,9.9,0.5,3.4,'#e8ddc2',12.6,4.85,-6.7)
  for(let i=0;i<4;i++) box(g,2.0,3.4,0.2,'#2e6b7a',9.2+i*2.3,2.3,-5.12)
  box(g,9.5,3.4,2.4,'#c96a2e',12.6,12.6,-7.0)
  for(let i=0;i<4;i++) box(g,2.0,2.6,0.2,'#b05a24',9.2+i*2.3,12.6,-5.72)
  box(g,3.4,9.5,3.2,'#cfd6dd',16.2,4.75,-5.4); box(g,3.0,0.25,0.25,'#8d97a2',16.2,6.4,-3.72)
  for(const [dx,col] of [[-0.9,'#e8392c'],[0.2,'#f2c14e'],[1.0,'#57d977']]) box(g,0.7,0.9,0.15,col,16.2+dx,8.2,-3.74)
  for(const dx of[-1.1,1.1]){const burner=new T.Mesh(new T.CylinderGeometry(0.75,0.75,0.18,18),mat('#22242c')); burner.position.set(14.6+dx,5.2,-6.7); g.add(burner)}
  const pot=new T.Mesh(new T.CylinderGeometry(0.95,0.95,1.1,16),mat('#9aa4ae')); pot.position.set(13.5,5.85,-6.7); g.add(pot)
  const steam=[]
  for(let i=0;i<6;i++){const s=new T.Mesh(new T.SphereGeometry(0.34,10,8),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.45})); g.add(s); steam.push(s)}
  box(g,3.6,0.5,2.2,'#9aa4ae',10.2,5.05,-6.7)
  for(let i=0;i<5;i++){const plate=new T.Mesh(new T.CylinderGeometry(0.62,0.62,0.14,16),mat('#ffffff')); plate.rotation.x=Math.PI/2.4; plate.position.set(8.9+i*0.85,9.4,-7.6); g.add(plate)}
  box(g,5.2,0.35,1.2,'#7a5230',10.6,8.55,-7.6)
  // rak buku kiri + lampu lantai + tanaman + lampu plafon practical
  box(g,4.6,10.5,2.0,'#5a4632',-15.6,5.25,-6.2)
  const bookCols=['#e8392c','#f2c14e','#3d8bfd','#57d977','#ef5da8','#8a4ae8']
  for(let r=0;r<4;r++){box(g,4.2,0.3,1.8,'#7a5230',-15.6,2.2+r*2.5,-6.0);
    for(let i=0;i<6;i++) box(g,0.55,1.7,1.2,bookCols[(r*6+i)%6],-17.2+i*0.65,3.25+r*2.5,-6.0)}
  box(g,0.35,8.5,0.35,'#22242c',10.8,4.25,-1.2)
  const shade=new T.Mesh(new T.CylinderGeometry(1.15,1.55,2.0,16),new T.MeshBasicMaterial({color:'#ffd98a'})); shade.position.set(10.8,9.3,-1.2); g.add(shade)
  const lampGlow=new T.Mesh(new T.SphereGeometry(3.4,18,12),new T.MeshBasicMaterial({color:'#ffca6a',transparent:true,opacity:0.16})); lampGlow.position.copy(shade.position); g.add(lampGlow)
  for(const px of[-14.8,15.2]){const pot2=new T.Mesh(new T.CylinderGeometry(1.0,0.8,1.7,14),mat('#8a4a32')); pot2.position.set(px,0.85,4.6); g.add(pot2);
    const leaf=new T.Mesh(new T.SphereGeometry(1.65,14,10),mat('#2e6b3e')); leaf.position.set(px,3.0,4.6); g.add(leaf);
    const leaf2=new T.Mesh(new T.SphereGeometry(1.1,14,10),mat('#3e8a4f')); leaf2.position.set(px+0.85,3.9,4.6); g.add(leaf2)}
  box(g,0.25,3.2,0.25,'#22242c',0,21.5,-2)
  const ceil=new T.Mesh(new T.SphereGeometry(1.9,18,12),new T.MeshBasicMaterial({color:'#ffe9b8'})); ceil.scale.y=0.55; ceil.position.set(0,19.8,-2); g.add(ceil)
  const ceilGlow=new T.Mesh(new T.SphereGeometry(5.2,18,12),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0.15})); ceilGlow.position.set(0,18.6,-2); g.add(ceilGlow)
  const dust=[]
  for(let i=0;i<22;i++){const dd=new T.Mesh(new T.SphereGeometry(0.09,8,6),new T.MeshBasicMaterial({color:'#ffe9b8',transparent:true,opacity:0.5}))
    dd.position.set(-13+((i*37)%26),3.5+((i*53)%110)/10,-4+((i*29)%90)/10); g.add(dd); dust.push(dd)}
  for(const [sx,sz,sr] of [[3.2,-2.5,7.5],[-6.5,-6.5,5.5],[12.6,-6,5.5]]){
    const sh=new T.Mesh(new T.CircleGeometry(sr,24),new T.MeshBasicMaterial({color:'#3a2a1a',transparent:true,opacity:0.28}))
    sh.rotation.x=-Math.PI/2; sh.position.set(sx+0.6,0.16,sz+0.4); sh.scale.y=0.5; g.add(sh)}
  g.userData={carried:true,tv,stream,drops,photos,handH,handM,steam,dust,ceilGlow,lampGlow,teaTop}
  texturize(g); return g
}

// ---------- SET B: kabin lift + jendela langit/atap (turun) ----------
function kabinSet(){
  const g=new T.Group()
  box(g,34,0.3,24,'#4a3a2a',0,-0.15,2)
  box(g,34,27,0.6,'#5d6b7d',0,13.5,-8.5)
  box(g,0.6,27,24,'#7a5a3a',-14,13.5,2); box(g,0.6,27,24,'#7a5a3a',14,13.5,2)
  box(g,15,11,0.3,'#a8c4d8',-4.5,12.5,-8.1) // cermin/jendela besar
  box(g,15.6,0.5,0.5,'#c9a24a',-4.5,18.2,-7.95); box(g,15.6,0.5,0.5,'#c9a24a',-4.5,6.8,-7.95)
  const clouds=[]
  for(let i=0;i<8;i++){const cl=new T.Group();
    for(const [dx,dy,r] of [[0,0,1.5],[1.6,0.3,1.1],[-1.6,0.2,1.0]]){
      const s=new T.Mesh(new T.SphereGeometry(r,14,10),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.92}))
      s.position.set(dx,dy,0); s.scale.y=0.55; cl.add(s)}
    cl.position.set(-11+((i*37)%15),8+((i*53)%90)/10,-7.7); g.add(cl); clouds.push(cl)}
  const sun=new T.Mesh(new T.SphereGeometry(1.7,18,12),new T.MeshBasicMaterial({color:'#ffd94a'})); sun.position.set(-9.5,16.2,-7.75); g.add(sun)
  // atap apartemen lewat di jendela
  const roof=new T.Group(); roof.position.set(0,4.5,-7.6); g.add(roof)
  box(roof,17,1.4,0.4,'#39435a',-4.5,0,0)
  const tank=new T.Mesh(new T.CylinderGeometry(1.5,1.5,2.6,14),mat('#31556e')); tank.position.set(-8.5,2.0,0); roof.add(tank)
  box(roof,0.2,5.5,0.2,'#9aa4ae',-1,3.2,0); box(roof,2.8,0.16,0.16,'#9aa4ae',-1,5.2,0)
  box(g,34,0.7,24,'#3c4656',0,24.5,2)
  const ceil=new T.Mesh(new T.BoxGeometry(9,0.3,4),new T.MeshBasicMaterial({color:'#ffe9b8'})); ceil.position.set(0,24,-2); g.add(ceil)
  for(const hx of[-12.8,12.8]){const rail=new T.Mesh(new T.CylinderGeometry(0.15,0.15,10,10),mat('#cfd6dd')); rail.rotation.x=Math.PI/2; rail.position.set(hx,6,0); g.add(rail)}
  box(g,9,0.18,14,'#8e2432',0,0.06,3)
  g.userData={carried:true,clouds,roof,sun}; texturize(g); return g
}

// ---------- SET C: kota pagi cerah berlapis / kota mundur malam ----------
function kotaSet(){
  const g=new T.Group()
  box(g,52,0.3,28,'#3a3f4a',0,-0.15,3)                    // aspal
  for(let i=-5;i<=5;i++) box(g,2.8,0.36,0.55,'#ffffff',i*4.6,-0.1,6.5) // zebra/marka
  for(let i=-5;i<=5;i++) box(g,2.2,0.36,0.4,'#f2c14e',i*4.6+2.3,-0.1,10.5)
  box(g,52,0.5,5.5,'#b8bcc4',0,0.1,-3.2)                  // trotoar terang
  for(let i=-9;i<=9;i++) box(g,0.16,0.55,5.5,'#9aa0aa',i*2.8,0.12,-3.2)
  const cols=['#e8a0a0','#a0c8e8','#f2d38a','#a8d8a8','#e8b8d8']
  const brick=['#c96a5a','#6a9ac9','#d9a84e','#6ab87a','#c97ab8']
  for(let i=0;i<5;i++){
    const bx=-20+i*10, bh=16+((i*7)%9)
    box(g,9,bh,7,cols[i],bx,bh/2,-11)
    box(g,9.6,1.1,7.6,brick[i],bx,bh+0.55,-11)
    for(let r=0;r<Math.floor(bh/3.2);r++)for(let c=0;c<3;c++)
      box(g,1.7,1.5,0.22,(r+c+i)%3?'#bfe0f4':'#ffe9a8',bx-2.7+c*2.7,3.2+r*3.2,-7.4)
    for(let r=0;r<Math.floor(bh/2.2);r++) box(g,9.1,0.16,0.14,brick[i],bx,1.6+r*2.2,-7.42)
    // awning toko garis-garis
    for(let s=0;s<5;s++){const aw=box(g,1.7,0.28,3.2,s%2?'#ffffff':brick[i],bx-3.4+s*1.7,5.9,-5.6); aw.rotation.x=0.3}
    box(g,7.6,3.6,0.25,'#dff2ff',bx,3.4,-7.35)
  }
  // warung Bu Tini
  box(g,8.6,6.4,5.6,'#ffe2a8',-15,3.2,-6.4)
  box(g,9.4,0.5,6.4,'#2e7d4f',-15,6.7,-6.4)
  const awn=box(g,9.2,0.3,3.4,'#e8392c',-15,5.6,-3.2); awn.rotation.x=0.32
  box(g,6.8,3.4,0.25,'#fff3cf',-15,2.9,-3.55)
  for(let i=0;i<5;i++) box(g,0.9,1.1,0.2,['#c96a2e','#6aa84f','#e8a83c','#b03a2e','#d98a4e'][i],-17.4+i*1.25,2.2,-3.35)
  // jam menara
  box(g,5.6,25,5.6,'#e8c98a',0,12.5,-12)
  const roof=new T.Mesh(new T.ConeGeometry(4.6,5.5,4),mat('#b03a2e')); roof.position.set(0,29,-12); roof.rotation.y=D(45); g.add(roof)
  const face=new T.Mesh(new T.CylinderGeometry(2.5,2.5,0.4,28),mat('#ffffff')); face.rotation.x=Math.PI/2; face.position.set(0,21.5,-9.05); g.add(face)
  const ring=new T.Mesh(new T.TorusGeometry(2.55,0.22,10,32),mat('#c9a24a')); ring.position.set(0,21.5,-8.95); g.add(ring)
  const handH=box(g,0.3,1.5,0.18,'#22242c',0,22.1,-8.8)
  const handM=box(g,0.22,2.1,0.18,'#e8392c',0,22.4,-8.75)
  const bulbs=[]
  for(const lx of[-18,-6,6,18]){
    box(g,0.32,10.5,0.32,'#3c4656',lx,5.25,-0.6); box(g,2.4,0.28,0.28,'#3c4656',lx+(lx<0?1:-1),10.4,-0.6)
    const bulb=new T.Mesh(new T.SphereGeometry(0.55,14,10),new T.MeshBasicMaterial({color:'#fff3cf'})); bulb.position.set(lx+(lx<0?2.1:-2.1),10.1,-0.6); g.add(bulb); bulbs.push(bulb)}
  for(const px of[-11,11,-21,21]){box(g,0.55,4.4,0.55,'#7a5230',px,2.2,-1.6);
    const leaf=new T.Mesh(new T.SphereGeometry(2.4,14,10),mat('#3e9e4f')); leaf.position.set(px,6.4,-1.6); g.add(leaf);
    const leaf2=new T.Mesh(new T.SphereGeometry(1.6,14,10),mat('#57c96a')); leaf2.position.set(px+1.2,7.5,-1.6); g.add(leaf2)}
  box(g,5.5,0.35,1.9,'#a8763e',14,2.0,-2.2)
  for(const dx of[-2.3,2.3]) box(g,0.35,2.0,1.6,'#8a6a42',14+dx,1.0,-2.2)
  const sun=new T.Mesh(new T.SphereGeometry(2.6,20,14),new T.MeshBasicMaterial({color:'#ffd94a'})); sun.position.set(17,27,-16); g.add(sun)
  const sunGlow=new T.Mesh(new T.SphereGeometry(5,18,12),new T.MeshBasicMaterial({color:'#ffe98a',transparent:true,opacity:0.25})); sunGlow.position.copy(sun.position); g.add(sunGlow)
  const clouds=[]
  for(let i=0;i<6;i++){const cl=new T.Group();
    for(const [dx,dy,r] of [[0,0,2.0],[2.1,0.4,1.4],[-2.1,0.3,1.3]]){
      const s=new T.Mesh(new T.SphereGeometry(r,14,10),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.95}))
      s.position.set(dx,dy,0); s.scale.y=0.5; cl.add(s)}
    cl.position.set(-20+i*8,25+((i*37)%50)/10,-15); g.add(cl); clouds.push(cl)}
  const rain=[]
  for(let i=0;i<80;i++){const r=new T.Mesh(new T.CylinderGeometry(0.045,0.045,1.2,6),new T.MeshBasicMaterial({color:'#7ab8e8',transparent:true,opacity:0.8}))
    r.position.set(-22+((i*37)%44),((i*53)%160)/10,-4+((i*29)%120)/10); r.visible=false; g.add(r); rain.push(r)}
  for(const [sx,sz] of [[-14,4],[0,5],[13,4.2]]){
    const p=new T.Mesh(new T.CircleGeometry(2.8,22),new T.MeshBasicMaterial({color:'#a8d4f0',transparent:true,opacity:0.35}))
    p.rotation.x=-Math.PI/2; p.position.set(sx,0.06,sz); p.scale.y=0.5; g.add(p)}
  g.userData={carried:true,bulbs,rain,handH,handM,clouds,sun}
  texturize(g); return g
}

// ---------- SET D: lobi pagi terang + pintu lift ----------
function lobiSet(){
  const g=new T.Group()
  box(g,38,0.3,26,'#c8ccd4',0,-0.15,2)
  for(let i=-7;i<=7;i++) box(g,0.14,0.34,26,'#a8adb8',i*2.6,-0.13,2)
  box(g,7.5,0.18,17,'#b03a2e',0,0.06,4); box(g,8.1,0.14,17,'#c9a24a',0,0.02,4)
  box(g,38,28,0.6,'#e6d3ae',0,14,-8.5)
  box(g,38,4.4,0.7,'#7a5a3a',0,2.2,-8.4)
  box(g,0.6,28,26,'#dcc49a',-17.5,14,2); box(g,0.6,28,26,'#dcc49a',17.5,14,2)
  for(const wx of[-12.5,12.5]){
    box(g,6,9,0.3,'#bfe0f4',wx,12,-8.1)
    box(g,6.5,0.45,0.5,'#7a5230',wx,16.7,-7.95); box(g,6.5,0.45,0.5,'#7a5230',wx,7.3,-7.95)
    box(g,0.4,9,0.5,'#7a5230',wx,12,-7.95)
    const sun=new T.Mesh(new T.SphereGeometry(1.0,16,12),new T.MeshBasicMaterial({color:'#ffd94a'})); sun.position.set(wx-1.6,14.6,-7.8); g.add(sun)
    box(g,1.8,5,0.25,'#a0c8e8',wx+1.8,9.5,-7.8); box(g,1.4,3.6,0.25,'#e8a0a0',wx-1.9,8.8,-7.8)}
  for(let r=0;r<4;r++)for(let i=0;i<3;i++){box(g,1.5,1.1,0.4,(r+i)%2?'#93a2b4':'#7a8698',-14.2+i*1.75,4.6+r*1.35,-7.9); box(g,0.5,0.14,0.15,'#22242c',-14.2+i*1.75,4.6+r*1.35,-7.65)}
  box(g,5.6,6.4,0.3,'#fff8e6',12.8,8.8,-8.05); box(g,5.6,1.0,0.35,'#2e7d4f',12.8,11.5,-8.0)
  for(let r=0;r<4;r++)for(let i=0;i<3;i++) box(g,1.3,1.0,0.12,i%2?'#ffffff':'#f2c14e',11.3+i*1.55,10-r*1.3,-7.85)
  for(const px of[-15,15]){const pot=new T.Mesh(new T.CylinderGeometry(1.05,0.82,1.7,14),mat('#8a4a32')); pot.position.set(px,0.85,5.5); g.add(pot);
    const leaf=new T.Mesh(new T.SphereGeometry(1.7,14,10),mat('#3e9e4f')); leaf.position.set(px,3.1,5.5); g.add(leaf)}
  box(g,12,18,0.7,'#9aa4ae',0,9,-7.6)
  box(g,10.6,16.6,0.5,'#dff2ff',0,8.3,-7.3)
  const doorL=box(g,5.1,16.2,0.45,'#b4bec8',-2.6,8.1,-6.9)
  const doorR=box(g,5.1,16.2,0.45,'#a8b2bc',2.6,8.1,-6.9)
  box(g,5.8,1.8,0.4,'#14161c',0,17.6,-7.2)
  const ind=new T.Mesh(new T.BoxGeometry(5.0,1.2,0.2),new T.MeshBasicMaterial({color:'#57d977'})); ind.position.set(0,17.6,-6.95); g.add(ind)
  const clock=new T.Mesh(new T.CylinderGeometry(1.7,1.7,0.35,24),mat('#ffffff')); clock.rotation.x=Math.PI/2; clock.position.set(-7.6,15.2,-8.05); g.add(clock)
  box(g,0.16,1.15,0.15,'#22242c',-7.6,15.65,-7.8); box(g,0.85,0.16,0.15,'#22242c',-7.25,15.2,-7.8)
  g.userData={carried:true,doorL,doorR,ind}; texturize(g); return g
}

export default {
  async create({THREE,scene,render}){
    setThree(THREE); await loadFonts()
    await loadModels(['rumah_kampung','house_suburban','pagar_kebun','mailbox','flower_planter'])
    const w=world({kind:'suburb',theme:'day',seed:2424,clearStage:{x:0,z:0,rx:36,rz:28}})
    scene.add(w.root); w.root.visible=false; scene.fog=w.fog // set hand-built menutup panggung; dressing suburb jangan nyusup
    const S={mood:w.mood,mouth:await loadMouth(),world:w}
    const L=life(w,{people:0,cars:0,seed:242,stage:[[0,2,16]]}); scene.add(L.root); S.life=L
    const C=(o)=>{const c=Classic(o); scene.add(c.root); return c}
    const mamadLook={skin:'#c98d5f',pants:{kind:'jeans',color:'#2b3a55',shoes:'#f2f2f2',sole:'#22242c'},hair:{style:'messy',color:'#1d1a1c'},scale:0.95,seed:11}
    S.mamad=C({name:'mamad',top:{kind:'hoodie',color:'#f06423'},...mamadLook})
    S.besok=C({name:'mamad-besok',top:{kind:'hoodie',color:'#1f8a8a'},...mamadLook})
    S.satpamMuda=C({name:'satpam-muda',uniform:'satpam',...mamadLook})
    S.satpam=C({name:'satpam-tua',skin:'#b98b68',top:{kind:'batik',color:'#31556e'},pants:{kind:'sarung',color:'#22242c'},hair:{style:'none'},body:'elder',scale:0.98,seed:43})
    S.satpam.wear('peci'); S.satpam.wear('glasses')
    S.tini=C({name:'bu-tini',skin:'#d3ab88',top:{kind:'pedagang',color:'#3e9e4f'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'bob',color:'#2a1c14'},scale:0.92,seed:61})
    S.sinta=C({name:'sinta',skin:'#d3ab88',top:{kind:'tee',color:'#ef5da8'},pants:{kind:'skirt',color:'#7b2d8b',shoes:'#ffffff',sole:'#e8392c'},hair:{style:'ponytail',color:'#2a1c14'},scale:0.95,seed:23})
    S.ibu=C({name:'ibu',skin:'#d3ab88',top:{kind:'pedagang',color:'#31556e'},pants:{kind:'skirt',color:'#5d3d5e',shoes:'#ffffff'},hair:{style:'none'},scale:0.92,seed:91})
    S.ibu.wear('hijab','#7b8ba0')
    S.all=[S.mamad,S.besok,S.satpamMuda,S.satpam,S.tini,S.sinta,S.ibu,...L.people]
    S.rumah=rumahSet(); scene.add(S.rumah)
    S.kabin=kabinSet(); scene.add(S.kabin)
    S.kota=kotaSet(); scene.add(S.kota)
    S.lobi=lobiSet(); scene.add(S.lobi)
    S.panel=panelProp(); scene.add(S.panel)
    const key=new THREE.DirectionalLight(0xfff0d0,0.85); key.position.set(-14,22,14); scene.add(key)
    const fill=new THREE.DirectionalLight(0xffd9a0,0.42); fill.position.set(14,10,14); scene.add(fill)
    const rim=new THREE.DirectionalLight(0x8fb8e8,0.5); rim.position.set(0,18,-16); scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xcfe4ff,0x4a3a2a,0.6))
    for(const lx of[-9,9]){const pl=new THREE.PointLight(0xffd98a,0.55,30,1.6); pl.position.set(lx,14,2); scene.add(pl)}
    S.mobil=mobil('#e8a83c'); scene.add(S.mobil)
    S.kucing=kucing(); scene.add(S.kucing)
    const mkSign=(txt,bg,fg,w=9.2)=>{const s=sign(txt,w,2.0,bg,fg,165); s.userData.carried=true; scene.add(s); return s}
    S.signRumah=mkSign('RUMAH GUE?!','#f06423','#ffffff')
    S.signMuda=mkSign('FOTO MAKIN MUDA','#ef5da8','#ffffff')
    S.signJangan=mkSign('JANGAN TURUN BESOK','#e8392c','#ffffff')
    S.signPilih=mkSign('1 ATAU 13 ?','#31556e','#ffe9a8')
    S.signSelama=mkSign('SELAMANYA DI SINI','#8a4ae8','#ffffff')
    S.signItuGue=mkSign('ITU... GUE?!','#8a4ae8','#ffffff')
    S.signMaju=mkSign('KOTA MAJU LAGI!','#2e7d4f','#ffffff')
    S.signHilang=mkSign('13 HILANG!','#2e7d4f','#ffffff')
    S.signNol=mkSign('TOMBOL 0 ?!','#0f766e','#ffffff')
    S.props=[S.rumah,S.kabin,S.kota,S.lobi,S.panel,S.mobil,S.kucing,S.signRumah,S.signMuda,S.signJangan,S.signPilih,S.signSelama,S.signItuGue,S.signMaju,S.signHilang,S.signNol]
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
    const up=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[118+a,22],armR:[118-a,22],head:[-14+sway(1,2),ry,sway(2,2)],torso:[-3,sway(3,2),0]});breathe(c,ry)}
    const sad=(c,ry)=>{const a=sway(ry,3);c.pose({armL:[8+a,10],armR:[8-a,10],head:[17+sway(1,2),ry,sway(2,2)],torso:[7,0,0]});breathe(c,ry)}
    const point=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[14+a,8],armR:[96+sway(1,5),-4],head:[-7+sway(2,2),ry,0],torso:[3,sway(3,3),0]});breathe(c,ry)}
    const pointL=(c,ry)=>{const a=sway(ry,4);c.pose({armL:[96+sway(1,5),-4],armR:[14+a,8],head:[-7+sway(2,2),ry,0],torso:[3,sway(3,3),0]});breathe(c,ry)}
    const warn=(c,ry)=>{const a=Math.sin(t*3.4)*7;c.pose({armL:[16,9],armR:[104+a,-2],head:[2,ry,Math.sin(t*3.4)*3],torso:[4,0,0]});breathe(c,ry)}
    const shrug=(c,ry)=>{const a=sway(ry,5);c.pose({armL:[62+a,42],armR:[62-a,42],head:[4,ry,sway(1,4)],torso:[2,0,sway(2,2)]});breathe(c,ry)}
    const gest=(c,ry)=>{const a=sway(ry,6);c.pose({armL:[48+a,26],armR:[48-a,26],head:[-4+sway(1,3),ry,sway(2,3)],torso:[2,sway(3,3),0]});breathe(c,ry)}
    const acts=[['masuk','ruang'],['Sofa','dapur'],['teh','teko'],['Foto','muda'],['Jam','mundur'],['Diriku','sofa'],['besok','tiga'],['Alasannya','penasaran'],['datang','memperingatkan'],['Jangan','kembali'],['Panel','televisi'],['Tombol','menyala'],['Tekan','selamanya'],['satpam','penjaga'],['Ternyata','sebelumnya'],['berdiri','samping'],['tekan','bersama'],['turun','atap'],['kota','maju'],['Hujan','normal'],['lobi','terang'],['Satpam','hilang'],['nol','lihat']]
    const n=d.cut(acts[k][0],acts[k][1])
    d.actionAt(acts[k][0],'a1x',()=>{}); d.actionAt(acts[k][1],'a2x',()=>{})
    // animasi set deterministik
    const R=S.rumah.userData
    R.tv.material.color.set(['#3d8bfd','#57d977','#f2c14e','#ef5da8'][Math.floor(t*1.6)%4])
    R.stream.visible=(k===2); R.drops.forEach((dr,i)=>{dr.visible=(k===2);
      const u=((t*0.55+i/7)%1); dr.position.set(1.35+u*4.0,3.35+u*1.05,2.6)}) // teh balik: cangkir -> teko
    R.photos.forEach((ph,i)=>{const s=k===3?1-bp*0.45:1; ph.head.scale.set(s,s,1); ph.body.scale.set(s,s,1);
      ph.head.position.y=ph.py+0.55-(1-s)*0.5; ph.body.position.y=ph.py-0.85-(1-s)*0.3})
    R.handM.rotation.z=t*1.5; R.handH.rotation.z=t*0.25 // jarum mundur
    R.steam.forEach((s,i)=>{const u=((t*0.4+i/6)%1); s.position.set(13.5+Math.sin(t*2+i)*0.3,6.7+u*2.6,-6.7); s.scale.setScalar(0.7+u*1.1)})
    R.dust.forEach((dd,i)=>{dd.position.y=3.5+((i*53)%110)/10+Math.sin(t*0.6+i*1.9)*0.22; dd.position.x=-13+((i*37)%26)+Math.cos(t*0.45+i)*0.18})
    S.kabin.userData.clouds.forEach((cl,i)=>{cl.position.y=8+(((i*53)%90)/10+t*2.2)%10.5; cl.position.x=-11+((i*37)%15)+Math.sin(t*0.5+i)*0.4})
    S.kabin.userData.roof.position.y=k===17?1.5+bp*7:4.5 // atap naik lewat jendela saat lift turun
    S.kota.userData.clouds.forEach((cl,i)=>{cl.position.x=-20+i*8+Math.sin(t*0.25+i*1.7)*1.2})
    S.kota.userData.handM.rotation.z=-t*0.8; S.kota.userData.handH.rotation.z=-t*0.12
    S.kota.userData.rain.forEach((r,i)=>{r.visible=(k===19||k===12);
      r.position.y=k===12?(((i*53)%160)/10+t*3.2)%17:17-(((i*53)%160)/10+t*5.5)%17; r.rotation.z=0.1})
    S.kucing.userData.tail.rotation.z=0.7+Math.sin(t*4.2)*0.22
    // keadaan tombol panel per beat
    const btn=S.panel.userData.btn
    const pulse=(id,base,amp=0.22,f=6)=>{if(btn[id])btn[id].scale.setScalar(base+Math.sin(t*f)*amp)}
    Object.values(btn).forEach(b=>b.scale.setScalar(0.85))
    if(k>=10&&k<=16){pulse('1',0.95,0.18,5); pulse('13',1.0,0.25,7)}
    if(k===16)pulse('1',1.25,0.2,9)
    if(k===21){btn['13'].scale.setScalar(0.25); btn['13'].material.color.set('#3a3f4a')}
    else btn['13'].material.color.set('#e8392c')
    if(k===22){pulse('0',1.15,0.25,4.5); btn['13'].scale.setScalar(0.25); btn['13'].material.color.set('#3a3f4a')}
    const wide=(side=1)=>cam([side*(4.6-bp*1.2),7.8-bp*0.5,24.5-bp*1.9],[side*bp*0.5,5.8,-1.5],62)
    const mid=(side=1)=>cam([side*(6.8-bp*1.4),6.4-bp*0.4,18.5-bp*1.6],[0.2,5.2,-0.6],58)
    const crowd=(faces,back=false)=>{const cs=[S.tini,S.sinta,S.ibu]; const xs=[-9.5,10.5,-0.6]
      cs.forEach((c,i)=>{const dir=back?-1:1; const drift=bp*3.0*dir*(i===1?-1:1);
        show(c,xs[i]+drift,0,0.9,(i===1?-95:95)*(back?-1:1),F(n,faces[i])); c.walk(t*6.4+i*2.1,30); breathe(c,i)})}
    const sitBesok=(face)=>{d.sit(S.besok,3.2,3.65,-3.0,6,face); breathe(S.besok,2)}

    if(k<=11||k===15){ // ruang tamu di dalam lift
      put(S.rumah,0,0,0)
      if(k===0){put(S.signRumah,0,20.6,-6.5)
        show(S.mamad,-3.2,0,5.9,16,F(n,['shock','oh','scared'])); up(S.mamad,16)
        sitBesok(F(n,['neutral','neutral','oh'])); gest(S.besok,4)
        mid(-1)
      }else if(k===1){
        show(S.mamad,-3.4,0,5.9,18,F(n,['oh','shock','oh'])); point(S.mamad,26)
        sitBesok(F(n,['neutral','oh','neutral'])); gest(S.besok,4)
        cam([-7+bp*7,7.4,22-bp*2],[bp*4-1,5.6,-3],62) // pan sofa-TV-dapur
      }else if(k===2){
        show(S.mamad,-1.6,0,5.2,18,F(n,['oh','shock','scared'])); point(S.mamad,28)
        sitBesok(F(n,['neutral','oh','neutral'])); gest(S.besok,4)
        cam([-2.2+bp*1.2,5.8,16.5-bp*2],[2.2,4.2,1.5],56) // push ke meja teh/teko
      }else if(k===3){put(S.signMuda,0,20.4,-6.5)
        show(S.mamad,-2.4,0,4.8,14,F(n,['oh','shock','oh'])); point(S.mamad,18)
        sitBesok(F(n,['neutral','oh','neutral'])); gest(S.besok,4)
        cam([-4+bp*2,7.5+bp*2,20-bp*2],[1.5,10+bp*3,-6],60) // tilt up ke foto
      }else if(k===4){
        show(S.mamad,4.2,0,4.8,-16,F(n,['oh','shock','scared'])); point(S.mamad,-14)
        sitBesok(F(n,['neutral','worried','neutral'])); gest(S.besok,4)
        cam([6-bp*2,7.5+bp*2.5,20-bp*2],[6,10.5+bp*3,-6],60) // tilt up ke jam
      }else if(k===5){
        show(S.mamad,-3.2,0,5.9,16,F(n,['shock','oh','scared'])); up(S.mamad,16)
        sitBesok(F(n,['neutral','determined','neutral'])); gest(S.besok,4)
        if(n>=1)d.closeUp(S.besok,{side:-14,tight:1.1}); else mid(-1)
      }else if(k===6){
        show(S.mamad,-3.2,0,5.9,16,F(n,['oh','worried','scared'])); sad(S.mamad,10)
        sitBesok(F(n,['determined','oh','determined'])); pointL(S.besok,-18)
        mid(-1)
      }else if(k===7){
        show(S.mamad,-3.2,0,5.9,14,F(n,['oh','worried','oh'])); shrug(S.mamad,10)
        sitBesok(F(n,['neutral','oh','determined'])); gest(S.besok,4)
        if(n>=1)d.closeUp(S.mamad,{side:14,tight:1.05}); else mid(-1)
      }else if(k===8){
        show(S.mamad,-3.2,0,5.9,16,F(n,['worried','oh','scared'])); sad(S.mamad,10)
        sitBesok(F(n,['determined','oh','determined'])); warn(S.besok,-8)
        mid(-1)
      }else if(k===9){put(S.signJangan,0,20.6,-6.5)
        show(S.mamad,-3.2,0,5.9,16,F(n,['scared','oh','shock'])); sad(S.mamad,10)
        sitBesok(F(n,['determined','determined','neutral'])); warn(S.besok,-8)
        if(n>=1)d.closeUp(S.besok,{side:-14,tight:1.0}); else mid(-1)
      }else if(k===10){
        put(S.panel,-0.6,0.4,-5.6,0,0.35+bp*0.65) // panel muncul di samping TV
        show(S.mamad,-3.8,0,5.2,16,F(n,['oh','shock','scared'])); point(S.mamad,24)
        sitBesok(F(n,['neutral','oh','determined'])); gest(S.besok,4)
        cam([-5+bp*2,6.6,19-bp*2.5],[-0.6,6.2,-4],58)
      }else if(k===11){put(S.signPilih,0,20.6,-6.5)
        put(S.panel,0.4,0.2,-4.6,0,1.05)
        show(S.mamad,-4.2,0,5.2,18,F(n,['oh','shock','determined'])); point(S.mamad,26)
        show(S.besok,4.8,0,5.0,-18,F(n,['determined','oh','determined'])); pointL(S.besok,-24)
        cam([0,7.0,23.5-bp*2.5],[0.2,6.2,-3.5],60) // push ke panel 1 vs 13
      }else if(k===15){
        put(S.panel,0.4,0.2,-4.6,0,1.0)
        show(S.mamad,-4.4,0,4.6,16,F(n,['determined','oh','determined'])); gest(S.mamad,14)
        show(S.besok,4.9,0,4.4,-16,F(n,['determined','oh','smile'])); gest(S.besok,-12)
        mid(-1)
      }
    }else if(k===12||k===18||k===19){ // kota: mundur malam / maju pagi / hujan normal
      put(S.kota,0,0,0)
      if(k===12){put(S.signSelama,0,16.5,-6.5)
        show(S.mamad,-3.8,0,4.2,16,F(n,['scared','oh','shock'])); up(S.mamad,16)
        show(S.satpamMuda,5.4-bp*1.6,0,1.8,-95,F(n,['neutral','oh','neutral'])); S.satpamMuda.walk(t*6.4,30); breathe(S.satpamMuda,1)
        crowd([['neutral','worried','oh'],['smile','oh','worried'],['neutral','oh','scared']],true); S.ibu.root.visible=false
        wide(-1)
      }else if(k===18){put(S.signMaju,0,16.5,-6.5)
        put(S.mobil,-11+bp*15,0,7.2,0,0.92); S.mobil.userData.wheels.forEach(w=>w.rotation.z+=0.3)
        put(S.kucing,-6+bp*6,0,3.0,0,0.9); S.kucing.position.y=Math.abs(Math.sin(t*7))*0.09
        show(S.mamad,-4.2,0,4.4,16,F(n,['oh','smile','happy'])); gest(S.mamad,14)
        show(S.besok,4.6,0,4.2,-16,F(n,['smile','oh','happy'])); gest(S.besok,-12)
        crowd([['smile','happy','smile'],['smile','oh','happy'],['neutral','smile','happy']],false); S.tini.root.visible=false
        cam([-5+bp*4,7.4,23-bp*1.5],[0,5.4,1],62)
      }else{
        put(S.kucing,-4+bp*7,0,3.2,0,0.9); S.kucing.position.y=Math.abs(Math.sin(t*7))*0.09
        show(S.mamad,-3.6,0,4.6,14,F(n,['oh','smile','happy'])); up(S.mamad,10)
        show(S.besok,4.8,0,4.4,-16,F(n,['smile','oh','smile'])); gest(S.besok,-12)
        crowd([['smile','oh','smile'],['oh','smile','happy'],['neutral','oh','smile']],false); S.tini.root.visible=false
        mid(1)
      }
    }else if(k===13||k===14){ // satpam muda = gue
      put(S.lobi,0,0,0); put(S.panel,7.6,0.2,-5.2,0,0.95)
      S.lobi.userData.doorL.position.x=-4.6; S.lobi.userData.doorR.position.x=4.6
      if(k===13){
        show(S.satpamMuda,2.2,0,4.8,-12,F(n,['neutral','determined','neutral'])); warn(S.satpamMuda,-10)
        show(S.mamad,-4.6,0,4.8,16,F(n,['oh','shock','scared'])); point(S.mamad,22)
        mid(1)
      }else{put(S.signItuGue,0,20.6,-6.5)
        show(S.mamad,-3.4,0,4.8,14,F(n,['shock','oh','scared'])); up(S.mamad,14)
        show(S.satpamMuda,3.6,0,4.4,-14,F(n,['neutral','oh','smirk'])); gest(S.satpamMuda,-10)
        if(n>=1)d.closeUp(S.satpamMuda,{side:-14,tight:1.05}); else mid(-1)
      }
    }else if(k===16||k===17){ // tekan 1 bersama + turun
      put(S.kabin,0,0,0); put(S.panel,6.8,0.2,-4.8,0,1.05)
      const shake=k===16?Math.sin(t*30)*0.05*bp:k===17?Math.sin(t*18)*0.04:0
      S.kabin.position.x=shake
      show(S.mamad,-3.6,0,4.6,16,F(n,['determined','oh','smile'])); point(S.mamad,28)
      show(S.besok,3.4,0,4.4,-18,F(n,['determined','oh','smile'])); point(S.besok,20)
      if(k===16)cam([-3+bp*2,6.8,21.5-bp*2.5],[0.8,6.2,-3],60) // push dua tangan ke tombol 1
      else cam([4-bp*3,7.6-bp*1.2,21-bp*2],[-1,7.5,-4],60) // turun: langit/atap lewat jendela
    }else{ // lobi pagi 20-22
      put(S.lobi,0,0,0); put(S.panel,7.6,0.2,-5.2,0,1.0)
      const open=k===20?0.3+bp*0.7:1
      S.lobi.userData.doorL.position.x=-2.6-open*2.2; S.lobi.userData.doorR.position.x=2.6+open*2.2
      if(k===20){
        show(S.mamad,-1.2+bp*1.2,0,1.5+bp*3.4,8,F(n,['oh','smile','happy'])); S.mamad.walk(t*6.8,30); breathe(S.mamad,1)
        show(S.besok,5.2,0,3.2,-16,F(n,['smile','oh','happy'])); gest(S.besok,-12)
        show(S.satpam,-5.4,0,4.6,16,F(n,['smile','happy','smile'])); gest(S.satpam,12)
        wide(-1)
      }else if(k===21){put(S.signHilang,0,20.6,-6.5)
        show(S.satpam,-5.6,0,4.9,16,F(n,['smile','happy','smile'])); gest(S.satpam,14)
        show(S.mamad,0.6,0,5.2,-6,F(n,['oh','smile','happy'])); point(S.mamad,18)
        mid(-1)
      }else{put(S.signNol,0,20.6,-6.5)
        show(S.mamad,-1.2,0,5.4,24,F(n,['oh','smirk','smile'])); shrug(S.mamad,30) // pura-pura tidak lihat
        show(S.satpam,-7.2,0,3.6,16,F(n,['smile','oh','smile'])); gest(S.satpam,12)
        if(n>=1){d.allowEmpty(); cam([2.2-bp*0.8,6.4,19.5-bp*2.5],[3.6,5.6,-3.8],56)} // extreme push tombol 0
        else mid(-1)
      }
    }
    S.all.forEach((c,i)=>{if(c.root.visible&&c.blink)c.blink(((t+i*1.31)%3.7)<0.12)})
    S.mood(k===12?'night':k>=17?'day':'night',[0,0,-2])
    S.tone=k>=17?'warm':'cool'; S.life.step(t); d.done()
  },
  render({renderer,scene,camera,state}){renderer.toneMapping=T.NoToneMapping; renderShot(renderer,scene,camera,{dof:state.dof})},
  overlay(env){grade(env.ctx,env.W,env.H,{look:env.state.tone??'cool',amount:env.state.tone==='warm'?0.35:0.45}); captions(env)},
}
