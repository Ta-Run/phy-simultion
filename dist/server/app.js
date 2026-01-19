"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createApp = createApp;
const cors_1 = __importDefault(require("cors"));
const express_1 = __importDefault(require("express"));
const simulations_router_1 = require("../web/simulations/simulations.router");
function createApp() {
    const app = (0, express_1.default)();
    app.use((0, cors_1.default)());
    app.use(express_1.default.json({ limit: '1mb' }));
    app.get('/healthz', (_req, res) => res.status(200).json({ ok: true }));
    app.use('/simulations', simulations_router_1.simulationsRouter);
    // Centralized error response (keep simple for starter)
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    app.use((err, _req, res, _next) => {
        return res.status(500).json({ error: 'internal_error' });
    });
    return app;
}
//# sourceMappingURL=app.js.map