"use server";

import { revalidatePath } from "next/cache";
import { unstable_rethrow } from "next/navigation";
import { authFetch } from "@/lib/api/auth-fetch";
import { ApiError } from "@/lib/api/errors";
import { isValidEmail } from "@/lib/validation/email";
import type { Project } from "@/types";
import type { ProjectFormState } from "./project-form-state";

type ProjectResponse = {
  project: Project;
};

export async function updateProject(
  projectId: string,
  _previousState: ProjectFormState,
  formData: FormData,
): Promise<ProjectFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const contributorEmails = formData
    .getAll("contributors")
    .filter((email): email is string => typeof email === "string")
    .map((email) => email.toLowerCase());
  const removedIds = formData
    .getAll("removedContributors")
    .filter((id): id is string => typeof id === "string");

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

  if (!contributorEmails.every(isValidEmail)) {
    return fail("Un des contributeurs sélectionnés est invalide.");
  }

  const projectPath = `/projects/${encodeURIComponent(projectId)}`;
  let project: Project;

  try {
    ({ project } = await authFetch<ProjectResponse>(projectPath));
    await authFetch(projectPath, { method: "PUT", body: { name, description } });
  } catch (error) {
    unstable_rethrow(error);
    if (error instanceof ApiError && error.status === 400) {
      return fail(error.fieldErrors[0]?.message ?? error.message);
    }
    if (error instanceof ApiError && error.status === 403) {
      return fail("Seuls le propriétaire et les administrateurs peuvent modifier ce projet.");
    }
    return fail("Modification impossible pour le moment. Réessayez plus tard.");
  }

  const currentContributors = project.members
    .map((member) => member.user)
    .filter((user) => user.id !== project.owner.id);
  const currentEmails = currentContributors.map((user) => user.email.toLowerCase());
  const toAdd = contributorEmails.filter((email) => !currentEmails.includes(email));
  const toRemove = currentContributors.filter(
    (user) => removedIds.includes(user.id) && !contributorEmails.includes(user.email.toLowerCase()),
  );

  const failedChanges: string[] = [];

  for (const email of toAdd) {
    try {
      await authFetch(`${projectPath}/contributors`, { method: "POST", body: { email } });
    } catch (error) {
      unstable_rethrow(error);
      failedChanges.push(`ajout de ${email}`);
    }
  }

  for (const user of toRemove) {
    try {
      await authFetch(`${projectPath}/contributors/${encodeURIComponent(user.id)}`, {
        method: "DELETE",
      });
    } catch (error) {
      unstable_rethrow(error);
      failedChanges.push(`retrait de ${user.name ?? user.email}`);
    }
  }

  revalidatePath(`/projects/${projectId}`);
  revalidatePath("/projects");

  if (failedChanges.length > 0) {
    return fail(
      `Le projet a été modifié, mais ces changements de contributeurs ont échoué : ${failedChanges.join(", ")}.`,
    );
  }

  return { status: "success", message: "Projet modifié." };
}
