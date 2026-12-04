import { Router } from "express";
import crypto from "node:crypto";
import { authRequired } from "../auth.js";
import { store } from "../store.js";
import { runChat } from "../core/engine.js";
import { requireFields } from "../security.js";

const router = Router();
router.post("/", authRequired, async (req, res, next) => {
  try {
    requireFields(req.body, ["message"]);
    const messages = Array.isArray(req.body.messages) ? req.body.messages : [];
    messages.push({ role: "user", content: String(req.body.message) });
    const result = await runChat({ messages, provider: req.body.provider, model: req.body.model });
    res.json({ ...result, id: crypto.randomUUID() });
  } catch (e) { next(e); }
});
router.get("/history", authRequired, (req, res) => {
  res.json(store.conversations().filter(c => c.userId === req.user.id));
});
export default router;
