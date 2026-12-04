import { Router } from "express";
import { config } from "../config.js";

const router = Router();
router.get("/health", (req, res) => res.json({ status: "ok", service: "NEXORA AI", time: new Date().toISOString() }));
router.get("/config", (req, res) => res.json({
  providers: Object.fromEntries(Object.entries(config.providers).map(([k, v]) => [k, Boolean(v)]))
}));
export default router;
