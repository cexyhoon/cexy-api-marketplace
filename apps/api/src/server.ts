import dotenv from "dotenv";

dotenv.config({ path: "../../.env" });

const { buildApp } = await import("./app");

const start = async () => {
  const app = await buildApp();

  try {
    await app.listen({
      host: process.env.API_HOST || "0.0.0.0",
      port: Number(process.env.API_PORT || 4000)
    });
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
};

start();
