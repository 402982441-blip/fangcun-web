(() => {
  const canvas = document.getElementById('roomCanvas') || document.createElement('canvas');
  if (!canvas.id) { canvas.id='roomCanvas'; document.body.insertBefore(canvas, document.body.firstChild); }
  const ctx=canvas.getContext('2d'); let w=0,h=0,yaw=-0.58,pitch=.48,zoom=.78,drag=false,lx=0,ly=0,downX=0,downY=0,target=null,zones=[];
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)); const C={floor:'#7b513b',wall:'#f5dfb5',wall2:'#e8c993',wood:'#b97845',wood2:'#8f5639',glass:'#89ced0',green:'#6b9b67',green2:'#3d6e4b'};
  function resize(){const d=devicePixelRatio||1;w=innerWidth;h=innerHeight;canvas.width=w*d;canvas.height=h*d;canvas.style.width=w+'px';canvas.style.height=h+'px';ctx.setTransform(d,0,0,d,0,0)} addEventListener('resize',resize);resize();
  function p(v){let[x,y,z]=v,cy=Math.cos(yaw),sy=Math.sin(yaw),X=x*cy-z*sy,Z=x*sy+z*cy,cp=Math.cos(pitch),sp=Math.sin(pitch),Y=y*cp-Z*sp,s=Math.min(w,h)*.105*zoom;return [w/2+X*s,h/2+108+Y*s]}
  function poly(a,fill,stroke='#5b4036'){ctx.beginPath();a.forEach((v,i)=>{const q=p(v);i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1])});ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke()}
  function box(x,y,z,sx,sy,sz,col){const a=[x-sx/2,y-sy/2,z-sz/2],b=[x+sx/2,y+sy/2,z+sz/2];poly([[a[0],a[1],a[2]],[b[0],a[1],a[2]],[b[0],b[1],a[2]],[a[0],b[1],a[2]]],col[0]);poly([[b[0],a[1],a[2]],[b[0],a[1],b[2]],[b[0],b[1],b[2]],[b[0],b[1],a[2]]],col[1]);poly([[a[0],b[1],a[2]],[b[0],b[1],a[2]],[b[0],b[1],b[2]],[a[0],b[1],b[2]]],col[2])}
  function label(name,pos){const q=p(pos);zones.push({name,x:q[0],y:q[1],r:Math.max(44,Math.min(w,h)*.07),pos});ctx.fillStyle='#3a2927dd';ctx.beginPath();const x=q[0]-42,y=q[1]-16,w2=84,h2=28,r2=14;ctx.moveTo(x+r2,y);ctx.lineTo(x+w2-r2,y);ctx.quadraticCurveTo(x+w2,y,x+w2,y+r2);ctx.lineTo(x+w2,y+h2-r2);ctx.quadraticCurveTo(x+w2,y+h2,x+w2-r2,y+h2);ctx.lineTo(x+r2,y+h2);ctx.quadraticCurveTo(x,y+h2,x,y+h2-r2);ctx.lineTo(x,y+r2);ctx.quadraticCurveTo(x,y,x+r2,y);ctx.fill();ctx.fillStyle='#fff5dc';ctx.font='13px sans-serif';ctx.textAlign='center';ctx.fillText(name,q[0],q[1]+5)}
  function villa(){
    poly([[-4,0,-3.2],[4,0,-3.2],[4,0,3.2],[-4,0,3.2]],C.floor);
    poly([[-4,0,-3.2],[4,0,-3.2],[4,3,-3.2],[-4,3,-3.2]],C.wall);
    poly([[-4,0,-3.2],[-4,0,3.2],[-4,3,3.2],[-4,3,-3.2]],C.wall2);
    box(-2.1,.35,-1.55,3.25,.45,2.2,[C.wood,C.wood2,'#d9955d']);
    box(1.6,.35,-1.55,2.25,.45,2.2,['#c18753','#96613f','#e1a26b']);
    box(-.1,.35,1.35,7.6,.45,1.15,['#bb7d4b','#8c553b','#d8995b']);
    box(-1.9,.75,-1.45,2.3,.18,1.3,['#6a8c82','#506f69','#85a69b']);
    box(-1.9,1.18,-1.45,2.3,.9,.12,['#55736e','#3b514e','#698d84']);
    box(-2.2,.72,-1.1,.55,.12,.55,['#b47745','#8b5437','#d5985e']);box(-.8,.72,-1.1,.55,.12,.55,['#b47745','#8b5437','#d5985e']);
    box(1.6,.78,-1.55,1.5,.16,.9,['#80665a','#614d47','#a18a7b']);box(1.6,1.12,-1.55,1.5,.65,.12,['#66534d','#473d39','#8b756b']);
    box(0,.82,1.25,1.4,.12,.7,['#d6a16d','#a66f47','#edbb82']);box(0,1.1,1.25,1.1,.5,.08,['#b3c5c1','#789a96','#d7ece5']);
    box(2.4,.7,1.2,1.5,.12,.65,['#d6a16d','#a66f47','#edbb82']);
    for(let x=-3.2;x<=3.2;x+=.8)box(x,.62,2.55,.45,.45,.45,[C.green,C.green2,'#8ab67a']);
    box(0,2.15,-3.02,4.8,2.4,.16,[C.glass,'#6eafb1','#b5e7e1']);for(let x=-2;x<=2;x+=1)box(x,2.15,-2.91,.05,2.4,.08,['#f8e7bd','#d6ba84','#fff2cf']);
    box(0,3.35,.2,5.8,.18,3.8,['#6e5b56','#4c413e','#90756a']);box(0,3.6,.2,5.6,.55,3.6,['#7d6961','#574b48','#a18579']);
    box(-2.5,4.1,-.2,1.7,.25,1.1,['#e1bb88','#b17b51','#f0d1a2']);box(1.8,4.1,.4,1.9,.25,1.2,['#e1bb88','#b17b51','#f0d1a2']);
    label('����',[-1.9,1.45,-1.3]);label('����',[1.5,1.05,-1.45]);label('����',[1.6,1.0,1.25]);label('¶̨',[0,1.0,2.2]);label('ͥԺ',[-3.1,.8,2.4]);
  }
  function draw(){ctx.fillStyle='#d58b5c';ctx.fillRect(0,0,w,h);zones=[];villa();if(target){yaw+=(target.yaw-yaw)*.08;pitch+=(target.pitch-pitch)*.08;zoom+=(target.zoom-zoom)*.08;if(Math.abs(target.zoom-zoom)<.004)target=null}const z=document.getElementById('zoomText');if(z)z.textContent=Math.round(zoom*100)+'%';requestAnimationFrame(draw)}
  function home(){target={yaw:-.58,pitch:.48,zoom:.78}} function focus(name){const q={����:{yaw:-.32,pitch:.55,zoom:1.18},����:{yaw:-.62,pitch:.58,zoom:1.22},����:{yaw:-.88,pitch:.55,zoom:1.2},¶̨:{yaw:-.45,pitch:.7,zoom:1.05},ͥԺ:{yaw:-.2,pitch:.55,zoom:1.1}}[name];if(q)target=q}
  canvas.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;ly=e.clientY;downX=lx;downY=ly;canvas.setPointerCapture(e.pointerId)});canvas.addEventListener('pointermove',e=>{if(!drag)return;yaw+=(e.clientX-lx)*.008;pitch=clamp(pitch+(e.clientY-ly)*.006,.2,.9);lx=e.clientX;ly=e.clientY});canvas.addEventListener('pointerup',()=>drag=false);canvas.addEventListener('wheel',e=>{e.preventDefault();zoom=clamp(zoom-e.deltaY*.0007,.3,1.4)},{passive:false});canvas.addEventListener('click',e=>{if(Math.hypot(e.clientX-downX,e.clientY-downY)>8)return;let hit=zones.find(z=>Math.hypot(e.clientX-z.x,e.clientY-z.y)<z.r);if(hit)focus(hit.name)});
  const homeBtn=document.getElementById('homeView'),deskBtn=document.getElementById('deskView');if(homeBtn)homeBtn.onclick=home;if(deskBtn){deskBtn.textContent='��������';deskBtn.onclick=()=>focus('����')}draw();
})();


