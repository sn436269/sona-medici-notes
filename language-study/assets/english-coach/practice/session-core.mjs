export const dayNumber=day=>Date.parse(day+'T00:00:00Z')/86400000;
export const taipeiDay=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Taipei',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
export const cycleFor=(anchor,day)=>Math.max(0,Math.floor((dayNumber(day)-dayNumber(anchor))/2));
export const addDays=(day,n)=>new Date((dayNumber(day)+n)*86400000).toISOString().slice(0,10);
const shuffle=(items,random)=>{const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
export function openSession(state,cards,day,random=Math.random){
 const anchor=/^\d{4}-\d{2}-\d{2}$/.test(state.anchorDay||'')?state.anchorDay:day,cycle=cycleFor(anchor,day),ids=new Set(cards.map(c=>c.id));
 if(state.session?.cycle===cycle&&state.session.ids?.length===10&&state.session.ids.every(id=>ids.has(id)))return {...state,anchorDay:anchor};
 const picked=[],records=state.cards||{};const append=items=>{for(const c of items)if(picked.length<10&&!picked.some(p=>p.id===c.id))picked.push(c);};
 const due=cards.filter(c=>records[c.id]&&(records[c.id].dueCycle??0)<=cycle);
 for(const rating of ['again','close'])append(shuffle(due.filter(c=>records[c.id].rating===rating),random).sort((a,b)=>(records[a.id].dueCycle??0)-(records[b.id].dueCycle??0)));
 let fresh=cards.filter(c=>!records[c.id]?.attempts);const easier=fresh.filter(c=>c.level==='A2');if(cycle<2&&easier.length>=10-picked.length)fresh=easier;
 const groups=new Map();for(const c of fresh){if(!groups.has(c.topic))groups.set(c.topic,[]);groups.get(c.topic).push(c);}const queues=shuffle([...groups.values()].map(g=>shuffle(g,random)),random);while(picked.length<10&&queues.some(q=>q.length)){for(const q of queues){if(q.length)append([q.shift()]);if(picked.length===10)break;}}
 append(shuffle(due.filter(c=>records[c.id].rating==='easy'),random));
 append(shuffle(cards,random).sort((a,b)=>(records[a.id]?.dueCycle??0)-(records[b.id]?.dueCycle??0)));
 if(picked.length!==10)throw Error('A session needs ten distinct situations');let chosen=shuffle(picked,random);if(chosen[0].id===state.lastId)chosen=[...chosen.slice(1),chosen[0]];
 return {...state,anchorDay:anchor,session:{cycle,ids:chosen.map(c=>c.id),position:0,ratings:{},completed:false}};
}
export function assess(state,id,rating,review=false){
 if(!['again','close','easy'].includes(rating)||!state.session.ids.includes(id))throw Error('Invalid self-assessment');
 if(!review&&state.session.ratings[id])return state;
 const old=state.cards[id]||{},streak=rating==='easy'?(old.streak||0)+1:0,gap=rating==='again'?1:rating==='close'?2:Math.min(12,4*2**Math.min(streak-1,2));
 return {...state,cards:{...state.cards,[id]:{...old,rating,attempts:(old.attempts||0)+1,streak,dueCycle:state.session.cycle+gap}},session:review?state.session:{...state.session,ratings:{...state.session.ratings,[id]:rating}}};
}
export function advance(state){const s=state.session;if(s.completed)return state;const id=s.ids[s.position];if(!s.ratings[id])throw Error('Assess this situation before moving on');const position=s.position+1;return {...state,session:{...s,position,completed:position>=s.ids.length}};}
