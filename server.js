import "dotenv/config";
import express from "express";
import { config } from "./src/config.js";
import { logger } from "./src/logger.js";
import { securityMiddleware, errorHandler } from "./src/security.js";
import authRoutes from "./src/routes/auth.routes.js";
import chatRoutes from "./src/routes/chat.routes.js";
import mediaRoutes from "./src/routes/media.routes.js";
import systemRoutes from "./src/routes/system.routes.js";

const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "2mb" }));
app.use(securityMiddleware);

app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/media", mediaRoutes);
app.use("/api", systemRoutes);

app.use((req, res) => res.status(404).json({ error: "Endpoint tidak ditemukan" }));
app.use(errorHandler);

app.listen(config.port, () => {
  logger.info(`NEXORA AI berjalan di http://localhost:${config.port}`);
});
