import { postJson } from "./httpClient.js";
export async function anthropicChat({ apiKey, model, messages }) {
  const system = messages.filter(m => m.role === "system").map(m => m.content).join("\n");
  const data = await postJson("https://api.anthropic.com/v1/messages", {
    "x-api-key": apiKey, "anthropic-version": "2023-06-01"
  }, {
    model, max_tokens: 2048, system,
    messages: messages.filter(m => m.role !== "system").map(m => ({ role: m.role, content: m.content }))
  });
  return (data.content || []).filter(x => x.type === "text").map(x => x.text).join("");
}
