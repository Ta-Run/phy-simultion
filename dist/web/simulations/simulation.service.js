"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SimulationService = void 0;
const vector2d_1 = require("../../shared/math/vector2d");
const linear_dynamics_2d_1 = require("../../shared/physics/linear-dynamics-2d");
const rotational_dynamics_1d_1 = require("../../shared/physics/rotational-dynamics-1d");
const euler_integrator_1 = require("../../shared/simulation/euler-integrator");
class SimulationService {
    run(dto) {
        const dt = dto.timeStepSeconds;
        const duration = dto.durationSeconds;
        const maxSteps = dto.maxSteps ?? Math.ceil(duration / dt) + 1;
        const massKg = dto.massKg ?? 1;
        const gravityMps2 = dto.gravityMps2 ?? 9.80665;
        const frictionCoefficient = dto.frictionCoefficient ?? 0;
        const inertiaKgM2 = dto.momentOfInertiaKgM2 ?? 1;
        const torqueNm = dto.constantTorqueNm ?? 0;
        const linear = new linear_dynamics_2d_1.LinearDynamics2D({
            massKg,
            gravityMps2,
            kineticFrictionCoefficient: frictionCoefficient,
        });
        const rotational = new rotational_dynamics_1d_1.RotationalDynamics1D({
            momentOfInertiaKgM2: inertiaKgM2,
        });
        const integrator = new euler_integrator_1.EulerIntegrator();
        let t = 0;
        let position = new vector2d_1.Vector2D(dto.initialPosition.x, dto.initialPosition.y);
        let velocity = new vector2d_1.Vector2D(dto.initialVelocity.x, dto.initialVelocity.y);
        let angleRad = dto.initialAngleRad ?? 0;
        let angularVelocityRadps = dto.initialAngularVelocityRadps ?? 0;
        const samples = [];
        for (let step = 0; step < maxSteps && t <= duration + 1e-12; step++) {
            samples.push({
                t,
                position: { x: position.x, y: position.y },
                velocity: { x: velocity.x, y: velocity.y },
                angleRad,
                angularVelocityRadps,
            });
            const linearDerivatives = linear.derivatives({
                position,
                velocity,
            });
            const rotationalDerivatives = rotational.derivatives({
                angleRad,
                angularVelocityRadps,
                appliedTorqueNm: torqueNm,
            });
            const nextLinear = integrator.step2D({ position, velocity }, linearDerivatives, dt);
            const nextRot = integrator.step1DRotation({ angleRad, angularVelocityRadps }, rotationalDerivatives, dt);
            position = nextLinear.position;
            velocity = nextLinear.velocity;
            angleRad = nextRot.angleRad;
            angularVelocityRadps = nextRot.angularVelocityRadps;
            t += dt;
        }
        return {
            meta: {
                durationSeconds: duration,
                timeStepSeconds: dt,
                steps: samples.length,
                assumptions: {
                    integrator: 'explicit-euler',
                    gravityDirection: '+y is up; gravity accelerates toward -y',
                    frictionModel: 'kinetic-like drag along velocity direction: a_f = -mu*g*unit(v)',
                    torqueModel: 'constant external torque (about z-axis)',
                },
            },
            samples,
        };
    }
}
exports.SimulationService = SimulationService;
//# sourceMappingURL=simulation.service.js.map