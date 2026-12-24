"use client";

import Image from "next/image";
import { useId, useState } from "react";
import type { ProjectPerson, Task, TaskStatus, User } from "@/types";
import { TASK_STATUS_LABELS, TASK_STATUSES } from "../task-status";
import { TaskCard } from "./TaskCard";
import styles from "./TaskBoard.module.css";

type TaskBoardProps = {
  tasks: Task[];
  projectId: string;
  members: ProjectPerson[];
  currentUser: User;
};

export function TaskBoard({ tasks, projectId, members, currentUser }: TaskBoardProps) {
  const [status, setStatus] = useState<TaskStatus | "">("");
  const [query, setQuery] = useState("");
  const titleId = useId();
  const searchId = useId();
  const statusId = useId();

  const search = query.trim().toLowerCase();
  const visibleTasks = tasks.filter(
    (task) =>
      (status === "" || task.status === status) &&
      (search === "" ||
        task.title.toLowerCase().includes(search) ||
        (task.description ?? "").toLowerCase().includes(search)),
  );

  return (
    <section className={styles.board} aria-labelledby={titleId}>
      <header className={styles.header}>
        <div className={styles.heading}>
          <h2 id={titleId} className={styles.title}>
            Tâches
          </h2>
          <p className={styles.subtitle}>Par ordre de priorité</p>
        </div>

        <div className={styles.toolbar}>
          <div className={styles.views}>
            <button type="button" className={`${styles.view} ${styles.viewActive}`} aria-pressed>
              <Image src="/icons/list.svg" alt="" width={16} height={16} />
              Liste
            </button>
            <button type="button" className={styles.view} aria-pressed={false}>
              <Image
                src="/icons/calendar-brand.svg"
                alt=""
                width={15}
                height={16.5381}
                className={styles.mirrored}
              />
              Calendrier
            </button>
          </div>

          <div className={`${styles.control} ${styles.statusControl}`}>
            <label htmlFor={statusId} className="visually-hidden">
              Filtrer par statut
            </label>
            <select
              id={statusId}
              className={styles.select}
              value={status}
              onChange={(event) => setStatus(event.target.value as TaskStatus | "")}
            >
              <option value="">Statut</option>
              {TASK_STATUSES.map((value) => (
                <option key={value} value={value}>
                  {TASK_STATUS_LABELS[value]}
                </option>
              ))}
            </select>
            <Image
              src="/icons/chevron-muted.svg"
              alt=""
              width={16.7071}
              height={9.06066}
              className={styles.selectChevron}
            />
          </div>

          <div className={`${styles.control} ${styles.searchControl}`}>
            <label htmlFor={searchId} className="visually-hidden">
              Rechercher une tâche
            </label>
            <input
              id={searchId}
              type="search"
              className={styles.search}
              placeholder="Rechercher une tâche"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <Image
              src="/icons/search.svg"
              alt=""
              width={13.9046}
              height={13.9046}
              className={styles.searchIcon}
            />
          </div>
        </div>
      </header>

      {tasks.length === 0 ? (
        <p className={styles.empty}>Ce projet n&apos;a pas encore de tâche.</p>
      ) : visibleTasks.length === 0 ? (
        <p className={styles.empty}>Aucune tâche ne correspond à votre recherche.</p>
      ) : (
        <ul className={styles.list}>
          {visibleTasks.map((task) => (
            <li key={task.id}>
              <TaskCard
                task={task}
                projectId={projectId}
                members={members}
                currentUser={currentUser}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
