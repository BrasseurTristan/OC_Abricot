import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { apiFetch } from "@/lib/api/client";
import { ApiError } from "@/lib/api/errors";
import type { User } from "@/types";
import { SESSION_EXPIRED_PATH } from "./constants";
import { getSessionToken } from "./session";

type ProfileResponse = {
  user: {
    id: string;
    email: string;
    name?: string;
  };
};

export const getCurrentUser = cache(async (): Promise<User> => {
  const token = await getSessionToken();

  if (!token) {
    redirect("/login");
  }

  try {
    const { user } = await apiFetch<ProfileResponse>("/auth/profile", { token });
    return { id: user.id, email: user.email, name: user.name ?? null };
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      redirect(SESSION_EXPIRED_PATH);
    }
    throw error;
  }
});
