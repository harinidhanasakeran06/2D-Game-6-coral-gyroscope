
import { CONFIG } from "../config.js";
import { GyroscopeNode } from "../entities/node.js";

export class Stage {
    constructor(levelIndex) {
        this.config = CONFIG.LEVELS[levelIndex];

        this.ringAngle = 0;
        this.innerAngle = 0;

        this.stability = 40;
        this.tilt = 25;

        this.nodes = [];

        for (let i = 0; i < this.config.nodes; i++) {
            this.nodes.push(
                new GyroscopeNode(
                    i,
                    i % 2 === 0 ? "cyan" : "coral",
                    i % 2,
                    i * 90
                )
            );
        }

        this.selectedNode = 0;
        this.barrier = false;
        this.barrierTimer = 0;
    }

    rotate(direction) {
        this.ringAngle += direction * 15;
        this.stability += 5;
        this.tilt -= 3;
    }

    precess() {
        this.innerAngle += 20;

        this.nodes.forEach(node => {
            node.switchRail();
        });

        this.stability += 8;
        this.tilt -= 4;
    }

    switchNodeRail() {
        this.nodes[this.selectedNode].switchRail();
        this.selectedNode =
            (this.selectedNode + 1) % this.nodes.length;

        this.stability += 3;
    }

    update(dt) {
        if (this.config.barrier) {
            this.barrierTimer += dt;

            if (this.barrierTimer > 8) {
                this.barrier = !this.barrier;
                this.barrierTimer = 0;

                this.nodes.forEach(node => {
                    node.switchRail();
                });

                this.stability -= 5;
            }
        }

        this.stability = Math.max(
            0,
            Math.min(100, this.stability)
        );

        this.tilt = Math.max(
            0,
            Math.min(50, this.tilt)
        );
    }
}
