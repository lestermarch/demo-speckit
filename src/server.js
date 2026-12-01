import { createApp } from './app.js';
import { loadOfficesRepository } from './repositories/offices.js';

const port = Number.parseInt(process.env.PORT ?? '3000', 10);
const repository = loadOfficesRepository();
const app = createApp({ repository });

app.listen(port, () => {
  console.log(`Fictional biscuit office demonstration listening on port ${port}.`);
});
