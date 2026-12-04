import { postJson } from "./httpClient.js";
export async function openaiCompatible({ apiKey, baseURL, model, messages }) {
  const data = await postJson(`${baseURL}/chat/completions`,
    { authorization: `Bearer ${apiKey}` },
    { model, messages });
  return data.choices?.[0]?.message?.content || "";
}
