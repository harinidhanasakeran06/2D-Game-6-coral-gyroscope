import { clamp } from '../utils/math.js';
export class Physics{
 constructor(game){this.game=game;this.joltClock=game.stage.config.joltEvery;this.barrierClock=game.stage.config.barrierEvery||999;}
 update(dt){const g=this.game,s=g.stage;this.joltClock-=dt;if(this.joltClock<=0){this.joltClock=s.config.joltEvery+Math.random()*1.8;g.joltCount++;s.joltFlash=1;s.tilt+=5+Math.random()*6;s.stability=Math.max(0,s.stability-7);g.message='External jolt! Counter-adjust the rings.';}
 if(s.config.barrier){this.barrierClock-=dt;if(this.barrierClock<=0){this.barrierClock=s.config.barrierEvery;s.barrierPhase=(s.barrierPhase+1)%2;s.nodes.forEach(n=>n.rail=(n.rail+1)%2);s.recalculate();s.stability=Math.max(0,s.stability-5);g.message='Calcifying tide barrier shifted the rail network!';}}
 s.joltFlash=Math.max(0,s.joltFlash-dt*2.5);s.tilt+=(24-s.tilt)*dt*.12;if(!s.railConflict)s.stability=clamp(s.stability+dt*1.7,0,100);s.tilt=clamp(s.tilt,0,50);}
}
