import { Router } from 'express';
import * as controller from '../controllers/task.controller.js';

export const routes = Router();
routes.post('/tasks', controller.create);
routes.get('/tasks/:id', controller.get);
routes.patch('/tasks/:id', controller.update);
routes.patch('/tasks/:id/complete', controller.complete);
routes.delete('/tasks/:id', controller.remove);
