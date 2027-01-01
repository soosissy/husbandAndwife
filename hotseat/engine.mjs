export function newSession(names) {
 if (!Array.isArray(names)||names.length!==2||names.some(n=>typeof n!=="string"||!n.trim())) throw new Error("Two player names required");
 return {players:names.map(name=>({name:name.trim(),score:0})),turn:0,round:1,activeCard:null,history:[],used:[]};
}
export function draw(state,cards,random=Math.random) {
 if(state.activeCard) throw new Error("Resolve the current card first");
 const available=cards.filter(c=>!state.used.includes(c.id));
 if(!available.length) return state;
 const card=available[Math.floor(random()*available.length)];
 return {...state,activeCard:card.id};
}
export function resolve(state,cards,outcome) {
 if(!["complete","skip"].includes(outcome)) throw new Error("Invalid outcome");
 const card=cards.find(c=>c.id===state.activeCard);
 if(!card) throw new Error("No active card");
 const points=outcome==="complete"?Number(card.points??1):0;
 if(!Number.isFinite(points)) throw new Error("Invalid points");
 return {...state,players:state.players.map((p,i)=>i===state.turn?{...p,score:p.score+points}:p),turn:1-state.turn,round:state.round+(state.turn===1?1:0),activeCard:null,used:[...state.used,card.id],history:[...state.history,{cardId:card.id,player:state.turn,outcome,points}]};
}
export function validateCards(cards) {
 if(!Array.isArray(cards)||!cards.length) throw new Error("A nonempty card array is required");
 const ids=new Set();
 for(const c of cards){
 if(!c||typeof c.id!=="string"||!c.id||ids.has(c.id)||typeof c.title!=="string"||typeof c.description!=="string"||!Number.isFinite(c.points??1)) throw new Error("Invalid or duplicate card");
 ids.add(c.id);
 }
 return cards;
}
