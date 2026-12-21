export class ParticleField{
 constructor(count=70,width=1000,height=620){this.width=width;this.height=height;this.particles=Array.from({length:count},()=>({x:Math.random()*width,y:Math.random()*height,speed:.2+Math.random(),size:1+Math.random()*3,phase:Math.random()*6}));}
 update(dt){this.particles.forEach(p=>{p.y-=p.speed*dt*20;if(p.y<0)p.y=this.height;p.x+=Math.sin(p.phase)*dt*4;});}
}
