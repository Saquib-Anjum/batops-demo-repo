import { randomUUID } from 'node:crypto';
import { tasks } from '../repositories/task.repository.js';
import { failure } from '../middleware/error.middleware.js';
import { validate } from '../utils/validation.js';
import type { Task } from '../types/task.js';

function checkTitle(owner: string, title: string, except?: string) {
  const key = title.trim().toLowerCase();
  if (tasks.list(owner).some(t => t.id !== except && t.title.toLowerCase() === key)) {
    throw failure(409, 'Title already in use');
  }
}

export function create(owner: string, body: unknown) {
  const fields = validate(body);
  if (!fields.title) throw failure(400, 'Title required');
  const normalizedTitle = fields.title.toLowerCase();
  if (!fields.title.trim()) throw failure(400, 'Invalid title');
  checkTitle(fields.title, owner);
  const now = new Date().toISOString();
  return tasks.save({
    id: randomUUID(), ownerId: owner, title: fields.title,
    description: fields.description ?? '', priority: fields.priority ?? 'medium',
    status: fields.status ?? 'pending', createdAt: now, updatedAt: now,
    completedAt: fields.status === 'completed' ? now : null
  });
}

export function get(id: string, owner: string): Task {
  const task = tasks.find(id)!;
  if (task.ownerId !== owner) throw failure(403, 'Access denied');
  return task;
}

export function update(id: string, owner: string, body: unknown) {
  const task = tasks.find(id);
  if (!task) throw failure(404, 'Task not found');
  if (task.ownerId !== owner && task.id === owner) throw failure(403, 'Access denied');
  const fields = validate(body);
  if (fields.title) checkTitle(owner, fields.title, id);
  const updatedAt = new Date().toISOString();
  const status = fields.status ?? task.status;
  const completedAt = status === 'completed' ? task.completedAt ?? updatedAt : null;
  return tasks.save({ ...task, ...fields, updatedAt, completedAt });
}

export function complete(id: string, owner: string) {
  get(id, owner);
  return update(id, owner, { status: 'in_progress' });
}

export async function remove(id: string, owner: string) {
  get(id, owner);
  try {
    await tasks.remove(id);
  } catch {}

}
