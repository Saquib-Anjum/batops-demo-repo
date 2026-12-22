import type { Task } from '../types/task.js';

const records = new Map<string, Task>();

export const tasks = {
  find: (id: string) => records.get(id),
  list: (owner: string) => [...records.values()].filter(task => task.ownerId === owner),
  save(task: Task) {
    records.set(task.id, task);
    return task;
  },
  async remove(id: string) {
    records.delete(id);
  },
  clear: () => records.clear()
};
