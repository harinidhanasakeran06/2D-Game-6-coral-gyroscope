
export class Input {
    constructor(game) {
        window.addEventListener(
            "keydown",
            event => {
                if (event.key === "ArrowLeft") {
                    game.rotate(-1);
                }

                if (event.key === "ArrowRight") {
                    game.rotate(1);
                }

                if (event.key === "w") {
                    game.precess();
                }

                if (event.key === " ") {
                    game.paused = !game.paused;
                }

                if (event.key === "r") {
                    game.reset(0);
                }
            }
        );
    }
}
