"use server";

import { revalidatePath } from "next/cache";
import { unstable_rethrow } from "next/navigation";
import { authFetch } from "@/lib/api/auth-fetch";
import { ApiError } from "@/lib/api/errors";
import { readTaskForm, type TaskFormState } from "./task-form-data";

type CreatedTaskResponse = {
  task: { id: string };
};

export async function createTask(
  projectId: string,
  _previousState: TaskFormState,
  formData: FormData,
): Promise<TaskFormState> {
  const values = readTaskForm(formData);
  const fail = (message: string): TaskFormState => ({ status: "error", message });

  if ("error" in values) return fail(values.error);

  const { title, description, dueDate, status, assigneeIds } = values;
  const tasksPath = `/projects/${encodeURIComponent(projectId)}/tasks`;
  let taskId: string;

  try {
    const { task } = await authFetch<CreatedTaskResponse>(tasksPath, {
      method: "POST",
      body: { title, description, dueDate, assigneeIds },
    });
    taskId = task.id;
  } catch (error) {
    unstable_rethrow(error);
    if (error instanceof ApiError && error.status === 400) {
      return fail(error.fieldErrors[0]?.message ?? error.message);
    }
    if (error instanceof ApiError && error.status === 403) {
      return fail("Vous n'avez pas le droit de créer une tâche dans ce projet.");
    }
    return fail("Création impossible pour le moment. Réessayez plus tard.");
  }

  revalidatePath(`/projects/${projectId}`);

  if (status !== "TODO") {
    try {
      await authFetch(`${tasksPath}/${encodeURIComponent(taskId)}`, {
        method: "PUT",
        body: { status },
      });
    } catch (error) {
      unstable_rethrow(error);
      return fail("La tâche a été créée, mais son statut n'a pas pu être enregistré.");
    }
  }

  return { status: "success", message: "Tâche créée." };
}
