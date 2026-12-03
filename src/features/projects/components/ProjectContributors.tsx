import { Avatar } from "@/components/ui/Avatar";
import { Tag } from "@/components/ui/Tag";
import { getInitials } from "@/lib/user/initials";
import type { Project } from "@/types";
import styles from "./ProjectContributors.module.css";

type ProjectContributorsProps = {
  project: Project;
};

export function ProjectContributors({ project }: ProjectContributorsProps) {
  const contributors = project.members
    .map((member) => member.user)
    .filter((user) => user.id !== project.owner.id);
  const teamSize = contributors.length + 1;

  return (
    <section className={styles.bar} aria-labelledby="project-contributors">
      <p className={styles.heading}>
        <span id="project-contributors" className={styles.title}>
          Contributeurs
        </span>
        <span className={styles.count}>
          {teamSize} {teamSize > 1 ? "personnes" : "personne"}
        </span>
      </p>

      <ul className={styles.people}>
        <li
          className={`${styles.person} ${styles.owner}`}
          title={project.owner.name ?? project.owner.email}
        >
          <Avatar initials={getInitials(project.owner)} />
          <Tag>Propriétaire</Tag>
        </li>
        {contributors.map((user) => (
          <li key={user.id} className={styles.person}>
            <Avatar initials={getInitials(user)} tone="neutral" className={styles.outlined} />
            <Tag tone="neutral">{user.name ?? user.email}</Tag>
          </li>
        ))}
      </ul>
    </section>
  );
}
