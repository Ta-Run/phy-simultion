"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Vector2D = void 0;
class Vector2D {
    x;
    y;
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }
    static zero() {
        return new Vector2D(0, 0);
    }
    add(v) {
        return new Vector2D(this.x + v.x, this.y + v.y);
    }
    sub(v) {
        return new Vector2D(this.x - v.x, this.y - v.y);
    }
    scale(k) {
        return new Vector2D(this.x * k, this.y * k);
    }
    dot(v) {
        return this.x * v.x + this.y * v.y;
    }
    magnitudeSquared() {
        return this.dot(this);
    }
    magnitude() {
        return Math.sqrt(this.magnitudeSquared());
    }
    normalized(epsilon = 1e-12) {
        const mag = this.magnitude();
        if (mag < epsilon)
            return Vector2D.zero();
        return this.scale(1 / mag);
    }
    withX(x) {
        return new Vector2D(x, this.y);
    }
    withY(y) {
        return new Vector2D(this.x, y);
    }
    toString() {
        return `Vector2D(${this.x}, ${this.y})`;
    }
}
exports.Vector2D = Vector2D;
//# sourceMappingURL=vector2d.js.map