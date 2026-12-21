import { Game } from "./systems/game.js";
import { Input } from "./systems/input.js";

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const game = new Game();
const input = new Input(game, canvas);

let lastTime = 0;

function resizeCanvas() {
    canvas.width = 800;
    canvas.height = 600;
}

function drawBackground() {
    const gradient = ctx.createLinearGradient(
        0,
        0,
        0,
        canvas.height
    );

    gradient.addColorStop(0, "#071a2a");
    gradient.addColorStop(1, "#0c394b");

    ctx.fillStyle = gradient;

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    for (let i = 0; i < 40; i++) {
        ctx.fillStyle = "rgba(80,255,220,0.08)";

        ctx.beginPath();

        ctx.arc(
            (i * 73) % canvas.width,
            (i * 127) % canvas.height,
            3,
            0,
            Math.PI * 2
        );

        ctx.fill();
    }
}

function drawHUD() {
    const stage = game.stage;

    ctx.fillStyle = "#ffffff";
    ctx.font = "22px Arial";

    ctx.fillText(
        `Stage ${game.level}`,
        25,
        35
    );

    ctx.font = "16px Arial";

    ctx.fillText(
        `Stability: ${Math.round(stage.platform.stability)}%`,
        25,
        65
    );

    ctx.fillText(
        `Progress: ${Math.round(stage.getProgress())}%`,
        25,
        90
    );

    ctx.fillText(
        `Score: ${game.score}`,
        25,
        115
    );

    ctx.fillStyle = "#5df2e8";

    ctx.fillRect(
        25,
        130,
        stage.platform.stability * 2,
        12
    );
}

function draw() {
    drawBackground();

    game.stage.platform.draw(ctx);

    game.stage.nodes.forEach(node => {
        node.draw(ctx);
    });

    drawHUD();

    if (!game.running) {
        ctx.fillStyle = "rgba(0,0,0,0.65)";

        ctx.fillRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

        ctx.fillStyle = "#ffffff";
        ctx.font = "30px Arial";
        ctx.textAlign = "center";

        ctx.fillText(
            game.message,
            canvas.width / 2,
            canvas.height / 2
        );

        ctx.font = "18px Arial";

        ctx.fillText(
            "Press SPACE to start",
            canvas.width / 2,
            canvas.height / 2 + 40
        );

        ctx.textAlign = "left";
    }

    if (game.stage.completed) {
        ctx.fillStyle = "#5df2e8";
        ctx.font = "28px Arial";
        ctx.textAlign = "center";

        ctx.fillText(
            "STAGE COMPLETED!",
            canvas.width / 2,
            200
        );

        ctx.textAlign = "left";
    }

    if (game.stage.failed) {
        ctx.fillStyle = "#ff5d83";
        ctx.font = "28px Arial";
        ctx.textAlign = "center";

        ctx.fillText(
            "STABILITY LOST!",
            canvas.width / 2,
            200
        );

        ctx.textAlign = "left";
    }
}

function loop(timestamp) {
    const deltaTime = Math.min(
        (timestamp - lastTime) / 1000,
        0.05
    );

    lastTime = timestamp;

    game.update(deltaTime);
    draw();

    requestAnimationFrame(loop);
}

resizeCanvas();
requestAnimationFrame(loop);