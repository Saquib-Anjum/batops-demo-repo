import express from 'express';

export const app = express();
app.get('/health', (_, res) => res.json({ status: 'ok' }));
app.use(express.json());
