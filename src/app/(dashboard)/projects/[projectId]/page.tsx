import { Suspense } from "react";
import {
  getProject,
  getProjectMembers,
  ProjectContributors,
  ProjectHeader,
} from "@/features/projects";
import { listProjectTasks, TaskBoard } from "@/features/tasks";
import { getCurrentUser } from "@/lib/auth/current-user";
import styles from "./page.module.css";

async function ProjectDetails({
  params,
}: {
  params: PageProps<"/projects/[projectId]">["params"];
}) {
  const { projectId } = await params;
  const [project, tasks, currentUser] = await Promise.all([
    getProject(projectId),
    listProjectTasks(projectId),
    getCurrentUser(),
  ]);

  return (
    <>
      <ProjectHeader project={project} />
      <ProjectContributors project={project} />
      <TaskBoard
        tasks={tasks}
        projectId={project.id}
        members={getProjectMembers(project)}
        currentUser={currentUser}
      />
    </>
  );
}

export default function ProjectPage({ params }: PageProps<"/projects/[projectId]">) {
  return (
    <main className={`container ${styles.page}`}>
      <Suspense>
        <ProjectDetails params={params} />
      </Suspense>
    </main>
  );
}
