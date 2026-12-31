(() => {
  const canvas = document.createElement('canvas');
  canvas.id = 'roomCanvas'; document.body.insertBefore(canvas, document.body.firstChild);
  const ctx = canvas.getContext('2d');
  let w=0,h=0, yaw=-0.55, pitch=0.42, zoom=0.72, dragging=false, lx=0,ly=0;
  let target=null;
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  function resize(){w=canvas.width=innerWidth*devicePixelRatio;h=canvas.height=innerHeight*devicePixelRatio;canvas.style.width=innerWidth+'px';canvas.style.height=innerHeight+'px';ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);w=innerWidth;h=innerHeight}
  addEventListener('resize',resize); resize();
  function proj(p){let [x,y,z]=p; const cy=Math.cos(yaw),sy=Math.sin(yaw); let X=x*cy-z*sy,Z=x*sy+z*cy; const cp=Math.cos(pitch),sp=Math.sin(pitch); let Y=y*cp-Z*sp, ZZ=y*sp+Z*cp; const s=Math.min(w,h)*0.105*zoom; return [w/2+X*s,h/2+110+Y*s,ZZ]}
  function poly(points,fill,stroke='#5a403b'){ctx.beginPath();points.forEach((p,i)=>{const q=proj(p);i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1])});ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke()}
  function box(x,y,z, sx,sy,sz, colors){const a=[x-sx/2,y-sy/2,z-sz/2],b=[x+sx/2,y+sy/2,z+sz/2];poly([[a[0],a[1],a[2]],[b[0],a[1],a[2]],[b[0],b[1],a[2]],[a[0],b[1],a[2]]],colors[0]);poly([[b[0],a[1],a[2]],[b[0],a[1],b[2]],[b[0],b[1],b[2]],[b[0],b[1],a[2]]],colors[1]);poly([[a[0],b[1],a[2]],[b[0],b[1],a[2]],[b[0],b[1],b[2]],[a[0],b[1],b[2]]],colors[2])}
  function room(){
    poly([[-4,0,-3],[4,0,-3],[4,0,3],[-4,0,3]],'#b77e5d');
    poly([[-4,0,-3],[4,0,-3],[4,5,-3],[-4,5,-3]],'#f0d29e');
    poly([[-4,0,-3],[-4,0,3],[-4,5,3],[-4,5,-3]],'#eac58d');
    box(0,3.3,-2.88,4,2.5,.08,['#91d4dc','#75bfc7','#bcecef']);
    for(let x=-1.8;x<=1.8;x+=1.2) box(x,3.3,-2.78,.06,2.5,.08,['#f8e5ba','#dfc18f','#fff1cb']);
    box(-1.5,1.45,-.3,2.8,.18,1.3,['#d89a61','#b8754e','#e9b577']);
    box(-2.5,.7,-.3,.15,1.5,.15,['#704b3e','#59382f','#865848']);box(-.5,.7,-.3,.15,1.5,.15,['#704b3e','#59382f','#865848']);
    box(-1.5,2,-.62,1.15,.72,.1,['#394b61','#202d3b','#536b82']); box(-1.5,1.52,.05,.8,.05,.3,['#5c7c7e','#3c5555','#6f9392']);
    box(2.1,.58,.7,2.8,.78,2.2,['#e7ebee','#cbd5da','#f4f6f7']);box(2.1,1,.7,2.9,.12,2.25,['#f1bdce','#d99caf','#f8ceda']);box(1.25,1.1,.7,.7,.18,1.45,['#fff8ed','#ded6c8','#fffefa']);
    box(3.25,1.8,-1.8,.65,2.8,.55,['#cb8650','#a5623d','#e0a06a']); for(let y=1;y<3;y+=.6)box(3.25,y,-1.47,.35,.35,.08,['#6c99a0','#507b82','#83b4b5']);
    box(-1.5,.7,.8,.8,.12,.8,['#537d79','#3d5d5b','#6b9892']);box(-1.5,1.25,1.15,.8,1.1,.12,['#537d79','#3d5d5b','#6b9892']);
    for(let i=0;i<4;i++) box(-3.1+i*.55,1.05,-2.6,.36,.6,.36,['#6d9d69','#4c7650','#83b47b']);
  }
  function draw(){ctx.fillStyle='#625557';ctx.fillRect(0,0,w,h);try{room()}catch(e){ctx.fillStyle='#ffdddd';ctx.font='20px sans-serif';ctx.fillText('room render error: '+e.message,30,120);} if(target){yaw+=(target.yaw-yaw)*.08;pitch+=(target.pitch-pitch)*.08;zoom+=(target.zoom-zoom)*.08;if(Math.abs(target.zoom-zoom)<.005)target=null} document.querySelector('#zoomText').textContent=Math.round(zoom*100)+'%'; requestAnimationFrame(draw)}
  function focusDesk(){target={yaw:-0.25,pitch:.52,zoom:1.2}}
  function home(){target={yaw:-.55,pitch:.42,zoom:.72}}
  canvas.addEventListener('pointerdown',e=>{dragging=true;lx=e.clientX;ly=e.clientY;canvas.setPointerCapture(e.pointerId)});
  canvas.addEventListener('pointermove',e=>{if(!dragging)return;yaw+=(e.clientX-lx)*.008;pitch=clamp(pitch+(e.clientY-ly)*.006,.18,.85);lx=e.clientX;ly=e.clientY});
  canvas.addEventListener('pointerup',()=>dragging=false);canvas.addEventListener('wheel',e=>{e.preventDefault();zoom=clamp(zoom-e.deltaY*.0007,.3,1.4)},{passive:false});
  canvas.addEventListener('click',e=>{if(Math.abs(e.clientX-lx)<4&&Math.abs(e.clientY-ly)<4&&e.clientX<w*.55&&e.clientY>h*.35)focusDesk()});
  document.querySelector('#homeView').onclick=home;document.querySelector('#deskView').onclick=focusDesk; draw();
})();


