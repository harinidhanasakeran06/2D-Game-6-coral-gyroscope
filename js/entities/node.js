export class GyroscopeNode{
 constructor(id,charge,rail,angle){this.id=id;this.charge=charge;this.rail=rail;this.angle=angle;this.radius=17;}
 switchRail(){this.rail=(this.rail+1)%2;}
}
