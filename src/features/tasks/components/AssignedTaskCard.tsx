import Image from "next/image";
import Link from "next/link";
import { Tag } from "@/components/ui/Tag";
import type { AssignedTask } from "@/types";
import { TASK_STATUS_LABELS, TASK_STATUS_TONES } from "../task-status";
import styles from "./AssignedTaskCard.module.css";

const dueDateFormat = new Intl.DateTimeFormat("fr-FR", {
  day: "numeric",
  month: "long",
  timeZone: "UTC",
});

type AssignedTaskCardProps = {
  task: AssignedTask;
  layout: "list" | "kanban";
};

export function AssignedTaskCard({ task, layout }: AssignedTaskCardProps) {
  const commentCount = task.comments.length;

  return (
    <article className={`${styles.card} ${styles[layout]}`}>
      <div className={styles.heading}>
        <h3 className={styles.title}>{task.title}</h3>
        {task.description && <p className={styles.description}>{task.description}</p>}
      </div>

      <Tag tone={TASK_STATUS_TONES[task.status]} className={styles.status}>
        {TASK_STATUS_LABELS[task.status]}
      </Tag>

      <ul className={styles.meta}>
        <li className={`${styles.metaItem} ${styles.project}`}>
          <Image src="/icons/folder-muted.svg" alt="" width={18} height={14} />
          <span className="visually-hidden">Projet :</span>
          <span className={styles.projectName} title={task.project.name}>
            {task.project.name}
          </span>
        </li>
        {task.dueDate && (
          <li className={styles.metaItem}>
            <Image
              src="/icons/calendar.svg"
              alt=""
              width={15}
              height={16.5381}
              className={styles.mirrored}
            />
            <span className="visually-hidden">Échéance :</span>
            <time dateTime={task.dueDate}>{dueDateFormat.format(new Date(task.dueDate))}</time>
          </li>
        )}
        <li className={styles.metaItem}>
          <Image src="/icons/comment.svg" alt="" width={16} height={16} />
          {commentCount}
          <span className="visually-hidden">
            {commentCount > 1 ? " commentaires" : " commentaire"}
          </span>
        </li>
      </ul>

      <Link
        href={`/projects/${task.project.id}`}
        className={styles.link}
        aria-label={`Voir la tâche ${task.title}`}
      >
        Voir
      </Link>
    </article>
  );
}
