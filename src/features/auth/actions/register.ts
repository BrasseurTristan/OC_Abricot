"use server";

import { redirect } from "next/navigation";
import { apiFetch } from "@/lib/api/client";
import { ApiError } from "@/lib/api/errors";
import { createSession } from "@/lib/auth/session";
import { isValidEmail } from "@/lib/validation/email";
import type { User } from "@/types";

export type RegisterState = {
  name: string;
  error: string;
  email: string;
} | null;

type RegisterResponse = {
  user: User;
  token: string;
};

export async function register(
  _previousState: RegisterState,
  formData: FormData,
): Promise<RegisterState> {
  const name = formData.get("name");
  const email = formData.get("email");
  const password = formData.get("password");
  const typedName = typeof name === "string" ? name.trim() : "";
  const typedEmail = typeof email === "string" ? email.trim() : "";

  if (!isValidEmail(typedEmail)) {
    return { name: typedName, error: "Veuillez saisir un email valide.", email: typedEmail };
  }

  if (typeof password !== "string" || password === "") {
    return { name: typedName, error: "Veuillez saisir votre mot de passe.", email: typedEmail };
  }

  try {
    const { token } = await apiFetch<RegisterResponse>("/auth/register", {
      method: "POST",
      body: { name: typedName, email: typedEmail, password },
    });
    await createSession(token);
  } catch (error) {
    if (error instanceof ApiError && error.status === 409) {
      return { name: typedName, error: "Un compte existe déjà avec cet email.", email: typedEmail };
    }
    if (error instanceof ApiError && error.status === 400) {
      return {
        name: typedName,
        error: error.fieldErrors[0]?.message ?? error.message,
        email: typedEmail,
      };
    }
    return {
      name: typedName,
      error: "Inscription impossible pour le moment. Réessayez plus tard.",
      email: typedEmail,
    };
  }

  redirect("/dashboard");
}
