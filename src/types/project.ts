export type ProjectPerson = {
  id: string;
  email: string;
  name: string | null;
};

export type ProjectMember = {
  id: string;
  role: string;
  user: ProjectPerson;
};

export type Project = {
  id: string;
  name: string;
  description: string | null;
  owner: ProjectPerson;
  members: ProjectMember[];
  userRole?: "ADMIN" | "CONTRIBUTOR" | null;
};

export type ProjectSummary = Project & {
  totalTasks: number;
  doneTasks: number;
};
