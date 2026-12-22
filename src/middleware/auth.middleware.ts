import type { RequestHandler } from 'express';
import { failure } from './error.middleware.js';

const members = new Set(['nova', 'orbit']);

export const authenticate: RequestHandler = (req, res, next) => {
  const user = req.get('X-User-Id');
  if (!user || !members.has(user)) throw failure(401, 'Unknown user');
  res.locals.user = user;
  next();
};
