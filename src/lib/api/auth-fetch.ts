import "server-only";
import { redirect } from "next/navigation";
import { SESSION_EXPIRED_PATH } from "@/lib/auth/constants";
import { getSessionToken } from "@/lib/auth/session";
import { apiFetch } from "./client";
import { ApiError } from "./errors";

type AuthFetchOptions = Omit<Parameters<typeof apiFetch>[1], "token">;

export async function authFetch<T>(path: string, options: AuthFetchOptions = {}): Promise<T> {
  const token = await getSessionToken();

  if (!token) {
    redirect("/login");
  }

  try {
    return await apiFetch<T>(path, { ...options, token });
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      redirect(SESSION_EXPIRED_PATH);
    }
    throw error;
  }
}
