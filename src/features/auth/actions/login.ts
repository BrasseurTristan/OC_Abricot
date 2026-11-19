"use server";

import { redirect } from "next/navigation";
import { apiFetch } from "@/lib/api/client";
import { ApiError } from "@/lib/api/errors";
import { createSession } from "@/lib/auth/session";
import { isValidEmail } from "@/lib/validation/email";
import type { User } from "@/types";

export type LoginState = {
  error: string;
  email: string;
} | null;

type LoginResponse = {
  user: User;
  token: string;
};

export async function login(_previousState: LoginState, formData: FormData): Promise<LoginState> {
  const email = formData.get("email");
  const password = formData.get("password");
  const typedEmail = typeof email === "string" ? email : "";

  if (!isValidEmail(email)) {
    return { error: "Veuillez saisir un email valide.", email: typedEmail };
  }

  if (typeof password !== "string" || password === "") {
    return { error: "Veuillez saisir votre mot de passe.", email: typedEmail };
  }

  try {
    const { token } = await apiFetch<LoginResponse>("/auth/login", {
      method: "POST",
      body: { email, password },
    });
    await createSession(token);
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      return { error: "Email ou mot de passe incorrect.", email: typedEmail };
    }
    return {
      error: "Connexion impossible pour le moment. Réessayez plus tard.",
      email: typedEmail,
    };
  }

  redirect("/dashboard");
}
