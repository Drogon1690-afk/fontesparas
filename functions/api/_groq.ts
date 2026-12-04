// Ported from source src/lib/groq.ts for Cloudflare Pages Functions.
// The ONLY adaptation: the API key is received as a parameter (the caller
// passes context.env) instead of being read from process.env, which does
// not exist in the Workers runtime. The Groq request (endpoint, model,
// max_tokens, temperature, headers, error handling, return value) is
// byte-identical to the source. The key is never hardcoded or logged.

export interface Env {
  GROQ_API_KEY?: string;
}

export async function groqChat(env: Env, prompt: string, systemPrompt?: string): Promise<string> {
  const apiKey = env.GROQ_API_KEY;
  if (!apiKey) throw new Error('GROQ_API_KEY not set');

  const messages = [];
  if (systemPrompt) messages.push({ role: 'system', content: systemPrompt });
  messages.push({ role: 'user', content: prompt });

  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'llama-3.1-8b-instant',
      messages,
      max_tokens: 1024,
      temperature: 0.8,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Groq API error ${res.status}: ${err}`);
  }

  const data = await res.json();
  return data.choices?.[0]?.message?.content ?? '';
}
