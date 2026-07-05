import { ScreenElement, Actor, Vector, Color } from "excalibur";

export class Health extends ScreenElement {
    maxHealth = 3;
    health = 3;
    barWidth = 150;
    barHeight = 20;

    onInitialize(engine) {
        this.background = new Actor({
            pos: new Vector(0, 0),
            anchor: Vector.Zero,
            width: this.barWidth,
            height: this.barHeight,
            color: Color.fromHex('#3a1f1f')
        });
        this.background.z = 999;
        this.addChild(this.background);

        this.bar = new Actor({
            pos: new Vector(2, 2),
            anchor: Vector.Zero,
            width: this.barWidth - 4,
            height: this.barHeight - 4,
            color: Color.fromHex('#e63946')
        });

        this.bar.z = 1000;
        this.addChild(this.bar);
    }

    updateHealth(amount) {
        this.health = Math.max(0, Math.min(this.maxHealth, this.health + amount));
        this.refreshBar();
    }

    resetHealth() {
        this.health = this.maxHealth;
        this.refreshBar();
    }

    refreshBar() {
        const percentage = this.health / this.maxHealth;
        this.bar.scale = new Vector(percentage, 1);
    }
}