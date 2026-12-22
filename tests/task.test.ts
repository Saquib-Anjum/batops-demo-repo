import { expect, test, vi } from 'vitest';
import { tasks } from '../src/repositories/task.repository.js';
import { api, seed, url, user } from './client.js';

test('health is public', () => api.get('/health').expect(200, { status: 'ok' }));

test('new tasks have defaults and a trimmed title', async () => {
  expect(await seed('  Plan  ')).toMatchObject({
    title: 'Plan', status: 'pending', priority: 'medium', ownerId: 'nova', completedAt: null
  });
});

test.each([{ title: ' ' }, {}, { title: 'Plan', priority: 'urgent' },
  { title: 'Plan', status: 'closed' }, { title: 'Plan', ownerId: 'orbit' }])(
  'rejects invalid input %j', async body => {
    await api.post(url).set(user).send(body).expect(400);
  }
);

test('reads a saved task', async () => {
  const task = await seed();
  await api.get(url + '/' + task.id).set(user).expect(200, task);
});

test('missing task returns not found', async () => {
  await api.get(url + '/missing').set(user).expect(404);
});

test('duplicate titles ignore casing and outer whitespace', async () => {
  await seed('Plan');
  await api.post(url).set(user).send({ title: ' PLAN ' }).expect(409);
});

test('patch preserves untouched fields', async () => {
  const task = await seed();
  const { body } = await api.patch(url + '/' + task.id).set(user).send({ description: 'Today' }).expect(200);
  expect(body).toMatchObject({ title: task.title, description: 'Today', id: task.id });
});

test('completion records status and timestamp', async () => {
  const task = await seed();
  const { body } = await api.patch(url + '/' + task.id + '/complete').set(user).expect(200);
  expect(body).toMatchObject({ status: 'completed', completedAt: expect.stringMatching(/^\d{4}-/) });
});

test('delete removes the record', async () => {
  const task = await seed();
  await api.delete(url + '/' + task.id).set(user).expect(204);
  expect(tasks.find(task.id)).toBeUndefined();
});

test('repository failures use the standard error response', async () => {
  const task = await seed();
  vi.spyOn(tasks, 'remove').mockRejectedValueOnce(new Error('Storage offline'));
  await api.delete(url + '/' + task.id).set(user).expect(500, { error: 'Internal server error' });
});
