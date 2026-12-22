import { authenticate } from './middleware/auth.middleware.js';
import { handleError } from './middleware/error.middleware.js';
import { routes } from './routes/task.routes.js';
import express from 'express';

export const app = express();
app.get('/health', (_, res) => res.json({ status: 'ok' }));
app.use(express.json());

app.use('/api', authenticate, routes);
app.use(handleError);
