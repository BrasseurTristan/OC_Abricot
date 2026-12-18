"use server";

import { revalidatePath } from "next/cache";
import { unstable_rethrow } from "next/navigation";
import { sanitizeTask } from "@/lib/ai/parse-response";
import { authFetch } from "@/lib/api/auth-fetch";
import type { GeneratedTask } from "@/types";

export type SaveGeneratedTasksResult = {
  status: "success" | "error";
  message: string;
  created: number;
};

function countTasks(count: number) {
  return `${count} tâche${count > 1 ? "s" : ""}`;
}

export async function saveGeneratedTasks(
  projectId: string,
  tasks: GeneratedTask[],
): Promise<SaveGeneratedTasksResult> {
  const validTasks = Array.isArray(tasks)
    ? tasks.map(sanitizeTask).filter((task): task is GeneratedTask => task !== null)
    : [];

  if (validTasks.length === 0) {
    return { status: "error", message: "Aucune tâche à enregistrer.", created: 0 };
  }

  const tasksPath = `/projects/${encodeURIComponent(projectId)}/tasks`;
  let created = 0;

  for (const task of validTasks) {
    try {
      await authFetch(tasksPath, { method: "POST", body: task });
      created += 1;
    } catch (error) {
      unstable_rethrow(error);
      break;
    }
  }

  if (created > 0) {
    revalidatePath(`/projects/${projectId}`);
  }

  if (created === validTasks.length) {
    return { status: "success", message: `${countTasks(created)} ajoutée${created > 1 ? "s" : ""} au projet.`, created };
  }

  if (created === 0) {
    return { status: "error", message: "Enregistrement impossible pour le moment. Réessayez plus tard.", created };
  }

  return {
    status: "error",
    message: `${countTasks(created)} sur ${validTasks.length} enregistrée${created > 1 ? "s" : ""}, les autres n'ont pas pu être ajoutées.`,
    created,
  };
}