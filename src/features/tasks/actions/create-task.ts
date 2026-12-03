"use server";

import { revalidatePath } from "next/cache";
import { unstable_rethrow } from "next/navigation";
import { authFetch } from "@/lib/api/auth-fetch";
import { ApiError } from "@/lib/api/errors";
import type { TaskStatus } from "@/types";
import { TASK_FORM_STATUSES } from "../task-status";

export type CreateTaskState = {
  status: "success" | "error";
  message: string;
} | null;

type CreatedTaskResponse = {
  task: { id: string };
};

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function isValidDay(value: string) {
  return DATE_PATTERN.test(value) && !Number.isNaN(new Date(value).getTime());
}

function isFormStatus(value: string): value is TaskStatus {
  return (TASK_FORM_STATUSES as string[]).includes(value);
}

export async function createTask(
  projectId: string,
  _previousState: CreateTaskState,
  formData: FormData,
): Promise<CreateTaskState> {
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const dueDate = String(formData.get("dueDate") ?? "");
  const status = String(formData.get("status") ?? "TODO");
  const assigneeIds = formData
    .getAll("assigneeIds")
    .filter((id): id is string => typeof id === "string" && id !== "");

  const fail = (message: string): CreateTaskState => ({ status: "error", message });

  if (title.length < 2 || title.length > 200) {
    return fail("Le titre doit contenir entre 2 et 200 caractères.");
  }

  if (description === "") {
    return fail("Veuillez saisir une description.");
  }

  if (description.length > 1000) {
    return fail("La description ne peut pas dépasser 1000 caractères.");
  }

  if (!isValidDay(dueDate)) {
    return fail("Veuillez choisir une date d'échéance valide.");
  }

  if (!isFormStatus(status)) {
    return fail("Le statut choisi est invalide.");
  }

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
