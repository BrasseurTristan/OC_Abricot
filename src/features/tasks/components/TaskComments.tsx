"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { getInitials } from "@/lib/user/initials";
import type { Task, User } from "@/types";
import { CommentForm } from "./CommentForm";
import styles from "./TaskComments.module.css";

const commentDayFormat = new Intl.DateTimeFormat("fr-FR", {
  day: "numeric",
  month: "long",
  timeZone: "Europe/Paris",
});

const commentTimeFormat = new Intl.DateTimeFormat("fr-FR", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/Paris",
});

function formatCommentDate(value: string) {
  const date = new Date(value);
  return `${commentDayFormat.format(date)}, ${commentTimeFormat.format(date)}`;
}

type TaskCommentsProps = {
  task: Task;
  projectId: string;
  currentUser: User;
};

export function TaskComments({ task, projectId, currentUser }: TaskCommentsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();

  return (
    <div className={styles.comments}>
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((open) => !open)}
      >
        Commentaires ({task.comments.length})
        <Image
          src="/icons/chevron.svg"
          alt=""
          width={16.7071}
          height={9.06066}
          className={isOpen ? styles.chevronOpen : undefined}
        />
      </button>

      <div id={panelId} className={styles.panel} hidden={!isOpen}>
        {task.comments.length > 0 && (
          <ul className={styles.list}>
            {task.comments.map((comment) => (
              <li key={comment.id} className={styles.comment}>
                <Avatar initials={getInitials(comment.author)} tone="neutral" />
                <div className={styles.bubble}>
                  <p className={styles.meta}>
                    <span className={styles.author}>
                      {comment.author.name ?? comment.author.email}
                    </span>
                    <time dateTime={comment.createdAt} className={styles.date}>
                      {formatCommentDate(comment.createdAt)}
                    </time>
                  </p>
                  <p className={styles.content}>{comment.content}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
        <CommentForm projectId={projectId} taskId={task.id} currentUser={currentUser} />
      </div>
    </div>
  );
}
