import type { ProjectSummary } from "@/types";
import { ProjectCard } from "./ProjectCard";
import styles from "./ProjectList.module.css";

type ProjectListProps = {
  projects: ProjectSummary[];
};

export function ProjectList({ projects }: ProjectListProps) {
  if (projects.length === 0) {
    return <p className={styles.empty}>Vous n&apos;avez pas encore de projet.</p>;
  }

  return (
    <ul className={styles.grid}>
      {projects.map((project) => (
        <li key={project.id}>
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  );
}
