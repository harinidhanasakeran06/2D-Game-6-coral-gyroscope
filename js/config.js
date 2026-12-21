
export const CONFIG = {
    WIDTH: 1000,
    HEIGHT: 600,

    MAX_TILT: 40,

    LEVELS: [
        {
            id: 1,
            nodes: 2,
            target: 80,
            time: 100,
            joltInterval: 8,
            barrier: false
        },

        {
            id: 2,
            nodes: 4,
            target: 86,
            time: 125,
            joltInterval: 5,
            barrier: true
        }
    ]
};
