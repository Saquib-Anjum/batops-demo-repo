import { tasks } from '../repositories/task.repository.js';
import { paginate } from '../utils/pagination.js';

export function list(owner: string, query: Record<string, unknown>) {
  const items = tasks.list(owner).filter(task =>
    (!query.status || task.status === query.status) &&
    (!query.priority || task.priority === query.priority)
  );
  return paginate(items, query);
}
