import { LinearDerivatives2D, LinearState2D } from '../physics/linear-dynamics-2d';
import { RotationDerivatives1D, RotationState1D } from '../physics/rotational-dynamics-1d';

/**
 * Explicit (forward) Euler integrator.
 *
 * This is the simplest time integrator:
 *   x_{n+1} = x_n + dt * dx/dt (x_n)
 *
 * It is intentionally isolated behind a small interface so we can add:
 * - semi-implicit Euler (symplectic)
 * - Verlet / velocity-Verlet
 * - Runge-Kutta 4
 * - adaptive step controllers
 */
export class EulerIntegrator {
  step2D(
    state: LinearState2D,
    deriv: LinearDerivatives2D,
    dt: number,
  ): LinearState2D {
    return {
      position: state.position.add(deriv.dPosition.scale(dt)),
      velocity: state.velocity.add(deriv.dVelocity.scale(dt)),
    };
  }

  step1DRotation(
    state: RotationState1D,
    deriv: RotationDerivatives1D,
    dt: number,
  ): RotationState1D {
    return {
      angleRad: state.angleRad + dt * deriv.dAngleRad,
      angularVelocityRadps: state.angularVelocityRadps + dt * deriv.dAngularVelocityRadps,
    };
  }
}

