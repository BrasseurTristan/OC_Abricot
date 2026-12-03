import "server-only";
import { cache } from "react";
import { authFetch } from "@/lib/api/auth-fetch";
import type { User } from "@/types";

type ProfileResponse = {
  user: {
    id: string;
    email: string;
    name?: string;
  };
};

export const getCurrentUser = cache(async (): Promise<User> => {
  const { user } = await authFetch<ProfileResponse>("/auth/profile");
  return { id: user.id, email: user.email, name: user.name ?? null };
});
