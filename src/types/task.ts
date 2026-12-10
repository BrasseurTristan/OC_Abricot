import type { ProjectPerson } from "./project";

export type TaskStatus = "TODO" | "IN_PROGRESS" | "DONE" | "CANCELLED";

export type TaskPriority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";

export type TaskAssignee = {
  id: string;
  user: ProjectPerson;
};

export type TaskComment = {
  id: string;
  content: string;
  createdAt: string;
  author: ProjectPerson;
};

export type Task = {
  id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string | null;
  assignees: TaskAssignee[];
  comments: TaskComment[];
};

export type AssignedTask = Task & {
  project: {
    id: string;
    name: string;
  };
};
