"use server";

import { revalidatePath } from "next/cache";
import { unstable_rethrow } from "next/navigation";
import { authFetch } from "@/lib/api/auth-fetch";
import { ApiError } from "@/lib/api/errors";
import type { TaskFormState } from "./task-form-data";

export async function deleteTask(projectId: string, taskId: string): Promise<TaskFormState> {
  const fail = (message: string): TaskFormState => ({ status: "error", message });

  try {
    await authFetch(
      `/projects/${encodeURIComponent(projectId)}/tasks/${encodeURIComponent(taskId)}`,
      { method: "PUT", body: { status: "CANCELLED" } },
    );
  } catch (error) {
    unstable_rethrow(error);
    const alreadyDeleted = error instanceof ApiError && error.status === 404;
    if (error instanceof ApiError && error.status === 403) {
      return fail("Vous n'avez pas le droit de supprimer cette tâche.");
    }
    if (!alreadyDeleted) {
      return fail("Suppression impossible pour le moment. Réessayez plus tard.");
    }
  }

  revalidatePath(`/projects/${projectId}`);
  return { status: "success", message: "Tâche supprimée." };
}
