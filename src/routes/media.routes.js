import { Router } from "express";
import { authRequired } from "../auth.js";
import { requireFields } from "../security.js";
import { generateImage } from "../media/generator.js";

const router = Router();
router.post("/image", authRequired, async (req, res, next) => {
  try {
    requireFields(req.body, ["prompt"]);
    const result = await generateImage(String(req.body.prompt));
    res.status(202).json({ status: "submitted", result });
  } catch (e) { next(e); }
});
export default router;
