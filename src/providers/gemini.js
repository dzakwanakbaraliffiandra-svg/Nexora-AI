import { postJson } from "./httpClient.js";
export async function geminiChat({ apiKey, model, messages }) {
  const contents = messages.filter(m => m.role !== "system").map(m => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: String(m.content) }]
  }));
  const data = await postJson(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
    {}, { contents }
  );
  return data.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("") || "";
}
