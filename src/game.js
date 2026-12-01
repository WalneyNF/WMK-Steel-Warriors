(()=>{'use strict';
const $=id=>document.getElementById(id),loading=$('loading');
if(!window.THREE){loading.textContent='Não foi possível carregar Three.js. Verifique a internet e recarregue.';return;}
const {chassis,moves,clamp,damage,canHit,validateSequence}=WMKCombat,T=THREE;
let renderer;try{renderer=new T.WebGLRenderer({antialias:true});}catch(e){loading.textContent='WebGL indisponível. Verifique o driver de vídeo.';return;}
const scene=new T.Scene();scene.background=new T.Color(0x111e2b);scene.fog=new T.Fog(0x111e2b,16,34);
renderer.setPixelRatio(1);renderer.outputEncoding=T.sRGBEncoding;renderer.shadowMap.enabled=false;$('view').appendChild(renderer.domElement);loading.remove();
const camera=new T.PerspectiveCamera(47,1,.1,80);
scene.add(new T.HemisphereLight(0xaadfff,0x49352b,1.65));
const sun=new T.DirectionalLight(0xffe2c3,2.1);sun.position.set(4,10,5);scene.add(sun);const rim=new T.DirectionalLight(0x58caff,1.8);rim.position.set(-6,4,-5);scene.add(rim);
const mat=(c,m=.55,r=.38)=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r});
const steel=mat(0x8395a1),dark=mat(0x18232c),rubber=mat(0x10191f,.1,.9),floor=mat(0x253744,.2,.8),trim=mat(0x607e89);
const geo={box:new T.BoxGeometry(1,1,1),sphere:new T.SphereGeometry(1,16,10),cyl:new T.CylinderGeometry(1,1,1,16),cone:new T.CylinderGeometry(.7,1,1,6),ring:new T.TorusGeometry(1,.08,8,32)};
function mesh(g,m,x,y,z,sx,sy,sz,parent=scene){const o=new T.Mesh(geo[g],m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);parent.add(o);return o;}
function group(parent,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g;}
const glow=c=>new T.MeshBasicMaterial({color:c});
const platform=mesh('cyl',floor,0,-.22,0,6.5,.42,6.5);mesh('cyl',dark,0,-.5,0,6.75,.2,6.75);
const ring=mesh('ring',glow(0x4cdbdf),0,.012,0,6.18,6.18,1);ring.rotation.x=-Math.PI/2;
const center=mesh('ring',trim,0,.015,0,1.25,1.25,1);center.rotation.x=-Math.PI/2;
for(let i=0;i<24;i++){const a=i*Math.PI/12,x=Math.sin(a)*6.55,z=Math.cos(a)*6.55;mesh('box',dark,x,.48,z,.16,1,.16);if(i%3===0)mesh('box',glow(i%2?0x42dfe8:0xffa14f),x,1.02,z,.24,.13,.24);const bar=mesh('box',trim,Math.sin(a+Math.PI/24)*6.54,.72,Math.cos(a+Math.PI/24)*6.54,1.7,.055,.055);bar.rotation.y=a+Math.PI/24;}
const grid=new T.GridHelper(32,32,0x355b6c,0x243843);grid.position.y=-.55;scene.add(grid);
for(let i=0;i<12;i++){const a=i*Math.PI/6;const p=group(scene,Math.sin(a)*11,0,Math.cos(a)*11);p.rotation.y=a;mesh('box',dark,0,2.1,0,.65,5,.8,p);mesh('box',glow(i%2?0xff9e4e:0x4bc9db),0,4.1,.45,.25,1.4,.08,p);mesh('box',floor,0,1.1,0,3.4,2.2,.55,p);}
function buildRobot(def){const root=group(scene),body=group(root,0,1.56,0),armor=mat(def.color),accent=glow(def.accent),w=def.width,h=def.height;
const shadow=new T.Mesh(new T.CircleGeometry(.8,32),new T.MeshBasicMaterial({color:0x080e15,transparent:true,opacity:.48,depthWrite:false}));shadow.rotation.x=-Math.PI/2;shadow.position.y=.016;root.add(shadow);
mesh('box',dark,0,.02,0,.65*w,.34,.44,body);
mesh('cone',armor,0,.65,0,.60*w,.82,.43,body);mesh('box',steel,0,.45,.31,.65*w,.22,.17,body);
mesh('box',accent,0,.68,.405,.25*w,.12,.035,body);for(let i=0;i<3;i++)mesh('box',dark,0,.26+i*.14,-.38,.48*w,.06,.09,body);
if(def.body==='heavy'){for(const s of [-1,1])mesh('box',armor,s*.39*w,.76,.05,.28,.63,.74,body);}
if(def.body==='agile'){const a=mesh('box',accent,0,.58,.39,.12,.43,.06,body);a.rotation.z=.5;}
const head=group(body,0,1.18,0);mesh('cyl',steel,0,-.16,0,.12,.18,.12,head);
mesh(def.body==='agile'?'sphere':'cone',armor,0,.10,0,.32*w,.37,.28,head);
mesh('box',dark,0,.12,.25,.47*w,.17,.12,head);
for(const s of [-1,1])mesh('box',accent,s*.12*w,.14,.319,.13*w,.065,.025,head);
if(def.body==='industrial')mesh('cyl',steel,.18,.34,-.12,.034,.3,.034,head);
if(def.body==='heavy')for(const s of [-1,1])mesh('box',armor,s*.31*w,.09,0,.15,.34,.39,head);
const arms=[],legs=[];
for(const s of [-1,1]){
 const shoulder=group(body,s*(.48*w+.14),.80,0),elbow=group(shoulder,0,-.62*def.arm,0);
 mesh('sphere',steel,0,0,0,.24*w,.23,.24,shoulder);mesh('box',armor,0,-.28*def.arm,0,.34*w,.48*def.arm,.33,shoulder);
 mesh('cyl',dark,s*.17*w,-.29,0,.055,.51,.055,shoulder);mesh('sphere',steel,0,0,0,.17,.17,.17,elbow);
 mesh('box',armor,0,-.25*def.arm,0,.36*w,.43*def.arm,.38,elbow);mesh('box',accent,0,-.22,.195,.15,.06,.035,elbow);mesh('box',steel,0,-.53*def.arm,.03,.36*w,.31,.42,elbow);
 for(let j=0;j<3;j++)mesh('box',dark,(j-1)*.09*w,-.62*def.arm,.245,.045,.14,.028,elbow);
 arms.push({shoulder,elbow});
 const hip=group(root,s*.24*w,1.56,0),knee=group(hip,0,-.73,0);
 mesh('sphere',steel,0,0,0,.17,.17,.17,hip);mesh('box',armor,0,-.34,0,.36*w,.55,.38,hip);mesh('cyl',steel,s*.19*w,-.36,0,.055,.51,.055,hip);mesh('sphere',steel,0,0,0,.18,.18,.18,knee);mesh('box',armor,0,-.35,0,.32*w,.55,.37,knee);mesh('box',rubber,0,-.72,.13,.42*w,.18,.62,knee);mesh('box',accent,0,-.17,.20,.13,.09,.03,knee);legs.push({hip,knee});
}
const rig=group(root);root.remove(body);rig.add(body);for(const l of legs){root.remove(l.hip);rig.add(l.hip);}rig.scale.setScalar(h);
return {root,rig,body,head,arms,legs,def,hp:def.hp,energy:100,heat:0,act:null,guard:false,walk:0,score:0};}
let A,B,mode='practice',paused=false,elapsed=0,cam=0,sequence=[],recording=false,queue=[],auto=false,finished=false,aiTimer=0,stepIntent=0,stepTime=0,guardTimer=0;
const key=new Set();let last=performance.now();let audio;
function tone(hit){try{if(!audio)return;const osc=audio.createOscillator(),g=audio.createGain();osc.type='triangle';osc.frequency.setValueAtTime(hit?110:240,audio.currentTime);osc.frequency.exponentialRampToValueAtTime(45,audio.currentTime+.09);g.gain.setValueAtTime(.07,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.11);osc.connect(g);g.connect(audio.destination);osc.start();osc.stop(audio.currentTime+.12);}catch{}}
function soundStart(){try{if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();audio.resume().catch(()=>{});}catch{}}
function log(t){$('message').textContent=t;const p=document.createElement('div');p.textContent=t;$('log').prepend(p);while($('log').children.length>12)$('log').lastChild.remove();}
function face(a,b){const dx=b.root.position.x-a.root.position.x,dz=b.root.position.z-a.root.position.z;a.root.rotation.y=Math.atan2(dx,dz);}
function disposeRobot(r){if(!r)return;const materials=new Set();r.root.traverse(o=>{if(o.isMesh){if(!Object.values(geo).includes(o.geometry))o.geometry.dispose();if(![steel,dark,rubber,floor,trim].includes(o.material))materials.add(o.material);}});for(const m of materials)m.dispose();scene.remove(r.root);}
function reset(next=mode){disposeRobot(A);disposeRobot(B);A=buildRobot(chassis[+$('player').value]);B=buildRobot(chassis[+$('opponent').value]);A.root.position.set(0,0,-1.65);B.root.position.set(0,0,1.65);face(A,B);face(B,A);mode=next;paused=false;finished=false;elapsed=0;aiTimer=0;queue=[];auto=next==='auto';stepIntent=stepTime=guardTimer=0;key.clear();$('pause').textContent='Pausar';$('log').replaceChildren();log(next==='practice'?'Treino livre · oponente imóvel':next==='auto'?'Duelo autônomo · sequência ensinada':'Duelo iniciado!');}
function start(a,id){const m=moves[id];if(!m||paused||a.act||a.hp<=0||a.energy<m.cost||((a.heat>96)&&m.cost>0)||(finished&&m.damage))return false;a.act={id,t:0,hit:false};a.energy-=m.cost;a.heat=clamp(a.heat+m.cost*.65,0,100);return true;}
function command(id){soundStart();if(start(A,id)){if(recording&&sequence.length<64){sequence.push(id);showSequence();}return true;}return false;}
function combo(){queue.push('jab','cross','hook');if(queue.length>64)queue.length=64;}
function dist(a,b){return a.root.position.distanceTo(b.root.position);}
function move(a,other,forward,side,dt){const v=new T.Vector3().subVectors(other.root.position,a.root.position);v.y=0;if(v.lengthSq()<.0001)return;v.normalize();const perp=new T.Vector3(v.z,0,-v.x);const d=v.multiplyScalar(forward).addScaledVector(perp,side);if(d.lengthSq()<.001)return;d.normalize();const next=a.root.position.clone().addScaledVector(d,a.def.speed*dt*(a.guard?.45:1));if(next.length()>5.35)next.setLength(5.35);if(next.distanceTo(other.root.position)>=1.18||next.distanceTo(other.root.position)>dist(a,other))a.root.position.copy(next);a.walk+=dt*10;}
function tickAction(a,b,dt){if(!a.act)return;const s=a.act,m=moves[s.id];s.t+=dt;const p=s.t/m.duration;
if(m.damage&&!s.hit&&p>=m.hit){s.hit=true;const yaw=Math.atan2(b.root.position.x-a.root.position.x,b.root.position.z-a.root.position.z);const angle=Math.atan2(Math.sin(yaw-a.root.rotation.y),Math.cos(yaw-a.root.rotation.y));const evading=b.act&&b.act.id.startsWith('dodge');if(canHit(dist(a,b),m.reach*a.def.arm,angle,evading)){const d=damage(m,a.def,b.def,b.guard);b.hp=Math.max(mode==='practice'&&b===B?1:0,b.hp-d);a.score+=d;tone(true);log(a.def.name+' · '+m.label.split(' [')[0]+' · '+d+' dano'+(b.guard?' (bloqueado)':''));}else{tone(false);log(a.def.name+' errou o golpe.');}}
if(s.id==='dodgeL'||s.id==='dodgeR')move(a,b,-.28,s.id==='dodgeL'?-1:1,dt*1.45);
if(p>=1)a.act=null;}
function animate(a,t){const {body,head,arms,legs}=a;body.rotation.set(0,0,0);body.position.y=1.56;head.rotation.set(0,0,0);a.rig.rotation.set(0,0,0);
for(let i=0;i<2;i++){const s=i===0?-1:1;arms[i].shoulder.rotation.set(-.62,0,s*.18);arms[i].elbow.rotation.set(-1.26,0,0);legs[i].hip.rotation.set(Math.sin(a.walk+i*Math.PI)*.13,0,0);legs[i].knee.rotation.set(.15,0,0);}
body.position.y+=Math.sin(t*5)*.022;
if(a.guard){for(const r of arms){r.shoulder.rotation.x=-1.02;r.elbow.rotation.x=-1.65;}body.rotation.x=.08;}
if(a.act){const {id,t:at}=a.act,m=moves[id],p=clamp(at/m.duration,0,1),e=Math.sin(Math.PI*p),f=Math.sin(p*Math.PI*6);
if(m.damage&&id!=='kick'){const arm=arms[m.side],s=m.side===0?-1:1;arm.shoulder.rotation.x=-.62-e*1.10;arm.elbow.rotation.x=-1.26+e*1.2;body.rotation.y=s*e*.34;if(id==='hook'){arm.shoulder.rotation.z=s*.18+s*e*.65;arm.elbow.rotation.x=-.65;arm.shoulder.rotation.y=-s*e*.85;}if(id==='upper'){arm.shoulder.rotation.x=-.55-e*1.9;arm.elbow.rotation.x=-1.1;body.position.y-=.12*Math.sin(Math.PI*p);}}
else if(id==='kick'){legs[1].hip.rotation.x=-e*1.48;legs[1].knee.rotation.x=.15+Math.sin(Math.PI*p)*.25;body.rotation.x=-e*.15;}
else if(id.startsWith('dodge')){body.rotation.z=(id==='dodgeL'?1:-1)*e*.24;body.position.y-=e*.16;}
else if(id==='dance'){body.rotation.y=f*.55;body.position.y+=Math.abs(f)*.10;arms.forEach((r,i)=>{r.shoulder.rotation.x=-1.2+Math.sin(p*20+i*Math.PI)*1.1;r.shoulder.rotation.z=(i?1:-1)*(.7+.2*f);r.elbow.rotation.x=-.7;});legs.forEach((l,i)=>l.hip.rotation.x=Math.sin(p*20+i*Math.PI)*.3);}
else if(id==='wave'){body.rotation.z=f*.24;head.rotation.y=f*.3;arms.forEach((r,i)=>{r.shoulder.rotation.z=(i?1:-1)*(1.1+f*.35);r.shoulder.rotation.x=-.3;r.elbow.rotation.x=-.5+Math.sin(p*18+i)*.6;});}
else if(id==='victory'){arms.forEach((r,i)=>{r.shoulder.rotation.x=-2.7*e;r.shoulder.rotation.z=(i?1:-1)*.3;r.elbow.rotation.x=-.15;});body.rotation.y=f*.1;}}
if(a.hp<=0){a.rig.rotation.z=-1.35;a.rig.position.y=.25;}else a.rig.position.y=0;}
function ai(dt){if(mode==='practice'||finished)return;aiTimer-=dt;const d=dist(B,A);B.guard=!!(A.act&&moves[A.act.id].damage&&d<2.2&&Math.sin(elapsed*4)>.5);if(!B.act){if(d>1.68)move(B,A,1,0,dt);else if(d<1.35)move(B,A,-1,0,dt);if(aiTimer<=0&&d<2.05){const choices=['jab','cross','hook','upper','dodgeL','kick'];start(B,choices[Math.floor(Math.random()*choices.length)]);aiTimer=.65+Math.random()*.75;}}}
function showSequence(){$('sequence').replaceChildren(...sequence.map((id,i)=>{const li=document.createElement('li');li.textContent=moves[id].label.split(' [')[0];li.title='Clique para excluir';li.onclick=()=>{sequence.splice(i,1);showSequence();};return li;}));$('recStatus').textContent=(recording?'GRAVANDO · ':'')+sequence.length+'/64 movimentos';}
function updateHUD(){$('nameA').textContent=A.def.name;$('nameB').textContent=B.def.name;$('hpA').style.width=A.hp/A.def.hp*100+'%';$('hpB').style.width=B.hp/B.def.hp*100+'%';for(const [id,r] of [['statsA',A],['statsB',B]])$(id).textContent='HP '+r.hp+'/'+r.def.hp+' · EN '+Math.round(r.energy)+'% · TEMP '+Math.round(r.heat)+'%';$('state').textContent=finished?'FIM':paused?'PAUSA':mode==='practice'?'TREINO':mode==='auto'?'AUTO':'DUELO';$('clock').textContent=[Math.floor(elapsed/60),Math.floor(elapsed%60)].map(x=>String(x).padStart(2,'0')).join(':');$('telemetry').textContent='Distância: '+dist(A,B).toFixed(2)+' m | Dano: '+A.score+' | Movimento: '+(A.act?A.act.id:'guarda/repouso');}
function view(dt){const mid=A.root.position.clone().add(B.root.position).multiplyScalar(.5);const dir=new T.Vector3().subVectors(B.root.position,A.root.position).normalize();const side=new T.Vector3(dir.z,0,-dir.x);let pos;if(cam===0)pos=mid.clone().addScaledVector(side,8.4).add(new T.Vector3(0,4.4,0));else if(cam===1)pos=A.root.position.clone().addScaledVector(dir,-5.8).add(new T.Vector3(0,3.7,0));else pos=mid.clone().add(new T.Vector3(0,11,6));camera.position.lerp(pos,1-Math.exp(-dt*7));camera.lookAt(mid.x,1.42,mid.z);}
function frame(now){requestAnimationFrame(frame);const dt=Math.min(.045,(now-last)/1000);last=now;if(!paused){if(!finished){elapsed+=dt;A.guard=key.has(' ')||guardTimer>0;guardTimer=Math.max(0,guardTimer-dt);if(!A.act&&!auto){let f=Number(key.has('w'))-Number(key.has('s')),s=Number(key.has('d'))-Number(key.has('a'));if(stepTime>0){f=stepIntent;stepTime-=dt;}move(A,B,f,s,dt);}if(!A.act){if(auto&&queue.length===0)queue=sequence.length?sequence.slice():['jab','cross','dodgeL','hook'];if(auto&&queue.length&&moves[queue[0]].damage&&dist(A,B)>moves[queue[0]].reach*A.def.arm*.92)move(A,B,1,0,dt);else if(queue.length&&command(queue[0]))queue.shift();}
ai(dt);face(A,B);face(B,A);tickAction(A,B,dt);tickAction(B,A,dt);for(const r of [A,B]){r.energy=clamp(r.energy+dt*(r.act?4:14),0,100);r.heat=clamp(r.heat-dt*(r.act?3:9),0,100);}if(A.hp===0||B.hp===0){finished=true;queue=[];A.act=B.act=null;if(A.hp===0&&B.hp===0){log('Empate por nocaute duplo!');}else{const winner=A.hp>0?A:B;start(winner,'victory');log(winner.def.name+' venceu por nocaute!');}}}else {for(const [a,b] of [[A,B],[B,A]])tickAction(a,b,dt);}animate(A,elapsed+(now/1000)%1);animate(B,elapsed+(now/1000)%1);}view(dt);updateHUD();renderer.render(scene,camera);}
for(const id of ['player','opponent'])chassis.forEach((r,i)=>{const o=document.createElement('option');o.value=i;o.textContent=r.name+' · '+r.class;$(id).append(o);});$('opponent').value='2';
function specs(){const r=chassis[+$('player').value];$('spec').textContent=r.class+' | HP '+r.hp+' · força '+r.power+' · velocidade '+r.speed+' m/s · blindagem '+Math.round(r.armor*100)+'%';}
for(const id of ['player','opponent'])$(id).onchange=()=>{specs();reset('practice');};
for(const [id,m] of Object.entries(moves)){const b=document.createElement('button');b.textContent=m.label;b.onclick=()=>command(id);$('moves').append(b);}
const b=document.createElement('button');b.textContent='Combo [O]';b.onclick=combo;$('moves').append(b);
$('guard').onclick=()=>guardTimer=1.3;document.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{stepIntent=b.dataset.step==='forward'?1:-1;stepTime=.4;});
$('practice').onclick=()=>reset('practice');$('fight').onclick=()=>{soundStart();reset('fight');};$('auto').onclick=()=>{soundStart();recording=false;$('record').classList.remove('active');$('record').textContent='● Gravar';showSequence();reset('auto');};$('reset').onclick=()=>reset();$('pause').onclick=()=>{paused=!paused;$('pause').textContent=paused?'Continuar':'Pausar';};$('camera').onclick=()=>{cam=(cam+1)%3;$('camera').textContent='Câmera: '+['lateral','piloto','panorâmica'][cam];};$('quality').onchange=()=>{renderer.setPixelRatio(+$('quality').value);resize();};
$('record').onclick=()=>{recording=!recording;$('record').classList.toggle('active',recording);$('record').textContent=recording?'■ Parar':'● Gravar';showSequence();};$('play').onclick=()=>{recording=false;$('record').classList.remove('active');$('record').textContent='● Gravar';queue=sequence.slice();showSequence();};$('clear').onclick=()=>{sequence=[];queue=[];showSequence();};
$('save').onclick=()=>{try{localStorage.setItem('wmk-motion-v1',JSON.stringify({version:1,moves:sequence}));log('Rotina salva neste navegador.');}catch{log('Armazenamento local indisponível.');}};
$('export').onclick=()=>{const u=URL.createObjectURL(new Blob([JSON.stringify({version:1,moves:sequence},null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download='wmk-motion.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);};$('import').onclick=()=>$('file').click();$('file').onchange=async()=>{const f=$('file').files[0];if(!f)return;try{if(f.size>16384)throw Error('Arquivo grande demais.');sequence=validateSequence(JSON.parse(await f.text()));showSequence();log('Rotina importada.');}catch(e){log(e.message);}$('file').value='';};
const shortcuts={j:'jab',k:'cross',l:'hook',u:'upper',i:'kick',q:'dodgeL',e:'dodgeR','1':'dance','2':'wave','3':'victory'};
window.addEventListener('keydown',e=>{if(e.target.matches('input,select,textarea')&&e.key!=='Escape')return;const k=e.key.toLowerCase();if([' ','w','a','s','d',...Object.keys(shortcuts),'c','p','o'].includes(k))e.preventDefault();key.add(k);if(e.repeat)return;if(shortcuts[k])command(shortcuts[k]);if(k==='o')combo();if(k==='c')$('camera').click();if(k==='p')$('pause').click();});window.addEventListener('keyup',e=>key.delete(e.key.toLowerCase()));window.addEventListener('blur',()=>key.clear());
function resize(){const v=$('view');renderer.setSize(v.clientWidth,v.clientHeight);camera.aspect=v.clientWidth/Math.max(1,v.clientHeight);camera.updateProjectionMatrix();}window.addEventListener('resize',resize);if(window.ResizeObserver)new ResizeObserver(resize).observe($('view'));try{const s=localStorage.getItem('wmk-motion-v1');if(s)sequence=validateSequence(JSON.parse(s));}catch{}specs();showSequence();reset('practice');camera.position.set(8,4,0);resize();requestAnimationFrame(frame);
})();