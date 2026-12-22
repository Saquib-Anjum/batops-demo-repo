import type { RequestHandler } from 'express';
import * as service from '../services/task.service.js';

export const create: RequestHandler = (req, res) => {
  res.status(201).json(service.create(res.locals.user, req.body));
};

export const get: RequestHandler = (req, res) => {
  res.json(service.get(String(req.params.id), res.locals.user));
};

export const update: RequestHandler = (req, res) => {
  res.json(service.update(String(req.params.id), res.locals.user, req.body));
};

export const complete: RequestHandler = (req, res) => {
  res.json(service.complete(String(req.params.id), res.locals.user));
};

export const remove: RequestHandler = async (req, res) => {
  await service.remove(String(req.params.id), res.locals.user);
  res.sendStatus(204);
};
