let playing;
const [sourceData,manifest,level]=await Promise.all([fetch(new URL('data.json',import.meta.url)).then(r=>{if(!r.ok)throw Error('教材讀取失敗');return r.json();}),fetch(new URL('audio.json',import.meta.url)).then(r=>r.ok?r.json():{entries:{}}),fetch(new URL('../../learning-level.json',import.meta.url),{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('學習設定讀取失敗');return r.json();})]);
const data={...sourceData,days:sourceData.days.map(day=>({...day,sentences:day.sentences.filter(s=>!level.swedish.hiddenSentences.includes(s.sv))})).filter(day=>day.sentences.length)};
const playbackRate=0.8;
async function playItem(item){const entry=manifest.entries[item.sv];if(!entry)return;playing?.pause();playing=new Audio(new URL('../../'+entry.file,import.meta.url).href);playing.defaultPlaybackRate=playbackRate;playing.playbackRate=playbackRate;playing.preservesPitch=true;await playing.play();}
function renderRow(item,sentence=false,index=null){
 const row=document.createElement('div');row.className='study-row row'+(sentence?' sentence-row sentence':'');row.setAttribute('role','listitem');
 const order=document.createElement('span');order.className='row-time';order.textContent=sentence?'句子':index===null?'':String(index);
 const zh=document.createElement('span');zh.className='row-zh zh';zh.textContent=item.zh;zh.title=item.zh;
 const sv=document.createElement('span');sv.className='row-it sv';sv.lang='sv';sv.textContent=item.sv;sv.title=item.sv;
 const en=document.createElement('span');en.className='row-en en';en.lang='en';en.textContent=item.en;en.title=item.en;
 const actions=document.createElement('div');actions.className='row-audio actions';
 const button=document.createElement('button');button.className='audio-button italian play';const entry=manifest.entries[item.sv];button.textContent=entry?'▷ 瑞典語':'瑞典語待接通';button.disabled=!entry;button.setAttribute('aria-label','慢速聽瑞典語：'+item.sv);
 if(entry)button.onclick=()=>playItem(item).catch(()=>{document.getElementById('audio-status').textContent='音檔暫時無法播放，請連網完成離線下載後再試。';});
 const ipa=document.createElement('span');ipa.className='row-kk ipa';ipa.textContent=item.ipa||'';ipa.title=item.ipa||'';actions.append(button);const saved=document.createElement('span');saved.className='save-button sv-save-slot';saved.setAttribute('aria-hidden','true');row.append(...(sentence?[order,sv,zh,en,ipa,actions,saved]:[order,zh,sv,en,ipa,actions,saved]));return row;
}
function tableHead(){const h=document.createElement('div');h.className='study-head';h.setAttribute('aria-hidden','true');for(const label of ['順序','中文','瑞典語','English','瑞典語 IPA','發音','']){const s=document.createElement('span');s.textContent=label;h.append(s);}return h;}
const supplements=document.getElementById('rows');supplements.classList.add('table-wrap');supplements.replaceChildren(tableHead(),...data.words.map((w,i)=>renderRow(w,false,i+1)),renderRow(data.sentence,true));
const newestDate=(data.days||[]).map(day=>day.date).sort().at(-1);
for(const day of [...(data.days||[])].sort((a,b)=>b.date.localeCompare(a.date))){
 const latest=day.date===newestDate;
 const details=document.createElement('section');details.className='daily-card day-group';if(latest)details.dataset.current='true';
 const summary=document.createElement('div');summary.className='day-heading';const title=document.createElement('h2');title.textContent=day.date.replaceAll('-','/');summary.append(title);details.append(summary);
 for(const item of day.sentences){const lesson=document.createElement('section');lesson.className='sentence-lesson';const wrap=document.createElement('div');wrap.className='table-wrap';const rows=document.createElement('div');rows.className='rows';rows.setAttribute('role','list');rows.append(...(item.words||[]).map((w,i)=>renderRow(w,false,i+1)),renderRow(item,true));wrap.append(tableHead(),rows);lesson.append(wrap);details.append(lesson);}
 document.getElementById('daily-lessons').append(details);
}
document.getElementById('audio-status').textContent='原音以 0.8 倍慢速播放；全站離線教材備妥後，也能離線聽。';
addEventListener('pagehide',()=>playing?.pause());
addEventListener('hashchange',()=>playing?.pause());
const {mountPractice}=await import('./practice.mjs');
mountPractice({data,renderRow,play:playItem,stop:()=>playing?.pause()});
