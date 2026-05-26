import { Worker } from "bullmq";

const workers: Worker[] = [];

export const registerWorker = (worker: Worker) => {
  worker.on("completed", (job) => {
    console.log("Email job completed:", job.data);
  });

  worker.on("failed", (_job, error) => {
    console.log("Email job failed:", error);
  });

  workers.push(worker);
};

export const stopWorkers = async () => {
  await Promise.all(workers.map((worker) => worker.close()));
  console.log("\nWorkers ⚙️  stopped 🛑");
};

export const startWorkers = async () => {
  const { emailWorker } = await import("./email.worker");
  const { smsWorker } = await import("./sms.worker");
  registerWorker(emailWorker);
  registerWorker(smsWorker);
  console.log("Workers ⚙️  started 🚀");
};

if (import.meta.main) {
  startWorkers();

  const shutdown = async () => {
    await stopWorkers();
    process.exit(0);
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}
