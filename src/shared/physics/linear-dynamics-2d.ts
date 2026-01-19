import { Vector2D } from '../math/vector2d';

export type LinearState2D = {
  position: Vector2D;
  velocity: Vector2D;
};

export type LinearDerivatives2D = {
  dPosition: Vector2D; // v
  dVelocity: Vector2D; // a
};

export type LinearDynamics2DConfig = {
  /**
   * Mass in kilograms. Used for future extensibility when forces are provided
   * explicitly (F = m a). Gravity and friction are currently expressed directly
   * as accelerations (a_g and a_f).
   */
  massKg: number;

  /**
   * Gravity magnitude in m/s^2 (acts downward in -y).
   */
  gravityMps2: number;

  /**
   * Simple kinetic-friction-like model. We apply an acceleration of magnitude
   * mu * g opposing the velocity direction.
   *
   * Note: This is *not* a full normal-force/contact model; it's a starter.
   */
  kineticFrictionCoefficient: number;
};

export class LinearDynamics2D {
  constructor(private readonly cfg: LinearDynamics2DConfig) {}

  derivatives(state: LinearState2D): LinearDerivatives2D {
    const gravityAcc = new Vector2D(0, -this.cfg.gravityMps2);

    const speed = state.velocity.magnitude();
    const frictionAcc =
      speed <= 1e-12 || this.cfg.kineticFrictionCoefficient === 0
        ? Vector2D.zero()
        : state.velocity
            .normalized()
            .scale(-this.cfg.kineticFrictionCoefficient * this.cfg.gravityMps2);

    const acceleration = gravityAcc.add(frictionAcc);

    return {
      dPosition: state.velocity,
      dVelocity: acceleration,
    };
  }
}

