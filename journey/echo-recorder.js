// Audio stays in memory on this device. No upload and no pronunciation score.
export function createEchoRecorder(){
 let media=null,stream=null,chunks=[],url=null,player=null,timer=null,started=0;
 const clear=()=>{if(url)URL.revokeObjectURL(url);url=null;player?.pause();player=null;};
 async function record(onStop){
  if(media?.state==='recording')return;
  if(!navigator.mediaDevices?.getUserMedia||!globalThis.MediaRecorder)throw Error('Запись недоступна в этом браузере. Можно произнести фразу учителю.');
  clear();stream=await navigator.mediaDevices.getUserMedia({audio:true});chunks=[];started=performance.now();
  media=new MediaRecorder(stream);media.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
  media.onstop=async()=>{clearTimeout(timer);stream?.getTracks().forEach(t=>t.stop());stream=null;const seconds=Math.min(20,(performance.now()-started)/1000);const blob=new Blob(chunks,{type:media.mimeType});url=URL.createObjectURL(blob);media=null;await onStop(seconds);};
  media.start();timer=setTimeout(()=>stop(),20000);
 }
 function stop(){if(media?.state==='recording')media.stop();}
 async function play(onEnded){if(!url)throw Error('Запиши фразу ещё раз: запись не сохраняется после закрытия страницы.');player?.pause();player=new Audio(url);player.onended=onEnded;await player.play();}
 function dispose(){clearTimeout(timer);if(media){media.onstop=null;if(media.state==='recording')media.stop();media=null;}stream?.getTracks().forEach(t=>t.stop());stream=null;clear();}
 return {record,stop,play,dispose,hasRecording:()=>!!url,recording:()=>media?.state==='recording'};
}
