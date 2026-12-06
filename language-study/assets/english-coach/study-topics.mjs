// Native details keep every lesson readable offline and without JavaScript.
function openStudyTopic(){
 let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{return;}
 const target=document.getElementById(id);if(!target?.closest('.study-topic-grid'))return;
 let current=target;while(current){if(current.tagName==='DETAILS')current.open=true;current=current.parentElement;}
 requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));
}
addEventListener('hashchange',openStudyTopic);openStudyTopic();
document.addEventListener('click',event=>{const link=event.target.closest?.('a[href^="#"]');if(link&&link.hash===location.hash)openStudyTopic();});

const topicGrid=document.querySelector('.study-topic-grid');
if(topicGrid){
 const root=new URL('../../',import.meta.url),norm=text=>text.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/’/g,"'");
 const audio=document.createElement('audio');audio.preload='none';audio.hidden=true;audio.id='study-topics-player';topicGrid.after(audio);
 const status=document.createElement('p');status.className='topic-audio-status';status.setAttribute('role','status');status.setAttribute('aria-live','polite');topicGrid.before(status);
 let active=null,request=0;
 function reset(){request++;if(active){active.textContent='▷ 英文';active.setAttribute('aria-pressed','false');active.classList.remove('playing');active=null;}}
 function stop(){audio.pause();reset();}
 audio.addEventListener('ended',reset);audio.addEventListener('error',()=>{reset();status.textContent='音檔暫時無法播放，請連網完成離線教材下載後再試。';});
 addEventListener('pagehide',stop);
 document.addEventListener('toggle',event=>{if(event.target.tagName==='DETAILS'&&!event.target.open&&active&&event.target.contains(active))stop();},true);
 function makeButton(text,manifest){
  const button=document.createElement('button');button.type='button';button.className='topic-audio-button';button.textContent='▷ 英文';button.setAttribute('aria-label','播放英式英文：'+text);button.setAttribute('aria-pressed','false');
  const track=manifest.entries?.[norm(text)];
  if(track?.provider!=='Lara Translate'||track.language!=='en-GB'||track.profile!=='lara-gb-v1'||!/^audio\/en-gb-lara-[a-f0-9]{20}\.m4a$/.test(track.file||'')){button.disabled=true;button.textContent='音檔待接通';return button;}
  button.addEventListener('click',async()=>{
   if(active===button){stop();return;}
   stop();const token=request;status.textContent='';active=button;button.textContent='■ 停止';button.setAttribute('aria-pressed','true');button.classList.add('playing');audio.src=new URL(track.file,root).href;
   try{await audio.play();}catch{if(request===token){reset();status.textContent='目前無法播放。請連網下載離線教材後再試。';}}
  });return button;
 }
 try{
  const response=await fetch(new URL('study-topics-audio.json',import.meta.url));if(!response.ok)throw Error('manifest unavailable');const manifest=await response.json();
  for(const term of topicGrid.querySelectorAll('.topic-example dt[lang="en"]')){
   const text=term.textContent.split(' · KK')[0].trim();if(!text||/[\u4e00-\u9fff]/.test(text))continue;
   const row=term.closest('.topic-example');row.classList.add('has-topic-audio');row.append(makeButton(text,manifest));
  }
  for(const paragraph of topicGrid.querySelectorAll('.topic-paragraph p[lang="en"]')){
   const original=paragraph.textContent.trim(),sentences=manifest.passages?.[original]||[original],group=document.createElement('div');group.className='topic-sentence-group';
   for(const sentence of sentences){const row=document.createElement('div');row.className='topic-sentence';const text=document.createElement('p');text.lang='en';text.textContent=sentence;row.append(text,makeButton(sentence,manifest));group.append(row);}
   paragraph.replaceWith(group);
  }
 }catch{status.textContent='英式英文音檔暫時無法載入，請重新連網再試。';}
}
