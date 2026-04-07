import { createServer } from './app.js';
import { env } from './config/env.js';

const port = Number(env.port);

const app = createServer();

app.listen(port, () => {
  console.log(`DevInsight server listening on port ${port}`);
});
