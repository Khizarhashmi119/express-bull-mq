import express, { Request, Response } from "express";
import morgan from "morgan";

import { env } from "./config/env";
import { emailQueue, smsQueue } from "./queue";
import { startWorkers, stopWorkers } from "./workers";

const app = express();
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (_req: Request, res: Response) => {
  res.json({
    message: "Express + TypeScript app running 🚀",
  });
});

app.post("/email", async (_req: Request, res: Response) => {
  const body = _req.body;

  const job = await emailQueue.add("email", {
    to: body.to,
    subject: body.subject,
    text: body.text,
  });

  res.json({
    message: "Email sent successfully",
    jobId: job.id,
  });
});

app.post("/sms", async (_req: Request, res: Response) => {
  const body = _req.body;

  const job = await smsQueue.add("sms", {
    to: body.to,
    message: body.message,
  });

  res.json({
    message: "SMS sent successfully",
    jobId: job.id,
  });
});

const shutdown = async () => {
  await stopWorkers();
  process.exit(0);
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

app.listen(env.PORT, () => {
  console.log(`Server running on port http://localhost:${env.PORT} 🚀`);
  startWorkers();
});
