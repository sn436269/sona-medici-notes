(()=>{
 const nav=document.querySelector('.language-navigation nav');
 if(!nav)return;
 let sv=nav.querySelector('[data-language="sv"]');
 if(!sv){sv=document.createElement('a');sv.dataset.language='sv';sv.textContent='瑞典語';nav.append(sv);}
 sv.href='#swedish';sv.title='瑞典語教材・點此進入';nav.style.setProperty('grid-template-columns','repeat(3,minmax(0,1fr))','important');
 let panel=document.getElementById('swedish-home');
 if(!panel){panel=document.createElement('section');panel.id='swedish-home';panel.hidden=true;panel.innerHTML="<section class=\"intro\"><h1>瑞典語學習</h1><p>每兩天更新一次，先學單字，再讀整句；點開日期即可複習。</p><p id=\"learned-count\" class=\"note\"></p><p class=\"note\">瑞典語原音以慢速播放，方便跟讀。</p></section><section id=\"daily-lessons\" aria-label=\"瑞典語每日學習\"></section><details class=\"supplement\"><summary>另外補充：入門用語</summary><div id=\"rows\" class=\"rows\" aria-live=\"polite\">正在讀取教材…</div><p id=\"audio-status\" class=\"note\"></p></details><details class=\"tips\"><summary>這一課怎麼用？</summary><p>先聽單字，再聽整句，試著自己說一次。單字順序依照句子排列。</p><p>瑞典語發音包含長短音與聲調，音標僅作輔助，請搭配原音聽讀。</p></details>";document.getElementById('main').before(panel);}
 if(!document.querySelector('link[data-swedish-style]')){const css=document.createElement('link');css.rel='stylesheet';css.href='assets/swedish/swedish.css?v=20261229-game';css.dataset.swedishStyle='';document.head.append(css);}
 let loading;
 function update(){
  const lang=location.hash.startsWith('#swedish')?'sv':location.hash==='#english'?'en':'it';
  const main=document.getElementById('main');if(!main)return;
  main.hidden=lang!=='it';document.getElementById('italian-subnav').hidden=lang!=='it';document.getElementById('english-home').hidden=lang!=='en';panel.hidden=lang!=='sv';document.body.classList.toggle('language-swedish',lang==='sv');
  document.querySelectorAll('[data-language]').forEach(a=>a.setAttribute('aria-current',a.dataset.language===lang?'page':'false'));
  if(lang==='sv'&&!loading)loading=import('./assets/swedish/swedish.mjs?v=20261229-game').catch(()=>{loading=null;panel.querySelector('#audio-status').textContent='瑞典語教材暫時無法載入，請連網重新開啟。';});
  const title=main.querySelector('h1');if(title&&['每天學習','單字庫'].includes(title.textContent))title.textContent=title.textContent==='每天學習'?'義大利文學習':'義大利文單字庫';
 }
 addEventListener('hashchange',update);const main=document.getElementById('main');new MutationObserver(update).observe(main,{childList:true});update();
})();
