// Short, soft game cues. No looping audio and no effects over a spoken word.
export function createPykhtikiAudio({enabled=()=>true,speaking=()=>false}={}){
 let context=null,unlocked=false,lastStep=0;const active=new Set();
 function stop(){for(const voice of active){try{voice.stop();}catch{}}active.clear();}
 function unlock(){if(!enabled())return;try{context??=new (globalThis.AudioContext||globalThis.webkitAudioContext)();void context.resume();unlocked=true;}catch{}}
 function note(from,to,at,duration,gain=.04,type='sine'){
  const o=context.createOscillator(),g=context.createGain();o.type=type;o.frequency.setValueAtTime(from,at);o.frequency.exponentialRampToValueAtTime(to,at+duration);
  g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(gain,at+.012);g.gain.exponentialRampToValueAtTime(.0001,at+duration);
  o.connect(g);g.connect(context.destination);active.add(o);o.onended=()=>{active.delete(o);o.disconnect();g.disconnect();};o.start(at);o.stop(at+duration+.02);
 }
 function play(kind){
  if(!enabled()||speaking()||globalThis.document?.hidden){stop();return false;}
  if(!unlocked||context?.state!=='running')return false;
  const at=context.currentTime;
  if(kind==='step'){note(160,80,at,.08,.014,'triangle');note(190,95,at+.17,.07,.011,'triangle');}
  else if(kind==='rescue'){note(620,1120,at,.17,.045);note(940,720,at+.18,.18,.035);note(1320,1320,at+.25,.24,.024);}
  else if(kind==='wrong'){note(220,130,at,.2,.04,'triangle');note(170,100,at+.18,.2,.025,'triangle');}
  else if(kind==='warning'){note(440,520,at,.12,.025);note(440,520,at+.2,.12,.025);}
  else if(kind==='complete'){[523,659,784,1047].forEach((f,i)=>note(f,f,at+i*.12,.3,.035));}
  return true;
 }
 function step(now){if(now-lastStep<850)return;lastStep=now;play('step');}
 return {unlock,play,step,stop};
}
