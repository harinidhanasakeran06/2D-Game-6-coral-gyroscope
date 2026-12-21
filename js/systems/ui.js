
export class UI {
    constructor(game) {
        this.game = game;

        this.bindButtons();
    }

    bindButtons() {
        document.getElementById("startButton")
            .onclick = () => this.game.start();

        document.getElementById("leftButton")
            .onclick = () => this.game.rotate(-1);

        document.getElementById("rightButton")
            .onclick = () => this.game.rotate(1);

        document.getElementById("precessButton")
            .onclick = () => this.game.precess();

        document.getElementById("nodeButton")
            .onclick = () => this.game.switchNode();

        document.getElementById("pauseButton")
            .onclick = () => {
                this.game.paused =
                    !this.game.paused;
            };

        document.getElementById("restartButton")
            .onclick = () => this.game.reset(0);
    }

    update() {
        const game = this.game;
        const stage = game.stage;

        document.getElementById("levelValue")
            .textContent = game.levelIndex + 1;

        document.getElementById("stabilityValue")
            .textContent =
                Math.round(stage.stability) + "%";

        document.getElementById("tiltValue")
            .textContent =
                Math.round(stage.tilt) + "°";

        document.getElementById("joltValue")
            .textContent = game.joltCount;

        document.getElementById("timeValue")
            .textContent =
                Math.max(
                    0,
                    Math.ceil(
                        stage.config.time - game.elapsed
                    )
                );

        document.getElementById("statusText")
            .textContent = game.message;

        if (game.finished) {
            document.getElementById("endOverlay")
                .classList.remove("hidden");

            document.getElementById("endTitle")
                .textContent = "Simulation Result";

            document.getElementById("endMessage")
                .textContent = game.message;
        }
    }
}
