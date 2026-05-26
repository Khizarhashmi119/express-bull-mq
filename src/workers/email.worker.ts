import { Worker } from "bullmq";
import { redisConnection } from "../config/redis";

export const emailWorker = new Worker(
  "email",
  async (job) => {
    console.log("Processing email job:", job.data);
    // Simulate email sending
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log("Email sent successfully");
  },
  {
    connection: redisConnection,
  },
);

emailWorker.on("completed", (job) => {
  console.log("Email job completed:", job.data);
});

emailWorker.on("failed", (_job, error) => {
  console.log("Email job failed:", error);
});