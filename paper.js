// Shared cardstock, die-cut shapes, and folded surfaces. All dimensions are scene units.
'use strict';
const T = THREE, PI = Math.PI, TAU = 2 * PI;
const canvas = document.querySelector('.scene');
const renderer = new T.WebGLRenderer({canvas, antialias:true, alpha:true, powerPreference:'high-performance'});
renderer.setClearColor(0,0);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFShadowMap;
const stage = new T.Scene();
const camera = new T.OrthographicCamera(-4.95,4.95,4.95,-4.95,.1,70);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let seed = 20261225;
function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function sheetTexture(){
  const c=document.createElement('canvas'); c.width=c.height=384;
  const ctx=c.getContext('2d'), pixels=ctx.createImageData(384,384);
  const grid=Array.from({length:48*48},()=>random());
  function noise(x,y){const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j;
    const at=(a,b)=>grid[(a%48)+48*(b%48)];
    return (1-v)*((1-u)*at(i,j)+u*at(i+1,j))+v*((1-u)*at(i,j+1)+u*at(i+1,j+1));}
  for(let y=0;y<384;y++)for(let x=0;x<384;x++){
    const p=(384*y+x)*4;
    const value=222+30*(random()-.5)+32*(noise(x/8,y/8)-.5)+16*(noise(x/3,y/3)-.5);
    pixels.data.set([value+3,value+1,value,255],p);
  }
  ctx.putImageData(pixels,0,0);
  for(let i=0;i<6200;i++){
    const x=random()*384,y=random()*384,len=1.3+random()**2*13,angle=random()*TAU;
    const dx=Math.cos(angle)*len,dy=Math.sin(angle)*len;
    ctx.strokeStyle=random()<.5?'rgba(255,252,236,.62)':'rgba(88,73,48,.29)';
    ctx.lineWidth=.52+random()*.92;ctx.beginPath();ctx.moveTo(x,y);
    ctx.quadraticCurveTo(x+dx*.6-dy*.13,y+dy*.6+dx*.13,x+dx,y+dy);ctx.stroke();
  }
  document.body.style.setProperty('--fibre','url('+c.toDataURL()+')');
  const tex=new T.CanvasTexture(c); tex.colorSpace=T.SRGBColorSpace;
  tex.wrapS=tex.wrapT=T.RepeatWrapping; tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
  tex.repeat.set(.64,.64);return tex;
}
const grain=sheetTexture(), pulp=grain.clone();pulp.colorSpace=T.NoColorSpace;
const stockCache=new Map();
function stock(hex){if(!stockCache.has(hex))stockCache.set(hex,new T.MeshStandardMaterial({color:hex,map:grain,bumpMap:pulp,bumpScale:.024,roughness:1,metalness:0,side:T.DoubleSide}));return stockCache.get(hex)}
const red=stock('#d2442d'),rouge=stock('#ad3023'),gold=stock('#f4ad35'),honey=stock('#e59721'),ivory=stock('#fff0cd'),cream=stock('#ffe0a1'),kraft=stock('#ba773b'),bark=stock('#80502f'),ink=stock('#523329'),pink=stock('#f29b79');
function group(parent,x=0,y=0,z=0){const o=new T.Group();o.position.set(x,y,z);parent.add(o);return o}
function mesh(parent,geo,mat,x=0,y=0,z=0){const o=new T.Mesh(geo,mat);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o}
function path(start,segments){const s=new T.Shape();s.moveTo(...start);for(const a of segments){if(a.length===2)s.lineTo(...a);else if(a.length===4)s.quadraticCurveTo(...a);else s.bezierCurveTo(...a)}s.closePath();return s}
function cut(p,s,m,d=.045,x=0,y=0,z=0){const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSegments:1,bevelThickness:.007,bevelSize:.007,curveSegments:9});g.translate(0,0,-d/2);return mesh(p,g,m,x,y,z)}
function oval(p,x,y,z,rx,ry,m,d=.04){const s=new T.Shape();s.absellipse(0,0,rx,ry,0,TAU,false,0);return cut(p,s,m,d,x,y,z)}
function rect(p,x,y,z,w,h,d,m){return mesh(p,new T.BoxGeometry(w,h,d),m,x,y,z)}
function cord(p,points,m,r=.022){const curve=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)));return mesh(p,new T.TubeGeometry(curve,Math.max(8,points.length*3),r,6,false),m)}
function surface(p,verts,uv,indices,m){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals();return mesh(p,g,m)}
function shadowPatch(p,x,y,z,w,h,alpha){
 const c=document.createElement('canvas');c.width=c.height=128;const ctx=c.getContext('2d');
 const fade=ctx.createRadialGradient(64,64,0,64,64,64);fade.addColorStop(0,'rgba(72,39,14,'+alpha+')');fade.addColorStop(.55,'rgba(72,39,14,'+alpha*.55+')');fade.addColorStop(1,'rgba(72,39,14,0)');ctx.fillStyle=fade;ctx.fillRect(0,0,128,128);
 const m=new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false});
 const patch=mesh(p,new T.PlaneGeometry(w,h),m,x,y,z);patch.rotation.x=-PI/2;patch.castShadow=patch.receiveShadow=false;
}
const targets=[];
function target(root,kind,animate){const entry={root,kind,animate,mix:0};root.userData.target=entry;targets.push(entry);return entry}
function bow(p,x,y,z,size,m=red,treeMounted=false){
 const o=group(p,x,y,z);o.scale.setScalar(size);
 for(const sign of [-1,1]){
   if(treeMounted){
    // The narrow neck exits the knot before the two forked ends flare apart.
    const outline=path([.014,-.055],[[.060,-.055],
     [.079,-.16,.289,-.34,.415,-.51],[.235,-.46],[.110,-.59],
     [.078,-.43,.025,-.22,.014,-.12]]);
    const tail=cut(o,outline,m,.032);
    const pos=tail.geometry.attributes.position;
    for(let i=0;i<pos.count;i++){
     const drop=T.MathUtils.clamp((-pos.getY(i)-.11)/.48,0,1);
     const curl=.13*drop+.075*Math.sin(PI*drop);
     pos.setZ(i,pos.getZ(i)+.026+curl);
    }
    tail.geometry.computeVertexNormals();
    tail.scale.x=sign;
   }else{
    const tail=cut(o,path([0,-.03],[[sign*.12,-.04],[sign*.36,-.54],[sign*.21,-.47],[sign*.14,-.60],[0,-.20]]),m,.035,0,0,-.04);
    tail.rotation.z=sign*.09;
   }
   const wing=group(o);wing.scale.x=sign;
   const verts=[],uv=[],ix=[];
   // A folded ribbon wraps across the face and returns under the outer lip.
   const sections=18, rows=8;
   for(let j=0;j<=rows;j++)for(let i=0;i<=sections;i++){
     const u=i/sections,v=j/rows,w=Math.sin(PI*u/2),curl=Math.sin(PI*v);
     const x=.05+.48*u+.038*curl*w;
     const top=.052+.19*w-.025*u**5,bottom=-.048-.066*w+.047*u**5;
     const y=top+(bottom-top)*v;
     const z=.045+.11*w*curl+.075*w*v+.023*Math.sin(PI*u);
     verts.push(x,y,z);uv.push(x,y);
     if(i&&j){const n=j*(sections+1)+i;ix.push(n-sections-2,n-1,n,n-sections-2,n,n-sections-1)}
   }
   surface(wing,verts,uv,ix,m);
   const fold=path([.075,-.036],[[.24,-.128,.47,-.21,.535,-.069],[.56,.04,.40,.012,.30,-.003],[.17,-.017,.075,-.036]]);
   cut(wing,fold,m,.032,0,0,.025);

 }
 rect(o,0,.012,.09,.15,.22,.16,m);return o;
}
function star(p,x,y,z,r,m=gold){
 const o=group(p,x,y,z),outline=[];for(let i=0;i<10;i++){const a=PI/2+i*PI/5,rad=i%2?r*.46:r;outline.push([rad*Math.cos(a),rad*Math.sin(a)])}
 cut(o,path(outline[0],outline.slice(1)),m,.045);
 const verts=[],uv=[],ix=[];for(let i=0;i<10;i++){const a=outline[i],b=outline[(i+1)%10];verts.push(0,0,r*.39,...a,.026,...b,.026);uv.push(0,0,...a,...b);ix.push(i*3,i*3+1,i*3+2)}surface(o,verts,uv,ix,m);return o
}
