// Orthographic street study. The three views share a mesh in world coordinates.
(()=>{
'use strict';
const canvas=document.querySelector('#scene'),ctx=canvas.getContext('2d');
const mesh=[], dots=[], white=0xfffdf3,ink=0x203366,blue=0x375fcc,glass=0x5398ca,yellow=0xffcf48;
let seed=982;function random(){seed=(seed*16807)%2147483647;return seed/2147483647}
function tint(c,f){
 return Math.min(255,(c>>16)*f)<<16|Math.min(255,((c>>8)&255)*f)<<8|Math.min(255,(c&255)*f);
}
const rgb=c=>'#'+c.toString(16).padStart(6,'0');
function face(a,b,c,d,color){
 const p=[a,b,c,d];mesh.push({p,color});
 const side=t=>Math.hypot(...t.map((n,i)=>n-a[i]));
 const n=Math.min(400,Math.ceil(44*side(b)*side(d)));
 for(let i=0;i<n;i++){
  const u=random(),v=random();
  dots.push([a.map((t,k)=>t+(b[k]-t)*u+(d[k]-t)*v),rgb(tint(color,.72))]);
 }
}
function block(x,y,z,w,h,d,color){
 const l=x-w/2,r=x+w/2,b=y,t=y+h,n=z-d/2,f=z+d/2;
 const A=[l,b,f],B=[r,b,f],C=[r,t,f],D=[l,t,f],E=[l,b,n],F=[r,b,n],G=[r,t,n],H=[l,t,n];
 face(A,B,C,D,color);face(F,E,H,G,tint(color,.86));face(B,F,G,C,tint(color,.76));
 face(E,A,D,H,tint(color,.92));face(D,C,G,H,tint(color,1.11));
}
function pole(x,z){
 block(x,0,z,.1,5.15,.1,ink);block(x-.15,4.9,z,1.1,.085,.11,ink);
 for(const dx of [-.55,.17])block(x+dx,4.9,z,.08,.2,.08,0x596e90);
 block(x,0,z,.15,.7,.15,0x687aa5);block(x,.7,z,.12,.24,.12,yellow);
}
function shop(x,w,h,paint,trim,index){
 block(x,.05,-1.8,w,h,3.35,paint);
 block(x,h,-1.8,w+.2,.17,3.55,trim);block(x,h+.15,-1.8,w-.16,.07,3.04,0xb0c2d6);
 block(x+.43,h+.2,-2.15,.94,.52,.78,white);
 for(let i=-1;i<2;i++)block(x+.43+i*.18,h+.28,-1.752,.065,.28,.02,0x758fa9);
 block(x,.11,-.096,w-.24,1.4,.12,ink);
 for(let j=0;j<4;j++){
  let xx=x-w*.35+w*.23*j;
  block(xx,j===0?.17:.36,-.012,w*.21,j===0?1.21:1.03,.055,j===0?0x3668a3:glass);
  block(xx,.96,.024,w*.21,.06,.03,ink);
 }
 block(x,1.47,-.02,w-.18,.39,.17,trim);
 for(let i=0;i<5;i++)block(x+(i-2)*.15,1.58,.08,.07,.1+(i%3)*.05,.035,white);
 for(let i=0;i<10;i++){
  const dx=x-w*.5+w*.05+i*w*.1;
  const c=(i%2===0&&index!==1)?white:trim;
  face([dx-w*.05,1.49,.02],[dx+w*.05,1.49,.02],[dx+w*.05,1.26,.56],[dx-w*.05,1.26,.56],c);
  block(dx,1.12,.56,w*.1,.15,.042,c);
 }
 let floors=Math.max(1,Math.round((h-2)/1.5));
 for(let j=0;j<floors;j++){
  const y=2.12+j*1.4;
  for(let k=-1;k<=1;k++){
   let dx=x+k*w*.288;
   block(dx,y,-.112,w*.22,.84,.06,ink);
   block(dx,y+.06,-.075,w*.19,.72,.03,index===2&&j===0?0xf4d379:glass);
   block(dx,y+.06,-.042,.042,.73,.02,white);
   block(dx,y-.05,-.05,w*.25,.09,.22,white);
  }
  for(const k of [-1,1]){
   for(const z of [-2.64,-1.24])block(x+k*w/2,y,z,.038,.85,.77,0x426d99);
  }
 }
 if(index===1||index===3){
  block(x+w*.5-.04,1.94,.16,.38,1.26,.42,blue);
  for(let j=0;j<3;j++)block(x+w*.5-.04,2.11+j*.34,.38,.2,.16,.04,j===0?yellow:white);
 }
}
block(0,-.48,0,16.6,.38,8.8,0x627cc0);
block(0,-.1,0,16.6,.1,8.8,0xcedde9);
block(0,0,2.59,16.6,.025,2.57,0x7489a6);
block(0,0,-1.52,16.6,.08,5.6,0xe8e4d8);
for(let x=-7.2;x<8;x+=1.6)block(x,.026,2.59,.91,.014,.059,white);
for(const z of [1.48,3.7])block(0,.026,z,16.6,.015,.05,white);
for(let j=0;j<7;j++)block(3.49,.027,1.63+.32*j,1.2,.02,.16,white);
shop(-5.56,3.2,3.53,0xffefd9,blue,0);
shop(-2.12,3.41,4.99,0xc6d9ee,0x3150ad,1);
shop(1.07,2.83,3.45,0xfff0db,0xe3735d,2);
shop(5.46,3.1,3.47,0xe0e9fc,0x295988,3);
for(const [x,z] of [[-7.67,.12],[7.55,-1.15],[2.98,-1.28],[-3.95,.66]]){
 block(x,.05,z,.15,1.34,.15,0x68503f);
 for(const [a,b,h,c] of [[0,0,1.19,0x438984],[-.24,.11,1.67,0x53aba0],[.22,-.2,1.49,0x28857d],[0,-.08,2.04,0x73bb92]])block(x+a,h,z+b,.73,.58,.72,c);
}
pole(-6.86,1);pole(.18,1);pole(6.9,1);
for(const left of [-6.86,.18])for(const z of [1,1.18]){
 const right=left<0?.18:6.9;
 const cable=u=>[left+(right-left)*u,5.06-1.5*u*(1-u)-(z-1)*1.5,z];
 for(let k=0;k<18;k++){
  let a=cable(k/18),b=cable((k+1)/18),c=[...b],d=[...a];c[1]+=.025;d[1]+=.025;
  face(a,b,c,d,ink);
 }
}
function car(x,z,c){
 for(const dx of [-.61,.61])for(const dz of [-.35,.35])block(x+dx,.06,z+dz,.29,.31,.19,ink);
 block(x,.2,z,1.99,.4,.88,c);block(x-.07,.59,z,1.27,.4,.79,0x234a79);
 block(x-.07,.97,z,1.32,.07,.86,c);block(x-.09,.6,z,.095,.4,.84,c);
 block(x+.97,.41,z,.07,.1,.71,white);
}
car(-2.46,2,0xffbd36);car(5.61,3.09,white);
for(let j=0;j<6;j++)block(-7.83+j*.78,.03,4.05,.045,.64,.045,ink);
block(-5.88,.6,4.05,3.95,.065,.06,ink);
let yaw=.46,pitch=.44,zoom=1,mode='solid',pending=false;
function schedule(){
 if(!pending){pending=true;requestAnimationFrame(draw)}
}
function draw(){
 pending=false;
 const ratio=Math.min(1.65,devicePixelRatio||1),w=canvas.width=Math.floor(canvas.clientWidth*ratio),h=canvas.height=Math.floor(canvas.clientHeight*ratio);
 const S=zoom*Math.min(w/19.2,h/12.3),cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
 function project([x,y,z]){
  const side=x*cy-z*sy,depth=x*sy+z*cy;
  return [w/2+side*S,h*.5+((1.71-y)*cp+depth*sp)*S,depth*cp+(y-1.71)*sp];
 }
 if(mode==='points'){
  const size=Math.max(1.2,ratio*1.36);
  for(const [p,color] of dots){
   const [x,y]=project(p);ctx.fillStyle=color;ctx.fillRect(x,y,size,size);
  }
  return;
 }
 // Per-pixel depth keeps foreground wires and the far windows in the right order.
 const image=ctx.createImageData(w,h),buffer=image.data,depth=new Float32Array(w*h).fill(-Infinity);
 function tri([x1,y1,z1],[x2,y2,z2],[x3,y3,z3],c){
  const dx=x2-x1,dy=y2-y1,ex=x3-x1,ey=y3-y1,det=dx*ey-dy*ex;
  if(Math.abs(det)<.001)return;
  const l=Math.max(0,Math.floor(Math.min(x1,x2,x3))),r=Math.min(w-1,Math.ceil(Math.max(x1,x2,x3)));
  const t=Math.max(0,Math.floor(Math.min(y1,y2,y3))),b=Math.min(h-1,Math.ceil(Math.max(y1,y2,y3)));
  for(let y=t;y<=b;y++)for(let x=l;x<=r;x++){
   const u=((x-x1)*ey-(y-y1)*ex)/det,v=((y-y1)*dx-(x-x1)*dy)/det;
   if(u<-.00001||v<-.00001||u+v>1.00001)continue;
   const z=z1+(z2-z1)*u+(z3-z1)*v,k=y*w+x;
   if(z<depth[k])continue;
   depth[k]=z;
   const q=k*4;
   buffer[q]=c>>16;buffer[q+1]=(c>>8)&255;buffer[q+2]=c&255;buffer[q+3]=255;
  }
 }
 const quads=mesh.map(({p,color})=>{
  const vs=p.map(project),[a,b,c,d]=vs;
  if(mode==='wire')color=0xf8fbff;
  tri(a,b,c,color);tri(a,c,d,color);
  return vs;
 });
 ctx.putImageData(image,0,0);
 ctx.lineWidth=mode==='wire'?1.35:1.05;ctx.strokeStyle=mode==='wire'?'#325bbacc':'#11286050';
 ctx.beginPath();
 for(const vs of quads)for(let e=0;e<4;e++){
  const a=vs[e],b=vs[(e+1)%4],steps=Math.ceil(Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1])));
  let connected=false;
  for(let j=0;j<=steps&&steps>0;j++){
   const t=j/steps,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t,z=a[2]+(b[2]-a[2])*t;
   if(x<0||x>=w||y<0||y>=h||z+.065<depth[Math.floor(y)*w+Math.floor(x)]){connected=false;continue}
   if(connected)ctx.lineTo(x,y);else ctx.moveTo(x,y);
   connected=true;
  }
 }
 ctx.stroke();
}
let drag;
function change(dx,dy,factor=1){
 yaw+=dx;pitch=Math.min(1.36,Math.max(.08,pitch+dy));zoom=Math.max(.55,Math.min(2.15,zoom*factor));schedule();
}
canvas.onpointerdown=e=>{if(e.isPrimary){canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]}};
canvas.onpointermove=e=>{
 if(!drag||!e.isPrimary)return;
 change((drag[0]-e.clientX)*.009,(e.clientY-drag[1])*.007);
 drag=[e.clientX,e.clientY];
};
canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=()=>{drag=null};
canvas.onkeydown=e=>{
 const step={ArrowLeft:[.1,0],ArrowRight:[-.1,0],ArrowDown:[0,.08],ArrowUp:[0,-.08],'+':[0,0,1.15],'-':[0,0,1/1.15]}[e.key];
 if(step){e.preventDefault();change(...step)}
};
const buttons=[...document.querySelectorAll('.modes button')];
for(const el of buttons)el.onclick=()=>{
 mode=el.dataset.mode;
 for(const b of buttons)b.setAttribute('aria-pressed',String(el===b));
 schedule();
};
document.querySelector('#reset').onclick=()=>{yaw=.46;pitch=.44;zoom=1;schedule()};
document.querySelector('#plus').onclick=()=>change(0,0,1.17);
document.querySelector('#minus').onclick=()=>change(0,0,1/1.17);
new ResizeObserver(schedule).observe(canvas);
schedule();
})();
