
import { degreesToRadians } from "../utils/math.js";

export class Renderer {
    constructor(canvas, game) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");
        this.game = game;
    }

    draw() {
        const ctx = this.ctx;
        const stage = this.game.stage;

        ctx.clearRect(0, 0, 1000, 600);

        ctx.fillStyle = "#08232d";
        ctx.fillRect(0, 0, 1000, 600);

        this.drawReef(ctx);
        this.drawGyroscope(ctx, stage);
        this.drawPlatform(ctx, stage);
    }

    drawReef(ctx) {
        for (let i = 0; i < 20; i++) {
            ctx.fillStyle =
                i % 2 ? "#15545f" : "#1c6b70";

            ctx.beginPath();

            ctx.arc(
                i * 50,
                500,
                30,
                0,
                Math.PI * 2
            );

            ctx.fill();
        }
    }

    drawGyroscope(ctx, stage) {
        ctx.save();

        ctx.translate(500, 250);

        ctx.rotate(
            degreesToRadians(stage.ringAngle)
        );

        ctx.strokeStyle = "#62f2e1";
        ctx.lineWidth = 10;

        ctx.beginPath();
        ctx.ellipse(0, 0, 180, 120, 0, 0, Math.PI * 2);
        ctx.stroke();

        ctx.rotate(
            degreesToRadians(stage.innerAngle)
        );

        ctx.strokeStyle = "#ff8a7d";

        ctx.beginPath();
        ctx.ellipse(0, 0, 120, 180, 0, 0, Math.PI * 2);
        ctx.stroke();

        stage.nodes.forEach(node => {
            const angle =
                degreesToRadians(node.angle);

            const x = Math.cos(angle) * 140;
            const y = Math.sin(angle) * 140;

            ctx.fillStyle =
                node.charge === "cyan"
                    ? "#62f2e1"
                    : "#ff8a7d";

            ctx.beginPath();
            ctx.arc(x, y, 18, 0, Math.PI * 2);
            ctx.fill();
        });

        ctx.restore();
    }

    drawPlatform(ctx, stage) {
        ctx.save();

        ctx.translate(500, 430);

        ctx.rotate(
            degreesToRadians(stage.tilt)
        );

        ctx.fillStyle = "#1c6b70";

        ctx.fillRect(-250, -30, 500, 60);

        ctx.restore();
    }
}
