
export class TideBarrier {
    constructor() {
        this.active = false;
        this.timer = 0;
    }

    update(deltaTime) {
        this.timer += deltaTime;

        if (this.timer >= 8) {
            this.active = !this.active;
            this.timer = 0;
        }
    }
}
