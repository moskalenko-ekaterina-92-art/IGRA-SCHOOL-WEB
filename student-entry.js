const response=await fetch('/api/auth/me');
if(!response.ok){location.replace('/IGRA-SCHOOL-WEB/portal.html');}else{
 const user=await response.json();
 if(user.role!=='student'){location.replace('/IGRA-SCHOOL-WEB/portal.html');}else{
  const last=sessionStorage.getItem('igra-student-id');
  if(last!==user.id)sessionStorage.removeItem('igra-journey-v2-pending');
  sessionStorage.setItem('igra-student-id',user.id);
  const nativeFetch=globalThis.fetch.bind(globalThis);
  globalThis.fetch=async(...args)=>{const r=await nativeFetch(...args);if(r.status===401&&new URL(typeof args[0]==='string'?args[0]:args[0].url,location.href).pathname.startsWith('/api/'))location.replace('/IGRA-SCHOOL-WEB/portal.html');return r;};
  const exit=document.createElement('button');exit.textContent='Выйти';exit.id='student-exit';exit.setAttribute('aria-label','Выйти из своего профиля');exit.onclick=async()=>{if(!confirm('Выйти из профиля? Сохранённый прогресс останется.'))return;await fetch('/api/auth/logout',{method:'POST',headers:{'content-type':'application/json'},body:'{}'});sessionStorage.removeItem('igra-journey-v2-pending');location.replace('/IGRA-SCHOOL-WEB/portal.html');};document.body.append(exit);
  await import('/IGRA-SCHOOL-WEB/journey/journey.js');
 }
}
