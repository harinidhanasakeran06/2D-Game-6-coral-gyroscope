
export class AudioManager {
    constructor() {
        this.enabled = false;
    }

    play() {
        if (!this.enabled) return;

        const audio = new Audio(
            "assets/audio/chime.mp3"
        );

        audio.play();
    }

    toggle() {
        this.enabled = !this.enabled;
    }
}
