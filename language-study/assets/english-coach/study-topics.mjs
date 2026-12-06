// Native details keep every lesson readable offline and without JavaScript.
function openStudyTopic(){
 let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{return;}
 const target=document.getElementById(id);if(!target?.closest('.study-topic-grid'))return;
 let current=target;while(current){if(current.tagName==='DETAILS')current.open=true;current=current.parentElement;}
 requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));
}
addEventListener('hashchange',openStudyTopic);openStudyTopic();
document.addEventListener('click',event=>{const link=event.target.closest?.('a[href^="#"]');if(link&&link.hash===location.hash)openStudyTopic();});
