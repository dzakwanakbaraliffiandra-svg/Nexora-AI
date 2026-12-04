import { logger } from "./logger.js";

const buckets = new Map();
export function securityMiddleware(req, res, next) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "no-referrer");
  const key = req.ip || "unknown";
  const now = Date.now();
  const bucket = buckets.get(key) || { count: 0, start: now };
  if (now - bucket.start > 60_000) { bucket.count = 0; bucket.start = now; }
  bucket.count++;
  buckets.set(key, bucket);
  if (bucket.count > 120) return res.status(429).json({ error: "Terlalu banyak permintaan" });
  next();
}
export function errorHandler(err, req, res, next) {
  logger.error(err?.stack || err);
  if (res.headersSent) return next(err);
  res.status(err.status || 500).json({ error: err.publicMessage || "Terjadi kesalahan pada server" });
}
export function requireFields(body, fields) {
  const missing = fields.filter(k => body?.[k] === undefined || body?.[k] === "");
  if (missing.length) {
    const e = new Error(`Field wajib: ${missing.join(", ")}`);
    e.status = 400; e.publicMessage = e.message; throw e;
  }
}
