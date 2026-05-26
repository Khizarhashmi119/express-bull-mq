import { Worker } from "bullmq";
import { redisConnection } from "../config/redis";

export const smsWorker = new Worker(
  "sms",
  async (job) => {
    console.log("Processing sms job:", job.data);
    // Simulate sms sending
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log("Sms sent successfully");
  },
  {
    connection: redisConnection,
  },
);
