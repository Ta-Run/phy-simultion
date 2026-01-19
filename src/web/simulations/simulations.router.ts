import express from 'express';
import { z } from 'zod';
import { SimulationService } from './simulation.service';
import { RunSimulationSchema } from './run-simulation.schema';

export const simulationsRouter = express.Router();

const simulationService = new SimulationService();

simulationsRouter.post('/run', (req, res) => {
  const parsed = RunSimulationSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: 'validation_error',
      details: parsed.error.flatten(),
    });
  }

  try {
    const result = simulationService.run(parsed.data);
    return res.status(200).json(result);
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({
        error: 'validation_error',
        details: err.flatten(),
      });
    }
    return res.status(500).json({ error: 'internal_error' });
  }
});

