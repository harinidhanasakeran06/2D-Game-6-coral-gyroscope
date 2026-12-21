import { Stage } from "./stage.js";
import { Physics } from "./physics.js";

export class Game {
    constructor() {
        this.level = 1;

        this.stage = new Stage(this.level);
        this.physics = new Physics();

        this.running = false;
        this.paused = false;

        this.score = 0;
        this.message = "Stabilize the gyroscope";
    }

    start() {
        this.running = true;
        this.paused = false;
    }

    pause() {
        this.paused = !this.paused;
    }

    update(deltaTime) {
        if (!this.running || this.paused) {
            return;
        }

        this.stage.update(deltaTime);

        this.physics.updateNodes(
            this.stage.nodes,
            deltaTime
        );

        this.physics.checkNodeCollisions(
            this.stage.nodes
        );

        this.stage.nodes.forEach(node => {
            this.physics.checkPlatformBounds(
                node,
                this.stage.platform
            );
        });

        if (this.stage.completed) {
            this.score += 100;
            this.message = "Stage completed!";
        }

        if (this.stage.failed) {
            this.message = "Stability lost!";
        }
    }

    nextStage() {
        if (this.level >= 2) {
            this.running = false;
            this.message = "You completed Coral Gyroscope!";
            return;
        }

        this.level++;

        this.stage = new Stage(this.level);
        this.message = "Stage 2: Calcifying Current";
    }

    restart() {
        this.level = 1;

        this.stage = new Stage(this.level);

        this.score = 0;
        this.running = false;
        this.paused = false;

        this.message = "Stabilize the gyroscope";
    }
}