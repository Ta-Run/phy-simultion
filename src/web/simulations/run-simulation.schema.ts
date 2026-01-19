import { z } from 'zod';

export const Vec2Schema = z.object({
  x: z.number(),
  y: z.number(),
});

export const RunSimulationSchema = z.object({
  durationSeconds: z.number().positive().max(60),
  timeStepSeconds: z.number().positive().max(0.1),

  initialPosition: Vec2Schema,
  initialVelocity: Vec2Schema,

  massKg: z.number().positive().optional(),
  gravityMps2: z.number().positive().optional(),
  frictionCoefficient: z.number().min(0).optional(),

  momentOfInertiaKgM2: z.number().positive().optional(),
  initialAngleRad: z.number().optional(),
  initialAngularVelocityRadps: z.number().optional(),
  constantTorqueNm: z.number().optional(),

  maxSteps: z.number().int().min(1).max(100_000).optional(),
});

export type RunSimulationRequest = z.infer<typeof RunSimulationSchema>;

