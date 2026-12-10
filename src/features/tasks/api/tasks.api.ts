import "server-only";
import { authFetch, authFetchOrNotFound } from "@/lib/api/auth-fetch";
import type { AssignedTask, Task, TaskPriority } from "@/types";

type TasksResponse<T> = {
  tasks: T[];
};

const PRIORITY_RANK: Record<TaskPriority, number> = {
  URGENT: 0,
  HIGH: 1,
  MEDIUM: 2,
  LOW: 3,
};

function byPriority<T extends Task>(tasks: T[]): T[] {
  return tasks
    .filter((task) => task.status !== "CANCELLED")
    .toSorted((a, b) => PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]);
}

export async function listProjectTasks(projectId: string): Promise<Task[]> {
  const { tasks } = await authFetchOrNotFound<TasksResponse<Task>>(
    `/projects/${encodeURIComponent(projectId)}/tasks`,
  );
  return byPriority(tasks);
}

export async function listAssignedTasks(): Promise<AssignedTask[]> {
  const { tasks } = await authFetch<TasksResponse<AssignedTask>>("/dashboard/assigned-tasks");
  return byPriority(tasks);
}
