import type { TaskStatus } from "@/types";

export const TASK_STATUSES: TaskStatus[] = ["TODO", "IN_PROGRESS", "DONE", "CANCELLED"];

export const TASK_STATUS_LABELS: Record<TaskStatus, string> = {
  TODO: "À faire",
  IN_PROGRESS: "En cours",
  DONE: "Terminée",
  CANCELLED: "Annulée",
};

export const TASK_STATUS_TONES = {
  TODO: "danger",
  IN_PROGRESS: "warning",
  DONE: "success",
  CANCELLED: "neutral",
} as const satisfies Record<TaskStatus, string>;

export const TASK_FORM_STATUSES: TaskStatus[] = ["TODO", "IN_PROGRESS", "DONE"];
