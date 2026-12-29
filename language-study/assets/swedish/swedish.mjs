let playing;
const [data,manifest]=await Promise.all([fetch(new URL('data.json',import.meta.url)).then(r=>{if(!r.ok)throw Error('教材讀取失敗');return r.json();}),fetch(new URL('audio.json',import.meta.url)).then(r=>r.ok?r.json():{entries:{}})]);
const playbackRate=0.8;
async function playItem(item){const entry=manifest.entries[item.sv];if(!entry)return;playing?.pause();playing=new Audio(new URL('../../'+entry.file,import.meta.url).href);playing.defaultPlaybackRate=playbackRate;playing.playbackRate=playbackRate;playing.preservesPitch=true;await playing.play();}
function renderRow(item,sentence=false){
 const row=document.createElement('div');row.className='row'+(sentence?' sentence':'');
 const zh=document.createElement('span');zh.className='zh';zh.textContent=item.zh;
 const sv=document.createElement('span');sv.className='sv';sv.lang='sv';sv.textContent=item.sv;
 const en=document.createElement('span');en.className='en';en.lang='en';en.textContent=item.en;
 const actions=document.createElement('div');actions.className='actions';
 const button=document.createElement('button');button.className='play';const entry=manifest.entries[item.sv];button.textContent=entry?'▷ 瑞典語':'瑞典語待接通';button.disabled=!entry;button.setAttribute('aria-label','慢速聽瑞典語：'+item.sv);
 if(entry)button.onclick=()=>playItem(item).catch(()=>{document.getElementById('audio-status').textContent='音檔暫時無法播放，請連網完成離線下載後再試。';});
 const ipa=document.createElement('span');ipa.className='ipa';ipa.textContent=item.ipa||'';actions.append(button,ipa);row.append(zh,sv,en,actions);return row;
}
const supplements=document.getElementById('rows');supplements.replaceChildren(...data.words.map(w=>renderRow(w)),renderRow(data.sentence,true));
const newestDate=(data.days||[]).map(day=>day.date).sort().at(-1);
for(const day of [...(data.days||[])].sort((a,b)=>b.date.localeCompare(a.date))){
 const latest=day.date===newestDate;
 const details=document.createElement(latest?'section':'details');details.className='daily-card';if(latest)details.dataset.current='true';
 const summary=document.createElement(latest?'h2':'summary');summary.textContent=(latest?'最新一課 · ':'')+day.date.replaceAll('-','/')+' · '+day.title;details.append(summary);
 for(const item of day.sentences){const lesson=document.createElement('section');lesson.className='sentence-lesson';const heading=document.createElement('p');heading.className='lesson-heading';heading.textContent='單字 → 句子';const rows=document.createElement('div');rows.className='rows';rows.append(...(item.words||[]).map(w=>renderRow(w)),renderRow(item,true));lesson.append(heading,rows);details.append(lesson);}
 document.getElementById('daily-lessons').append(details);
}
document.getElementById('audio-status').textContent='原音以 0.8 倍慢速播放；全站離線教材備妥後，也能離線聽。';
document.getElementById('learned-count').textContent='每日學習累積 '+(data.days||[]).reduce((n,d)=>n+d.sentences.length,0)+' 句 · 同步至 '+(data.syncedThrough||'').replaceAll('-','/')+'；下方入門用語另計。';
addEventListener('pagehide',()=>playing?.pause());
addEventListener('hashchange',()=>playing?.pause());
const {mountPractice}=await import('./practice.mjs');
mountPractice({data,renderRow,play:playItem,stop:()=>playing?.pause()});
