"use client";

import Image from "next/image";
import { useId, useState } from "react";
import type { AssignedTask, TaskStatus } from "@/types";
import { TASK_STATUSES } from "../task-status";
import { AssignedTaskCard } from "./AssignedTaskCard";
import styles from "./AssignedTasks.module.css";

const COLUMN_LABELS: Record<TaskStatus, string> = {
  TODO: "À faire",
  IN_PROGRESS: "En cours",
  DONE: "Terminées",
  CANCELLED: "Annulées",
};

type View = "list" | "kanban";

type SearchFieldProps = {
  value: string;
  onChange: (value: string) => void;
};

function SearchField({ value, onChange }: SearchFieldProps) {
  const id = useId();

  return (
    <div className={styles.searchControl}>
      <label htmlFor={id} className="visually-hidden">
        Rechercher une tâche
      </label>
      <input
        id={id}
        type="search"
        className={styles.search}
        placeholder="Rechercher une tâche"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <Image
        src="/icons/search.svg"
        alt=""
        width={13.9046}
        height={13.9046}
        className={styles.searchIcon}
      />
    </div>
  );
}

export function AssignedTasks({ tasks }: { tasks: AssignedTask[] }) {
  const [view, setView] = useState<View>("list");
  const [query, setQuery] = useState("");
  const titleId = useId();

  const search = query.trim().toLowerCase();
  const visibleTasks = tasks.filter(
    (task) =>
      search === "" ||
      task.title.toLowerCase().includes(search) ||
      (task.description ?? "").toLowerCase().includes(search) ||
      task.project.name.toLowerCase().includes(search),
  );

  const emptyMessage =
    tasks.length === 0
      ? "Aucune tâche ne vous est assignée pour le moment."
      : "Aucune tâche ne correspond à votre recherche.";

  return (
    <div className={styles.wrapper}>
      <div className={styles.toolbar}>
        <div className={styles.views} role="group" aria-label="Affichage des tâches">
          <button
            type="button"
            className={`${styles.view} ${view === "list" ? styles.viewActive : ""}`}
            aria-pressed={view === "list"}
            onClick={() => setView("list")}
          >
            <Image src="/icons/list.svg" alt="" width={16} height={16} />
            Liste
          </button>
          <button
            type="button"
            className={`${styles.view} ${view === "kanban" ? styles.viewActive : ""}`}
            aria-pressed={view === "kanban"}
            onClick={() => setView("kanban")}
          >
            <Image
              src="/icons/calendar-brand.svg"
              alt=""
              width={15}
              height={16.5381}
              className={styles.mirrored}
            />
            Kanban
          </button>
        </div>
        {view === "kanban" && <SearchField value={query} onChange={setQuery} />}
      </div>

      {view === "list" ? (
        <section className={styles.panel} aria-labelledby={titleId}>
          <header className={styles.header}>
            <div className={styles.heading}>
              <h2 id={titleId} className={styles.title}>
                Mes tâches assignées
              </h2>
              <p className={styles.subtitle}>Par ordre de priorité</p>
            </div>
            <SearchField value={query} onChange={setQuery} />
          </header>

          {visibleTasks.length === 0 ? (
            <p className={styles.empty}>{emptyMessage}</p>
          ) : (
            <ul className={styles.list}>
              {visibleTasks.map((task) => (
                <li key={task.id}>
                  <AssignedTaskCard task={task} layout="list" />
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : (
        <div className={styles.board}>
          {TASK_STATUSES.map((status) => {
            const columnTasks = visibleTasks.filter((task) => task.status === status);
            const columnTitleId = `${titleId}-${status}`;

            return (
              <section key={status} className={styles.column} aria-labelledby={columnTitleId}>
                <h2 id={columnTitleId} className={styles.columnTitle}>
                  {COLUMN_LABELS[status]}
                  <span className={styles.count}>{columnTasks.length}</span>
                </h2>
                {columnTasks.length === 0 ? (
                  <p className={styles.empty}>Aucune tâche</p>
                ) : (
                  <ul className={styles.columnList}>
                    {columnTasks.map((task) => (
                      <li key={task.id}>
                        <AssignedTaskCard task={task} layout="kanban" />
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
