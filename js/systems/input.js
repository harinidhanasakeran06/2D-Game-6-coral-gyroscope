export class Input {
    constructor(game, canvas) {
        this.game = game;
        this.canvas = canvas;

        this.keys = {};

        this.bindKeyboard();
        this.bindMouse();
    }

    bindKeyboard() {
        window.addEventListener("keydown", event => {
            this.keys[event.key] = true;

            if (event.key === "ArrowLeft") {
                this.game.stage.rotatePlatform(-1);
            }

            if (event.key === "ArrowRight") {
                this.game.stage.rotatePlatform(1);
            }

            if (event.key.toLowerCase() === "p") {
                this.game.pause();
            }

            if (event.key.toLowerCase() === "r") {
                this.game.restart();
            }

            if (event.key === " ") {
                event.preventDefault();

                if (!this.game.running) {
                    this.game.start();
                }
            }
        });

        window.addEventListener("keyup", event => {
            this.keys[event.key] = false;
        });
    }

    bindMouse() {
        this.canvas.addEventListener(
            "mousedown",
            event => {
                const rect =
                    this.canvas.getBoundingClientRect();

                const mouseX =
                    event.clientX - rect.left;

                const mouseY =
                    event.clientY - rect.top;

                const centerX =
                    this.game.stage.platform.x;

                const centerY =
                    this.game.stage.platform.y;

                if (mouseX < centerX) {
                    this.game.stage.rotatePlatform(-1);
                } else {
                    this.game.stage.rotatePlatform(1);
                }

                this.game.stage.nodes.forEach(node => {
                    const dx = mouseX - node.x;
                    const dy = mouseY - node.y;

                    const distance = Math.sqrt(
                        dx * dx + dy * dy
                    );

                    if (distance < node.radius * 2) {
                        node.selected = !node.selected;
                    }
                });
            }
        );
    }
}