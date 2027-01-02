// Merge geometri statis per material (fase 2 optimasi render CPU).
// Set gang/warung terdiri dari ratusan box kecil; di SwiftShader biaya per
// draw call besar. Mesh statis dengan material sama digabung jadi satu,
// mesh animasi (animated roots) dan transparan dilewati.
import * as THREE from '../vendor/three.module.js';

export function mergeStatic(root, animatedRoots=[]){
  const skip=new Set();
  for(const r of animatedRoots)r.traverse(o=>skip.add(o));
  root.updateMatrixWorld(true);
  const byMat=new Map(),removable=[];
  root.traverse(o=>{
    if(!o.isMesh||skip.has(o))return;
    if(o.material&&o.material.transparent)return;
    if(!o.geometry||!o.geometry.attributes.position||!o.geometry.attributes.uv)return;
    const key=o.material.uuid;
    if(!byMat.has(key))byMat.set(key,{material:o.material,geos:[],cast:false,receive:false});
    const bucket=byMat.get(key);
    const g=o.geometry.clone().applyMatrix4(o.matrixWorld);
    bucket.geos.push(g);
    bucket.cast=bucket.cast||o.castShadow;
    bucket.receive=bucket.receive||o.receiveShadow;
    removable.push(o);
  });
  let merged=0,before=removable.length;
  for(const o of removable)o.parent?.remove(o);
  for(const bucket of byMat.values()){
    if(bucket.geos.length<2){
      // satu mesh: pasang kembali apa adanya lewat merged tunggal tetap aman
    }
    let vCount=0,iCount=0;
    for(const g of bucket.geos){
      vCount+=g.attributes.position.count;
      iCount+=g.index?g.index.count:g.attributes.position.count;
    }
    const pos=new Float32Array(vCount*3),nor=new Float32Array(vCount*3),uv=new Float32Array(vCount*2);
    const idx=new (vCount>65535?Uint32Array:Uint16Array)(iCount);
    let vo=0,io=0;
    for(const g of bucket.geos){
      pos.set(g.attributes.position.array,vo*3);
      if(g.attributes.normal)nor.set(g.attributes.normal.array,vo*3);
      uv.set(g.attributes.uv.array,vo*2);
      if(g.index){for(let i=0;i<g.index.count;i++)idx[io+i]=g.index.array[i]+vo;io+=g.index.count}
      else{for(let i=0;i<g.attributes.position.count;i++)idx[io+i]=vo+i;io+=g.attributes.position.count}
      vo+=g.attributes.position.count;
      g.dispose();
    }
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
    geo.setAttribute('normal',new THREE.BufferAttribute(nor,3));
    geo.setAttribute('uv',new THREE.BufferAttribute(uv,2));
    geo.setIndex(new THREE.BufferAttribute(idx,1));
    const mesh=new THREE.Mesh(geo,bucket.material);
    mesh.castShadow=bucket.cast;mesh.receiveShadow=bucket.receive;
    mesh.matrixAutoUpdate=false;
    root.add(mesh);merged++;
  }
  return{before,after:merged};
}
