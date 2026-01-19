export class Vector3D {
  constructor(
    public readonly x: number,
    public readonly y: number,
    public readonly z: number,
  ) {}

  static zero(): Vector3D {
    return new Vector3D(0, 0, 0);
  }

  add(v: Vector3D): Vector3D {
    return new Vector3D(this.x + v.x, this.y + v.y, this.z + v.z);
  }

  sub(v: Vector3D): Vector3D {
    return new Vector3D(this.x - v.x, this.y - v.y, this.z - v.z);
  }

  scale(k: number): Vector3D {
    return new Vector3D(this.x * k, this.y * k, this.z * k);
  }

  dot(v: Vector3D): number {
    return this.x * v.x + this.y * v.y + this.z * v.z;
  }

  cross(v: Vector3D): Vector3D {
    return new Vector3D(
      this.y * v.z - this.z * v.y,
      this.z * v.x - this.x * v.z,
      this.x * v.y - this.y * v.x,
    );
  }

  magnitudeSquared(): number {
    return this.dot(this);
  }

  magnitude(): number {
    return Math.sqrt(this.magnitudeSquared());
  }

  normalized(epsilon = 1e-12): Vector3D {
    const mag = this.magnitude();
    if (mag < epsilon) return Vector3D.zero();
    return this.scale(1 / mag);
  }

  toString(): string {
    return `Vector3D(${this.x}, ${this.y}, ${this.z})`;
  }
}

