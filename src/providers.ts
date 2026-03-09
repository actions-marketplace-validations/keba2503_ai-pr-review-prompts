export interface LLMResponse {
  content: string;
}

interface ProviderConfig {
  apiKey: string;
  model?: string;
}

async function callAnthropic(prompt: string, diff: string, config: ProviderConfig): Promise<LLMResponse> {
  const model = config.model || "claude-sonnet-4-20250514";
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": config.apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model,
      max_tokens: 4096,
      messages: [
        {
          role: "user",
          content: `${prompt}\n\n---\n\nDiff:\n\`\`\`diff\n${diff}\n\`\`\``,
        },
      ],
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Anthropic API error (${response.status}): ${error}`);
  }

  const data = await response.json();
  return { content: data.content[0].text };
}

async function callOpenAI(prompt: string, diff: string, config: ProviderConfig): Promise<LLMResponse> {
  const model = config.model || "gpt-4o";
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${config.apiKey}`,
    },
    body: JSON.stringify({
      model,
      max_tokens: 4096,
      messages: [
        {
          role: "user",
          content: `${prompt}\n\n---\n\nDiff:\n\`\`\`diff\n${diff}\n\`\`\``,
        },
      ],
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`OpenAI API error (${response.status}): ${error}`);
  }

  const data = await response.json();
  return { content: data.choices[0].message.content };
}

async function callGoogle(prompt: string, diff: string, config: ProviderConfig): Promise<LLMResponse> {
  const model = config.model || "gemini-2.0-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${config.apiKey}`;
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            {
              text: `${prompt}\n\n---\n\nDiff:\n\`\`\`diff\n${diff}\n\`\`\``,
            },
          ],
        },
      ],
      generationConfig: { maxOutputTokens: 4096 },
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Google AI API error (${response.status}): ${error}`);
  }

  const data = await response.json();
  return { content: data.candidates[0].content.parts[0].text };
}

const PROVIDERS: Record<string, (prompt: string, diff: string, config: ProviderConfig) => Promise<LLMResponse>> = {
  anthropic: callAnthropic,
  openai: callOpenAI,
  google: callGoogle,
};

export async function callLLM(provider: string, prompt: string, diff: string, config: ProviderConfig): Promise<LLMResponse> {
  const handler = PROVIDERS[provider];
  if (!handler) {
    const available = Object.keys(PROVIDERS).join(", ");
    throw new Error(`Unknown provider: "${provider}". Available: ${available}`);
  }
  return handler(prompt, diff, config);
}
