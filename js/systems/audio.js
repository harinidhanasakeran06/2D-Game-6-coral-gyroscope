export class AudioManager{
 constructor(){this.enabled=false;this.ctx=null;}
 toggle(){this.enabled=!this.enabled;if(this.enabled&&!this.ctx){try{this.ctx=new AudioContext();}catch(e){this.enabled=false;}}}
 tone(freq=440,duration=.08){if(!this.enabled||!this.ctx)return;const osc=this.ctx.createOscillator(),gain=this.ctx.createGain();osc.frequency.value=freq;gain.gain.value=.035;osc.connect(gain);gain.connect(this.ctx.destination);osc.start();gain.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+duration);osc.stop(this.ctx.currentTime+duration);}
}
