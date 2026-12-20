export const KEY='sona-situation-practice-v1';
export function grade(state,id,rating){
 if(!['again','close','easy'].includes(rating))throw Error('Invalid rating');
 const old=state.cards[id]||{},streak=rating==='easy'?(old.streak||0)+1:0;
 const gap=rating==='again'?2:rating==='close'?6:Math.min(80,12*2**Math.min(streak-1,3));
 return {...state,cards:{...state.cards,[id]:{rating,due:state.turn+gap,streak,attempts:(old.attempts||0)+1}}};
}
export function choose(cards,state,random=Math.random){
 if(!cards.length)return null;
 let candidates=cards.filter(c=>c.id!==state.lastId);if(!candidates.length)candidates=cards;
 const due=candidates.filter(c=>(state.cards[c.id]?.due||0)<=state.turn+1);
 const priority=c=>({again:0,close:1,easy:3}[state.cards[c.id]?.rating]??2);
 const score=c=>due.length?priority(c):(state.cards[c.id]?.due||0);
 const pool=due.length?due:candidates,best=Math.min(...pool.map(score)),ready=pool.filter(c=>score(c)===best);
 return ready[Math.min(ready.length-1,Math.floor(random()*ready.length))];
}
