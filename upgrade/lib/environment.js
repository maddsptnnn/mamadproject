// Modular Indonesian gang + warung environment (reusable set library, phase 1:
// gang padat + warung interior). Deterministic seed variation, procedural
// textures, layered foreground/midground/background, animated life details.
import * as THREE from '../vendor/three.module.js';
import {mat,texMat,TEX,box,cyl,sph,rng,clamp} from './materials.js';

export function buildGangWarung(seed=42){
  const r=rng(seed),g=new THREE.Group(),animated=[],obstacles=[],clearance=[];
  // Fase 2 (revisi Achmad): bangunan lebih tinggi. Tokoh blocky tinggi ~5.8 unit,
  // jadi semua elemen di atas kepala (header/kanopi/papan/banner/jemuran/atap)
  // wajib mulai di atas 6.6 unit dan terdaftar di `clearance` untuk QC head-clearance.
  const addClear=(x0,y0,z0,x1,y1,z1,label)=>clearance.push({min:new THREE.Vector3(x0,y0,z0),max:new THREE.Vector3(x1,y1,z1),label});
  const addObs=(x0,y0,z0,x1,y1,z1)=>obstacles.push({min:new THREE.Vector3(x0,y0,z0),max:new THREE.Vector3(x1,y1,z1)});

  // ---- ground: asphalt gang + paving edges + drain + puddle
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(30,76),texMat(TEX.asphalt(7,[3,8])));
  ground.rotation.x=-Math.PI/2;ground.position.set(1,0,-9);ground.receiveShadow=true;g.add(ground);
  for(const sx of[-1,1]){
    const pav=new THREE.Mesh(new THREE.PlaneGeometry(1.7,72),texMat(TEX.paving(9,[1,24])));
    pav.rotation.x=-Math.PI/2;pav.position.set(sx*3.35,.035,-9);pav.receiveShadow=true;g.add(pav);
    box(g,.34,.09,72,mat('#6d6a62'),sx*2.42,.045,-9);                    // curb
    const drain=box(g,.5,.03,72,mat('#33363c'),sx*2.05,.015,-9);drain.receiveShadow=true;
  }
  const puddle=new THREE.Mesh(new THREE.CircleGeometry(1.25,22),
    new THREE.MeshLambertMaterial({color:'#5f87a0',transparent:true,opacity:.42,emissive:'#2c4a5e',emissiveIntensity:.3}));
  puddle.rotation.x=-Math.PI/2;puddle.position.set(-1.6,.025,-4.6);puddle.scale.set(.72,1.25,1);g.add(puddle);

  // ---- house fronts both sides (varied colour/material/height, seeded)
  const wallCols=['#e8d9b8','#d9e4d0','#f0c9a8','#cfdde8','#e6cfc0','#d8cfe0','#f2e3c2'];
  function houseFront(sx,z,w,h,opts={}){
    const grp=new THREE.Group();grp.position.set(sx*4.25,0,z);grp.rotation.y=sx>0?-Math.PI/2:Math.PI/2;g.add(grp);
    const col=opts.col||wallCols[Math.floor(r()*wallCols.length)];
    const wallMat=opts.brick?texMat(TEX.brick('#a8543c',5+Math.floor(r()*9),[2,1.4]))
                            :texMat(TEX.plaster(col,3+Math.floor(r()*19),[2,1.4]));
    box(grp,w,h,.5,wallMat,0,h/2,-.25,{cast:false});
    box(grp,w,.75,.62,mat('#7a6a58'),0,.37,-.2);                           // skirting
    // roof overhang + corrugated sheet
    const roof=box(grp,w+.9,.14,2.9,texMat(TEX.corrugated(opts.roof||'#8a5a4a',15,[4,1])),0,h+.42,.75,{cast:true});
    roof.rotation.x=.32;
    // door
    const dx=(r()-.5)*w*.45;
    // pintu proporsional tokoh 5.8 unit: daun 6.2 tinggi, kusen 6.55
    box(grp,2.15,6.55,.1,mat('#f0e8d8'),dx,3.27,.01);
    box(grp,1.9,6.2,.14,texMat(TEX.wood(opts.door||'#6b4a2e',11,[1,2])),dx,3.1,.06);
    box(grp,1.5,1.7,.05,mat('#9fd0e8',{emissive:'#4a7a9a',emissiveIntensity:.25}),dx,4.9,.15);
    sph(grp,.09,mat('#c9a227'),dx+.68,3.0,.18);
    box(grp,2.3,.18,1.0,mat('#9a958a'),dx,.09,.55);                        // step
    const canopyH=box(grp,2.7,.12,1.35,texMat(TEX.awning('#b8543c','#f4ead2',[2,1])),dx,6.95,.72,{cast:true});
    canopyH.rotation.x=.22;
    // windows with frames, glass, curtains, bars
    const nw=opts.windows??2;
    for(const wyBase of[4.55,h-2.35]){                                     // lantai 1 + lantai 2
      if(wyBase>h-1.2)continue;
      for(let i=0;i<nw;i++){const wx=-w/2+ (i+1)*(w/(nw+1)) + (Math.abs(dx)<1.7&&wyBase<6?1.7:0);
        if(Math.abs(wx-dx)<1.85&&wyBase<6)continue;
        const wy=wyBase+(r()-.5)*.25;
        box(grp,1.6,2.15,.12,mat('#f4efe2'),wx,wy,.04);
        box(grp,1.4,1.95,.06,new THREE.MeshLambertMaterial({color:'#9fd0e8',emissive:'#4a7a9a',emissiveIntensity:.28}),wx,wy,.1);
        box(grp,.08,1.95,.08,mat('#f4efe2'),wx,wy,.13);box(grp,1.4,.08,.08,mat('#f4efe2'),wx,wy,.13);
        const curt=box(grp,.58,1.85,.05,texMat(TEX.fabric(['#e88ca0','#8fc7a8','#f2d38a'][Math.floor(r()*3)],21,[1,2])),wx-.36,wy,.16);
        animated.push({o:curt,f:(t)=>{curt.rotation.y=Math.sin(t*1.6+wx+wy)*.09}});
        box(grp,1.85,.14,.45,mat('#8a7a66'),wx,wy-1.16,.2);                // sill
        if(r()>.5)plant(grp,wx+.55,wy-1.1,.32,.6);                          // pot on sill
      }
    }
    box(grp,w,.22,.58,mat('#8a7a66'),0,6.85,-.18);                       // garis lantai 2
    // AC unit / vent / pipes detail
    if(r()>.4){box(grp,1.2,.9,.55,mat('#d8dde2'),w/2-1.1,h-1.35,.3,{cast:true});
      for(let i=0;i<4;i++)box(grp,1.02,.07,.04,mat('#9aa2ac'),w/2-1.1,h-1.6+i*.18,.6)}
    cyl(grp,.07,.07,h,mat('#b8bcc2'),-w/2+.35,h/2,.12,{seg:8});            // drain pipe
    addObs(sx>0?4.25:-9.5,0,z-w/2,sx>0?9.5:-4.25,h,z+w/2);
    addClear(sx>0?2.7:-4.3,h-.15,z-w/2-.4,sx>0?4.3:-2.7,h+1.1,z+w/2+.4,'atap rumah');
    addClear(sx>0?3.2:-4.3,6.72,z+dx-1.35,sx>0?4.3:-3.2,7.25,z+dx+1.35,'kanopi pintu rumah');
    return grp;
  }
  function plant(parent,x,y,z,s=1){
    const p=new THREE.Group();p.position.set(x,y,z);p.scale.setScalar(s);parent.add(p);
    cyl(p,.3,.22,.42,mat('#b85c38'),0,.21,0,{cast:true});
    const leaves=new THREE.Group();leaves.position.y=.42;p.add(leaves);
    for(let i=0;i<7;i++){const a=i/7*6.28,lf=sph(leaves,.3,mat(i%2?'#2e8a4a':'#3aa85c'),
      Math.cos(a)*.3,.34+ (i%3)*.14,Math.sin(a)*.3,{cast:true});lf.scale.set(1,.62,1)}
    animated.push({o:leaves,f:(t)=>{leaves.rotation.z=Math.sin(t*1.8+x*2+z)*.045;leaves.rotation.x=Math.cos(t*1.5+z)*.035}});
    return p;
  }
  // left side houses, right side houses except warung slot z in [2.2, 8.2]
  houseFront(-1,-11,7,9.3);houseFront(-1,-4.2,6.4,8.5,{brick:true});houseFront(-1,2.4,6.6,9.9);
  houseFront(-1,9.4,7,8.8);houseFront(-1,16,6,9.5);
  houseFront(-1,-17.8,6.8,9.6,{brick:true});houseFront(-1,-24.6,7,8.7);houseFront(-1,-31.4,6.6,9.8);
  houseFront(1,-18.2,6.6,8.9);houseFront(1,-25,7,9.7);houseFront(1,-31.8,6.6,9.1,{brick:true});
  houseFront(1,-11.5,7,9.0);houseFront(1,-4.8,6.2,9.7,{brick:true});houseFront(1,11.6,6.8,9.2);houseFront(1,17.5,6,8.6);
  // distant background blocks + skyline (depth layer)
  for(let i=0;i<9;i++){const bx=-16+i*4.2+(r()-.5)*2,bh=13+r()*12;
    box(g,3.6,bh,3.6,texMat(TEX.plaster(wallCols[i%wallCols.length],30+i,[1,2])),bx,bh/2,-40-r()*5);
    for(let wy=3;wy<bh-1;wy+=2.6)for(let wx=-1;wx<=1;wx++)
      if(r()>.35)box(g,.55,.8,.06,mat('#bfe0f2',{emissive:'#5a86a8',emissiveIntensity:.3}),bx+wx*1.1,wy,-38.1-r()*5)}
  // clouds (flat white puffs drifting)
  for(let i=0;i<6;i++){const cl=new THREE.Group();cl.position.set(-14+r()*28,18+r()*5,-20-r()*10);g.add(cl);
    for(let k=0;k<4;k++)sph(cl,1.1+r()*.9,mat('#ffffff'),k*1.3-2,r()*.5,0).scale.y=.55;
    const sp=.12+r()*.15,x0=cl.position.x;
    animated.push({o:cl,f:(t)=>{cl.position.x=x0+((t*sp)%8)}})}

  // ---- poles + sagging cables across gang
  const poleXs=[[-3.7,-22],[3.7,-15.5],[-3.7,-8.5],[3.7,-1.5],[-3.7,5.5],[3.7,12]];
  const poleTops=[];
  for(const[px,pz]of poleXs){
    cyl(g,.14,.18,11.9,mat('#5c5148'),px,5.95,pz,{cast:true,seg:9});
    box(g,1.9,.14,.14,mat('#5c5148'),px,11.0,pz,{cast:true});
    box(g,.6,.9,.45,mat('#3c4148'),px+.38,9.7,pz);                          // transformer box
    poleTops.push(new THREE.Vector3(px,11.05,pz));
    const lampArm=box(g,1.25,.1,.1,mat('#3c4148'),px+(px<0?.6:-.6),10.35,pz);
    const bulb=sph(g,.19,mat('#fff2c8',{emissive:'#ffca6a',emissiveIntensity:.5}),px+(px<0?1.2:-1.2),10.2,pz);
  }
  const cableMat=new THREE.LineBasicMaterial({color:'#22242a'});
  function cable(a,b,sag=.85){
    const mid=a.clone().lerp(b,.5);mid.y-=sag;
    const curve=new THREE.QuadraticBezierCurve3(a,mid,b);
    const geo=new THREE.BufferGeometry().setFromPoints(curve.getPoints(20));
    g.add(new THREE.Line(geo,cableMat));
  }
  for(let i=0;i<poleTops.length-1;i++){cable(poleTops[i],poleTops[i+1],.95);cable(poleTops[i].clone().add(new THREE.Vector3(.7,-.25,0)),poleTops[i+1].clone().add(new THREE.Vector3(-.7,-.25,0)),1.15)}
  cable(poleTops[0],new THREE.Vector3(-4.2,9.4,-14),.7);cable(poleTops[3],new THREE.Vector3(4.2,9.2,17),.7);

  // ---- laundry line across gang (swaying clothes)
  function laundry(z,y=8.8){
    cable(new THREE.Vector3(-4.2,y,z),new THREE.Vector3(4.2,y+.25,z),.55);
    const cols=['#e2574c','#f2f2f2','#3a6fd8','#f2b233','#7fd68a','#e87fb0'];
    for(let i=0;i<6;i++){const x=-3.1+i*1.22,sagY=y+.12-Math.sin((x+4.2)/8.4*Math.PI)*.55;
      const cloth=new THREE.Group();cloth.position.set(x,sagY,z);g.add(cloth);
      box(cloth,.92,1.05,.05,texMat(TEX.fabric(cols[i%6],40+i,[1,1])),0,-.55,0,{cast:true});
      box(cloth,.92,.14,.06,mat('#ffffff'),0,-.06,0);
      animated.push({o:cloth,f:(t)=>{cloth.rotation.x=Math.sin(t*1.7+i*1.3)*.13;cloth.rotation.z=Math.cos(t*1.3+i)*.05}})}
    addClear(-3.7,y-1.75,z-.35,3.7,y+.35,z+.35,'jemuran');
  }
  laundry(-6.2,8.75);laundry(-11.5,9.05);laundry(-19,8.9);laundry(-26.5,9.1);

  // ---- street props: gerobak, motor parkir, crates, bins, banner, plants
  function gerobak(x,z,ry,signText){
    const gr=new THREE.Group();gr.position.set(x,0,z);gr.rotation.y=ry;g.add(gr);
    box(gr,2.3,1.05,1.15,texMat(TEX.wood('#7a5230',11,[2,1])),0,1.12,0,{cast:true});
    box(gr,2.45,.1,1.3,mat('#5c3d22'),0,1.7,0);
    const glass=box(gr,1.5,.85,.95,new THREE.MeshLambertMaterial({color:'#cfeaf2',transparent:true,opacity:.38}),-.25,2.18,0);
    box(gr,1.56,.08,1.0,mat('#3c4148'),-.25,2.64,0);
    for(let i=0;i<5;i++)sph(gr,.17,mat(['#f2e3c2','#e8a85c','#d86a4a','#f2f2f2','#a8d88a'][i]),-.75+i*.27,1.92,.18);
    cyl(gr,.34,.34,.72,mat('#b8bcc2'),.78,2.1,0,{cast:true});              // dandang
    cyl(gr,.36,.36,.1,mat('#8d939e'),.78,2.5,0);
    for(const sx of[-1,1]){const w=cyl(gr,.44,.44,.12,mat('#26282e'),sx*.85,.44,.62,{rx:Math.PI/2,cast:true});
      cyl(gr,.16,.16,.14,mat('#c9ccd2'),sx*.85,.44,.62,{rx:Math.PI/2})}
    box(gr,.09,.95,.09,mat('#5c3d22'),-1.02,.48,-.42,{rz:.16});box(gr,.09,.95,.09,mat('#5c3d22'),1.02,.48,-.42,{rz:-.16});
    const canopy=box(gr,2.9,.08,1.95,texMat(TEX.awning('#e2574c','#f4ead2',[2,1])),0,6.85,0,{cast:true});canopy.rotation.x=.1;
    for(const sx of[-1,1]){cyl(gr,.05,.05,5.1,mat('#6d6a62'),sx*1.3,4.3,.8,{seg:7});cyl(gr,.05,.05,5.1,mat('#6d6a62'),sx*1.3,4.3,-.8,{seg:7})}
    const sign=new THREE.Mesh(new THREE.PlaneGeometry(2.1,.66),
      new THREE.MeshLambertMaterial({map:TEX.sign(signText,'#8a2a1e','#ffe9a8')}));
    sign.position.set(0,1.14,.6);gr.add(sign);
    // steam from dandang (deterministic puffs)
    for(let i=0;i<4;i++){const st=sph(gr,.14,new THREE.MeshLambertMaterial({color:'#ffffff',transparent:true,opacity:.4}),.78,2.7,0);
      animated.push({o:st,f:(t)=>{const k=((t*.55+i*.25)%1);st.position.y=2.62+k*.85;st.position.x=.78+Math.sin(t*2+i)*.07*k;
        st.scale.setScalar(.7+k*1.5);st.material.opacity=.42*(1-k)}})}
    return gr;
  }
  gerobak(-3.3,-8.9,Math.PI/2,'BAKSO SAPI');addClear(-4.4,6.55,-10.5,-2.2,7.15,-7.3,'kanopi gerobak bakso');
  gerobak(3.15,13.5,-Math.PI/2,'ES TEH');addClear(2.0,6.55,11.9,4.3,7.15,15.1,'kanopi gerobak es teh');
  function motor(x,z,ry,col='#c23a30'){
    const m=new THREE.Group();m.position.set(x,0,z);m.rotation.y=ry;g.add(m);
    const wheels=[];
    for(const wz of[-.78,.78]){const w=cyl(m,.4,.4,.17,mat('#22242a'),0,.4,wz,{rz:Math.PI/2,cast:true});wheels.push(w);
      cyl(m,.17,.17,.19,mat('#c9ccd2'),0,.4,wz,{rz:Math.PI/2})}
    box(m,.52,.5,1.7,mat(col),0,.78,0,{cast:true});
    box(m,.58,.34,.85,mat('#2b2e35'),0,1.08,-.38,{cast:true});              // seat
    box(m,.5,.62,.16,mat(col),0,1.05,.82,{rx:-.32,cast:true});              // front shield
    cyl(m,.05,.05,.95,mat('#3c4148'),0,1.52,.72,{rz:Math.PI/2,seg:7});     // handlebar
    sph(m,.13,mat('#fff2c8',{emissive:'#ffca6a',emissiveIntensity:.65}),0,1.28,.94);
    box(m,.44,.4,.55,mat(col),0,.98,-1.02,{cast:true});                     // rear box
    m.userData.wheels=wheels;return m;
  }
  motor(-3.35,4.6,.12,'#2f6fd0');motor(3.4,-6.8,-.08,'#22242c');motor(-3.4,12.8,.2,'#c23a30');
  const movingMotor=motor(2.55,-17,0,'#1f9e6a');                           // rider added by crowd module
  for(let i=0;i<7;i++){const sx=i%2?1:-1;plant(g,sx*3.75,0,-10+i*3.6+(r()-.5),1.05+r()*.5)}
  for(let i=0;i<5;i++){const sx=i%2?-1:1,x=sx*3.8,z=-8.5+i*5.2;
    box(g,.78,.62,.78,texMat(TEX.wood('#9a7248',23,[1,1])),x,.31,z,{ry:r()*.5,cast:true});
    if(i%2)box(g,.66,.55,.66,texMat(TEX.wood('#86643e',24,[1,1])),x,.9,z,{ry:r()*.6,cast:true})}
  cyl(g,.42,.36,1.05,mat('#2e7a55'),-3.8,.53,7.6,{cast:true});             // trash bin
  cyl(g,.45,.45,.1,mat('#256b4a'),-3.8,1.1,7.6);
  // banner across gang
  const banner=new THREE.Mesh(new THREE.PlaneGeometry(7.6,1.05),
    new THREE.MeshLambertMaterial({map:TEX.sign('GANG MELATI','#173f7a','#ffffff','RT 04 · RW 07'),side:THREE.DoubleSide}));
  banner.position.set(0,8.75,-12.5);addClear(-3.9,8.15,-12.75,3.9,9.35,-12.25,'banner gang');g.add(banner);
  animated.push({o:banner,f:(t)=>{banner.rotation.y=Math.sin(t*1.1)*.045}});
  for(let i=0;i<4;i++){const p=new THREE.Mesh(new THREE.PlaneGeometry(.85,1.15),
    new THREE.MeshLambertMaterial({map:TEX.poster(19+i*3)}));
    p.position.set(i%2?4.18:-4.18,3.3,[-7,-2.6,1.8,12.6][i]);p.rotation.y=i%2?-Math.PI/2:Math.PI/2;p.rotation.z=(r()-.5)*.09;g.add(p)}

  // ================= WARUNG (open front on right, interior real room) =================
  const W=new THREE.Group();g.add(W);
  const wx0=4.25,wx1=10.6,wz0=2.2,wz1=8.4,wh=8.7;                          // interior bounds
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(wx1-wx0,wz1-wz0),texMat(TEX.tiles('#d8e2da',13,[3,3])));
  floor.rotation.x=-Math.PI/2;floor.position.set((wx0+wx1)/2,.045,(wz0+wz1)/2);floor.receiveShadow=true;W.add(floor);
  const wallIn=texMat(TEX.plaster('#f2e4c4',31,[3,1.4])),wallIn2=texMat(TEX.plaster('#d9e8d8',33,[3,1.4]));
  box(W,.4,wh,wz1-wz0,wallIn,wx1,wh/2,(wz0+wz1)/2);                        // back wall
  box(W,wx1-wx0,wh,.4,wallIn2,(wx0+wx1)/2,wh/2,wz0);                       // side wall A
  box(W,wx1-wx0,wh,.4,wallIn2,(wx0+wx1)/2,wh/2,wz1);                       // side wall B
  // front facade with wide opening (pillars + header), sign + awning
  box(W,.45,wh,.8,texMat(TEX.brick('#b05c3c',8,[1,1.4])),wx0,wh/2,wz0+.4,{cast:true});
  box(W,.45,wh,.8,texMat(TEX.brick('#b05c3c',9,[1,1.4])),wx0,wh/2,wz1-.4,{cast:true});
  box(W,.45,1.5,wz1-wz0,texMat(TEX.plaster('#f2e4c4',35,[3,.6])),wx0,wh-.75,(wz0+wz1)/2,{cast:true}); // header bawah di 7.2, di atas kepala 5.8
  const wsign=new THREE.Mesh(new THREE.PlaneGeometry(5.6,1.3),
    new THREE.MeshLambertMaterial({map:TEX.sign('WARUNG MAKAN','#14532d','#ffd94a','BU LASTRI · BUKA TIAP HARI')}));
  wsign.position.set(wx0-.28,6.92,(wz0+wz1)/2);wsign.rotation.y=-Math.PI/2;W.add(wsign);
  const awn=box(W,2.1,.1,wz1-wz0-.6,texMat(TEX.awning('#1f8a70','#f4ead2',[1,4])),wx0-.95,7.15,(wz0+wz1)/2,{cast:true}); // tepi terendah ~6.8
  awn.rotation.z=.3;
  for(const pz of[wz0+.5,wz1-.5]){const br=box(W,1.7,.09,.09,mat('#4a4e56'),wx0-.75,6.55,pz);br.rotation.z=-.62} // bracket kanopi, tanpa tiang di jalur kamera
  addClear(wx0-.35,7.15,wz0,wx0+.35,wh,wz1,'header warung');
  addClear(wx0-2.05,6.72,wz0+.25,wx0+.15,7.55,wz1-.25,'kanopi warung');
  addClear(wx0-.45,6.27,(wz0+wz1)/2-2.85,wx0-.1,7.57,(wz0+wz1)/2+2.85,'papan warung');
  // ceiling beams + hanging lamps (no full ceiling: camera/light access, still reads as room)
  for(let i=0;i<4;i++)box(W,wx1-wx0,.26,.34,texMat(TEX.wood('#6b4a2e',11,[3,1])),(wx0+wx1)/2,wh-.14,wz0+.8+i*1.55);
  const lampLights=[];
  for(const[lx,lz]of[[5.5,4.1],[5.5,6.9],[8.9,5.3]]){
    cyl(W,.03,.03,1.25,mat('#33363c'),lx,wh-.75,lz,{seg:6});
    const shade=cyl(W,.18,.5,.46,mat('#1f6a55'),lx,wh-1.55,lz,{seg:14,cast:true});
    sph(W,.17,mat('#fff0bc',{emissive:'#ffc46a',emissiveIntensity:1.5}),lx,wh-1.8,lz);
    addClear(lx-.55,wh-1.85,lz-.55,lx+.55,wh-1.25,lz+.55,'lampu gantung warung');
    const pl=new THREE.PointLight('#ffc98a',18,11,1.9);pl.position.set(lx,wh-1.95,lz);W.add(pl);lampLights.push(pl);
  }
  // counter with glass display + food, stools in front
  const counter=new THREE.Group();counter.position.set(8.75,0,5.3);W.add(counter);
  box(counter,1.05,1.68,4.6,texMat(TEX.wood('#8a5f36',11,[1,3])),0,.84,0,{cast:true});
  box(counter,1.3,.1,4.85,texMat(TEX.wood('#6b4a2e',12,[1,3])),0,1.73,0,{cast:true});
  const display=box(counter,.85,1.05,3.4,new THREE.MeshLambertMaterial({color:'#d8f0f4',transparent:true,opacity:.32}),-.05,2.3,-.3);
  box(counter,.9,.07,3.45,mat('#3c4148'),-.05,2.86,-.3);
  const foodCols=['#e8a85c','#c23a30','#7fd68a','#f2e3c2','#d86a4a','#a86a34'];
  for(let i=0;i<12;i++)sph(counter,.17,mat(foodCols[i%6]),-.05+(i%2?.16:-.16),1.98+Math.floor(i/6)*.44,-1.75+(i%6)*.55);
  for(let i=0;i<4;i++){cyl(counter,.3,.26,.5,mat(foodCols[i]),.1,1.86,1.35+i*.0+ (i-1.5)*.0,{seg:12});
    cyl(counter,.3,.26,.5,mat(foodCols[(i+2)%6]),.1,1.86,1.1+i*.42,{seg:12})}
  sph(counter,.34,mat('#f7f7f7'),-.25,1.95,2.0);                           // rice mound
  const stools=[];
  for(let i=0;i<4;i++){const sz=3.7+i*1.08;
    cyl(W,.42,.42,.12,mat(i%2?'#c23a30':'#2f6fd0'),7.55,1.14,sz,{cast:true,seg:14});
    cyl(W,.07,.07,1.08,mat('#8d939e'),7.55,.56,sz,{seg:8});
    cyl(W,.34,.38,.07,mat('#6d727c'),7.55,.05,sz,{seg:12});stools.push([7.55,sz])}
  // tables + chairs + cups (foreground/midground inside)
  function tableSet(x,z){
    const t=new THREE.Group();t.position.set(x,0,z);W.add(t);
    box(t,1.7,.1,1.15,texMat(TEX.wood('#9a7248',23,[1,1])),0,1.12,0,{cast:true});
    for(const[lx,lz]of[[-.72,-.42],[.72,-.42],[-.72,.42],[.72,.42]])box(t,.1,1.1,.1,mat('#5c4630'),lx,.56,lz);
    cyl(t,.13,.1,.24,mat('#f4f4f4'),-.4,1.3,.2,{seg:10});cyl(t,.13,.1,.24,mat('#e2574c'),.35,1.3,-.18,{seg:10});
    cyl(t,.3,.22,.09,mat('#ffffff'),.05,1.22,.28,{seg:14});
    for(const sx of[-1,1]){box(t,.62,.09,.62,mat('#7a5a3a'),sx*1.25,.78,0,{cast:true});
      box(t,.62,.85,.09,mat('#7a5a3a'),sx*1.52,1.2,0);box(t,.09,.78,.09,mat('#5c4630'),sx*1.25,.39,.22);box(t,.09,.78,.09,mat('#5c4630'),sx*1.25,.39,-.22)}
  }
  tableSet(6.0,3.35);tableSet(6.0,7.35);
  // shelves with jars on back wall, menu board, fridge, fan, calendar
  for(let sh=0;sh<4;sh++){box(W,.5,.09,4.6,texMat(TEX.wood('#7a5230',11,[1,3])),10.25,2.9+sh*1.05,5.3);
    for(let i=0;i<7;i++){cyl(W,.18,.18,.5,mat(foodCols[(i+sh)%6]),10.25,3.2+sh*1.05,3.5+i*.6,{seg:10});
      cyl(W,.19,.19,.08,mat('#3c4148'),10.25,3.49+sh*1.05,3.5+i*.6,{seg:10})}}
  const menu=new THREE.Mesh(new THREE.PlaneGeometry(2.5,1.7),
    new THREE.MeshLambertMaterial({map:TEX.sign('MENU','#26282e','#ffffff','NASI · AYAM · ES TEH')}));
  menu.position.set(10.36,4.9,7.35);menu.rotation.y=-Math.PI/2;W.add(menu);
  box(W,1.25,3.9,1.15,mat('#cfe0e8'),9.9,1.95,3.05,{cast:true});           // fridge
  box(W,.06,2.4,.08,mat('#8d939e'),9.24,2.3,2.72);
  box(W,1.05,.6,.04,mat('#e2574c'),9.25,3.25,3.05);
  const fan=new THREE.Group();fan.position.set(7.4,5.9,wz1-.45);W.add(fan);
  cyl(fan,.09,.09,.5,mat('#3c4148'),0,0,.2,{rx:Math.PI/2,seg:8});
  const blades=new THREE.Group();fan.add(blades);
  for(let i=0;i<3;i++){const bl=box(blades,.34,.95,.05,mat('#d8dde2'),0,.5,0);const hold=new THREE.Group();
    hold.rotation.z=i*2.09;hold.add(bl);bl.position.y=.5;blades.add(hold)}
  cyl(fan,.5,.5,.05,mat('#9aa2ac'),0,0,-.06,{rx:Math.PI/2,seg:20});
  animated.push({o:blades,f:(t)=>{blades.rotation.z=t*11}});
  const cal=new THREE.Mesh(new THREE.PlaneGeometry(.95,1.3),new THREE.MeshLambertMaterial({map:TEX.poster(27)}));
  cal.position.set(6.4,4.3,wz0+.22);W.add(cal);
  // back window with curtain
  box(W,.12,2.3,1.9,mat('#f4efe2'),wx1-.18,4.7,3.4);
  box(W,.06,2.1,1.7,new THREE.MeshLambertMaterial({color:'#a8d4ea',emissive:'#5a86a8',emissiveIntensity:.4}),wx1-.22,4.7,3.4);
  const wcurt=box(W,.05,2.05,.8,texMat(TEX.fabric('#f2d38a',21,[1,2])),wx1-.3,4.7,3.0);
  animated.push({o:wcurt,f:(t)=>{wcurt.rotation.x=Math.sin(t*1.9)*.07}});
  plant(W,4.85,0,2.75,1.35);plant(W,4.85,0,7.9,1.2);
  addObs(wx1-.2,0,wz0,wx1+.4,wh,wz1);addObs(wx0,0,wz0,wx1,wh,wz0+.2);addObs(wx0,0,wz1-.2,wx1,wh,wz1);
  addObs(8.1,0,2.9,9.45,2.95,7.7);                                            // counter

  return{group:g,animated,obstacles,clearance,movingMotor,
    anchors:{door:new THREE.Vector3(wx0,0,5.3),counter:new THREE.Vector3(7.55,0,5.3),
      seller:new THREE.Vector3(9.5,0,5.3),stools}};
}

// lighting presets (structure for pagi/siang/sore/malam/horor; pagi used in MVP)
export const LIGHT_PRESETS={
  pagi:{sky:'#a8d8f2',fog:'#cfe8f2',hemiSky:'#dff2ff',hemiGround:'#8a9a72',hemi:1.05,
        sun:'#ffe3b0',sunI:2.5,sunPos:[-14,20,-9],fill:'#bcd8ff',fillI:.5,ambient:.32},
  siang:{sky:'#8fcdf5',fog:'#cfeaf8',hemiSky:'#eaf7ff',hemiGround:'#93a87e',hemi:1.15,
        sun:'#fff3da',sunI:2.9,sunPos:[-7,30,6],fill:'#cfe6ff',fillI:.45,ambient:.3},
  sore:{sky:'#f7c98a',fog:'#f2d3a8',hemiSky:'#ffe0b8',hemiGround:'#7a6a58',hemi:.85,
        sun:'#ffb066',sunI:2.4,sunPos:[-24,9,-6],fill:'#a8bce8',fillI:.35,ambient:.26},
  malam:{sky:'#16233f',fog:'#1c2c4a',hemiSky:'#33507e',hemiGround:'#2a2f3a',hemi:.55,
        sun:'#8fb4ff',sunI:.8,sunPos:[12,22,-14],fill:'#5a6fb8',fillI:.3,ambient:.2},
  horor:{sky:'#101c2c',fog:'#14263a',hemiSky:'#2a4a6e',hemiGround:'#1e242e',hemi:.5,
        sun:'#7fb0e8',sunI:1.0,sunPos:[16,18,-18],fill:'#44608e',fillI:.35,ambient:.16},
};
export function applyLighting(scene,presetName='pagi'){
  const p=LIGHT_PRESETS[presetName];
  scene.background=new THREE.Color(p.sky);
  scene.fog=new THREE.Fog(p.fog,34,78);
  const hemi=new THREE.HemisphereLight(p.hemiSky,p.hemiGround,p.hemi);scene.add(hemi);
  const amb=new THREE.AmbientLight('#ffffff',p.ambient);scene.add(amb);
  const sun=new THREE.DirectionalLight(p.sun,p.sunI);
  sun.position.set(...p.sunPos);sun.castShadow=true;
  const shSize=+(new URLSearchParams(location.search).get('shadow')||1536);sun.shadow.mapSize.set(shSize,shSize);
  Object.assign(sun.shadow.camera,{left:-18,right:18,top:24,bottom:-16,near:2,far:80});
  sun.shadow.bias=-0.0007;sun.shadow.normalBias=.03;sun.shadow.radius=2;
  sun.target.position.set(1,0,2);scene.add(sun,sun.target);
  const fill=new THREE.DirectionalLight(p.fill,p.fillI);fill.position.set(16,12,20);scene.add(fill);
  const rim=new THREE.DirectionalLight('#ffe8c0',.55);rim.position.set(6,14,-22);scene.add(rim);
  return{sun,hemi,fill,rim,preset:p};
}
