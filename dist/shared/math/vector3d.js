"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Vector3D = void 0;
class Vector3D {
    x;
    y;
    z;
    constructor(x, y, z) {
        this.x = x;
        this.y = y;
        this.z = z;
    }
    static zero() {
        return new Vector3D(0, 0, 0);
    }
    add(v) {
        return new Vector3D(this.x + v.x, this.y + v.y, this.z + v.z);
    }
    sub(v) {
        return new Vector3D(this.x - v.x, this.y - v.y, this.z - v.z);
    }
    scale(k) {
        return new Vector3D(this.x * k, this.y * k, this.z * k);
    }
    dot(v) {
        return this.x * v.x + this.y * v.y + this.z * v.z;
    }
    cross(v) {
        return new Vector3D(this.y * v.z - this.z * v.y, this.z * v.x - this.x * v.z, this.x * v.y - this.y * v.x);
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
            return Vector3D.zero();
        return this.scale(1 / mag);
    }
    toString() {
        return `Vector3D(${this.x}, ${this.y}, ${this.z})`;
    }
}
exports.Vector3D = Vector3D;
//# sourceMappingURL=vector3d.js.map