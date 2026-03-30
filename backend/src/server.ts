import { app } from "./app.js";
import { prisma } from "./config/db.js";
import { env } from "./config/env.js";

const start = async (): Promise<void> => {
  try {
    await prisma.$connect();
    console.log("Database connected successfully.");
  } catch (error) {
    console.error("CRITICAL: Database connection failed. Backend staying up, but DB-dependent features will fail.");
    console.error(error);
    // Don't exit! Let the server stay up for static assets or health checks
  }

  const server = app.listen(env.PORT, () => {
    console.log(`🚀 Clipify AI backend running on http://localhost:${env.PORT}`);
  });

  server.on("error", (error: NodeJS.ErrnoException) => {
    if (error.code === "EADDRINUSE") {
      console.error(
        `Port ${env.PORT} is already in use. Stop the other process or change PORT in backend/.env.`,
      );
      process.exit(1);
    }

    console.error("Server failed to start.");
    console.error(error);
    process.exit(1);
  });
};

start().catch(async (error) => {
  console.error(error);
  await prisma.$disconnect();
  process.exit(1);
});
