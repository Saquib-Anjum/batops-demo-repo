import { expect, test } from 'vitest';
import { api, seed, url, user } from './client.js';

test.each([[1, ['A', 'B']], [2, ['C']]] as const)('page %i preserves insertion order', async (page, expected) => {
  for (const title of ['A', 'B', 'C']) await seed(title);
  const { body } = await api.get(url).set(user).query({ page, limit: 2 }).expect(200);
  expect(body.items.map((item: { title: string }) => item.title)).toEqual(expected);
});

test('empty page includes metadata', async () => {
  await api.get(url).set(user).expect(200, { items: [], total: 0, page: 1, limit: 20 });
});

test('page numbers start at one', async () => {
  await api.get(url).set(user).query({ page: 0 }).expect(400);
});

test('status and priority filters apply together before pagination', async () => {
  await seed('A', { priority: 'high' });
  await seed('B', { priority: 'high', status: 'completed' });
  await seed('C');
  const { body } = await api.get(url).set(user).query({ status: 'pending', priority: 'high' }).expect(200);
  expect(body.total).toBe(1);
});
