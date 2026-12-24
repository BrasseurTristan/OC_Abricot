"use server";

import { revalidatePath } from "next/cache";
import { unstable_rethrow } from "next/navigation";
import { authFetch } from "@/lib/api/auth-fetch";
import { ApiError } from "@/lib/api/errors";
import { COMMENT_MAX_LENGTH } from "../comment-rules";
import type { TaskFormState } from "./task-form-data";

export async function createComment(
  projectId: string,
  taskId: string,
  _previousState: TaskFormState,
  formData: FormData,
): Promise<TaskFormState> {
  const content = String(formData.get("content") ?? "").trim();
  const fail = (message: string): TaskFormState => ({ status: "error", message });

  if (content === "") return fail("Veuillez saisir un commentaire.");

  if (content.length > COMMENT_MAX_LENGTH) {
    return fail(`Le commentaire ne peut pas dépasser ${COMMENT_MAX_LENGTH} caractères.`);
  }

  try {
    await authFetch(
      `/projects/${encodeURIComponent(projectId)}/tasks/${encodeURIComponent(taskId)}/comments`,
      { method: "POST", body: { content } },
    );
  } catch (error) {
    unstable_rethrow(error);
    if (error instanceof ApiError && error.status === 400) {
      return fail(error.fieldErrors[0]?.message ?? error.message);
    }
    if (error instanceof ApiError && error.status === 403) {
      return fail("Vous n'avez pas le droit de commenter cette tâche.");
    }
    if (error instanceof ApiError && error.status === 404) {
      return fail("Cette tâche n'existe plus.");
    }
    return fail("Envoi impossible pour le moment. Réessayez plus tard.");
  }

  revalidatePath(`/projects/${projectId}`);
  return { status: "success", message: "Commentaire envoyé." };
}
