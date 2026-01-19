"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.simulationsRouter = void 0;
const express_1 = __importDefault(require("express"));
const zod_1 = require("zod");
const simulation_service_1 = require("./simulation.service");
const run_simulation_schema_1 = require("./run-simulation.schema");
exports.simulationsRouter = express_1.default.Router();
const simulationService = new simulation_service_1.SimulationService();
exports.simulationsRouter.post('/run', (req, res) => {
    const parsed = run_simulation_schema_1.RunSimulationSchema.safeParse(req.body);
    if (!parsed.success) {
        return res.status(400).json({
            error: 'validation_error',
            details: parsed.error.flatten(),
        });
    }
    try {
        const result = simulationService.run(parsed.data);
        return res.status(200).json(result);
    }
    catch (err) {
        if (err instanceof zod_1.z.ZodError) {
            return res.status(400).json({
                error: 'validation_error',
                details: err.flatten(),
            });
        }
        return res.status(500).json({ error: 'internal_error' });
    }
});
//# sourceMappingURL=simulations.router.js.map