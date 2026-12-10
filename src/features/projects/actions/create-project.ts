"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { apiFetch } from "@/lib/api/client";
import { ApiError } from "@/lib/api/errors";
import { deleteSession, getSessionToken } from "@/lib/auth/session";
import { isValidEmail } from "@/lib/validation/email";
import type { ProjectFormState } from "./project-form-state";

async function endSession(): Promise<never> {
  await deleteSession();
  redirect("/login");
}

export async function createProject(
  _previousState: ProjectFormState,
  formData: FormData,
): Promise<ProjectFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const contributors = formData
    .getAll("contributors")
    .filter((email): email is string => typeof email === "string");

  const fail = (message: string): ProjectFormState => ({ status: "error", message });

  if (name.length < 2 || name.length > 100) {
    return fail("Le titre doit contenir entre 2 et 100 caractères.");
  }

  if (description === "") {
    return fail("Veuillez saisir une description.");
  }

  if (description.length > 500) {
    return fail("La description ne peut pas dépasser 500 caractères.");
  }

  if (!contributors.every(isValidEmail)) {
    return fail("Un des contributeurs sélectionnés est invalide.");
  }

  const token = await getSessionToken();
  if (!token) {
    return endSession();
  }

  let projectId: string;

  try {
    const { project } = await apiFetch<{ project: { id: string } }>("/projects", {
      method: "POST",
      token,
      body: { name, description, contributors },
    });
    projectId = project.id;
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      return endSession();
    }
    if (error instanceof ApiError && error.status === 400) {
      return fail(error.fieldErrors[0]?.message ?? error.message);
    }
    return fail("Création impossible pour le moment. Réessayez plus tard.");
  }

  revalidatePath("/projects");
  redirect(`/projects/${projectId}`);
}
