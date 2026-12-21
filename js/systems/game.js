
import { Stage } from "./stage.js";
import { Physics } from "./physics.js";
import { CONFIG } from "../config.js";

export class Game {
    constructor() {
        this.reset(0);
    }

    reset(level = 0) {
        this.levelIndex = level;
        this.stage = new Stage(level);

        this.running = false;
        this.paused = false;
        this.finished = false;

        this.elapsed = 0;
        this.joltCount = 0;

        this.message = "Ready to start.";

        this.physics = new Physics(this);
    }

    start() {
        this.running = true;
        this.paused = false;
    }

    rotate(direction) {
        if (!this.running || this.paused) return;

        this.stage.rotate(direction);
    }

    precess() {
        if (!this.running || this.paused) return;

        this.stage.precess();
    }

    switchNode() {
        if (!this.running || this.paused) return;

        this.stage.switchNodeRail();
    }

    update(dt) {
        if (!this.running || this.paused) return;

        this.elapsed += dt;

        this.stage.update(dt);
        this.physics.update(dt);

        if (
            this.stage.stability >=
            this.stage.config.target
        ) {
            this.finished = true;
            this.running = false;
            this.message = "Stage stabilized successfully!";
        }

        if (
            this.elapsed >=
            this.stage.config.time
        ) {
            this.finished = true;
            this.running = false;
            this.message = "Time expired!";
        }

        if (
            this.stage.tilt >= CONFIG.MAX_TILT
        ) {
            this.finished = true;
            this.running = false;
            this.message = "Platform destabilized!";
        }
    }
}
