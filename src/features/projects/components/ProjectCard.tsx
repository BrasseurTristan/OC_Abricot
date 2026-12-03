import Image from "next/image";
import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { Tag } from "@/components/ui/Tag";
import { getInitials } from "@/lib/user/initials";
import type { ProjectSummary } from "@/types";
import styles from "./ProjectCard.module.css";

type ProjectCardProps = {
  project: ProjectSummary;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const contributors = project.members
    .map((member) => member.user)
    .filter((user) => user.id !== project.owner.id);
  const teamSize = contributors.length + 1;
  const progress =
    project.totalTasks === 0 ? 0 : Math.round((project.doneTasks / project.totalTasks) * 100);

  return (
    <article className={styles.card}>
      <div className={styles.heading}>
        <h2 className={styles.name}>
          <Link href={`/projects/${project.id}`} className={styles.link}>
            {project.name}
          </Link>
        </h2>
        {project.description && <p className={styles.description}>{project.description}</p>}
      </div>

      <div className={styles.progress}>
        <div className={styles.progressLabel}>
          <span>Progression</span>
          <span className={styles.progressValue}>{progress}%</span>
        </div>
        <div className={styles.progressDetails}>
          <div
            className={styles.track}
            role="progressbar"
            aria-label={`Progression du projet ${project.name}`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <div className={styles.fill} style={{ width: `${progress}%` }} />
          </div>
          <p className={styles.caption}>
            {project.doneTasks}/{project.totalTasks} tâches terminées
          </p>
        </div>
      </div>

      <div className={styles.team}>
        <p className={styles.teamLabel}>
          <Image src="/icons/team.svg" alt="" width={11.5791} height={11} />
          Équipe ({teamSize})
        </p>
        <div className={styles.members}>
          <div className={styles.owner}>
            <Avatar initials={getInitials(project.owner)} />
            <Tag>Propriétaire</Tag>
          </div>
          {contributors.length > 0 && (
            <ul className={styles.contributors}>
              {contributors.map((user) => (
                <li key={user.id} title={user.name ?? user.email}>
                  <Avatar initials={getInitials(user)} tone="neutral" className={styles.stacked} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </article>
  );
}
