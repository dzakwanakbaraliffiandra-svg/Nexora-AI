import { config } from "../config.js";
import { postJson } from "../providers/httpClient.js";

export async function generateImage(prompt) {
  if (!config.providers.replicate) throw new Error("REPLICATE_API_TOKEN belum diatur");
  return postJson("https://api.replicate.com/v1/models/black-forest-labs/flux-schnell/predictions",
    { authorization: `Bearer ${config.providers.replicate}` },
    { input: { prompt } });
}
