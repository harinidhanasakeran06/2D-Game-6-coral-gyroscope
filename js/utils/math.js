
export function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}

export function random(min, max) {
    return Math.random() * (max - min) + min;
}

export function degreesToRadians(degrees) {
    return degrees * Math.PI / 180;
}
