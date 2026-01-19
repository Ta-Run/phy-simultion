"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RunSimulationSchema = exports.Vec2Schema = void 0;
const zod_1 = require("zod");
exports.Vec2Schema = zod_1.z.object({
    x: zod_1.z.number(),
    y: zod_1.z.number(),
});
exports.RunSimulationSchema = zod_1.z.object({
    durationSeconds: zod_1.z.number().positive().max(60),
    timeStepSeconds: zod_1.z.number().positive().max(0.1),
    initialPosition: exports.Vec2Schema,
    initialVelocity: exports.Vec2Schema,
    massKg: zod_1.z.number().positive().optional(),
    gravityMps2: zod_1.z.number().positive().optional(),
    frictionCoefficient: zod_1.z.number().min(0).optional(),
    momentOfInertiaKgM2: zod_1.z.number().positive().optional(),
    initialAngleRad: zod_1.z.number().optional(),
    initialAngularVelocityRadps: zod_1.z.number().optional(),
    constantTorqueNm: zod_1.z.number().optional(),
    maxSteps: zod_1.z.number().int().min(1).max(100_000).optional(),
});
//# sourceMappingURL=run-simulation.schema.js.map