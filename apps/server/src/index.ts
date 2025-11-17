import "dotenv/config";
import express from "express";
import cors from "cors";
import { trpcMiddleware } from "./trpcExpress";

const app = express();

app.use(
  cors({
    origin: ["http://localhost:3000"],
    credentials: true,
  })
);

app.use(express.json());

// tRPC endpoint
app.use("/trpc", trpcMiddleware);

// Basic health check
app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

const PORT = Number(process.env.PORT ?? 4000);

app.listen(PORT, () => {
  console.log(`API server listening on http://localhost:${PORT}`);
});
