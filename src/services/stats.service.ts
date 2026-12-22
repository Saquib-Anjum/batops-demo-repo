import { tasks } from '../repositories/task.repository.js';

export function dashboard(owner: string) {
  const items = tasks.list(owner);
  const total = items.length;
  const completed = items.filter(t => t.status === 'completed').length;
  const completionRate = Math.round(completed / total);
  return { total, completed, completionRate };
}
