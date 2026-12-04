'use strict';
// The paper puppets have separate pivots for legs, the sleeve and Santa's gift.
const convoy=group(world), sleigh=group(convoy), legs=[];
const sledOutline=path([-.66,.42],[[-.84,.78,-.55,.75],[-.45,.72,-.49,.57],[-.59,.47,-.48,.39],[-.22,.21,.27,.25,.40,.43],[.56,.63,.55,.76,.70,.75],[.66,.14,.40,.085],[.16,-.02,-.32,.016,-.48,.12],[-.59,.19,-.66,.42]]);
rect(sleigh,0,.33,0,1.05,.18,.48,rouge);
for(const z of [-.24,.24]){
 const outside=z+Math.sign(z)*.042;
 cut(sleigh,sledOutline,red,.061,0,.095,z);
 cord(sleigh,[[-.55,.69,outside],[-.59,.75,outside],[-.69,.72,outside],[-.70,.61,outside],[-.51,.46,outside],[-.18,.36,outside],[.23,.41,outside],[.52,.69,outside],[.66,.81,outside]],gold,.032);
 const seal=star(sleigh,.08,.29,outside,.075,cream);seal.scale.z=Math.sign(z);
 for(const x of [-.38,.39])rect(sleigh,x,.15,z,.078,.22,.06,honey).rotation.z=-.23;
 cord(sleigh,[[-.84,.21,z],[-.84,.13,z],[-.73,.056,z],[-.52,.039,z],[.44,.039,z],[.68,.10,z]],gold,.037);
}
parcelBody(group(sleigh,.40,.44,-.02),.30,.29,.29,greens[0],cream);
const santa=group(sleigh,-.14,.53,.0);
const coat=cut(santa,path([-.26,.00],[[-.32,.37,-.17,.53],[.04,.66,.21,.44],[.34,.26,.31,.02],[.14,-.13,-.19,-.10,-.26,0]]),red,.16);
oval(santa,0,.63,0,.285,.29,stock('#ffc68e'),.12);
const beard=path([-.26,.68],[[-.35,.61,-.30,.49],[-.37,.42,-.28,.37],[-.31,.26,-.19,.28],[-.18,.17,-.086,.23],[-.013,.09,.06,.22],[.15,.17,.18,.28],[.28,.25,.26,.38],[.34,.44,.27,.53],[.30,.62,.24,.66],[.17,.54,.10,.54],[-.10,.50,-.19,.57,-.26,.68]]);
const face=group(santa);
cut(face,beard,ivory,.045,0,0,.135);
for(const s of [-1,1]){
 oval(face,s*.177,.62,.112,.062,.039,pink,.018);
 cord(face,[[s*.055,.70,.128],[s*.094,.727,.128],[s*.134,.706,.128]],ink,.014);
 const moustache=oval(face,s*.064,.575,.169,.085,.044,ivory,.027);moustache.rotation.z=s*.25;
}
oval(face,-.007,.622,.184,.061,.051,pink,.035);
const hat=path([-.28,.79],[[-.22,1.00,-.03,1.085],[.17,1.19,.37,1.055,.43,.87],[.27,.96,.20,.90],[.25,.85,.24,.78],[-.03,.89,-.28,.79]]);
cut(santa,hat,red,.109);
cut(face,path([-.27,.77],[[-.20,.87,.10,.90,.24,.79],[.29,.74,.24,.71],[-.01,.81,-.22,.71],[-.28,.69,-.27,.77]]),ivory,.10,0,0,.09);
oval(santa,.42,.86,0,.091,.087,ivory,.085);
// Cut the same printed details for the reverse side, sharing mesh data.
function reversePrint(parent,original){
 const reverse=original.clone();reverse.scale.z*=-1;reverse.position.z*=-1;parent.add(reverse);return reverse;
}
reversePrint(santa,face);
const shoulders=group(santa,-.18,.34,0);
const arm=group(shoulders,0,0,.132);
const sleeve=oval(arm,-.10,-.047,0,.16,.076,red,.078);sleeve.rotation.z=.43;
oval(arm,-.215,-.085,.018,.058,.081,ivory,.057);oval(arm,-.266,-.09,.026,.063,.062,bark,.067);
const backArm=reversePrint(shoulders,arm);
const offering=group(shoulders,-.30,-.09,0);
// The lid adds 17% to the body height, bringing the closed box to a cube.
parcelBody(offering,.23,.205,.23,gold,red);
offering.visible=false;
const deer=[];
function deerPuppet(index){
 const actor=group(convoy),p=group(actor);p.scale.setScalar(index===0?.97:.91);
 const fur=stock(index===1?'#bc814d':'#cb8b4f');
 oval(p,.05,.40,0,.338,.175,fur,.135);const tail=oval(p,.37,.49,-.01,.10,.079,cream,.065);tail.rotation.z=.68;
 const neck=cut(p,path([-.24,.34],[[-.32,.41,-.45,.65],[-.45,.85,-.29,.84],[-.22,.69,-.16,.58],[-.08,.49,-.08,.38]]),fur,.115);
 const head=group(p,-.35,.74,.015);
 oval(head,-.07,.03,0,.255,.185,fur,.11);
 const mask=group(head);
 oval(mask,-.235,-.006,.041,.137,.105,cream,.083);
 oval(mask,-.320,.026,.093,.039,.031,bark,.025);oval(mask,-.055,-.029,.099,.070,.044,pink,.018);
 cord(mask,[[-.164,.053,.093],[-.135,.081,.093],[-.1,.056,.093]],ink,.014);
 reversePrint(head,mask);
 for(const side of [-1,1]){
   const ear=oval(head,.11,.155,side*.055,.116,.051,fur,.041);ear.rotation.z=.55;
   const earIn=oval(head,.13,.164,side*.078,.065,.022,cream,.016);earIn.rotation.z=.52;
   const ag=group(head,.02,.17,side*.05);ag.rotation.z=side*.24;
   cord(ag,[[0,0,0],[.056,.12,0],[.14,.205,0],[.17,.31,0]],bark,.029);
   cord(ag,[[.065,.13,0],[.03,.23,0],[.042,.29,0]],bark,.024);
   cord(ag,[[.117,.185,0],[.22,.21,0],[.25,.262,0]],bark,.022);
 }
 for(const [i,[x,z]] of [[-.19,-.058],[.18,-.058],[-.18,.074],[.2,.074]].entries()){
   const pivot=group(p,x,.32,z),limb=cut(pivot,path([-.047,.016],[[.043,.018],[.052,-.105],[.014,-.18],[.040,-.273],[-.040,-.285],[-.084,-.164],[-.058,-.087]]),i<2?kraft:fur,.056);
   rect(pivot,0,-.267,.005,.09,.068,.069,bark).rotation.z=-.11;legs.push({pivot,phase:(i===0||i===3?0:PI)+index*.95});
 }
 cut(p,path([-.371,.587],[[-.288,.54,-.196,.55],[-.14,.49],[-.193,.467,-.305,.493,-.365,.51]]),red,.144,0,0,.012);
 for(const side of [-1,1])oval(p,-.22,.475,side*.096,.040,.041,gold,.028);
 deer.push(actor);
}
deerPuppet(0);deerPuppet(1);deerPuppet(2);
const colleagues=[sleigh,...deer];
const traces=[];
for(let i=1;i<colleagues.length;i++){
 const points=new Float32Array(3*14);const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(points,3));const line=new T.Line(geo,new T.LineBasicMaterial({color:0xb64129}));line.frustumCulled=false;convoy.add(line);traces.push(line);
}
const santaTarget=target(convoy,'santa',v=>{
 santa.rotation.z=.12*v;
 shoulders.rotation.z=-.82*v;
 arm.position.z=.132-.016*v;
 backArm.position.z=-arm.position.z;
 // Both mittens carry one level parcel on the sleigh's centerline.
 offering.rotation.z=-shoulders.rotation.z-santa.rotation.z;
 offering.visible=v>.001;
 offering.scale.setScalar(Math.max(.001,v));
});
const moon=group(world,3.01,5.82,-.88);
const crescent=path([.28,.74],[[-.21,.49,-.35,-.08,.00,-.45],[.14,-.57,.36,-.60,.49,-.55],[.21,-.90,-.56,-.82,-.73,-.27],[-.89,.26,-.47,.79,.28,.74]]);
cut(moon,crescent,cream,.085);moon.rotation.z=-.20;
const moonlight=new T.PointLight(0xffdb9a,0,6);moonlight.position.set(2.78,5.94,.72);stage.add(moonlight);
let on=true,day=1,selected=null,travel=.99,speed=.052,walk=0,yaw=0,pitch=0,aimX=0,aimY=0;
const button=document.querySelector('button'),ray=new T.Raycaster(),cursor=new T.Vector2();
const pointer={x:0,y:0,inside:false,moved:false};
let gesture=null;
const pan=new T.Vector2();
let halfWidth=4.95,halfHeight=4.95;
function setFraming(){
 const limit=Math.min(halfWidth,halfHeight)*(1-1/camera.zoom);
 pan.clampScalar(-limit,limit);
 camera.left=pan.x-halfWidth;camera.right=pan.x+halfWidth;
 camera.bottom=pan.y-halfHeight;camera.top=pan.y+halfHeight;
 camera.updateProjectionMatrix();
}
function cursorStyle(){
 if(gesture?.dragging && camera.zoom>1)return 'grabbing';
 if(selected)return 'pointer';
 return camera.zoom>1?'grab':'default';
}
const listeners=new AbortController(),opts={signal:listeners.signal};
function aim(e){
 const b=canvas.getBoundingClientRect();const clamp=T.MathUtils.clamp;
 aimX=clamp((e.clientX-b.left)/b.width*2-1,-1,1)*PI/12;aimY=clamp(1-(e.clientY-b.top)/b.height*2,-1,1)*PI/36;
}
function pick(x,y){
 const b=canvas.getBoundingClientRect();cursor.set((x-b.left)/b.width*2-1,1-(y-b.top)/b.height*2);ray.setFromCamera(cursor,camera);
 // The first opaque paper face determines visibility, including branches in front of ornaments.
 const hits=ray.intersectObject(world,true);
 for(const h of hits){if(h.object.isSprite||h.object.isLine||h.object.material?.transparent)continue;
  let p=h.object;while(p){if(!p.visible)break;if(p.userData.target)return p.userData.target;p=p.parent}if(p===null)return null;
 }return null;
}
canvas.addEventListener('pointerdown',e=>{
 if(gesture || e.isPrimary===false || (e.button!=null && e.button!==0))return;
 if(camera.zoom===1 && e.pointerType==='mouse')return;
 gesture={id:e.pointerId,x:e.clientX,y:e.clientY,dragging:false};
 pointer.inside=false;
 canvas.setPointerCapture(e.pointerId);
},opts);
canvas.addEventListener('pointermove',e=>{
 if(gesture){
  if(e.pointerId!==gesture.id)return;
  const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
  if(!gesture.dragging && Math.hypot(dx,dy)<5)return;
  gesture.dragging=true;
  selected=null;
  if(camera.zoom>1){
   const bounds=canvas.getBoundingClientRect();
   pan.x-=dx*2*halfWidth/(bounds.width*camera.zoom);
   pan.y+=dy*2*halfHeight/(bounds.height*camera.zoom);
   setFraming();
  }else{
   aim(e);
  }
  gesture.x=e.clientX;gesture.y=e.clientY;
  canvas.style.cursor=cursorStyle();
  return;
 }
 if(e.pointerType==='touch')return;
 pointer.inside=true;pointer.moved=true;pointer.x=e.clientX;pointer.y=e.clientY;
 if(camera.zoom===1)aim(e);
},opts);
canvas.addEventListener('pointerleave',e=>{
 if(gesture || e.pointerType==='touch')return;
 pointer.inside=false;selected=null;aimX=aimY=0;
 canvas.style.cursor=cursorStyle();
},opts);
function finishGesture(e){
 if(gesture?.id!==e.pointerId)return;
 const tapped=e.type==='pointerup' && !gesture.dragging;
 gesture=null;pointer.inside=false;aimX=aimY=0;
 if(tapped)selected=pick(e.clientX,e.clientY);
 canvas.style.cursor=cursorStyle();
}
canvas.addEventListener('pointerup',finishGesture,opts);
canvas.addEventListener('pointercancel',finishGesture,opts);
canvas.addEventListener('lostpointercapture',finishGesture,opts);
document.querySelector('main').addEventListener('pointerdown',e=>{if(e.target!==canvas){selected=null;aimX=aimY=0}},opts);
button.addEventListener('click',()=>{on=!on;button.setAttribute('aria-checked',String(on));document.body.classList.toggle('night',!on)},opts);
const zoomSlider=document.querySelector('#scene-zoom');
function updateZoom(){
 const percent=zoomSlider.valueAsNumber;
 camera.zoom=percent/100;
 aimX=aimY=0;setFraming();
 canvas.style.cursor=cursorStyle();
 zoomSlider.setAttribute('aria-valuetext',percent+'%');
 const progress=(percent-Number(zoomSlider.min))/(Number(zoomSlider.max)-Number(zoomSlider.min));
 zoomSlider.style.setProperty('--fill',progress*100+'%');
 pointer.moved=true;
}
zoomSlider.addEventListener('input',updateZoom,opts);
function resize(){
 const bounds=canvas.getBoundingClientRect();
 const width=Math.max(1,Math.round(bounds.width)),height=Math.max(1,Math.round(bounds.height));
 // Keep the original square composition at 100%, with room to expand into the margins.
 const unit=4.95/Math.min(width,height);
 halfWidth=width*unit;halfHeight=height*unit;setFraming();
 renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.setSize(width,height,false);
}
window.addEventListener('resize',resize,opts);resize();
function placeConvoy(){
 // Convert arc lengths to angles so each puppet remains on the rails through the bends.
 let a=travel;
 for(const [i,actor] of colleagues.entries()){
  if(i){const gap=i===1?1.24:1.02;for(let j=0;j<5;j++)a+=gap/5/Math.hypot(rx*Math.sin(a),rz*Math.cos(a))}
  actor.position.set(rx*Math.cos(a),.245,rz*Math.sin(a));
  actor.rotation.y=Math.atan2(rz*Math.cos(a),rx*Math.sin(a));
 }
 for(let i=0;i<traces.length;i++){
  const from=colleagues[i],to=colleagues[i+1],start=from.localToWorld(new T.Vector3(i===0?-.52:-.22,i===0?.70:.48,.075)),end=to.localToWorld(new T.Vector3(.18,.44,.076));
  const position=traces[i].geometry.attributes.position;
  for(let j=0;j<position.count;j++){const u=j/(position.count-1);position.setXYZ(j,T.MathUtils.lerp(start.x,end.x,u),T.MathUtils.lerp(start.y,end.y,u)-.075*Math.sin(PI*u),T.MathUtils.lerp(start.z,end.z,u))}
  position.needsUpdate=true;
 }
}
let raf=0,last=0,elapsed=0,sincePick=0;
function frame(now){
 const dt=last?Math.min((now-last)/1000,.1):0;last=now;elapsed+=dt;
 const damp=(a,b,k)=>T.MathUtils.damp(a,b,k,dt);
 yaw=damp(yaw,aimX,5);pitch=damp(pitch,aimY,5);const elev=.34+pitch,cy=3.37;
 camera.position.set(22*Math.sin(yaw)*Math.cos(elev),cy+22*Math.sin(elev),22*Math.cos(yaw)*Math.cos(elev));camera.lookAt(0,cy,0);camera.updateMatrixWorld();
 day=damp(day,on?1:0,6);if(Math.abs(day-(on?1:0))<.002)day=on?1:0;
 sky.intensity=.53+day*1.12;sunlight.intensity=.43+day*1.82;fill.intensity=.19+day*.26;
 bulbMat.emissiveIntensity=day*(reduced.matches?1.05:1.07+.07*Math.sin(elapsed*1.5));glowMat.opacity=.82*day;
 moon.visible=day<.999;moon.scale.setScalar(Math.max(.001,1-day));moonlight.intensity=3.8*(1-day);
 const presenting=selected===santaTarget;
 const cruise=reduced.matches?.025:.052;
 const moving=on&&!presenting&&santaTarget.mix<.09;
 speed=damp(speed,moving?cruise:0,6.7);if(!moving&&speed<.001)speed=0;
 const arcRate=Math.hypot(rx*Math.sin(travel),rz*Math.cos(travel));
 travel=(travel+speed*dt*3.1/arcRate)%TAU;walk+=speed*dt*60;placeConvoy();
 for(const {pivot,phase} of legs)pivot.rotation.z=.12+(reduced.matches?.07:.34)*Math.sin(walk+phase)*speed/.052;
 for(const entry of targets){let active=selected===entry;if(entry===santaTarget)active=active&&speed<.027;
  entry.mix=damp(entry.mix,active?1:0,6.8);if(entry.mix<.0004)entry.mix=0;entry.animate(entry.mix,elapsed,!reduced.matches)}
 stage.updateMatrixWorld(true);sincePick+=dt;
 // Keep an opened box steady under a resting pointer while the camera eases.
 if(pointer.inside&&sincePick>=.07&&(pointer.moved||selected?.kind!=='groundGift')){
  selected=pick(pointer.x,pointer.y);canvas.style.cursor=cursorStyle();
  pointer.moved=false;sincePick=0;
 }
 renderer.render(stage,camera);raf=requestAnimationFrame(frame);
}
function resume(){if(!raf&&!document.hidden){last=0;raf=requestAnimationFrame(frame)}}
function pause(){cancelAnimationFrame(raf);raf=0;last=0}
document.addEventListener('visibilitychange',()=>document.hidden?pause():resume(),opts);
window.addEventListener('pageshow',()=>{updateZoom();resume()},opts);
window.addEventListener('pagehide',e=>{
 pause();if(e.persisted)return;listeners.abort();
 const geometries=new Set(),materials=new Set(),textures=new Set();
 stage.traverse(o=>{if(o.geometry)geometries.add(o.geometry);if(o.material)for(const m of [].concat(o.material)){materials.add(m);for(const v of Object.values(m))if(v?.isTexture)textures.add(v)}});
 for(const item of [...geometries,...materials,...textures])item.dispose();renderer.dispose();
},opts);
frame(performance.now());document.querySelector('.spinner').remove();
