import { Actor, CollisionType, Vector, Color } from "excalibur";
import { Player } from "./Player.js";

export class Enemy extends Actor {
    constructor(scoreCounter, type) {
        super({
            width: 32,
            height: 32,
            collisionType: CollisionType.Active,
        });

        this.type = type;
        this.scoreCounter = scoreCounter;
        this.speed = 50;
        this.detectionRadius = 150;
        this.scale = new Vector(2, 2);
        this.maxHealth = 2;
        this.health = this.maxHealth;

        this.animations = {};
        this.direction = new Vector(0, 0);

        this.healthBarWidth = 40;
        this.healthBarHeight = 6;
        this.healthBarOffset = new Vector(0, -30);
    }

    takeDamage() {
        this.health -= 1;
        this.refreshHealthBar();

        if (this.health <= 0) {
            this.healthBarBg.kill();
            this.healthBarFill.kill();
            this.kill();
        }
    }

    onInitialize(engine) {
        this.engine = engine;

        this.on('collisionstart', (evt) => {
            if (evt.other instanceof Player) {
                evt.other.takeDamage?.();
            }
        });

        this.pickRandomDirection();
        this.graphics.use(this.animations.idleRight ?? null);

        this.createHealthBar();
    }

    createHealthBar() {
        this.healthBarBg = new Actor({
            width: this.healthBarWidth,
            height: this.healthBarHeight,
            color: Color.fromHex('#3a1f1f'),
            anchor: Vector.Half
        });
        this.healthBarBg.z = 9;
        this.scene.add(this.healthBarBg);

        this.healthBarFill = new Actor({
            width: this.healthBarWidth - 2,
            height: this.healthBarHeight - 2,
            color: Color.fromHex('#e63946'),
            anchor: new Vector(0, 0.5)
        });
        this.healthBarFill.z = 10;
        this.scene.add(this.healthBarFill);

        this.updateHealthBarPosition();
    }

    refreshHealthBar() {
        const percentage = Math.max(0, this.health / this.maxHealth);
        this.healthBarFill.scale = new Vector(percentage, 1);
    }

    updateHealthBarPosition() {
        if (!this.healthBarBg || !this.healthBarFill) return;

        const barPos = this.pos.add(this.healthBarOffset);
        this.healthBarBg.pos = barPos;
        this.healthBarFill.pos = barPos.sub(new Vector((this.healthBarWidth - 2) / 2, 0));
    }

    pickRandomDirection() {
        const directions = [
            new Vector(1, 0), new Vector(-1, 0),
            new Vector(0, 1), new Vector(0, -1),
            new Vector(0, 0)
        ];
        this.direction = directions[Math.floor(Math.random() * directions.length)];
    }

    updateDirectionToPlayer(player) {
        const distance = this.pos.distance(player.pos);
        if (distance < this.detectionRadius) {
            this.direction = player.pos.sub(this.pos).normalize();
        }
    }

    updateAnimation() {
        if (this.direction.x > 0 && this.animations.idleRight) {
            this.graphics.use(this.animations.idleRight);
        } else if (this.direction.x < 0 && this.animations.idleLeft) {
            this.graphics.use(this.animations.idleLeft);
        }
    }

    onPreUpdate(engine, delta) {
        const player = engine.currentScene.actors.find(a => a instanceof Player);
        if (!player) return;

        this.updateDirectionToPlayer(player);
        this.updateAnimation();

        this.vel = this.direction.scale(this.speed);

        this.updateHealthBarPosition();
    }
}