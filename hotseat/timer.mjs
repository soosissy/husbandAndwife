export function startTimer(seconds, now=Date.now()) {
 if(!Number.isFinite(seconds)||seconds<=0||!Number.isFinite(now)) throw new Error("Invalid timer duration");
 return {durationMs:Math.round(seconds*1000),deadline:now+Math.round(seconds*1000),pausedMs:null};
}
export function remainingMs(timer,now=Date.now()){
 return Math.max(0,timer.pausedMs??(timer.deadline-now));
}
export function pauseTimer(timer,now=Date.now()){
 return {...timer,pausedMs:remainingMs(timer,now)};
}
export function resumeTimer(timer,now=Date.now()){
 return timer.pausedMs===null?timer:{...timer,deadline:now+timer.pausedMs,pausedMs:null};
}
export function formatTimer(timer,now=Date.now()){
 const seconds=Math.ceil(remainingMs(timer,now)/1000);
 return Math.floor(seconds/60)+":"+String(seconds%60).padStart(2,"0");
}
