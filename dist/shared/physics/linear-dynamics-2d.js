"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LinearDynamics2D = void 0;
const vector2d_1 = require("../math/vector2d");
class LinearDynamics2D {
    cfg;
    constructor(cfg) {
        this.cfg = cfg;
    }
    derivatives(state) {
        const gravityAcc = new vector2d_1.Vector2D(0, -this.cfg.gravityMps2);
        const speed = state.velocity.magnitude();
        const frictionAcc = speed <= 1e-12 || this.cfg.kineticFrictionCoefficient === 0
            ? vector2d_1.Vector2D.zero()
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
exports.LinearDynamics2D = LinearDynamics2D;
//# sourceMappingURL=linear-dynamics-2d.js.map