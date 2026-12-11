// Physics expressed per 60 Hz step; fixed step guarantees refresh-rate independence.
export const WIDTH=900, HEIGHT=300, GROUND=236;
export const OBSTACLES=[
 {id:'fila',label:'Fila',w:65,h:42,message:'Te frenó una fila interminable.'},
 {id:'banco',label:'Banco',w:56,h:55,message:'Te quedaste en el banco.'},
 {id:'tramite',label:'Trámite',w:40,h:42,message:'Un trámite te hizo perder tiempo.'},
 {id:'comision',label:'Comisión oculta',w:43,h:35,message:'Una comisión oculta te sorprendió.'},
 {id:'tc',label:'Tipo de cambio malo',w:45,h:38,message:'Te atrapó un tipo de cambio malo.'}
];
export function createGame({random=Math.random,onEnd=()=>{},onDelivery=()=>{},onFrame=()=>{}}={}){
 let state='idle', distance=0, speed=7.5, elapsed=0, deliveries=0, accumulator=0,last=0, obstacles=[], next=380, y=0,vy=0;
 const snapshot=()=>({state,distance,speed,elapsed,deliveries,score:Math.floor(distance/8),obstacles ,y});
 function start(){state='running';distance=elapsed=deliveries=accumulator=y=vy=0;speed=7.5;obstacles=[];next=380;last=0;onFrame(snapshot())}
 function jump(){if(state==='paused'){resume();return} if(state==='running'&&y===0){vy=12.6}}
 function pause(){if(state==='running'){state='paused';last=0;onFrame(snapshot())}}
 function resume(){if(state==='paused'){state='running';last=0;onFrame(snapshot())}}
 function step(){
 if(state!=='running')return;
 elapsed+=1000/60; speed=Math.min(15,speed+.002);distance+=speed;
 y=Math.max(0,y+vy);vy=y===0?0:vy-.65;
 if(distance>=next){const pool=OBSTACLES.slice(0,distance/8>=150?5:3);const t=pool[Math.floor(random()*pool.length)];obstacles.push({...t,x:WIDTH+15,base:['comision','tc'].includes(t.id)?GROUND-65:GROUND,count:2+Math.floor(random()*3)});next=distance+Math.max(365+random()*200+speed*9,speed*48)}
 for(const o of obstacles)o.x-=speed;
 obstacles=obstacles.filter(o=>o.x+o.w>0);
 const p={x:79,w:42,h:46,base:GROUND-y};
 const hit=obstacles.find(o=>p.x+4<o.x+o.w-4&&p.x+p.w-4>o.x+4&&p.base-4>o.base-o.h+5&&p.base-p.h+4<o.base-4);
 const n=Math.floor(distance/8000);if(n>deliveries){deliveries=n;onDelivery(n,Math.floor(elapsed))}
 if(hit||elapsed>=3600000){state='ended';onEnd({...snapshot(),obstacle:hit?.id??'limit',message:hit?.message??'Terminaste el tiempo de partida.'})}
 }
 function tick(time){if(state==='running'){if(last)advance(Math.min(time-last,250));last=time} else last=0;onFrame(snapshot())}
 function advance(ms){if(state!=='running')return;accumulator+=ms;while(accumulator+1e-8>=1000/60&&state==='running'){accumulator-=1000/60;step()}}
 return {start,jump,pause,resume,tick,advance,snapshot}
}
