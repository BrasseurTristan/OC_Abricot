import "server-only";
import type { AiMessage } from "@/types";
import { AiError } from "./errors";

const TIMEOUT_MS = 30_000;

type AiJsonSchema = {
  name: string;
  strict: boolean;
  schema: Record<string, unknown>;
};

type AiChatOptions = {
  messages: AiMessage[];
  jsonSchema: AiJsonSchema;
};

type ChatCompletionResponse = {
  choices?: {
    finish_reason?: string;
    message?: { content?: unknown };
  }[];
};

export async function aiChat({ messages, jsonSchema }: AiChatOptions): Promise<string> {
  const apiUrl = process.env.AI_API_URL;
  const apiKey = process.env.AI_API_KEY;
  const model = process.env.AI_MODEL;

  if (!apiUrl || !apiKey || !model) {
    throw new AiError("auth");
  }

  let response: Response;
  try {
    response = await fetch(`${apiUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.3,
        reasoning_effort: "low",
        messages,
        response_format: { type: "json_schema", json_schema: jsonSchema },
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch {
    throw new AiError("unavailable");
  }

  if (response.status === 401 || response.status === 402 || response.status === 403) {
    throw new AiError("auth");
  }
  if (response.status === 429) {
    throw new AiError("rate_limit");
  }
  if (!response.ok) {
    throw new AiError("unavailable");
  }

  let payload: ChatCompletionResponse;
  try {
    payload = await response.json();
  } catch {
    throw new AiError("unavailable");
  }

  const choice = payload.choices?.[0];
  const content = choice?.message?.content;

  if (choice?.finish_reason !== "stop" || typeof content !== "string") {
    throw new AiError("invalid_output");
  }

  return content;
}