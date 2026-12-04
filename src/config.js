import path from "node:path";

export const config = {
  port: Number(process.env.PORT || 3000),
  jwtSecret: process.env.JWT_SECRET || "development-only-change-this-secret",
  dataDir: path.resolve(process.env.DATA_DIR || "./data"),
  providers: {
    openai: process.env.OPENAI_API_KEY,
    anthropic: process.env.ANTHROPIC_API_KEY,
    gemini: process.env.GEMINI_API_KEY,
    openrouter: process.env.OPENROUTER_API_KEY,
    replicate: process.env.REPLICATE_API_TOKEN,
    elevenlabs: process.env.ELEVENLABS_API_KEY,
    suno: process.env.SUNO_API_KEY
  }
};
