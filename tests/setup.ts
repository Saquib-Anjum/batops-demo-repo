import { beforeEach } from 'vitest';
import { tasks } from '../src/repositories/task.repository.js';

beforeEach(() => tasks.clear());
