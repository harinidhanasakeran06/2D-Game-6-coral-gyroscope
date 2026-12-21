export class TideBarrier{
 constructor(period=7.5){this.period=period;this.timer=period;this.active=false;this.phase=0;}
 update(dt){this.timer-=dt;if(this.timer<=0){this.timer=this.period;this.phase=(this.phase+1)%2;this.active=this.phase===1;return true;}return false;}
}
