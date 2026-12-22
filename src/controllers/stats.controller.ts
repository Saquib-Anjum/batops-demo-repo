import type { RequestHandler } from 'express';
import { dashboard } from '../services/stats.service.js';

export const stats: RequestHandler = (_, res) => {
  res.json(dashboard(res.locals.user));
};
