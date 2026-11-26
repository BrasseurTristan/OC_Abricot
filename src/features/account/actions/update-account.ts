"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { apiFetch } from "@/lib/api/client";
import { ApiError } from "@/lib/api/errors";
import { deleteSession, getSessionToken } from "@/lib/auth/session";
import { isValidEmail } from "@/lib/validation/email";
import { isStrongPassword, STRONG_PASSWORD_RULE } from "@/lib/validation/password";

export type AccountFormValues = {
  firstName: string;
  lastName: string;
  email: string;
};

export type UpdateAccountState = {
  status: "success" | "error";
  message: string;
  values: AccountFormValues;
} | null;

function readText(formData: FormData, field: string) {
  const value = formData.get(field);
  return typeof value === "string" ? value.trim() : "";
}

function readPassword(formData: FormData, field: string) {
  const value = formData.get(field);
  return typeof value === "string" ? value : "";
}

async function endSession(): Promise<never> {
  await deleteSession();
  redirect("/login");
}

export async function updateAccount(
  _previousState: UpdateAccountState,
  formData: FormData,
): Promise<UpdateAccountState> {
  const values: AccountFormValues = {
    firstName: readText(formData, "firstName"),
    lastName: readText(formData, "lastName"),
    email: readText(formData, "email"),
  };
  const currentPassword = readPassword(formData, "currentPassword");
  const newPassword = readPassword(formData, "newPassword");
  const name = `${values.firstName} ${values.lastName}`.trim();
  const wantsPasswordChange = currentPassword !== "" || newPassword !== "";

  const fail = (message: string): UpdateAccountState => ({ status: "error", message, values });

  if (values.firstName === "" || values.lastName === "") {
    return fail("Veuillez saisir votre nom et votre prénom.");
  }

  if (name.length < 2) {
    return fail("Le nom doit contenir au moins 2 caractères.");
  }

  if (!isValidEmail(values.email)) {
    return fail("Veuillez saisir un email valide.");
  }

  if (wantsPasswordChange) {
    if (currentPassword === "" || newPassword === "") {
      return fail("Pour changer de mot de passe, saisissez l'actuel et le nouveau.");
    }
    if (!isStrongPassword(newPassword)) {
      return fail(`Le nouveau mot de passe doit contenir ${STRONG_PASSWORD_RULE}.`);
    }
    if (newPassword === currentPassword) {
      return fail("Le nouveau mot de passe doit être différent de l'actuel.");
    }
  }

  const token = await getSessionToken();
  if (!token) {
    return endSession();
  }

  try {
    await apiFetch("/auth/profile", {
      method: "PUT",
      token,
      body: { name, email: values.email },
    });
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      return endSession();
    }
    if (error instanceof ApiError && error.status === 409) {
      return fail("Un compte existe déjà avec cet email.");
    }
    if (error instanceof ApiError && error.status === 400) {
      return fail(error.fieldErrors[0]?.message ?? error.message);
    }
    return fail("Mise à jour impossible pour le moment. Réessayez plus tard.");
  }

  revalidatePath("/", "layout");

  if (wantsPasswordChange) {
    try {
      await apiFetch("/auth/password", {
        method: "PUT",
        token,
        body: { currentPassword, newPassword },
      });
    } catch (error) {
      if (error instanceof ApiError && error.code === "INVALID_CURRENT_PASSWORD") {
        return fail("Informations enregistrées, mais le mot de passe actuel est incorrect.");
      }
      if (error instanceof ApiError && error.status === 401) {
        return endSession();
      }
      if (error instanceof ApiError && error.status === 400) {
        return fail(error.fieldErrors[0]?.message ?? error.message);
      }
      return fail("Informations enregistrées, mais le mot de passe n'a pas pu être modifié.");
    }
  }

  return {
    status: "success",
    message: wantsPasswordChange
      ? "Informations et mot de passe mis à jour."
      : "Informations mises à jour.",
    values,
  };
}
