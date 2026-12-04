import { chooseProvider } from "../router/policy.js";
import { callProvider } from "../providers/registry.js";

export async function runChat({ messages, provider, model }) {
  const selected = chooseProvider(provider);
  const content = await callProvider(selected, messages, model);
  return { provider: selected, model: model || "default", content };
}
