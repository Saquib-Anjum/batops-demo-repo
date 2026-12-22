import type { ErrorRequestHandler } from 'express';

export function failure(status: number, message: string) {
  return Object.assign(new Error(message), { status });
}

export const handleError: ErrorRequestHandler = (error, _req, res, _next) => {
  const status = error.status ?? 500;
  res.status(status).json({ error: status >= 500 ? 'Internal server error' : error.message });
};
