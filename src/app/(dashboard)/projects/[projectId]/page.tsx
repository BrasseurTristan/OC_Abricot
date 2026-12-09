import { Suspense } from "react";
import {
  getProject,
  getProjectMembers,
  ProjectContributors,
  ProjectHeader,
} from "@/features/projects";
import { listProjectTasks, TaskBoard } from "@/features/tasks";
import styles from "./page.module.css";

async function ProjectDetails({
  params,
}: {
  params: PageProps<"/projects/[projectId]">["params"];
}) {
  const { projectId } = await params;
  const [project, tasks] = await Promise.all([getProject(projectId), listProjectTasks(projectId)]);

  return (
    <>
      <ProjectHeader project={project} />
      <ProjectContributors project={project} />
      <TaskBoard tasks={tasks} projectId={project.id} members={getProjectMembers(project)} />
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
