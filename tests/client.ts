import request from 'supertest';
import { app } from '../src/app.js';

export const api = request(app);
export const url = '/api/tasks';
export const user = { 'X-User-Id': 'nova' };
export const other = { 'X-User-Id': 'orbit' };

export async function seed(title = 'Review invoices', fields = {}) {
  const response = await api.post(url).set(user).send({ title, ...fields }).expect(201);
  return response.body;
}
