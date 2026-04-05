import app from "./app";
import { env } from "./config/env";

const startServer = () => {
  app.listen(env.PORT, () => {
    console.log(`
  ╔══════════════════════════════════════════════════╗
  ║                                                  ║
  ║   💰 Finance Management API                      ║
  ║                                                  ║
  ║   → Server:  http://localhost:${env.PORT}              ║
  ║   → Health:  http://localhost:${env.PORT}/api/health    ║
  ║   → Env:     ${env.NODE_ENV.padEnd(35)}║
  ║                                                  ║
  ╚══════════════════════════════════════════════════╝
    `);
  });
};

startServer();
