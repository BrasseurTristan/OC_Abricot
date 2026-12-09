"use server";

import { revalidatePath } from "next/cache";
import { unstable_rethrow } from "next/navigation";
import { authFetch } from "@/lib/api/auth-fetch";
import { ApiError } from "@/lib/api/errors";
import { readTaskForm, type TaskFormState } from "./task-form-data";

export async function updateTask(
  projectId: string,
  taskId: string,
  _previousState: TaskFormState,
  formData: FormData,
): Promise<TaskFormState> {
  const values = readTaskForm(formData);
  const fail = (message: string): TaskFormState => ({ status: "error", message });

  if ("error" in values) return fail(values.error);

  try {
    await authFetch(
      `/projects/${encodeURIComponent(projectId)}/tasks/${encodeURIComponent(taskId)}`,
      { method: "PUT", body: values },
    );
  } catch (error) {
    unstable_rethrow(error);
    if (error instanceof ApiError && error.status === 400) {
      return fail(error.fieldErrors[0]?.message ?? error.message);
    }
    if (error instanceof ApiError && error.status === 403) {
      return fail("Vous n'avez pas le droit de modifier cette tâche.");
    }
    if (error instanceof ApiError && error.status === 404) {
      return fail("Cette tâche n'existe plus.");
    }
    return fail("Modification impossible pour le moment. Réessayez plus tard.");
  }

  revalidatePath(`/projects/${projectId}`);
  return { status: "success", message: "Tâche modifiée." };
}
