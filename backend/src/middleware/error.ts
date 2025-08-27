import type { ErrorRequestHandler } from "express";

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  console.error(err);
  const status = (err as any)?.status || 500;
  const msg = (err as any)?.message || "Internal Server Error";
  res.status(status).json({ error: msg });
};
