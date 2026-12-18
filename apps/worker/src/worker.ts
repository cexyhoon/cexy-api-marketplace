import dotenv from "dotenv";

dotenv.config({ path: "../../.env" });

console.log("================================");
console.log("TESSA BACKGROUND WORKER");
console.log("================================");
console.log("Status: Initialized");
console.log("Environment:", process.env.NODE_ENV || "development");
console.log("Queue engine: Planned for Phase 8");
console.log("================================");

process.on("SIGINT", () => {
  console.log("Worker shutting down...");
  process.exit(0);
});

process.on("SIGTERM", () => {
  console.log("Worker shutting down...");
  process.exit(0);
});
