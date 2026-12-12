import {resampleStroke} from './stroke-points.js';
export const traceSpec=id=>id==='dot'?[[.4,.32],[.6,.65]]:id==='horizontal'?[[.15,.5],[.85,.5]]:[[.5,.15],[.5,.85]];
// Invert the SVG screen matrix, including outer scaling, CSS rotation and viewBox letterboxing.
// Bounding-rectangle ratios cannot recover local coordinates after a 90-degree rotation.
export function clientToTracePoint(m,x,y){const det=m.a*m.d-m.b*m.c;if(!Number.isFinite(det)||Math.abs(det)<1e-10)return null;const dx=x-m.e,dy=y-m.f,clamp=v=>Math.max(0,Math.min(1,v));return [clamp((m.d*dx-m.c*dy)/det/400),clamp((-m.b*dx+m.a*dy)/det/260)];}
export function assessTrace(points,id){if(!Array.isArray(points)||points.length<3||points.length>200||points.some(p=>!Array.isArray(p)||p.length!==2||p.some(v=>!Number.isFinite(v)||v<0||v>1)))return false;const [start,end]=traceSpec(id),a=points[0],b=points.at(-1),near=(x,y)=>Math.hypot(x[0]-y[0],x[1]-y[1])<=.24,dx=end[0]-start[0],dy=end[1]-start[1];return near(a,start)&&near(b,end)&&(b[0]-a[0])*dx+(b[1]-a[1])*dy>=(dx*dx+dy*dy)*.35;}
export function bindTraceInput({svg,term,stage,canSend,submit}){
 const controller=new AbortController(),opt={signal:controller.signal},status=stage.querySelector('.l3-trace-caption'),check=stage.querySelector('[data-do="l3-trace-check"]'),modeButton=stage.querySelector('[data-do="l3-trace-mode"]');
 let points=[],pointer=null,mode='draw',sending=false;
 const ink=()=>{svg.querySelector('.trace-ink').setAttribute('d',points.map((p,i)=>(i?'L':'M')+(p[0]*400)+' '+(p[1]*260)).join(' '));check.disabled=sending||points.length<3;};
 const hint=text=>{status.textContent=text;};
 const at=e=>{const m=svg.getScreenCTM();return m?clientToTracePoint(m,e.clientX,e.clientY):null;};
 const finish=()=>{pointer=null;ink();hint(points.length>=3?'Черта нарисована. Нажми «Проверить черту».':'Движение слишком короткое. Начни от зелёной точки.');};
 function addTap(p){if(points.length>=3)points=[];if(!points.length){points=[p];hint('Теперь нажми на золотую точку.');}else{const a=points[0];points=[a,[(a[0]+p[0])/2,(a[1]+p[1])/2],p];hint('Точки соединены. Нажми «Проверить черту».');}ink();}
 svg.addEventListener('pointerdown',e=>{if(sending||canSend?.()===false||pointer!==null||e.button>0)return;const p=at(e);if(!p)return;e.preventDefault();if(mode==='tap'){addTap(p);return;}pointer=e.pointerId;points=[p];try{svg.setPointerCapture(pointer);}catch{}ink();hint('Веди к золотой точке и отпусти.');},opt);
 window.addEventListener('pointermove',e=>{if(e.pointerId!==pointer||!svg.isConnected)return;const p=at(e);if(p){points.push(p);ink();}},opt);
 window.addEventListener('pointerup',e=>{if(e.pointerId!==pointer||!svg.isConnected)return;const p=at(e);if(p)points.push(p);if(points.length===2)points.splice(1,0,[(points[0][0]+points[1][0])/2,(points[0][1]+points[1][1])/2]);finish();},opt);
 window.addEventListener('pointercancel',e=>{if(e.pointerId!==pointer)return;pointer=null;points=[];ink();hint('Рисование прервалось. Попробуй ещё раз или выбери «Два касания».');},opt);
 svg.addEventListener('keydown',e=>{if(!['Enter',' '].includes(e.key)||!e.target.dataset?.tracePoint||sending)return;e.preventDefault();if(mode!=='tap'){mode='tap';modeButton.textContent='Рисовать линию';points=[];}addTap(traceSpec(term)[e.target.dataset.tracePoint==='start'?0:1]);},opt);
 ink();
 return {dispose:()=>controller.abort(),async action(a){if(sending||canSend?.()===false)return;if(a==='l3-trace-clear'){pointer=null;points=[];ink();hint(mode==='tap'?'Нажми зелёную точку, затем золотую.':'Проведи от зелёной точки к золотой.');}else if(a==='l3-trace-mode'){mode=mode==='draw'?'tap':'draw';modeButton.textContent=mode==='tap'?'Рисовать линию':'Два касания вместо рисования';pointer=null;points=[];ink();hint(mode==='tap'?'Нажми зелёную точку, затем золотую.':'Зажми мышь или палец и проведи линию.');}else if(a==='l3-trace-check'&&points.length>=3){sending=true;ink();try{await submit(resampleStroke(points,200));}finally{sending=false;if(svg.isConnected)ink();}}}};
}
