import {createWebSync} from './web-sync.mjs';
// Run the course UI locally; remote reporting never blocks local progress.
if(!crypto.randomUUID)crypto.randomUUID=()=>{const a=crypto.getRandomValues(new Uint8Array(16));a[6]=(a[6]&15)|64;a[8]=(a[8]&63)|128;const h=[...a].map(x=>x.toString(16).padStart(2,'0')).join('');return `${h.slice(0,8)}-${h.slice(8,12)}-${h.slice(12,16)}-${h.slice(16,20)}-${h.slice(20)}`;};
if(!globalThis.structuredClone)globalThis.structuredClone=v=>JSON.parse(JSON.stringify(v));
if(!AbortSignal.timeout)AbortSignal.timeout=ms=>{const c=new AbortController();setTimeout(()=>c.abort(),ms);return c.signal;};
const nativeFetch=fetch.bind(globalThis),pending=new Map();let counter=0,worker,transport;
// The browser preview can activate new codes; Android uses its native verifier
// and keeps WebView network access disabled.
globalThis.igraLoginFetch=nativeFetch;
let mainQueue=Promise.resolve();
function loadMain(){return new Promise((resolve,reject)=>{if(globalThis.IgraOfflineCore){resolve('main');return;}const script=document.createElement('script');script.src='/IGRA-SCHOOL-WEB/offline/runtime-main.js';script.onload=()=>globalThis.IgraOfflineCore?resolve('main'):reject(Error('Не удалось открыть встроенные уроки (E102).'));script.onerror=()=>reject(Error('Не удалось загрузить встроенные уроки (E101).'));document.head.append(script);});}
function ready(){if(transport)return transport;
 // Android uses ordinary local scripts: it does not depend on Web Worker URL interception.
 if(globalThis.IgraDevice)return transport=loadMain();
 transport=new Promise(resolve=>{let settled=false;const fallback=()=>{if(settled)return;settled=true;clearTimeout(timer);worker?.terminate();resolve(loadMain());};const timer=setTimeout(fallback,15000);
 try{worker=new Worker('/IGRA-SCHOOL-WEB/offline/runtime.js');worker.onmessage=({data})=>{if(data.ready){if(!settled){settled=true;clearTimeout(timer);resolve('worker');}return;}const p=pending.get(data.id);if(p){pending.delete(data.id);p.resolve(data);}};worker.onerror=()=>{if(!settled)fallback();else{for(const p of pending.values())p.reject(Error('Не удалось выполнить задание (E103). Закрой и снова открой приложение.'));pending.clear();}};}catch{fallback();}
 });return transport;
}
function dispatch(request){return ready().then(mode=>{if(mode==='main'){const action=mainQueue.then(async()=>{try{return await globalThis.IgraOfflineCore.handle(request);}catch(e){return {status:e.status||503,data:{error:e.status?e.message:'Не удалось сохранить на устройстве (E104). Проверь свободное место.'}};}});mainQueue=action.catch(()=>{});return action;}
 return new Promise((resolve,reject)=>{const id=++counter;pending.set(id,{resolve,reject});worker.postMessage({id,request});});});}
const webSync=createWebSync({enabled:!!globalThis.igraWebSyncEnabled,dispatch,fetch:nativeFetch});
globalThis.fetch=async(input,init={})=>{
 const url=new URL(typeof input==='string'?input:input.url,location.href);
 if(url.origin!==location.origin)throw Error('Эта версия работает без подключения к сайтам.');
 if(!url.pathname.startsWith('/api/'))return nativeFetch(input,init);
 const method=init.method||input.method||'GET';
 const body=init.body?JSON.parse(init.body):{};
 if(globalThis.igraWebSyncEnabled&&url.pathname==='/api/auth/login')body.webClient=true;
 const response=await dispatch({path:url.pathname+url.search,method,body});
 if(response.status===200&&globalThis.IgraDevice?.syncProgress&&['/api/journey/action','/api/auth/login'].includes(url.pathname)){
  // Local commit is already complete. Network failure must never block the child.
  dispatch({path:'/api/offline/sync'}).then(r=>{if(r.status===200)try{IgraDevice.syncProgress(JSON.stringify(r.data));}catch{}}).catch(()=>{});
 }
 if(response.status===200&&['/api/journey/action','/api/auth/login','/api/auth/me','/api/offline/restore'].includes(url.pathname))webSync.schedule();
 return new Response(JSON.stringify(response.data),{status:response.status,headers:{'content-type':'application/json'}});
};
export async function api(path,body){const r=await fetch(path,body===undefined?{}:{method:'POST',body:JSON.stringify(body)}),data=await r.json();if(!r.ok)throw Error(data.error);return data;}
export async function exportReport(){
 const data=await api('/api/offline/report'),raw=JSON.stringify(data),name=`IGRA-progress-${data.student.id}-${new Date().toISOString().slice(0,10)}.json`;
 if(globalThis.IgraDevice){IgraDevice.exportReport(raw,name);return;}
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([raw],{type:'application/json'}));a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
}
