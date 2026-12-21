import { Node } from "../entities/node.js";
import { Platform } from "../entities/platform.js";

export class Stage {
    constructor(level = 1) {
        this.level = level;

        this.platform = new Platform(
            400,
            300,
            500,
            250
        );

        this.nodes = [];
        this.timer = 0;

        this.completed = false;
        this.failed = false;

        this.requiredStability =
            level === 1 ? 70 : 85;

        this.stableTimer = 0;
        this.requiredStableTime =
            level === 1 ? 5 : 8;

        this.joltInterval =
            level === 1 ? 12 : 7;

        this.joltTimer = 0;

        this.createNodes();
    }

    createNodes() {
        this.nodes = [];

        const count = this.level === 1 ? 2 : 4;

        for (let i = 0; i < count; i++) {
            const charge = i % 2 === 0 ? 1 : -1;

            this.nodes.push(
                new Node(
                    320 + i * 55,
                    280 + (i % 2) * 60,
                    charge,
                    i
                )
            );
        }
    }

    update(deltaTime) {
        if (this.completed || this.failed) {
            return;
        }

        this.timer += deltaTime;
        this.joltTimer += deltaTime;

        this.platform.update(deltaTime);

        this.nodes.forEach(node => {
            node.update(deltaTime);
        });

        if (this.joltTimer >= this.joltInterval) {
            this.joltTimer = 0;

            this.platform.applyJolt(
                this.level === 1 ? 0.2 : 0.35
            );
        }

        if (
            this.platform.stability >=
            this.requiredStability
        ) {
            this.stableTimer += deltaTime;
        } else {
            this.stableTimer = 0;
        }

        if (
            this.stableTimer >=
            this.requiredStableTime
        ) {
            this.completed = true;
        }

        if (this.platform.stability <= 0) {
            this.failed = true;
        }

        if (this.timer >= 120) {
            this.failed = true;
        }
    }

    rotatePlatform(direction) {
        this.platform.rotate(direction);
    }

    getProgress() {
        return Math.min(
            100,
            (this.stableTimer /
                this.requiredStableTime) * 100
        );
    }

    reset() {
        this.platform = new Platform(
            400,
            300,
            500,
            250
        );

        this.timer = 0;
        this.stableTimer = 0;
        this.joltTimer = 0;

        this.completed = false;
        this.failed = false;

        this.createNodes();
    }
}