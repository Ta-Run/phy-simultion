import { Vector2D } from '../../shared/math/vector2d';
import { LinearDynamics2D } from '../../shared/physics/linear-dynamics-2d';
import { RotationalDynamics1D } from '../../shared/physics/rotational-dynamics-1d';
import { EulerIntegrator } from '../../shared/simulation/euler-integrator';
import type { RunSimulationRequest } from './run-simulation.schema';

export class SimulationService {
  run(dto: RunSimulationRequest) {
    const dt = dto.timeStepSeconds;
    const duration = dto.durationSeconds;
    const maxSteps = dto.maxSteps ?? Math.ceil(duration / dt) + 1;

    const massKg = dto.massKg ?? 1;
    const gravityMps2 = dto.gravityMps2 ?? 9.80665;
    const frictionCoefficient = dto.frictionCoefficient ?? 0;

    const inertiaKgM2 = dto.momentOfInertiaKgM2 ?? 1;
    const torqueNm = dto.constantTorqueNm ?? 0;

    const linear = new LinearDynamics2D({
      massKg,
      gravityMps2,
      kineticFrictionCoefficient: frictionCoefficient,
    });

    const rotational = new RotationalDynamics1D({
      momentOfInertiaKgM2: inertiaKgM2,
    });

    const integrator = new EulerIntegrator();

    let t = 0;

    let position = new Vector2D(dto.initialPosition.x, dto.initialPosition.y);
    let velocity = new Vector2D(dto.initialVelocity.x, dto.initialVelocity.y);

    let angleRad = dto.initialAngleRad ?? 0;
    let angularVelocityRadps = dto.initialAngularVelocityRadps ?? 0;

    const samples: Array<{
      t: number;
      position: { x: number; y: number };
      velocity: { x: number; y: number };
      angleRad: number;
      angularVelocityRadps: number;
    }> = [];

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

      const nextLinear = integrator.step2D(
        { position, velocity },
        linearDerivatives,
        dt,
      );

      const nextRot = integrator.step1DRotation(
        { angleRad, angularVelocityRadps },
        rotationalDerivatives,
        dt,
      );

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
          frictionModel:
            'kinetic-like drag along velocity direction: a_f = -mu*g*unit(v)',
          torqueModel: 'constant external torque (about z-axis)',
        },
      },
      samples,
    };
  }
}

