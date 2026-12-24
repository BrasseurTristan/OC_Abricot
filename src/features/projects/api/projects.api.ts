import "server-only";
import { cache } from "react";
import { authFetch, authFetchOrNotFound } from "@/lib/api/auth-fetch";
import type { Project, ProjectSummary } from "@/types";

type ProjectsResponse = {
  projects: Project[];
};

type ProjectResponse = {
  project: Project;
};

type TasksResponse = {
  tasks: { status: string }[];
};

async function summarize(project: Project): Promise<ProjectSummary> {
  const { tasks } = await authFetch<TasksResponse>(`/projects/${project.id}/tasks`);
  return {
    ...project,
    totalTasks: tasks.length,
    doneTasks: tasks.filter((task) => task.status === "DONE").length,
  };
}

export async function listProjectSummaries(): Promise<ProjectSummary[]> {
  const { projects } = await authFetch<ProjectsResponse>("/projects");
  return Promise.all(projects.map(summarize));
}

export const getProject = cache(async (projectId: string): Promise<Project> => {
  const { project } = await authFetchOrNotFound<ProjectResponse>(
    `/projects/${encodeURIComponent(projectId)}`,
  );
  return project;
});
