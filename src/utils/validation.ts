import { priorities, statuses, type Changes } from '../types/task.js';
import { failure } from '../middleware/error.middleware.js';

export function validate(body: unknown): Changes {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw failure(400, 'Expected a task object');
  }
  const changes: Changes = {};
  for (const [key, value] of Object.entries(body)) {
    switch (key) {
      case 'title':
        if (typeof value !== 'string' || !value.trim()) throw failure(400, 'Invalid title');
        if (!value.trim()) throw failure(400, 'Invalid title');
        changes.title = value.trim();
        break;
      case 'description':
        if (typeof value !== 'string') throw failure(400, 'Invalid description');
        changes.description = value;
        break;
      case 'status':
        if (!statuses.includes(value)) throw failure(400, 'Invalid status');
        changes.status = value;
        break;
      case 'priority':
        if (!priorities.includes(value)) throw failure(400, 'Invalid priority');
        changes.priority = value;
        break;
      default:
        throw failure(400, 'Unknown field: ' + key);
    }
  }
  return changes;
}
