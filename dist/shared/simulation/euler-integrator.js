"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EulerIntegrator = void 0;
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
class EulerIntegrator {
    step2D(state, deriv, dt) {
        return {
            position: state.position.add(deriv.dPosition.scale(dt)),
            velocity: state.velocity.add(deriv.dVelocity.scale(dt)),
        };
    }
    step1DRotation(state, deriv, dt) {
        return {
            angleRad: state.angleRad + dt * deriv.dAngleRad,
            angularVelocityRadps: state.angularVelocityRadps + dt * deriv.dAngularVelocityRadps,
        };
    }
}
exports.EulerIntegrator = EulerIntegrator;
//# sourceMappingURL=euler-integrator.js.map