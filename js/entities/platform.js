import { clamp } from "../utils/math.js";

export class Platform {
    constructor(x, y, width, height) {
        this.x = x;
        this.y = y;

        this.width = width;
        this.height = height;

        this.angle = 0;
        this.targetAngle = 0;

        this.stability = 100;
        this.maxStability = 100;

        this.joltTimer = 0;
        this.joltStrength = 0;
    }

    rotate(direction) {
        this.targetAngle += direction * 0.08;

        this.targetAngle = clamp(
            this.targetAngle,
            -0.6,
            0.6
        );
    }

    applyJolt(strength = 0.3) {
        this.joltStrength = strength;
        this.joltTimer = 1;

        this.stability -= strength * 15;

        this.stability = clamp(
            this.stability,
            0,
            this.maxStability
        );
    }

    update(deltaTime) {
        const difference = this.targetAngle - this.angle;

        this.angle += difference * 2 * deltaTime;

        if (this.joltTimer > 0) {
            this.joltTimer -= deltaTime;

            this.angle +=
                Math.sin(this.joltTimer * 20) *
                this.joltStrength *
                deltaTime;
        }

        const tilt = Math.abs(this.angle);

        this.stability -= tilt * 2 * deltaTime;

        if (tilt < 0.15) {
            this.stability += 4 * deltaTime;
        }

        this.stability = clamp(
            this.stability,
            0,
            this.maxStability
        );
    }

    isStable() {
        return this.stability >= 70 &&
            Math.abs(this.angle) < 0.15;
    }

    draw(ctx) {
        ctx.save();

        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);

        ctx.fillStyle = "#214c63";

        ctx.fillRect(
            -this.width / 2,
            -this.height / 2,
            this.width,
            this.height
        );

        ctx.strokeStyle = "#5df2e8";
        ctx.lineWidth = 4;

        ctx.strokeRect(
            -this.width / 2,
            -this.height / 2,
            this.width,
            this.height
        );

        ctx.restore();
    }
}