"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, useTransition } from "react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import type { ProjectPerson, Task } from "@/types";
import { deleteTask } from "../actions/delete-task";
import { TaskForm } from "./TaskForm";
import styles from "./TaskActions.module.css";

type TaskActionsProps = {
  task: Task;
  projectId: string;
  members: ProjectPerson[];
};

export function TaskActions({ task, projectId, members }: TaskActionsProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [dialog, setDialog] = useState<"edit" | "delete" | null>(null);
  const [error, setError] = useState("");
  const [isDeleting, startDeleting] = useTransition();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const editTitleId = useId();
  const deleteTitleId = useId();

  useEffect(() => {
    if (!isMenuOpen) return;

    wrapperRef.current?.querySelector<HTMLElement>("[role=menuitem]")?.focus();

    function handlePointerDown(event: PointerEvent) {
      if (!wrapperRef.current?.contains(event.target as Node)) setIsMenuOpen(false);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setIsMenuOpen(false);
      wrapperRef.current?.querySelector<HTMLElement>("[aria-haspopup]")?.focus();
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  function open(next: "edit" | "delete") {
    setIsMenuOpen(false);
    setError("");
    setDialog(next);
  }

  function confirmDelete() {
    startDeleting(async () => {
      const result = await deleteTask(projectId, task.id);
      if (result?.status === "error") {
        setError(result.message);
        return;
      }
      setDialog(null);
    });
  }

  return (
    <div ref={wrapperRef} className={styles.wrapper}>
      <button
        type="button"
        className={styles.trigger}
        aria-label={`Actions de la tâche ${task.title}`}
        aria-haspopup="menu"
        aria-expanded={isMenuOpen}
        aria-controls={menuId}
        onClick={() => setIsMenuOpen((current) => !current)}
      >
        <Image src="/icons/more.svg" alt="" width={57} height={57} />
      </button>

      {isMenuOpen && (
        <ul id={menuId} role="menu" className={styles.menu}>
          <li role="none">
            <button
              type="button"
              role="menuitem"
              className={styles.item}
              onClick={() => open("edit")}
            >
              Modifier
            </button>
          </li>
          <li role="none">
            <button
              type="button"
              role="menuitem"
              className={`${styles.item} ${styles.danger}`}
              onClick={() => open("delete")}
            >
              Supprimer
            </button>
          </li>
        </ul>
      )}

      <Modal open={dialog === "edit"} onClose={() => setDialog(null)} labelledBy={editTitleId}>
        <TaskForm
          projectId={projectId}
          members={members}
          titleId={editTitleId}
          task={task}
          onDone={() => setDialog(null)}
        />
      </Modal>

      <Modal open={dialog === "delete"} onClose={() => setDialog(null)} labelledBy={deleteTitleId}>
        <div className={styles.confirm}>
          <h2 id={deleteTitleId} className={styles.confirmTitle}>
            Supprimer la tâche ?
          </h2>
          <p className={styles.confirmText}>
            La tâche « {task.title} » et ses commentaires seront définitivement supprimés.
          </p>
          {error && (
            <p role="alert" className={styles.error}>
              {error}
            </p>
          )}
          <div className={styles.confirmActions}>
            <Button type="button" variant="outline" onClick={() => setDialog(null)} data-autofocus>
              Annuler
            </Button>
            <Button type="button" onClick={confirmDelete} disabled={isDeleting}>
              {isDeleting ? "Suppression…" : "Supprimer"}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
