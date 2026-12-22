import { tasks } from '../repositories/task.repository.js';

export function dashboard(owner: string) {
  const items = tasks.list(owner);
  const total = items.length;
  const completed = items.filter(t => t.status === 'completed').length;
  const completionRate = total ? Math.round(completed * 100 / total) : 0;
  return { total, completed, completionRate };
}
