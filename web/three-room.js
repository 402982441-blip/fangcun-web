import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.161.0/build/three.module.js';
import {OrbitControls} from 'https://cdn.jsdelivr.net/npm/three@0.161.0/examples/jsm/controls/OrbitControls.js';

const scene=new THREE.Scene();scene.background=new THREE.Color(0x625557);
const camera=new THREE.PerspectiveCamera(42,innerWidth/innerHeight,.1,100);camera.position.set(8,7,9);
const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;document.body.appendChild(renderer.domElement);
const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,1,0);controls.enableDamping=true;controls.minDistance=3;controls.maxDistance=14;controls.maxPolarAngle=Math.PI*.48;
scene.add(new THREE.HemisphereLight(0xfff4d6,0x443b42,2.2));const sun=new THREE.DirectionalLight(0xffe4b0,2.4);sun.position.set(-4,8,5);sun.castShadow=true;scene.add(sun);
const room=new THREE.Group();scene.add(room);const clickable=[];
function box(name,pos,size,color,opts={}){const m=new THREE.Mesh(new THREE.BoxGeometry(...size),new THREE.MeshStandardMaterial({color,roughness:.75}));m.position.set(...pos);m.castShadow=m.receiveShadow=true;m.userData.name=name;room.add(m);if(opts.click)clickable.push(m);return m}
function cyl(name,pos,r,h,color,opts={}){const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,32),new THREE.MeshStandardMaterial({color,roughness:.7}));m.position.set(...pos);m.castShadow=m.receiveShadow=true;m.userData.name=name;room.add(m);if(opts.click)clickable.push(m);return m}
box('floor',[0,-.15,0],[8,.3,6],0xb88662);box('back wall',[0,3,-3],[8,6,.18],0xffdfad);box('left wall',[-4,3,0],[.18,6,6],0xffd9a0);
box('window',[0,3,-2.88],[3.8,2.5,.08],0x8bd4dc);for(let x=-1.8;x<=1.8;x+=1.2)box('window frame',[x,3,-2.82],[.06,2.5,.08],0xfff1c8);box('window sill',[0,1.72,-2.72],[4,.15,.3],0xd49a65);
box('desk',[-1.5,1.35,-.4],[2.8,.18,1.35],0xd99a60,{click:true});box('desk leg',[-2.5,.6,-.4],[.15,1.5,.15],0x6e4a3b);box('desk leg',[-.5,.6,-.4],[.15,1.5,.15],0x6e4a3b);box('monitor',[-1.5,1.9,-.65],[1.15,.7,.1],0x34495e,{click:true});box('keyboard',[-1.5,1.48,.05],[.8,.05,.3],0x506b70);cyl('plant',[-2.8,1.9,-.3],.22,.42,0xb46d45,{click:true});cyl('plant leaves',[-2.8,2.25,-.3],.3,.6,0x4f9567);
box('bed',[2.1,.55,.7],[2.8,.75,2.2],0xe8edf2,{click:true});box('blanket',[2.1,.98,.7],[2.9,.12,2.25],0xf3c5d2);box('pillow',[1.25,1.08,.7],[.7,.18,1.45],0xfff8ec);
box('shelf',[3.25,1.75,-1.8],[.65,2.8,.55],0xc98450,{click:true});for(let y=1;y<3;y+=.6)box('book',[3.25,y,-1.49],[.35,.35,.08],0x6e9ca0);
box('chair',[-1.5,.65,.8],[.8,.12,.8],0x557b78,{click:true});box('chair back',[-1.5,1.2,1.15],[.8,1.1,.12],0x557b78);
for(let i=0;i<4;i++)cyl('plant',[-3.1+i*.55,1.1,-2.6],.18,.6,0x6c9c68,{click:true});
const ray=new THREE.Raycaster(),mouse=new THREE.Vector2();let target=null,focus=null;
function setFocus(obj){if(!obj)return;focus=obj;const p=obj.position.clone();const dir=new THREE.Vector3().subVectors(camera.position,controls.target).normalize();const end=p.clone().add(dir.multiplyScalar(3));end.y=Math.max(1.8,end.y);target={pos:end,look:p.clone().setY(1)}}
function reset(){focus=null;target={pos:new THREE.Vector3(8,7,9),look:new THREE.Vector3(0,1,0)}}
renderer.domElement.addEventListener('pointerdown',e=>{mouse.x=e.clientX/innerWidth*2-1;mouse.y=-(e.clientY/innerHeight)*2+1;ray.setFromCamera(mouse,camera);const hit=ray.intersectObjects(clickable);if(hit.length)setFocus(hit[0].object)});
document.querySelector('#homeView').onclick=reset;document.querySelector('#deskView').onclick=()=>setFocus(clickable.find(x=>x.userData.name==='desk'));
function animate(){requestAnimationFrame(animate);if(target){camera.position.lerp(target.pos,.07);controls.target.lerp(target.look,.07);if(camera.position.distanceTo(target.pos)<.04)target=null}controls.update();const pct=Math.round(100-(controls.getDistance()-3)/11*70);document.querySelector('#zoomText').textContent=Math.max(30,Math.min(100,pct))+'%';renderer.render(scene,camera)}animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});reset();

