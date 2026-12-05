const host=document.querySelector('[data-google-study]');
if(host){
 const mode=host.dataset.googleStudy,base=new URL('./',import.meta.url),root=new URL('../../../',base),storageKey='sona-google-sentences-hidden-v1',pageSize=40;
 const norm=s=>s.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/’/g,"'");
 let data,manifest,hidden=new Set(),lastHidden=null,page=0,filter='',sheet='',audio=new Audio();
 try{const value=JSON.parse(localStorage.getItem(storageKey)||'[]');if(Array.isArray(value))hidden=new Set(value.filter(x=>typeof x==='string'));}catch{}
 const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;};
 const status=el('p','','google-status');status.setAttribute('role','status');
 const tools=el('div',undefined,'google-tools'),search=el('input'),select=el('select');search.type='search';search.placeholder='搜尋英文或中文';search.setAttribute('aria-label','搜尋 Google '+(mode==='words'?'單字':'句子'));select.setAttribute('aria-label','選擇來源分頁');tools.append(search,select);
 const undoBar=el('div',undefined,'google-undo'),undo=el('button','復原剛剛移除','google-action'),restore=el('button','顯示全部已移除句子','google-action');undo.type=restore.type='button';undoBar.append(undo,restore);
 const list=el('div',undefined,'google-list'+(mode==='words'?' google-word-list':'')),pages=el('div',undefined,'google-pages'),prev=el('button','上一頁','google-action'),next=el('button','下一頁','google-action'),position=el('span');prev.type=next.type='button';pages.append(prev,position,next);host.replaceChildren(tools,...(mode==='sentences'?[undoBar]:[]),status,list,pages);
 const save=()=>{try{localStorage.setItem(storageKey,JSON.stringify([...hidden]));return true;}catch{status.textContent='瀏覽器無法儲存移除紀錄，關閉頁面後會恢復。';return false;}};
 function playButton(entry){const language={en:'英文',it:'義大利文',pt:'葡萄牙文',ja:'日文'}[entry.language||'en'],button=el('button','▷ '+language,'google-play');button.type='button';button.setAttribute('aria-label','播放'+(language==='英文'?'英式英文':language)+'：'+entry.en);const track=manifest.entries?.[norm(entry.audioKey||entry.en)];if(!track||entry.audioBlocked||entry.language&&entry.language!=='en'){button.disabled=true;button.textContent=entry.audioBlocked?'原文待核對':'音檔待接通';return button;}button.addEventListener('click',async()=>{audio.pause();audio.src=new URL(track.file,root).href;try{await audio.play();status.textContent='';}catch{status.textContent='目前無法播放。請連網完成離線教材下載後再試。';}});return button;}
 function render(){
  const all=mode==='words'?data.words:data.sentences,visible=all.filter(x=>(mode==='words'||!hidden.has(x.id))&&(!sheet||x.sheet===sheet)&&(!filter||[x.en,x.zh,x.originalEn||''].some(t=>t.toLowerCase().includes(filter)))),totalPages=Math.max(1,Math.ceil(visible.length/pageSize));page=Math.min(page,totalPages-1);list.replaceChildren();
  for(const entry of visible.slice(page*pageSize,(page+1)*pageSize)){
   const row=el('article',undefined,'google-row'+(mode==='sentences'?' sentence':'')),text=el('div'),english=el('div',entry.en,'english');english.lang=entry.language||'en';text.append(english);
   if(mode==='words'){const meaning=el('div',entry.zh,'meaning');const note=[entry.form,entry.kk?'KK '+entry.kk:''].filter(Boolean).join(' · ');if(note)text.append(el('span',note,'kk'));if(entry.originalEn)english.title='原筆記：'+entry.originalEn;row.append(meaning,text,playButton(entry));}
   else{const meaning=el('div',entry.zh,'meaning');text.append(meaning);const controls=el('div',undefined,'google-controls'),remove=el('button','×','google-remove');remove.type='button';remove.setAttribute('aria-label','移除句子：'+entry.en);remove.title='從目前裝置移除，可復原';remove.addEventListener('click',()=>{hidden.add(entry.id);lastHidden=entry.id;const saved=save();render();status.textContent=saved?'已移除這句，可按「復原剛剛移除」。':'已暫時移除；瀏覽器無法儲存紀錄，關閉頁面後會恢復。';undo.focus();});controls.append(playButton(entry),remove);row.append(text,controls);}
   list.append(row);
  }
  if(!visible.length)list.append(el('p','沒有符合的內容。','google-empty'));
  prev.disabled=page===0;next.disabled=page>=totalPages-1;position.textContent=`${visible.length} ${mode==='words'?'筆':'句'} · 第 ${page+1} / ${totalPages} 頁`;
  undo.hidden=!lastHidden;restore.hidden=!all.some(x=>hidden.has(x.id));
 }
 search.addEventListener('input',()=>{filter=search.value.trim().toLowerCase();page=0;render();});select.addEventListener('change',()=>{sheet=select.value;page=0;render();});prev.addEventListener('click',()=>{page--;render();host.scrollIntoView({block:'start'});});next.addEventListener('click',()=>{page++;render();host.scrollIntoView({block:'start'});});
 undo.addEventListener('click',()=>{if(lastHidden)hidden.delete(lastHidden);lastHidden=null;const saved=save();render();status.textContent=saved?'已復原句子。':'已暫時復原；瀏覽器無法儲存紀錄。';});restore.addEventListener('click',()=>{hidden.clear();lastHidden=null;const saved=save();render();status.textContent=saved?'已顯示全部句子。':'已暫時顯示全部句子；瀏覽器無法儲存紀錄。';});
 addEventListener('storage',event=>{if(event.key!==storageKey)return;try{const ids=JSON.parse(event.newValue||'[]');hidden=new Set(Array.isArray(ids)?ids:[]);render();}catch{}});
 try{const responses=await Promise.all([fetch(new URL('data.json',base)),fetch(new URL('audio.json',base))]);if(responses.some(r=>!r.ok))throw Error('data');[data,manifest]=await Promise.all(responses.map(r=>r.json()));const entries=mode==='words'?data.words:data.sentences;select.append(new Option('全部分頁',''),...[...new Set(entries.map(x=>x.sheet))].map(s=>new Option(s,s)));render();}catch{list.append(el('p','教材暫時無法讀取，請重新連網再試。','google-empty'));prev.disabled=next.disabled=true;}
}
