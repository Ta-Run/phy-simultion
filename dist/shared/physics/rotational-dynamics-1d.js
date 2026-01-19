"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RotationalDynamics1D = void 0;
class RotationalDynamics1D {
    cfg;
    constructor(cfg) {
        this.cfg = cfg;
        if (!(cfg.momentOfInertiaKgM2 > 0)) {
            throw new Error('momentOfInertiaKgM2 must be > 0');
        }
    }
    derivatives(input) {
        const alpha = input.appliedTorqueNm / this.cfg.momentOfInertiaKgM2;
        return {
            dAngleRad: input.angularVelocityRadps,
            dAngularVelocityRadps: alpha,
        };
    }
}
exports.RotationalDynamics1D = RotationalDynamics1D;
//# sourceMappingURL=rotational-dynamics-1d.js.map