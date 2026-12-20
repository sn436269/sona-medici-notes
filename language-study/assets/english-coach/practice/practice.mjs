import {KEY,grade,choose} from './core.mjs';
const $=id=>document.getElementById(id),buttons=[...document.querySelectorAll('[data-grade]')];
const emptyState=()=>({version:1,turn:0,lastId:null,cards:{}});let state=emptyState(),current=null,player=null,audio=null;
try{const saved=JSON.parse(localStorage.getItem(KEY));if(saved?.version===1&&Number.isSafeInteger(saved.turn)&&saved.turn>=0&&saved.cards&&typeof saved.cards==='object'&&!Array.isArray(saved.cards))state=saved;}catch{}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch{$('storage-note').hidden=false;}}
function stop(){if(player){player.pause();player=null;}if(audio){audio.textContent='▷ 英文';audio=null;}}
const norm=s=>s.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/’/g,"'");
async function start(){
 const [data,manifest]=await Promise.all([fetch('data.json').then(r=>{if(!r.ok)throw Error('data');return r.json();}),fetch('audio.json').then(r=>r.ok?r.json():{entries:{}}).catch(()=>({entries:{}}))]);
 for(const topic of [...new Set(data.cards.map(c=>c.topic))])$('topic').add(new Option(topic,topic));
 function next(){
  stop();const pool=data.cards.filter(c=>(!$('topic').value||c.topic===$('topic').value)&&($('scope').value!=='review'||['again','close'].includes(state.cards[c.id]?.rating)));
  current=choose(pool,state);$('card').hidden=!current;$('empty').hidden=Boolean(current);
  const attempted=data.cards.filter(c=>state.cards[c.id]?.attempts),again=attempted.filter(c=>state.cards[c.id].rating==='again').length,close=attempted.filter(c=>state.cards[c.id].rating==='close').length;
  $('progress').textContent=`${data.cards.length} 個情境 · 已練 ${attempted.length} 個 · 想不起來 ${again} · 意思接近 ${close}`;
  if(!current)return;state.turn++;state.lastId=current.id;save();$('category').textContent=current.topic;$('role').textContent='練習'+current.role;$('prompt').textContent=current.prompt;$('response').value='';$('answer').hidden=true;$('reveal').hidden=false;$('feedback').textContent='';$('next').disabled=true;
  for(const b of buttons){b.disabled=false;b.classList.remove('selected');b.setAttribute('aria-pressed','false');}
  $('examples').replaceChildren();
  for(const answer of current.answers){const box=document.createElement('div');box.className='example';for(const [cls,text]of [['en',answer.en],['zh',answer.zh]]){const p=document.createElement('p');p.className=cls;p.textContent=text;if(cls==='en')p.lang='en-GB';box.append(p);}
   const entry=manifest.entries?.[norm(answer.en)],play=document.createElement('button');play.type='button';play.className='play';play.textContent=entry?'▷ 英文':'英式原音待接通';play.disabled=!entry;
   play.onclick=async()=>{const same=audio===play;stop();if(same)return;const file=entry?.file;if(!/^audio\/en-gb-lara-[a-f0-9]{20}\.m4a$/.test(file||''))return;audio=play;player=new Audio(new URL('../../../'+file,import.meta.url).href);const active=player;play.textContent='■ 停止';active.onended=()=>{if(player===active)stop();};try{await active.play();}catch{if(player===active){stop();play.textContent='播放未成功，請再試一次';}}};box.append(play);$('examples').append(box);
  }$('hint').textContent=current.hint;
 }
 $('reveal').onclick=()=>{$('answer').hidden=false;$('reveal').hidden=true;};
 for(const b of buttons)b.onclick=()=>{if(!current||$('answer').hidden||b.disabled)return;state=grade(state,current.id,b.dataset.grade);save();for(const x of buttons)x.disabled=true;b.classList.add('selected');b.setAttribute('aria-pressed','true');$('feedback').textContent={again:'已記下，隔一題優先再練。',close:'已記下，隔幾題再練意思相近的表達。',easy:'已記下，之後會降低這題的出現頻率。'}[b.dataset.grade];$('next').disabled=false;};
 $('next').onclick=()=>{if(!$('next').disabled){next();$('prompt').setAttribute('tabindex','-1');$('prompt').focus({preventScroll:true});$('card').scrollIntoView({block:'start',behavior:'smooth'});}};
 $('topic').onchange=next;$('scope').onchange=next;document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});next();
}
start().catch(()=>{$('card').hidden=true;$('progress').textContent='教材暫時讀取失敗。請重新整理；離線使用前，先連網完成教材下載。';});
