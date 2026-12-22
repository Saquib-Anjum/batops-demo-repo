import { expect, test } from 'vitest';
import { api, other, seed, user } from './client.js';

test('empty dashboard has zero completion', async () => {
  await api.get('/api/stats').set(user).expect(200, { total: 0, completed: 0, completionRate: 0 });
});

test('mixed statuses round to a whole percentage', async () => {
  await seed('A', { status: 'completed' });
  await seed('B', { status: 'in_progress' });
  await seed('C');
  await api.get('/api/stats').set(user).expect(200, { total: 3, completed: 1, completionRate: 33 });
});

test('dashboard excludes other members', async () => {
  await seed();
  const { body } = await api.get('/api/stats').set(other).expect(200);
  expect(body.total).toBe(0);
});
