import { clamp } from '../utils/math.js';
export class Stage{
 constructor(config){this.config=config;this.ringAngle=0;this.innerAngle=0;this.precession=0;this.tilt=23;this.stability=28;this.barrierPhase=0;this.joltFlash=0;this.nodes=Array.from({length:config.nodes},(_,i)=>({charge:i%2===0?'cyan':'coral',rail:i%2,angle:i*360/config.nodes+25,phase:i%2}));this.recalculate();}
 rotate(dir){this.ringAngle=(this.ringAngle+dir*12)%360;this.nodes.forEach((n,i)=>n.angle+=dir*(9+i*2));this.recalculate();}
 precess(dir){this.precession=(this.precession+dir+4)%4;this.innerAngle+=dir*18;this.nodes.forEach((n,i)=>{n.rail=(n.rail+1)%2;n.angle+=dir*(18+i*4);});this.recalculate();}
 toggleRail(index){if(this.nodes[index]){this.nodes[index].rail=(this.nodes[index].rail+1)%2;this.recalculate();}}
 recalculate(){this.railConflict=this.nodes.some((a,i)=>this.nodes.some((b,j)=>j>i&&a.charge===b.charge&&a.rail===b.rail));const anglePenalty=Math.abs(Math.sin(this.ringAngle*Math.PI/180))*17;const conflictPenalty=this.railConflict?27:0;const precessionBonus=this.precession===1?8:0;this.stability=clamp(68+precessionBonus-anglePenalty-conflictPenalty-Math.abs(this.innerAngle%90)*.12,0,100);this.tilt=clamp(33-this.stability*.3+Math.abs(Math.sin(this.ringAngle*Math.PI/180))*10,0,50);}
}
