export const formatTime=seconds=>{seconds=Math.max(0,Math.ceil(seconds));return `${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`;};
export const formatPercent=value=>`${Math.round(value)}%`;
