const labels=[...document.querySelectorAll('[data-language-offline-status]')];
const root=new URL('./',import.meta.url),workerURL=new URL('language-sw.js',root);
const write=text=>labels.forEach(label=>label.textContent=text);
const messages=data=>{if(data?.type==='LANGUAGE_OFFLINE_PROGRESS')write(`正在下載全站離線教材與音檔（${data.done}/${data.total}）…`);if(data?.type==='LANGUAGE_OFFLINE_READY')write('✓ 目前可用教材與音檔已備妥 · 可離線學習及玩遊戲');if(data?.type==='LANGUAGE_OFFLINE_ERROR')write('離線下載未完成，請保持連網並重新整理再試。');};
if('serviceWorker' in navigator){
 navigator.serviceWorker.addEventListener('message',event=>messages(event.data));
 try{
  write('正在準備全站離線教材與音檔…');
  const registration=await navigator.serviceWorker.register(workerURL.href,{scope:root.pathname,updateViaCache:'none'});
  const watch=worker=>worker?.addEventListener('statechange',()=>{if(worker.state==='redundant')write('離線下載未完成，請連網重新整理再試。');});
  watch(registration.installing);registration.addEventListener('updatefound',()=>watch(registration.installing));
  const worker=registration.active?.state==='activated'?registration.active:await new Promise((resolve,reject)=>{const track=w=>{if(!w)return;if(w.state==='activated'){resolve(w);return;}w.addEventListener('statechange',()=>{if(w.state==='activated')resolve(w);if(w.state==='redundant')reject(Error('Offline installation incomplete'));});};track(registration.installing||registration.waiting||registration.active);registration.addEventListener('updatefound',()=>track(registration.installing));});
  for(const old of await navigator.serviceWorker.getRegistrations())if(old.scope===new URL('assets/english-coach/oxford/',root).href&&old.active?.scriptURL===new URL('assets/english-coach/oxford/sw.js',root).href)await old.unregister();
  worker.postMessage({type:'LANGUAGE_OFFLINE_CLAIM'});worker.postMessage({type:'LANGUAGE_OFFLINE_STATUS'});
  if(navigator.onLine)worker.postMessage({type:'LANGUAGE_OFFLINE_SYNC'});
  if(navigator.storage?.persist)void navigator.storage.persist();
 }catch{write('離線下載未完成，請連網重新開啟此頁。');}
}else write('此瀏覽器不支援離線教材，請使用 Safari、Chrome 或 Edge 開啟。');
