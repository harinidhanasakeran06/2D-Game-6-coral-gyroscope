import { clamp } from "../utils/math.js";

export class Node {
    constructor(x, y, charge = 1, id = 0) {
        this.x = x;
        this.y = y;
        this.id = id;

        this.charge = charge;
        this.radius = 18;

        this.selected = false;
        this.railId = null;

        this.velocityX = 0;
        this.velocityY = 0;

        this.energy = 100;
        this.glow = 0;
    }

    update(deltaTime) {
        this.x += this.velocityX * deltaTime;
        this.y += this.velocityY * deltaTime;

        this.velocityX *= 0.95;
        this.velocityY *= 0.95;

        this.glow += deltaTime * 3;
        this.energy = clamp(this.energy, 0, 100);
    }

    move(dx, dy) {
        this.velocityX += dx;
        this.velocityY += dy;
    }

    setCharge(charge) {
        this.charge = charge;
    }

    select() {
        this.selected = true;
    }

    deselect() {
        this.selected = false;
    }

    draw(ctx) {
        ctx.save();

        ctx.shadowBlur = 18;
        ctx.shadowColor = this.charge === 1
            ? "#4fffe0"
            : "#ff7bca";

        ctx.fillStyle = this.charge === 1
            ? "#4fffe0"
            : "#ff7bca";

        ctx.beginPath();
        ctx.arc(
            this.x,
            this.y,
            this.radius,
            0,
            Math.PI * 2
        );

        ctx.fill();

        ctx.shadowBlur = 0;

        ctx.strokeStyle = this.selected
            ? "#ffffff"
            : "#173d52";

        ctx.lineWidth = this.selected ? 4 : 2;

        ctx.stroke();

        ctx.fillStyle = "#08202e";
        ctx.font = "bold 14px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.fillText(
            this.charge === 1 ? "+" : "-",
            this.x,
            this.y
        );

        ctx.restore();
    }
}