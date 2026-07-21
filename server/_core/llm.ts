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
  response_format?: any;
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
 * OpenAI-compatible chat completion.
 *
 * DeepSeek and most other providers only support response_format
 * { type: "json_object" }. When the caller asks for a strict json_schema we
 * downgrade it: the schema is injected into the system prompt instead, which
 * keeps the caller's JSON.parse working unchanged.
 */
function adaptForProvider(params: InvokeLLMParams): InvokeLLMParams {
  const rf: any = params.response_format;
  if (!rf || rf.type !== "json_schema") return params;

  const schema = rf.json_schema?.schema;
  const messages = [...params.messages];

  const hint =
    "You must reply with a single valid JSON object and nothing else. " +
    "No markdown fences, no commentary. It must match this JSON Schema: " +
    JSON.stringify(schema);

  const sysIdx = messages.findIndex(m => m.role === "system");
  if (sysIdx >= 0) {
    messages[sysIdx] = {
      ...messages[sysIdx],
      content: `${messages[sysIdx].content}\n\n${hint}`,
    };
  } else {
    messages.unshift({ role: "system", content: hint });
  }

  return { ...params, messages, response_format: { type: "json_object" } };
}

/** Strip ```json fences some providers add despite json_object mode. */
function cleanJsonContent(raw: string): string {
  return raw.replace(/^\s*```(?:json)?\s*/i, "").replace(/\s*```\s*$/, "").trim();
}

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

  const adapted = adaptForProvider(params);
  const { model = ENV.llmModel, ...rest } = adapted;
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

  const data = (await res.json()) as LLMResponse;

  const msg = data.choices?.[0]?.message;
  if (msg && typeof msg.content === "string") {
    msg.content = cleanJsonContent(msg.content);
  }

  return data;
}

export default invokeLLM;