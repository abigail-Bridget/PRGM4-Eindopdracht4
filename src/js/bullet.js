import { Actor, CollisionType, Color } from "excalibur";

export class Bullet extends Actor {
    constructor(pos, direction) {
        super({
            pos: pos,
            width: 6,
            height: 6,
            color: Color.Yellow,
            collisionType: CollisionType.Passive
        });

        this.speed = 300;
        this.vel = direction.scale(this.speed);
    }

    onInitialize(engine) {
        this.on('collisionstart', (evt) => {
            if (evt.other.type) {
                evt.other.takeDamage?.();
                this.kill();
            }
        });

        setTimeout(() => {
            this.kill();
        }, 1500);
    }
}