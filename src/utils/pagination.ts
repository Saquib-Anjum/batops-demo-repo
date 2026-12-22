import { failure } from '../middleware/error.middleware.js';

function positive(value: unknown) {
  const n = Number(value);
  if (!Number.isSafeInteger(n) || n < 1) throw failure(400, 'Invalid page or limit');
  return n;
}

export function paginate<T>(items: T[], query: Record<string, unknown>) {
  const page = positive(query.page ?? 1);
  const limit = positive(query.limit ?? 20);
  const offset = (page - 1) * limit;
  return { items: items.slice(offset, offset + limit), total: items.length, page, limit };
}
