export class Vector2D {
  constructor(
    public readonly x: number,
    public readonly y: number,
  ) {}

  static zero(): Vector2D {
    return new Vector2D(0, 0);
  }

  add(v: Vector2D): Vector2D {
    return new Vector2D(this.x + v.x, this.y + v.y);
  }

  sub(v: Vector2D): Vector2D {
    return new Vector2D(this.x - v.x, this.y - v.y);
  }

  scale(k: number): Vector2D {
    return new Vector2D(this.x * k, this.y * k);
  }

  dot(v: Vector2D): number {
    return this.x * v.x + this.y * v.y;
  }

  magnitudeSquared(): number {
    return this.dot(this);
  }

  magnitude(): number {
    return Math.sqrt(this.magnitudeSquared());
  }

  normalized(epsilon = 1e-12): Vector2D {
    const mag = this.magnitude();
    if (mag < epsilon) return Vector2D.zero();
    return this.scale(1 / mag);
  }

  withX(x: number): Vector2D {
    return new Vector2D(x, this.y);
  }

  withY(y: number): Vector2D {
    return new Vector2D(this.x, y);
  }

  toString(): string {
    return `Vector2D(${this.x}, ${this.y})`;
  }
}

