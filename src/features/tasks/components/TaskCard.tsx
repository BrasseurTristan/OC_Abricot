"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Tag } from "@/components/ui/Tag";
import { getInitials } from "@/lib/user/initials";
import type { ProjectPerson, Task } from "@/types";
import { TASK_STATUS_LABELS, TASK_STATUS_TONES } from "../task-status";
import { TaskActions } from "./TaskActions";
import styles from "./TaskCard.module.css";

const dueDateFormat = new Intl.DateTimeFormat("fr-FR", {
  day: "numeric",
  month: "long",
  timeZone: "UTC",
});

const commentDateFormat = new Intl.DateTimeFormat("fr-FR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

type TaskCardProps = {
  task: Task;
  projectId: string;
  members: ProjectPerson[];
};

export function TaskCard({ task, projectId, members }: TaskCardProps) {
  const [showComments, setShowComments] = useState(false);
  const commentsId = useId();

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

      <div className={styles.comments}>
        <button
          type="button"
          className={styles.commentsToggle}
          aria-expanded={showComments}
          aria-controls={commentsId}
          onClick={() => setShowComments((open) => !open)}
        >
          Commentaires ({task.comments.length})
          <Image
            src="/icons/chevron.svg"
            alt=""
            width={16.7071}
            height={9.06066}
            className={showComments ? styles.chevronOpen : undefined}
          />
        </button>

        <div id={commentsId} hidden={!showComments}>
          {task.comments.length === 0 ? (
            <p className={styles.noComment}>Aucun commentaire pour le moment.</p>
          ) : (
            <ul className={styles.commentList}>
              {task.comments.map((comment) => (
                <li key={comment.id} className={styles.comment}>
                  <Avatar initials={getInitials(comment.author)} tone="neutral" />
                  <div className={styles.commentBody}>
                    <p className={styles.commentMeta}>
                      <span className={styles.commentAuthor}>
                        {comment.author.name ?? comment.author.email}
                      </span>
                      <time dateTime={comment.createdAt}>
                        {commentDateFormat.format(new Date(comment.createdAt))}
                      </time>
                    </p>
                    <p className={styles.commentContent}>{comment.content}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </article>
  );
}
