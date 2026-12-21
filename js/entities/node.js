
export class GyroscopeNode {
    constructor(id, charge, rail, angle) {
        this.id = id;
        this.charge = charge;
        this.rail = rail;
        this.angle = angle;
    }

    switchRail() {
        this.rail = (this.rail + 1) % 2;
    }

    rotate(amount) {
        this.angle += amount;
    }
}
