import { ENV } from "./env";

export type LLMMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

export type InvokeLLMParams = {
  messages: LLMMessage[];
  model?: string;
  temperature?: number;
  max_tokens?: number;
  response_format?: { type: string };
  [key: string]: unknown;
};

export type LLMResponse = {
  choices: Array<{
    index?: number;
    message: { role: string; content: string };
    finish_reason?: string;
  }>;
};

/**
 * OpenAI-compatible chat completion against the configured Forge endpoint.
 * With placeholder credentials this throws — callers already wrap AI features
 * in try/catch, so the rest of the platform keeps working.
 */
export async function invokeLLM(
  params: InvokeLLMParams,
): Promise<LLMResponse> {
  const baseUrl = ENV.forgeApiUrl;
  const apiKey = ENV.forgeApiKey;

  if (!baseUrl || !apiKey || apiKey === "dummy") {
    throw new Error(
      "LLM service not configured: set BUILT_IN_FORGE_API_URL and BUILT_IN_FORGE_API_KEY",
    );
  }

  const { model = "gpt-4o-mini", ...rest } = params;
  const url = `${baseUrl.replace(/\/+$/, "")}/v1/chat/completions`;

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({ model, ...rest }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`LLM request failed (${res.status}): ${detail.slice(0, 300)}`);
  }

  return (await res.json()) as LLMResponse;
}

export default invokeLLM;