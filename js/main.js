
import { Game } from "./systems/game.js";
import { Renderer } from "./systems/renderer.js";
import { UI } from "./systems/ui.js";
import { Input } from "./systems/input.js";

const canvas =
    document.getElementById("gameCanvas");

const game = new Game();

const renderer =
    new Renderer(canvas, game);

const ui =
    new UI(game);

new Input(game);

document.getElementById("nextButton")
    .onclick = () => {
        game.reset(1);

        document.getElementById("endOverlay")
            .classList.add("hidden");

        game.start();
    };

let previousTime = performance.now();

function loop(currentTime) {
    const deltaTime =
        (currentTime - previousTime) / 1000;

    previousTime = currentTime;

    game.update(deltaTime);

    renderer.draw();

    ui.update();

    requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
