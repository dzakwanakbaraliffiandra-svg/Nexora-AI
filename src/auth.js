import crypto from "node:crypto";
import { config } from "./config.js";
import { store } from "./store.js";

const b64 = value => Buffer.from(value).toString("base64url");
function sign(data) {
  return crypto.createHmac("sha256", config.jwtSecret).update(data).digest("base64url");
}
export function hashPassword(password, salt = crypto.randomBytes(16).toString("hex")) {
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return { salt, hash };
}
export function verifyPassword(password, saved) {
  const test = crypto.scryptSync(password, saved.salt, 64);
  return crypto.timingSafeEqual(test, Buffer.from(saved.hash, "hex"));
}
export function createToken(user) {
  const head = b64(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const body = b64(JSON.stringify({ sub: user.id, email: user.email, exp: Math.floor(Date.now()/1000) + 86400 }));
  const data = `${head}.${body}`;
  return `${data}.${sign(data)}`;
}
export function authRequired(req, res, next) {
  try {
    const token = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
    const [h, p, s] = token.split(".");
    if (!h || !p || !s || sign(`${h}.${p}`) !== s) throw new Error("token");
    const payload = JSON.parse(Buffer.from(p, "base64url").toString());
    if (payload.exp < Date.now()/1000) throw new Error("expired");
    req.user = store.findUserById(payload.sub);
    if (!req.user) throw new Error("user");
    next();
  } catch {
    res.status(401).json({ error: "Autentikasi diperlukan" });
  }
}
