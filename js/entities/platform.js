export class ReefPlatform{
 constructor(){this.x=500;this.y=370;this.width=540;this.height=70;this.tilt=0;this.safe=true;}
 applyJolt(amount){this.tilt+=amount;this.safe=Math.abs(this.tilt)<38;}
 stabilize(target=0){this.tilt+=(target-this.tilt)*.2;this.safe=Math.abs(this.tilt)<38;}
}
