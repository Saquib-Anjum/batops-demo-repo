export const statuses = ['pending', 'in_progress', 'completed'] as const;
export const priorities = ['low', 'medium', 'high'] as const;

export interface Task {
  id: string;
  title: string;
  description: string;
  status: typeof statuses[number];
  priority: typeof priorities[number];
  ownerId: string;
  createdAt: string;
  updatedAt: string;
  completedAt: string | null;
}

export type Changes = Partial<Pick<Task, 'title' | 'description' | 'status' | 'priority'>>;
