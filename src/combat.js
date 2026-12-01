(function(root){
'use strict';
const chassis=[
{id:'ferrugem',name:'BRASA-17',class:'Operário convertido',color:0xcb713c,accent:0xffce58,body:'industrial',width:1.08,height:1,arm:1.06,power:1.1,speed:2.25,armor:.14,hp:112},
{id:'vetor',name:'VÉRTICE-04',class:'Acrobata cinético',color:0x2379bb,accent:0x64f5eb,body:'agile',width:.78,height:1.07,arm:1,power:.87,speed:3.15,armor:.05,hp:93},
{id:'bastiao',name:'BASALTO-83',class:'Prensa de impacto',color:0x46575c,accent:0xc7ff64,body:'heavy',width:1.35,height:.94,arm:1.18,power:1.28,speed:1.75,armor:.25,hp:130},
{id:'anjonoite',name:'AnjoNoite',class:'Boxeador noturno',color:0x161e37,accent:0xb68aff,body:'night',width:1.03,height:1.03,arm:1.09,power:1.08,speed:3.35,armor:.12,hp:108,tempo:1.24,boxing:true}
];
const moves={
jab:{label:'Jab [J]',duration:.36,hit:.47,damage:8,cost:7,reach:1.9,side:0},
cross:{label:'Direto [K]',duration:.53,hit:.50,damage:14,cost:12,reach:2.05,side:1},
hook:{label:'Gancho [L]',duration:.58,hit:.53,damage:15,cost:13,reach:1.8,side:0},
upper:{label:'Uppercut [U]',duration:.65,hit:.55,damage:18,cost:15,reach:1.65,side:1},
kick:{label:'Chute [I]',duration:.77,hit:.52,damage:19,cost:17,reach:2.3,side:1},
dodgeL:{label:'Esquiva E [Q]',duration:.42,cost:5},dodgeR:{label:'Esquiva D [E]',duration:.42,cost:5},
dance:{label:'Dança circuito [1]',duration:3.2,cost:0},wave:{label:'Passo orbital [2]',duration:3,cost:0},victory:{label:'Vitória [3]',duration:2.4,cost:0}};
const variants=[["highPunch","Soco alto","jab",0,1.05,0.02,0.12,0],["bodyJab","Jab no corpo","jab",0,0.94,-0.12,-0.2,0],["retreatJab","Jab em recuo","jab",0,0.95,0,0,-0.7],["counterCross","Contra direto","cross",1,1.1,0.02,0,-0.2],["leftHook","Gancho avançando","hook",0,1.05,0,0,0.8],["powerCross","Direto de potência","cross",1,1.28,0,0,0.85],["risingUppercut","Uppercut avançando","upper",1,1.12,0.06,0,0.7],["bodyHook","Gancho no corpo","hook",1,1.05,-0.12,-0.2,0.45],["highHookL","Gancho alto E","hook",0,1,0.08,0.18,0],["highHookR","Gancho alto D","hook",1,1,0.08,0.18,0],["doubleUpper","Uppercut duplo","upper",0,1.1,0.08,0.1,0],["slipJab","Esquiva com jab","jab",0,1,-0.14,-0.1,0.2],["bodyCross","Direto no corpo","cross",1,1.08,-0.13,-0.2,0],["lowUpper","Uppercut de baixo","upper",1,1.12,-0.18,0,0.25]];
for(const [id,label,style,side,power,crouch,high,lunge] of variants){const base=moves[style];moves[id]={...base,label,style,side,damage:Math.round(base.damage*power),cost:Math.round(base.cost*power),crouch,high,lunge};}
moves.feint={label:'Finta alta',duration:.26,cost:2};
function allowed(def,id){return Object.prototype.hasOwnProperty.call(moves,id)&&!(def.boxing&&id==='kick');}
function durationFor(def,id){return moves[id].duration/(moves[id].damage?(def.tempo||1.12):1);}
function punchEnvelope(p,hit){const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};return p<hit?smooth(p/hit):1-smooth((p-hit)/(1-hit));}
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function damage(move,attacker,target,guard=false){return Math.max(1,Math.round(move.damage*attacker.power*(1-target.armor)*(guard?.27:1)));}
function canHit(distance,reach,angle,dodging){return distance<=reach&&Math.abs(angle)<Math.PI/3&&!dodging;}
function validateSequence(data){if(!data||data.version!==1||!Array.isArray(data.moves)||data.moves.length>64||data.moves.some(x=>typeof x!=='string'||!Object.prototype.hasOwnProperty.call(moves,x)))throw Error('Sequência inválida: use versão 1 e até 64 presets conhecidos.');return data.moves.slice();}
const api={chassis,moves,clamp,damage,canHit,validateSequence,allowed,durationFor,punchEnvelope};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.WMKCombat=api;
})(typeof window!=='undefined'?window:globalThis);
