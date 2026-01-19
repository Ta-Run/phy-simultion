"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vector2d_1 = require("../src/shared/math/vector2d");
const vector3d_1 = require("../src/shared/math/vector3d");
describe('Vector2D', () => {
    it('computes dot product', () => {
        const a = new vector2d_1.Vector2D(1, 2);
        const b = new vector2d_1.Vector2D(3, 4);
        expect(a.dot(b)).toBe(11);
    });
    it('normalizes (within tolerance)', () => {
        const v = new vector2d_1.Vector2D(3, 4);
        const n = v.normalized();
        expect(n.magnitude()).toBeCloseTo(1, 12);
    });
});
describe('Vector3D', () => {
    it('computes cross product', () => {
        const i = new vector3d_1.Vector3D(1, 0, 0);
        const j = new vector3d_1.Vector3D(0, 1, 0);
        const k = i.cross(j);
        expect(k.x).toBe(0);
        expect(k.y).toBe(0);
        expect(k.z).toBe(1);
    });
});
//# sourceMappingURL=vector-math.spec.js.map