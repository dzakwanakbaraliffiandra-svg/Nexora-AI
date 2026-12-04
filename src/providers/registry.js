import { config } from "../config.js";
import { openaiCompatible } from "./openaiCompatible.js";
import { anthropicChat } from "./anthropic.js";
import { geminiChat } from "./gemini.js";

export async function callProvider(provider, messages, model) {
  if (provider === "openai") {
    if (!config.providers.openai) throw new Error("OPENAI_API_KEY belum diatur");
    return openaiCompatible({ apiKey: config.providers.openai, baseURL: "https://api.openai.com/v1", model: model || "gpt-4o-mini", messages });
  }
  if (provider === "openrouter") {
    if (!config.providers.openrouter) throw new Error("OPENROUTER_API_KEY belum diatur");
    return openaiCompatible({ apiKey: config.providers.openrouter, baseURL: "https://openrouter.ai/api/v1", model: model || "openai/gpt-4o-mini", messages });
  }
  if (provider === "anthropic") {
    if (!config.providers.anthropic) throw new Error("ANTHROPIC_API_KEY belum diatur");
    return anthropicChat({ apiKey: config.providers.anthropic, model: model || "claude-3-5-haiku-latest", messages });
  }
  if (provider === "gemini") {
    if (!config.providers.gemini) throw new Error("GEMINI_API_KEY belum diatur");
    return geminiChat({ apiKey: config.providers.gemini, model: model || "gemini-2.0-flash", messages });
  }
  throw new Error("Provider tidak didukung");
}
