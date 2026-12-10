import "server-only";
import { authFetchOrNotFound } from "@/lib/api/auth-fetch";
import type { Task, TaskPriority } from "@/types";

type TasksResponse = {
  tasks: Task[];
};

const PRIORITY_RANK: Record<TaskPriority, number> = {
  URGENT: 0,
  HIGH: 1,
  MEDIUM: 2,
  LOW: 3,
};

export async function listProjectTasks(projectId: string): Promise<Task[]> {
  const { tasks } = await authFetchOrNotFound<TasksResponse>(
    `/projects/${encodeURIComponent(projectId)}/tasks`,
  );
  return tasks
    .filter((task) => task.status !== "CANCELLED")
    .toSorted((a, b) => PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]);
}
