import Image from "next/image";
import Link from "next/link";
import { AiAssistantButton } from "@/features/ai-assistant";
import { CreateTaskButton } from "@/features/tasks";
import type { Project } from "@/types";
import { getProjectMembers } from "../project-members";
import { EditProjectButton } from "./EditProjectButton";
import styles from "./ProjectHeader.module.css";

type ProjectHeaderProps = {
  project: Project;
};

export function ProjectHeader({ project }: ProjectHeaderProps) {
  const members = getProjectMembers(project);

  return (
    <header className={styles.header}>
      <div className={styles.identity}>
        <Link href="/projects" className={styles.back} aria-label="Retour aux projets">
          <Image src="/icons/back.svg" alt="" width={57} height={57} />
        </Link>
        <div className={styles.heading}>
          <div className={styles.titleRow}>
            <h1 className={styles.title}>{project.name}</h1>
            {project.userRole === "ADMIN" && (
              <EditProjectButton project={project} className={styles.edit} />
            )}
          </div>
          {project.description && <p className={styles.description}>{project.description}</p>}
        </div>
      </div>

      <div className={styles.actions}>
        <CreateTaskButton projectId={project.id} members={members} className={styles.action} />
        <AiAssistantButton projectId={project.id} className={`${styles.action} ${styles.ai}`} />
      </div>
    </header>
  );
}
