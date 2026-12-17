"use server";

import { unstable_rethrow } from "next/navigation";
import { getProject } from "@/features/projects";
import { listProjectTasks } from "@/features/tasks";
import { aiChat } from "@/lib/ai/client";
import { AiError } from "@/lib/ai/errors";
import { parseGeneratedTasks, sanitizeTask } from "@/lib/ai/parse-response";
import {
  buildGenerateTasksMessages,
  GENERATED_TASKS_SCHEMA,
} from "@/lib/ai/prompts/generate-tasks";
import type { GeneratedTask } from "@/types";

const PROMPT_MAX_LENGTH = 1000;

export type GenerateTasksResult =
  | { status: "success"; tasks: GeneratedTask[] }
  | { status: "error"; message: string };

export async function generateTasks(
  projectId: string,
  prompt: string,
  draft: GeneratedTask[] = [],
): Promise<GenerateTasksResult> {
  const fail = (message: string): GenerateTasksResult => ({ status: "error", message });

  const request = typeof prompt === "string" ? prompt.trim() : "";
  if (!request) return fail("Décrivez les tâches à générer.");
  if (request.length > PROMPT_MAX_LENGTH) {
    return fail(`Votre demande ne doit pas dépasser ${PROMPT_MAX_LENGTH} caractères.`);
  }

  const currentDraft = Array.isArray(draft)
    ? draft.map(sanitizeTask).filter((task): task is GeneratedTask => task !== null)
    : [];

  try {
    const [project, tasks] = await Promise.all([
      getProject(projectId),
      listProjectTasks(projectId),
    ]);

    const messages = buildGenerateTasksMessages({
      projectName: project.name,
      projectDescription: project.description,
      existingTitles: tasks.map((task) => task.title),
      prompt: request,
      draft: currentDraft,
    });

    const content = await aiChat({ messages, jsonSchema: GENERATED_TASKS_SCHEMA });
    return { status: "success", tasks: parseGeneratedTasks(content) };
  } catch (error) {
    unstable_rethrow(error);
    if (error instanceof AiError) return fail(error.message);
    return fail("Génération impossible pour le moment. Réessayez plus tard.");
  }
}