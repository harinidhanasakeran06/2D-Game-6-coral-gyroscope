
export class ReefPlatform {
    constructor() {
        this.tilt = 25;
        this.stability = 40;
    }

    applyJolt(amount) {
        this.tilt += amount;
        this.stability -= amount * 2;
    }

    stabilize(amount) {
        this.tilt -= amount;
        this.stability += amount;
    }
}
