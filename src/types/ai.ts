import type { TaskPriority } from "./task";

export type GeneratedTask = {
  title: string;
  description: string;
  priority: TaskPriority;
};

export type AiMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};