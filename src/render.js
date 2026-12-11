import {HEIGHT,GROUND} from './game.js';
export function renderer(canvas){
 const ctx=canvas.getContext('2d');
 function rect(x,y,w,h,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()}
 function label(s,x,y,color='#56314f',size=11,weight=700){ctx.fillStyle=color;ctx.font=weight+' '+size+'px system-ui';ctx.textAlign='center';ctx.fillText(s,x,y)}
 function line(x,y,x2,y2,color,width=2){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.stroke()}
 function gradient(x,y,w,h,a,b){let g=ctx.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,a);g.addColorStop(1,b);return g}
 function circle(x,y,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()}
 function glass(x,y,w,h,r,top,bottom){rect(x,y,w,h,r,gradient(x,y,w,h,top,bottom));ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(x+.5,y+.5,w-1,h-1,r);ctx.stroke()}
 function obstacle(o){const x=o.x,y=o.base-o.h;
  rect(x+2,GROUND+3,o.w,4,2,'#8e285026');const aerial=o.base<GROUND;glass(x,y,o.w,o.h,7,aerial?'#aa438f':'#775681',aerial?'#762157':'#402645');line(x+7,y+4,x+o.w-8,y+4,'#ffffff66',1);
  if(o.id==='fila'){for(let i=0;i<o.count;i++){const px=x+9+i*(o.w-14)/(o.count-1);circle(px,y+10,5,'#ffc8c6');rect(px-5,y+17,10,19,3,i%2===0?'#ef9ac8':'#a6a1e1')}}
  else if(o.id==='banco'){label('BANCO',x+o.w/2,y+17,'#fff',10,800);for(let i=0;i<3;i++)glass(x+7+i*16,y+23,8,25,2,'#f8c6e1','#b58cbd')}
  else if(o.id==='tramite'){glass(x+9,y+5,23,30,3,'#fff','#e7d3ea');for(let i=0;i<3;i++)line(x+13,y+12+i*6,x+28,y+12+i*6,'#9a71a1',2)}
  else label(o.id==='comision'?'%':'TC ↓',x+o.w/2,y+24,'#fff',19,800);
  label(o.label,x+o.w/2,y-9,'#64395b',11,800);if(aerial)label('NO SALTES',x+o.w/2,o.base+13,'#8d286c',8,800)
 }
 return function draw(s){
 const ratio=Math.min(devicePixelRatio||1,2),w=Math.max(1,canvas.clientWidth),height=Math.max(1,canvas.clientHeight);if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(height*ratio)){canvas.width=Math.round(w*ratio);canvas.height=Math.round(height*ratio)}
 const scale=Math.min(canvas.height/HEIGHT,canvas.width/600),viewWidth=canvas.width/scale,offset=(canvas.height-HEIGHT*scale)/2;
 ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle=gradient(0,0,canvas.width,canvas.height,'#f9dff2','#f0d8ef');ctx.fillRect(0,0,canvas.width,canvas.height);ctx.setTransform(scale,0,0,scale,0,offset);
 ctx.fillStyle=gradient(0,0,viewWidth,HEIGHT,'#f7d9f0','#fff0e9');ctx.fillRect(0,0,viewWidth,HEIGHT);
 const sunX=viewWidth*.82;circle(sunX,72,52,'#ffffff38');circle(sunX,72,38,'#fff3d8');circle(sunX-9,63,16,'#ffffff25');
 for(let i=0;i<Math.ceil(viewWidth/140)+3;i++){const bx=((i*140-s.distance*.10)%(viewWidth+280)+(viewWidth+280))%(viewWidth+280)-115;const bh=58+(i%4)*20;
 if(s.deliveries%2===0){glass(bx,GROUND-bh-25,67,bh+25,8,'#ffffff80','#e4b9dbb0');for(let j=0;j<3;j++)for(let k=0;k<3;k++)rect(bx+10+j*17,GROUND-bh-12+k*17,8,9,2,'#fff8');}
 else{ctx.fillStyle=gradient(bx,GROUND-160,130,160,'#e5c6e8','#d09dc8');ctx.beginPath();ctx.moveTo(bx-60,GROUND);ctx.lineTo(bx+55,GROUND-105-(i%3)*22);ctx.lineTo(bx+175,GROUND);ctx.fill()}}
 rect(0,GROUND-4,viewWidth,HEIGHT-GROUND+4,0,gradient(0,GROUND,0,HEIGHT-GROUND,'#d6b7d5','#e9d3e8'));line(0,GROUND,viewWidth,GROUND,'#fff',2.5);line(0,GROUND+5,viewWidth,GROUND+5,'#b284b633',1);
 for(let i=0;i<Math.ceil(viewWidth/66)+2;i++){let xx=((i*66-s.distance)%(viewWidth+132)+(viewWidth+132))%(viewWidth+132)-30;line(xx,270,xx+28,270,'#fff9',3)}
 for(const o of s.obstacles)obstacle(o);
 const x=79,base=GROUND-s.y,py=base-46;
 ctx.fillStyle='#6c295030';ctx.beginPath();ctx.ellipse(x+22,GROUND+4,23-Math.min(s.y/10,10),4,0,0,Math.PI*2);ctx.fill();
 glass(x,py,47,43,8,'#ff67b3','#d60071');rect(x+4,py+4,39,35,6,'#f80380');ctx.strokeStyle='#ffffffb5';ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(x+6,py+6,35,31,4);ctx.stroke();circle(x+10,py+11,2,'#ffbddf');circle(x+37,py+32,2,'#ffbddf');label('100',x+23.5,py+28,'#fff',17,900);
 const stride=s.state==='running'&&s.y===0?Math.sin(s.distance/9)*5:0;line(x+13,base-2,x+10+stride,base+5,'#8b215c',3);line(x+34,base-2,x+37-stride,base+5,'#8b215c',3);
 if(s.state==='idle'){obstacle({id:'banco',x:viewWidth*.67,base:GROUND,w:56,h:55,label:'Banco'});obstacle({id:'comision',x:viewWidth*.87,base:GROUND-65,w:43,h:35,label:'Comisión'})}
 }
}
