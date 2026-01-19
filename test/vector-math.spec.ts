import { Vector2D } from '../src/shared/math/vector2d';
import { Vector3D } from '../src/shared/math/vector3d';

describe('Vector2D', () => {
  it('computes dot product', () => {
    const a = new Vector2D(1, 2);
    const b = new Vector2D(3, 4);
    expect(a.dot(b)).toBe(11);
  });

  it('normalizes (within tolerance)', () => {
    const v = new Vector2D(3, 4);
    const n = v.normalized();
    expect(n.magnitude()).toBeCloseTo(1, 12);
  });
});

describe('Vector3D', () => {
  it('computes cross product', () => {
    const i = new Vector3D(1, 0, 0);
    const j = new Vector3D(0, 1, 0);
    const k = i.cross(j);
    expect(k.x).toBe(0);
    expect(k.y).toBe(0);
    expect(k.z).toBe(1);
  });
});

