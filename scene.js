'use strict';
const world=group(stage);
const sky=new T.HemisphereLight(0xfff7eb,0xf5cda3,1.78);stage.add(sky);
const sunlight=new T.DirectionalLight(0xffefcb,2.25);sunlight.position.set(-4.8,10,8.2);sunlight.castShadow=true;stage.add(sunlight);
Object.assign(sunlight.shadow.camera,{left:-6,right:6,top:8.5,bottom:-5,near:.1,far:30});
sunlight.shadow.mapSize.set(1536,1536);sunlight.shadow.radius=2.8;sunlight.shadow.bias=-.00018;sunlight.shadow.normalBias=.012;
const fill=new T.DirectionalLight(0xffe4bc,.45);fill.position.set(5,4,-3);stage.add(fill);
const catcher=mesh(world,new T.PlaneGeometry(40,40),new T.ShadowMaterial({color:0x955f33,opacity:.075}),0,-.22,0);catcher.rotation.x=-PI/2;catcher.castShadow=false;
shadowPatch(world,.1,-.21,.14,10.2,7.8,.56);
function scallopedBase(rx,rz,y,phase,m){
 const pts=[];for(let i=0;i<216;i++){const a=TAU*i/216,k=1+.014*Math.cos(24*a+phase)+.011*Math.sin(5*a+phase);const edge=v=>Math.sign(v)*Math.abs(v)**.75;pts.push([rx*k*edge(Math.cos(a)),rz*k*edge(Math.sin(a))])}
 const disk=cut(world,path(pts[0],pts.slice(1)),m,.095,0,y,0);disk.rotation.x=-PI/2;
}
scallopedBase(4.58,3.89,-.115,.8,stock('#d5aa71'));
scallopedBase(4.61,3.92,-.025,0,cream);
scallopedBase(4.55,3.86,.063,1,ivory);
const rx=3.62,rz=2.24;
function rail(ra,rb,w,y,h,m){
 const s=new T.Shape();s.absellipse(0,0,ra+w,rb+w,0,TAU,false,0);
 const hole=new T.Path();hole.absellipse(0,0,ra-w,rb-w,0,TAU,true,0);s.holes.push(hole);
 const track=cut(world,s,m,h,0,y,0);track.rotation.x=-PI/2;
}
const tieGeometry=new T.BoxGeometry(.46,.072,.105);
for(const [wood,count] of [[kraft,26],[bark,50]]){
 const ties=new T.InstancedMesh(tieGeometry,wood,count),pose=new T.Object3D();let index=0;
 for(let i=0;i<76;i++){
  if((i%3===0)!==(wood===kraft))continue;
  const a=TAU*i/76;pose.position.set(rx*Math.cos(a),.152,rz*Math.sin(a));
  pose.rotation.y=-Math.atan2(Math.sin(a)/rz,Math.cos(a)/rx);pose.updateMatrix();ties.setMatrixAt(index++,pose.matrix);
 }
 ties.castShadow=ties.receiveShadow=true;world.add(ties);
}
for(const delta of [-.13,.13])rail(rx+delta,rz+delta,.034,.22,.055,kraft);
shadowPatch(world,0,.118,-.15,5.4,3.2,.38);
const tree=group(world,0,0,-.30);
const trunk=mesh(tree,new T.CylinderGeometry(.25,.39,1.65,12),bark,0,.93,0);
for(let i=0;i<6;i++){const x=(i-2.5)*.102;cord(tree,[[x,.15,.31],[x-.018,.65,.33],[x+.015,1.25,.26]],kraft,.009)}
const greens=['#6a772d','#839040','#717f32','#59682b','#909a45','#7c8734'].map(stock);
// Sculpt each tier as an overlapping fan of pressed, folded leaves. A shallow
// radial back gives the tree a continuous volume as the camera moves around it.
const leafInks=greens.map(m=>{const ink=m.clone();ink.vertexColors=true;return ink});
const snowPaper=ivory.clone();snowPaper.vertexColors=true;
function leafGeometry(width,height,reach,bend,phase){
 const cross=[-1,-.96,-.70,-.36,0,.36,.70,.96,1];
 const vertices=[],colors=[],uv=[],indices=[],steps=34,cols=cross.length;
 const thick=.040+width*.035;
 const twist=Math.sin(phase)*.19,texX=random(),texY=random();
 function vertex(t,q,back,edge){
  const belly=Math.sin(PI*t**1.48)**.43;
  const cutMark=Math.sin(phase+t*69+q)*.008+Math.sin(t*145+phase)*.0025;
  const span=width*(.012+.988*belly)*(1+cutMark);
  const fold=Math.sin(PI*t),arc=bend*t*(.61+.39*t);
  const x=arc+q*span+.07*width*fold*Math.sin(phase);
  const y=-height*t+q*span*(bend*.17+twist)+.12*width*q*q*fold;
  const z=reach*t+fold*(.11+.18*(1-Math.abs(q)))-.055*q*q*fold+q*span*twist-back*thick;
  vertices.push(x,y,z);uv.push(x+texX,y+texY);
  const light=.86+.14*t+.075*(1-Math.abs(q))*fold+.045*q;
  if(edge)colors.push(1.29,1.21,1.05);
  else if(!back && Math.abs(q)===1)colors.push(light*1.38,light*1.29,light*1.12);
  else colors.push(light,light,light*.98);
 }
 for(let face=0;face<2;face++)for(let i=0;i<=steps;i++){
  const t=(1-Math.cos(PI*i/steps))*.5;
  for(let j=0;j<cols;j++)vertex(t,cross[j],face,false);
 }
 const side=(steps+1)*cols;
 for(let i=0;i<steps;i++)for(let j=0;j<cols-1;j++){
  const a=i*cols+j,b=a+cols;indices.push(a,b,a+1,a+1,b,b+1,a+side,a+1+side,b+side,a+1+side,b+1+side,b+side);
 }
 // Independent rim vertices keep the cut edge crisp and expose the lighter pulp.
 for(const q of [-1,1]){
  const first=vertices.length/3;
  for(let i=0;i<=steps;i++){
   const t=(1-Math.cos(PI*i/steps))*.5;
   vertex(t,q,0,true);vertex(t,q,1,true);
   if(i){const a=first+2*i;indices.push(a-2,a-1,a,a,a-1,a+1)}
  }
 }
 for(const i of [0,steps])for(let j=0;j<cols-1;j++){const a=i*cols+j;indices.push(a,a+1,a+side,a+side,a+1,a+1+side)}
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 g.setIndex(indices);g.computeVertexNormals();return g;
}
const tiers=[
 [3.19,3.30,1.86,14],[3.94,2.91,1.78,13],[4.62,2.51,1.65,11],
 [5.28,2.04,1.55,10],[5.85,1.68,1.43,9],[6.40,1.34,1.27,8],
 [6.80,1.01,1.12,7],[7.05,.64,.88,5]
];
for(const [k,[top,r,h,n]] of tiers.entries()){
 const tierDepth=r*.59;
 const back=mesh(tree,new T.ConeGeometry(1,h*.94,32),greens[(k+3)%6],0,top-h*.46,-.12);
 back.scale.set(r*.70,1,tierDepth*.66);
 for(let i=0;i<n;i++){
  const phase=TAU*random(),u=2*(i+.22*Math.sin(phase))/(n-1)-1,edge=Math.min(1,Math.abs(u));
  const bend=u*(.38+r*.25)+.10*Math.sin(phase);
  const x=u*r*.94-bend+.075*Math.sin(k*1.9);
  const y=top+.10*Math.cos(i*1.6+k*1.8);
  const length=h*(1-.29*edge**1.6)*(.92+.17*random());
  const z=tierDepth*(.39+.12*(1-edge))+.018*k+.085*Math.sin(i*2.1+k);
  const reach=tierDepth*(.56-.79*edge**2)+.10;
  const wide=r/(n-1)*(1.91-.16*edge)*(.91+.19*random());
  const paper=leafInks[(Math.floor(random()*5)+i+k)%leafInks.length];
  mesh(tree,leafGeometry(wide,length,reach,bend,phase),paper,x,y,z);
  if((i===1||i===n-2)&&k%2===0){
   mesh(tree,leafGeometry(wide*.80,length*.57,reach*.64,bend*.62,phase),snowPaper,
    x+bend*.24,y-length*.24,z+reach*.24+.19);
  }
 }
}
tree.updateWorldMatrix(true,true);
const foliage=tree.children.filter(o=>o.isMesh);
const depthProbe=new T.Raycaster();
function frontDepth(x,y){
 depthProbe.set(new T.Vector3(x,y,5),new T.Vector3(0,0,-1));
 const hit=depthProbe.intersectObjects(foliage,false)[0];
 return hit?hit.point.z-tree.position.z:0;
}
// A folded green tab rises from the upper tier and tucks behind the star.
const topperTab=cut(tree,path([-.14,0],[[.14,0],[.07,.65],[-.04,.71]]),greens[2],.055,0,6.84,.33);
topperTab.rotation.x=.45;
const crown=star(tree,0,7.60,.67,.66);
function hang(root,kind,strength=.13){
 const y=root.position.y,angle=root.rotation.z,scale=root.scale.x;
 target(root,kind,(v,time,motion)=>{const swing=motion?Math.sin(time*4.8)*.58+.45:.5;
  root.rotation.z=angle+v*swing*strength;
  root.position.y=y+v*(kind==='parcel'?.08:.018);
  root.scale.setScalar(scale*(1+v*(kind==='star'?.09:.035)));
 });
}
hang(crown,'star',.075);
const bulbs=[],glows=[];
const bulbMat=new T.MeshStandardMaterial({color:0xffe6a2,emissive:0xffc147,emissiveIntensity:.9,roughness:1});
const glowCanvas=document.createElement('canvas');glowCanvas.width=glowCanvas.height=64;
const glowCtx=glowCanvas.getContext('2d'),glowGrad=glowCtx.createRadialGradient(32,32,1,32,32,32);
glowGrad.addColorStop(0,'rgba(255,227,134,.82)');glowGrad.addColorStop(.37,'rgba(255,191,72,.34)');glowGrad.addColorStop(1,'rgba(255,166,49,0)');glowCtx.fillStyle=glowGrad;glowCtx.fillRect(0,0,64,64);
const glowMat=new T.SpriteMaterial({map:new T.CanvasTexture(glowCanvas),transparent:true,depthWrite:false,opacity:.8});
function festoon(radius,level,sag,zfront,hasRibbon){
 const rail=[],v=[],uv=[],ix=[];
 for(let i=0;i<=72;i++){
   const t=i/72,a=(t-.5)*2.78,x=radius*Math.sin(a),z=zfront*Math.cos(a)+.085;
   const dip=Math.abs(Math.sin(t*PI*2)),y=level-sag*dip+.13*Math.sin(PI*t*2)-.11*t;
   const front=Math.max(z,frontDepth(x,y)+.060,frontDepth(x,y-.24)+.045);
   rail.push([x,y,front]);v.push(x,y-.105,front+.018,x,y-.14-.13*dip,front+.032);uv.push(x,0,x,.2);
   if(i){const j=i*2;ix.push(j-2,j-1,j,j,j-1,j+1)}
   if(i%6===0){const point=group(tree,x,y-.035,front+.025);mesh(point,new T.SphereGeometry(.062,12,8),bulbMat);
    bulbs.push(point);const halo=new T.Sprite(glowMat);halo.scale.set(.35,.35,1);point.add(halo);glows.push(halo);
    target(point,'light',v=>point.scale.setScalar(1+v*.22));}
 }
 cord(tree,rail,gold,.016);if(hasRibbon)surface(tree,v,uv,ix,red);
}
festoon(.79,6.18,.25,.68,false);festoon(1.45,5.04,.42,1.19,true);
festoon(1.99,3.88,.38,1.47,false);festoon(2.59,2.76,.45,1.85,true);
function snowflake(p,x,y,z,r){
 for(let i=0;i<6;i++){const a=i*PI/3,f=group(p,x,y,z);f.rotation.z=a;
  cord(f,[[0,0,0],[0,r,0]],ivory,.013);cord(f,[[-r*.28,r*.7,0],[0,r*.48,0],[r*.28,r*.7,0]],ivory,.011);}
}
function hanging(x,y,z){
 const p=group(tree,x,y,Math.max(z,frontDepth(x,y-.35)+.11));cord(p,[[0,.17,-.05],[0,0,0]],gold,.017);
 const loop=mesh(p,new T.TorusGeometry(.052,.015,5,15),gold,0,-.027,.006);return p;
}
function stocking(x,y,z,scale,angle){
 const o=hanging(x,y,z);o.scale.setScalar(scale);o.rotation.z=angle;
 stockingCutout(o);hang(o,'stocking');
}
function stockingCutout(o){
 const s=path([-.16,-.08],[[.18,-.08],[.15,-.46],[.10,-.67,-.22,-.66],[-.48,-.64,-.43,-.50],[-.42,-.43,-.22,-.42],[-.16,-.39,-.16,-.28]]);
 cut(o,s,red,.07);const cuff=rect(o,0,-.11,.033,.41,.135,.103,ivory);cuff.rotation.z=-.035;snowflake(o,-.012,-.35,.052,.11);
}
function candy(x,y,z,scale,angle){
 const o=hanging(x,y,z);o.rotation.z=angle;o.scale.setScalar(scale);
 candyCutout(o);hang(o,'candy',.22);
}
function candyCutout(o){
 const curve=new T.CurvePath();curve.add(new T.LineCurve3(new T.Vector3(-.14,-.79,0),new T.Vector3(-.14,-.22,0)));
 const hook=[];for(let i=0;i<=28;i++){const a=PI-i/28*PI;hook.push(new T.Vector3(.005+.145*Math.cos(a),-.22+.145*Math.sin(a),0))}
 curve.add(new T.CatmullRomCurve3(hook));
 const verts=[],uv=[],ix=[];const g=new T.BufferGeometry();for(let i=0;i<=52;i++){
  const t=i/52,pt=curve.getPointAt(t),dir=curve.getTangentAt(t);
  for(let j=0;j<=8;j++){const a=j*TAU/8+TAU*t*.34,c=Math.cos(a)*.062;
   verts.push(pt.x-dir.y*c,pt.y+dir.x*c,Math.sin(a)*.057);uv.push(t,j/8)}
  if(i)for(let j=0;j<8;j++){const k=(i-1)*9+j;g.addGroup(ix.length,6,Math.floor((i+j*.48)/5)%2);ix.push(k,k+1,k+9,k+9,k+1,k+10)}
 }
 g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();const candyMesh=mesh(o,g,[ivory,red]);
 // Put each ink color in one draw range.
 const list=[[],[]];for(const range of g.groups) list[range.materialIndex].push(...ix.slice(range.start,range.start+6));g.clearGroups();g.setIndex(list[0].concat(list[1]));g.addGroup(0,list[0].length,0);g.addGroup(list[0].length,list[1].length,1);
}
function bauble(x,y,z,scale){
 const o=hanging(x,y,z);o.scale.setScalar(scale);
 for(let i=0;i<5;i++){const fan=oval(o,0,-.29,0,.23,.28,i%2?honey:cream,.018);fan.rotation.y=i*PI/5}
 rect(o,0,-.034,0,.105,.09,.08,gold);hang(o,'bauble',.18)
}
function parcelBody(p,w,h,d,body,band,openable=false){
 if(openable){
  const wall=w*.045;
  const lining=stock('#ddb483'),rim=stock('#f0cfa4');
  rect(p,0,wall*.5,0,w,wall,d,lining);
  // The six BoxGeometry faces are +x, -x, +y, -y, +z, -z.
  for(const sign of [-1,1]){
   const front=sign===1;
   rect(p,0,h/2,sign*(d-wall)/2,w,h,wall,[body,body,rim,body,front?body:lining,front?lining:body]);
   rect(p,sign*(w-wall)/2,h/2,0,wall,h,d-2*wall,[front?body:lining,front?lining:body,rim,body,body,body]);
   rect(p,0,h/2,sign*(d/2+.004),w*.16,h,.008,band);
  }
 }else{
  rect(p,0,h*.5,0,w,h,d,body);rect(p,0,h*.5,0,w*.16,h+.006,d+.015,band);
 }
 const hinge=group(p,0,h,-d*.5);rect(hinge,0,h*.085,d*.5,w*1.045,h*.17,d*1.045,body);
 rect(hinge,0,h*.087,d*.5,w*.165,h*.18,d*1.065,band);
 rect(hinge,0,h*.177,d*.5,w*1.045,.013,d*.16,band);
 const knot=group(hinge,0,h*.205,d*.5);
 for(const sign of [-1,1]){
  const loop=new T.Shape();loop.moveTo(0,0);
  loop.bezierCurveTo(-.32,.11,-.36,.35,-.19,.32);loop.bezierCurveTo(-.08,.31,-.015,.12,0,0);
  const opening=new T.Path();opening.moveTo(-.042,.051);opening.bezierCurveTo(-.12,.27,-.195,.30,-.232,.25);opening.bezierCurveTo(-.27,.19,-.17,.105,-.042,.051);loop.holes.push(opening);
  const piece=cut(knot,loop,band,.045);piece.scale.set(sign*w,w,w);piece.rotation.y=sign*.23;
 }
 oval(knot,0,.04*w,.025,.075*w,.047*w,band,.048);
 return {hinge,knot}
}
function miniParcel(x,y,z,w,body,band){
 const p=hanging(x,y,z);const inner=group(p,0,-w*.98,0);parcelBody(inner,w,w*.67,w*.45,body,band);p.rotation.z=.08;hang(p,'parcel');
}
function holly(parent,x,y,z,size){
 const p=group(parent,x,y,z);p.scale.setScalar(size);
 for(const sign of [-1,1]){const leaf=cut(p,path([0,0],[[.10,.11,.10,.24],[.19,.18,.27,.29],[.23,.34,.30,.47],[.16,.4,.09,.43],[.09,.33,-.015,.32],[.034,.22,-.055,.19],[.005,.12,0,0]]),greens[1],.025);leaf.rotation.z=-sign*.8;leaf.scale.x=sign;}
 for(const [i,[dx,dy]] of [[-.06,.015],[.041,.06],[.065,-.043]].entries())oval(p,dx,dy,.047+i*.007,.072,.071,i%2?red:rouge);
 return p;
}
hang(bow(tree,0,6.70,1.03,1.19,red,true),'bow');
hang(bow(tree,-1.09,4.16,1.56,.86,red,true),'bow');
hang(bow(tree,1.78,2.92,1.63,.80,red,true),'bow');
candy(-.80,5.56,.89,1.0,-.34);candy(1.08,3.49,1.41,.88,.47);
stocking(1.00,4.90,1.01,.90,-.17);stocking(.10,2.60,1.98,1.04,-.04);
bauble(-1.79,3.62,.99,1.02);bauble(.31,5.75,.87,.67);
miniParcel(.55,6.02,.72,.40,red,cream);miniParcel(-.75,3.36,1.58,.47,cream,red);miniParcel(1.81,3.78,1.04,.40,red,gold);
for(const [x,y,z,r] of [[-.22,4.57,1.51,.24],[.82,2.38,1.77,.28],[-1.58,2.48,1.45,.18]]){
 const p=hanging(x,y,z);star(p,0,-r,0,r);hang(p,'star');
}
holly(tree,.19,3.70,1.45,.85);holly(tree,-1.54,2.01,1.48,.88);
function wrappedSweet(p){
 for(const side of [-1,1]){
  const twist=cut(p,path([side*.19,.025],[[side*.42,.18],[side*.38,.045],[side*.46,-.12],[side*.20,-.055]]),red,.048);
  twist.rotation.z=side*.07;
 }
 oval(p,0,0,.03,.235,.163,cream,.09);
 for(const x of [-.085,.085]){const stripe=oval(p,x,0,.09,.030,.144,red,.011);stripe.rotation.z=-.30}
}
function deerCharm(p){
 oval(p,0,-.04,.02,.25,.23,kraft,.075);
 for(const side of [-1,1]){
  cord(p,[[side*.11,.12,0],[side*.17,.26,0],[side*.15,.39,0]],bark,.030);
  cord(p,[[side*.17,.25,0],[side*.25,.28,0],[side*.28,.34,0]],bark,.024);
  oval(p,side*.23,.10,0,.10,.048,kraft).rotation.z=side*.46;
  oval(p,side*.087,-.018,.078,.020,.027,ink,.012);
 }
 oval(p,0,-.14,.065,.14,.089,cream);oval(p,0,-.087,.108,.052,.04,red);
}
function hatCharm(p){
 cut(p,path([-.33,-.18],[[-.27,.12,-.10,.30],[.11,.51,.38,.35,.43,.06],[.25,.20,.20,.12],[.25,.00,.29,-.16],[-.33,-.18]]),red,.075);
 oval(p,-.015,-.16,.037,.334,.076,ivory,.079);
 oval(p,.43,.045,.04,.081,.083,ivory,.069);
}
const keepsakes=[
 {name:'小糖果',make:wrappedSweet},
 {name:'小袜子',make:stockingCutout},
 {name:'小蝴蝶结',make:p=>bow(p,0,0,0,1,red)},
 {name:'拐杖糖',make:candyCutout},
 {name:'小雪花',make:p=>snowflake(p,0,0,0,.25)},
 {name:'五角星装饰',make:p=>star(p,0,0,0,.32,gold)},
 {name:'小鹿头装饰',make:deerCharm},
 {name:'圣诞帽',make:hatCharm}
];
function groundGift(x,z,w,h,angle,body,band,charm){
 const root=group(world,x,.12,z);root.rotation.y=angle;
 const tray=group(root),d=w*.89;
 const {hinge,knot}=parcelBody(tray,w,h,d,body,band,true);
 const lift=group(tray),design=new T.Group();charm.make(design);design.name=charm.name;
 // Fit the actual cutout outline in the closed box before animating its paper mount.
 const bounds=new T.Box3().setFromObject(design),size=bounds.getSize(new T.Vector3());
 const scale=Math.min(w*.73/size.x,d*.79/size.y);
 design.scale.setScalar(scale);design.position.copy(bounds.getCenter(new T.Vector3())).multiplyScalar(-scale);
 lift.add(design);
 const hit=rect(root,0,h*.52,0,w*.98,h*1.04,d*.98,
  new T.MeshBasicMaterial({colorWrite:false,depthWrite:false}));
 hit.castShadow=hit.receiveShadow=false;
 shadowPatch(world,x+.03,.12,z+.05,w*1.72,w*1.4,.24);
 target(root,'groundGift',(v,t,motion)=>{
  const reveal=T.MathUtils.smoothstep(v,.25,.96);
  root.position.y=.12+w*.14*v;
  tray.rotation.x=.29*v;
  hinge.rotation.x=-1.66*T.MathUtils.smoothstep(v,0,.82);
  knot.rotation.z=motion?.045*Math.sin(t*6)*v:0;
  lift.position.set(0,h*(.34+.76*reveal),d*.06*reveal);
  lift.rotation.x=-PI*.5+reveal*1.26;
 });
}
const parcels=[
 [-3.96,-2.76,.70,.53,-.22,red,gold],
 [-1.25,-.25,.78,.52,.12,red,cream],
 [.79,.51,.62,.47,-.22,honey,red],
 [1.43,-.27,.56,.42,.21,stock('#77893e'),cream],
 [3.93,-2.77,.70,.51,-.20,cream,red],
 [-2.98,3.14,.73,.53,.22,cream,red],
 [-1.99,3.27,.59,.43,-.08,gold,ivory],
 [2.71,3.18,.76,.57,-.23,red,gold]
];
for(const index of [0,4]){
 const [x,z]=parcels[index];
 const patch=oval(world,x,.073,z,.62,.49,ivory,.075);patch.rotation.x=-PI/2;
}
parcels.forEach((params,i)=>groundGift(...params,keepsakes[i]));
holly(world,-2.58,.20,3.24,.78);holly(world,2.13,.18,3.35,.73);
