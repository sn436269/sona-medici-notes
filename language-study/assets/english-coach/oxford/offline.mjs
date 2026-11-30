const status=document.getElementById('offline-status');
if('serviceWorker' in navigator){
 const show=data=>{if(data?.type==='OXFORD_OFFLINE_PROGRESS')status.textContent=`正在下載離線教材與音檔（${data.done}/${data.total}）…`;if(data?.type==='OXFORD_OFFLINE_READY')status.textContent='✓ 離線教材已備妥 · 可斷網聽音檔及玩遊戲';if(data?.type==='OXFORD_OFFLINE_ERROR')status.textContent='離線下載未完成，請保持連網並重新整理再試。';};
 navigator.serviceWorker.addEventListener('message',event=>show(event.data));
 try{const registration=await navigator.serviceWorker.register('sw.js',{scope:'./',updateViaCache:'none'});status.textContent='正在準備離線教材與音檔…';const ready=await navigator.serviceWorker.ready;ready.active?.postMessage({type:'OXFORD_OFFLINE_STATUS'});registration.addEventListener('updatefound',()=>{const worker=registration.installing;worker?.addEventListener('statechange',()=>{if(worker.state==='redundant')status.textContent='離線下載未完成，請保持連網並重新整理再試。';if(worker.state==='activated')worker.postMessage({type:'OXFORD_OFFLINE_STATUS'});});});if(navigator.storage?.persist)void navigator.storage.persist();}catch{status.textContent='離線下載未完成，請連網重新開啟此頁。';}
}else status.textContent='此瀏覽器不支援離線教材，請使用 Safari、Chrome 或 Edge 開啟。';
