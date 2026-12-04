export function chooseProvider(preferred) {
  const allowed = ["openai", "anthropic", "gemini", "openrouter"];
  return allowed.includes(preferred) ? preferred : "openai";
}
