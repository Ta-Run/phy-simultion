export type RotationState1D = {
  angleRad: number;
  angularVelocityRadps: number;
};

export type RotationDerivatives1D = {
  dAngleRad: number; // omega
  dAngularVelocityRadps: number; // alpha
};

export type RotationalDynamics1DConfig = {
  /**
   * Moment of inertia about the rotation axis (kg*m^2).
   */
  momentOfInertiaKgM2: number;
};

export class RotationalDynamics1D {
  constructor(private readonly cfg: RotationalDynamics1DConfig) {
    if (!(cfg.momentOfInertiaKgM2 > 0)) {
      throw new Error('momentOfInertiaKgM2 must be > 0');
    }
  }

  derivatives(input: {
    angleRad: number;
    angularVelocityRadps: number;
    appliedTorqueNm: number;
  }): RotationDerivatives1D {
    const alpha = input.appliedTorqueNm / this.cfg.momentOfInertiaKgM2;

    return {
      dAngleRad: input.angularVelocityRadps,
      dAngularVelocityRadps: alpha,
    };
  }
}

