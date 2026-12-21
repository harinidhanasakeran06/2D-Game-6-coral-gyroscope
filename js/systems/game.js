import { CONFIG } from '../config.js';
import { Stage } from './stage.js';
import { Physics } from './physics.js';
import { clamp } from '../utils/math.js';
export class Game{
 constructor(){this.reset(0);}
 reset(index=0){this.stageIndex=index;this.stage=new Stage(CONFIG.stages[index]);this.running=false;this.finished=false;this.won=false;this.elapsed=0;this.joltCount=0;this.message='Waiting for operator input.';this.physics=new Physics(this);}
 start(){if(!this.finished){this.running=true;this.message='Adjust the rings to settle the platform.';}}
 rotate(dir){if(!this.running)return;this.stage.rotate(dir);this.message=dir<0?'Outer ring rotated counter-clockwise.':'Outer ring rotated clockwise.';}
 precess(dir=1){if(!this.running)return;this.stage.precess(dir);this.message='Precession adjusted. Check node charges and rails.';}
 update(dt){if(!this.running||this.finished)return;this.elapsed+=dt;this.physics.update(dt);if(this.stage.stability>=this.stage.config.target)this.finish(true,'All gyroscope nodes synchronized. Platform stable!');else if(this.elapsed>=this.stage.config.time)this.finish(false,'Time expired. The shelf drifted beyond safe tilt.');else if(this.stage.tilt>CONFIG.maxTilt)this.finish(false,'Current surge pushed the platform beyond its safe angle.');}
 finish(win,msg){this.running=false;this.finished=true;this.won=win;this.message=msg;}
 nextStage(){this.reset(this.stageIndex===0?1:0);}
 get timeLeft(){return Math.max(0,this.stage.config.time-this.elapsed);}
}
