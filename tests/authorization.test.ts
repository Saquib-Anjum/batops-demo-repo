import { test } from 'vitest';
import { api, other, seed, url } from './client.js';

test('requires identity', () => api.get(url).expect(401));
test('rejects unknown users', () => api.get(url).set('X-User-Id', 'unknown').expect(401));

test('another member cannot read a task', async () => {
  const task = await seed();
  await api.get(url + '/' + task.id).set(other).expect(403);
});

test('another member cannot edit a task', async () => {
  const task = await seed();
  await api.patch(url + '/' + task.id).set(other).send({ title: 'Changed' }).expect(403);
});

test('title uniqueness is per member', async () => {
  const task = await seed();
  await api.post(url).set(other).send({ title: task.title }).expect(201);
});
