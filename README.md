# Physics & Math Simulation Platform (Backend)

Production-grade, backend-first simulation platform that combines physics, math, and programming.

## Architecture (high level)

- **API layer**: Express routes + Zod validation (`src/web/**`, `src/server/**`)
- **Simulation engine**: time stepping + orchestration (`src/shared/simulation/**`)
- **Physics engine**: laws, forces, dynamics modules (`src/shared/physics/**`)
- **Math core**: vectors/matrices, numerical primitives (`src/shared/math/**`)
- **Persistence layer (planned)**: PostgreSQL schema + repository layer (`src/persistence/**`)

## Run locally

```bash
npm install
npm run dev
```

### Example: run a simulation

`POST /simulations/run`

Body example:

```json
{
  "durationSeconds": 2,
  "timeStepSeconds": 0.02,
  "initialPosition": { "x": 0, "y": 10 },
  "initialVelocity": { "x": 2, "y": 0 },
  "gravityMps2": 9.80665,
  "frictionCoefficient": 0.0,
  "momentOfInertiaKgM2": 0.25,
  "initialAngleRad": 0.0,
  "initialAngularVelocityRadps": 1.0,
  "constantTorqueNm": 0.1
}
```

Response contains time-series samples of:
- position / velocity
- angle / angular velocity

