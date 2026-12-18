import Fastify from "fastify";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import { pool } from "@tessa/database";

export async function buildApp() {
  const app = Fastify({
    logger: {
      level: process.env.LOG_LEVEL || "info"
    },
    requestIdHeader: "x-request-id",
    genReqId: () => crypto.randomUUID()
  });

  await app.register(helmet);

  await app.register(cors, {
    origin: [
      "http://localhost:3000",
      "https://tessa-api-marketplace.vercel.app"
    ],
    credentials: true
  });

  app.get("/", async () => ({
    success: true,
    name: "Tessa API Marketplace",
    version: "0.1.0"
  }));

  app.get("/health", async () => ({
    success: true,
    status: "healthy",
    service: "tessa-api"
  }));

  app.get("/health/ready", async (_request, reply) => {
    try {
      await pool.query("SELECT 1");

      return {
        success: true,
        status: "ready",
        database: "connected"
      };
    } catch {
      return reply.code(503).send({
        success: false,
        status: "not_ready",
        database: "disconnected"
      });
    }
  });

  app.addHook("onClose", async () => {
    await pool.end();
  });

  return app;
}
