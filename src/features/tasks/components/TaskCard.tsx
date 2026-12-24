"use client";

import Image from "next/image";
import { Avatar } from "@/components/ui/Avatar";
import { Tag } from "@/components/ui/Tag";
import { getInitials } from "@/lib/user/initials";
import type { ProjectPerson, Task, User } from "@/types";
import { TASK_STATUS_LABELS, TASK_STATUS_TONES } from "../task-status";
import { TaskActions } from "./TaskActions";
import { TaskComments } from "./TaskComments";
import styles from "./TaskCard.module.css";

const dueDateFormat = new Intl.DateTimeFormat("fr-FR", {
  day: "numeric",
  month: "long",
  timeZone: "UTC",
});

type TaskCardProps = {
  task: Task;
  projectId: string;
  members: ProjectPerson[];
  currentUser: User;
};

export function TaskCard({ task, projectId, members, currentUser }: TaskCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <div className={styles.heading}>
          <div className={styles.titleRow}>
            <h3 className={styles.title}>{task.title}</h3>
            <Tag tone={TASK_STATUS_TONES[task.status]}>{TASK_STATUS_LABELS[task.status]}</Tag>
          </div>
          {task.description && <p className={styles.description}>{task.description}</p>}
        </div>
        <TaskActions task={task} projectId={projectId} members={members} />
      </div>

      {task.dueDate && (
        <p className={styles.meta}>
          <span className={styles.metaLabel}>Échéance :</span>
          <span className={styles.dueDate}>
            <Image
              src="/icons/calendar.svg"
              alt=""
              width={15}
              height={16.5381}
              className={styles.calendarIcon}
            />
            {dueDateFormat.format(new Date(task.dueDate))}
          </span>
        </p>
      )}

      {task.assignees.length > 0 && (
        <div className={styles.meta}>
          <span className={styles.metaLabel}>Assigné à :</span>
          <ul className={styles.assignees}>
            {task.assignees.map(({ id, user }) => (
              <li key={id} className={styles.person}>
                <Avatar initials={getInitials(user)} tone="neutral" className={styles.outlined} />
                <Tag tone="neutral">{user.name ?? user.email}</Tag>
              </li>
            ))}
          </ul>
        </div>
      )}

      <TaskComments task={task} projectId={projectId} currentUser={currentUser} />
    </article>
  );
}
