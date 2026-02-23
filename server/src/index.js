import { env } from "./config/env.js";
import { connectDatabase } from "./config/database.js";
import { Handbag } from "./models/Handbag.js";
import { syncHandbags } from "./services/syncService.js";
import { createApp } from "./app.js";

const start = async () => {
  await connectDatabase();

  const count = await Handbag.estimatedDocumentCount();
  if (count === 0 || env.syncOnStart) {
    const result = await syncHandbags();
    // eslint-disable-next-line no-console
    console.log(`Seeded ${result.total} handbags from ${result.source}.`);
  }

  const app = createApp();
  app.listen(env.port, () => {
    // eslint-disable-next-line no-console
    console.log(`API ready at http://localhost:${env.port}`);
  });
};

start().catch((error) => {
  // eslint-disable-next-line no-console
  console.error("Server failed to start:", error);
  process.exit(1);
});
