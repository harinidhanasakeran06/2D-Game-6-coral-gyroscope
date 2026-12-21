
import { random } from "../utils/math.js";

export class Physics {
    constructor(game) {
        this.game = game;
        this.joltTimer = 0;
    }

    update(dt) {
        const stage = this.game.stage;

        this.joltTimer += dt;

        if (
            this.joltTimer >=
            stage.config.joltInterval
        ) {
            this.joltTimer = 0;

            this.game.joltCount++;

            stage.tilt += random(3, 8);
            stage.stability -= random(5, 10);

            this.game.message =
                "External jolt detected!";
        }

        stage.stability += dt * 1.5;
        stage.tilt -= dt * 1.5;

        stage.stability = Math.max(
            0,
            Math.min(100, stage.stability)
        );

        stage.tilt = Math.max(
            0,
            Math.min(50, stage.tilt)
        );
    }
}
