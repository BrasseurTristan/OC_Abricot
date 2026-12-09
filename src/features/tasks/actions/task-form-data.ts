import type { TaskStatus } from "@/types";
import { TASK_STATUSES } from "../task-status";

export type TaskFormState = {
  status: "success" | "error";
  message: string;
} | null;

export type TaskFormValues = {
  title: string;
  description: string;
  dueDate: string;
  status: TaskStatus;
  assigneeIds: string[];
};

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function isValidDay(value: string) {
  return DATE_PATTERN.test(value) && !Number.isNaN(new Date(value).getTime());
}

function isTaskStatus(value: string): value is TaskStatus {
  return (TASK_STATUSES as string[]).includes(value);
}

export function readTaskForm(formData: FormData): TaskFormValues | { error: string } {
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const dueDate = String(formData.get("dueDate") ?? "");
  const status = String(formData.get("status") ?? "TODO");
  const assigneeIds = formData
    .getAll("assigneeIds")
    .filter((id): id is string => typeof id === "string" && id !== "");

  if (title.length < 2 || title.length > 200) {
    return { error: "Le titre doit contenir entre 2 et 200 caractères." };
  }

  if (description === "") {
    return { error: "Veuillez saisir une description." };
  }

  if (description.length > 1000) {
    return { error: "La description ne peut pas dépasser 1000 caractères." };
  }

  if (!isValidDay(dueDate)) {
    return { error: "Veuillez choisir une date d'échéance valide." };
  }

  if (!isTaskStatus(status)) {
    return { error: "Le statut choisi est invalide." };
  }

  return { title, description, dueDate, status, assigneeIds };
}
