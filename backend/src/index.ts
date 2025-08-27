import "dotenv/config";
import express from "express";
import cors from "cors";
import { env } from "./config/env";
import { authRouter } from "./auth/routes";
import { errorHandler } from "./middleware/error";
import { cryptoRouter } from "./external/crypto";

const app = express();
app.use(express.json());
app.use(cors({ origin: env.CLIENT_ORIGIN }));

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "api", uptime: process.uptime() });
});

app.use("/api/auth", authRouter);
app.use("/api/crypto", cryptoRouter);

app.use(errorHandler);

app.listen(env.PORT, () => {
  console.log(`API running on http://localhost:${env.PORT}`);
});
