import { Router } from "express";
import crypto from "node:crypto";
import { store } from "../store.js";
import { hashPassword, verifyPassword, createToken } from "../auth.js";
import { requireFields } from "../security.js";

const router = Router();
router.post("/register", async (req, res, next) => {
  try {
    requireFields(req.body, ["email", "password"]);
    const email = String(req.body.email).trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: "Email tidak valid" });
    if (String(req.body.password).length < 8) return res.status(400).json({ error: "Password minimal 8 karakter" });
    if (store.findUserByEmail(email)) return res.status(409).json({ error: "Email sudah terdaftar" });
    const user = { id: crypto.randomUUID(), email, ...hashPassword(String(req.body.password)), createdAt: new Date().toISOString() };
    await store.addUser(user);
    res.status(201).json({ token: createToken(user), user: { id: user.id, email } });
  } catch (e) { next(e); }
});
router.post("/login", (req, res) => {
  const email = String(req.body?.email || "").trim().toLowerCase();
  const user = store.findUserByEmail(email);
  if (!user || !verifyPassword(String(req.body?.password || ""), user)) return res.status(401).json({ error: "Email atau password salah" });
  res.json({ token: createToken(user), user: { id: user.id, email: user.email } });
});
export default router;
