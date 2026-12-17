import type { GeneratedTask, TaskPriority } from "@/types";
import { AiError } from "./errors";

const MAX_TASKS = 15;
const TITLE_MAX_LENGTH = 200;
const DESCRIPTION_MAX_LENGTH = 1000;
const PRIORITIES: TaskPriority[] = ["LOW", "MEDIUM", "HIGH", "URGENT"];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isPriority(value: unknown): value is TaskPriority {
  return PRIORITIES.includes(value as TaskPriority);
}

function cleanText(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export function sanitizeTask(value: unknown): GeneratedTask | null {
  if (!isRecord(value)) {
    return null;
  }

  const title = cleanText(value.title, TITLE_MAX_LENGTH);
  if (!title) {
    return null;
  }
  
  if (title.length < 2) {
    return null;
  }

  return {
    title,
    description: cleanText(value.description, DESCRIPTION_MAX_LENGTH),
    priority: isPriority(value.priority) ? value.priority : "MEDIUM",
  };
}

export function parseGeneratedTasks(content: string): GeneratedTask[] {
  let data: unknown;
  try {
    data = JSON.parse(content);
  } catch {
    throw new AiError("invalid_output");
  }

  if (!isRecord(data) || !Array.isArray(data.tasks)) {
    throw new AiError("invalid_output");
  }

  const tasks = data.tasks
    .map(sanitizeTask)
    .filter((task): task is GeneratedTask => task !== null)
    .slice(0, MAX_TASKS);

  if (tasks.length === 0) {
    throw new AiError("invalid_output");
  }

  return tasks;
}