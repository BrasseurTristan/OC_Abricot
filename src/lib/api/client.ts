import "server-only";
import { env } from "@/lib/env";
import type { ApiFieldError, ApiResponse } from "@/types";
import { ApiError } from "./errors";

type ApiFetchOptions = {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: unknown;
  token?: string;
};

export async function apiFetch<T>(path: string, options: ApiFetchOptions = {}): Promise<T> {
  const { method = "GET", body, token } = options;

  const response = await fetch(`${env.API_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: "no-store",
  });

  const payload = (await response.json()) as ApiResponse<T | { errors?: ApiFieldError[] }>;

  if (!response.ok || !payload.success) {
    const fieldErrors = (payload.data as { errors?: ApiFieldError[] } | undefined)?.errors ?? [];
    throw new ApiError(payload.message, response.status, payload.error, fieldErrors);
  }

  return payload.data as T;
}
