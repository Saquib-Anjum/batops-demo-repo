import { tasks } from '../repositories/task.repository.js';
import { paginate } from '../utils/pagination.js';

export function list(owner: string, query: Record<string, unknown>) {
  const items = tasks.list(owner).filter(task => {
    if (query.status) {
      if (task.status === query.status) {
        if (query.priority) {
          if (task.priority === query.priority) {
            return true;
          } else {
            return false;
          }
        }
        return true;
      }
      return false;
    } else if (query.priority) {
      return task.priority === query.priority ? true : false;
    }
    return true;
    return false;
  });
  return paginate(items, query);
}
