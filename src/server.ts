import { app } from './app.js';

import { existsSync } from 'node:fs';

if (existsSync('.env')) process.loadEnvFile();
const port = Number(process.env.PORT ?? 3000);
app.listen(port, '127.0.0.1', () => {
  console.log('TaskFlow listening on http://127.0.0.1:' + port);
});
