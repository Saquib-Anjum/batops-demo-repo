import { stats } from '../controllers/stats.controller.js';
import { list } from '../services/list.service.js';
import { Router } from 'express';
import * as controller from '../controllers/task.controller.js';

export const routes = Router();
routes.post('/tasks', controller.create);
routes.get('/tasks/:id', controller.get);
routes.patch('/tasks/:id', controller.update);
routes.patch('/tasks/:id/complete', controller.complete);
routes.delete('/tasks/:id', controller.remove);

routes.get('/tasks', (req, res) => res.json(list(res.locals.user, req.query)));
routes.get('/stats', stats);
