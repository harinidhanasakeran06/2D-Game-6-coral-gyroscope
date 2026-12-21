export class Physics {
    constructor() {
        this.gravity = 0;
        this.friction = 0.96;
    }

    updateNodes(nodes, deltaTime) {
        nodes.forEach(node => {
            node.update(deltaTime);

            node.velocityX *= this.friction;
            node.velocityY *= this.friction;
        });
    }

    checkCollision(a, b) {
        const dx = a.x - b.x;
        const dy = a.y - b.y;

        const distance = Math.sqrt(
            dx * dx + dy * dy
        );

        return distance < a.radius + b.radius;
    }

    checkNodeCollisions(nodes) {
        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const a = nodes[i];
                const b = nodes[j];

                if (this.checkCollision(a, b)) {
                    this.resolveCollision(a, b);
                }
            }
        }
    }

    resolveCollision(a, b) {
        const dx = b.x - a.x;
        const dy = b.y - a.y;

        const distance = Math.sqrt(
            dx * dx + dy * dy
        ) || 1;

        const overlap =
            a.radius + b.radius - distance;

        const pushX = (dx / distance) * overlap * 0.5;
        const pushY = (dy / distance) * overlap * 0.5;

        a.x -= pushX;
        a.y -= pushY;

        b.x += pushX;
        b.y += pushY;
    }

    checkPlatformBounds(node, platform) {
        const left = platform.x - platform.width / 2;
        const right = platform.x + platform.width / 2;
        const top = platform.y - platform.height / 2;
        const bottom = platform.y + platform.height / 2;

        node.x = Math.max(
            left + node.radius,
            Math.min(right - node.radius, node.x)
        );

        node.y = Math.max(
            top + node.radius,
            Math.min(bottom - node.radius, node.y)
        );
    }
}