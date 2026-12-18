"use client";

import Image from "next/image";
import { useState } from "react";
import type { GeneratedTask } from "@/types";
import styles from "./GeneratedTaskCard.module.css";

type GeneratedTaskCardProps = {
  task: GeneratedTask;
  onChange: (task: GeneratedTask) => void;
  onDelete: () => void;
};

export function GeneratedTaskCard({ task, onChange, onDelete }: GeneratedTaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const canSave = title.trim().length >= 2;

  function startEditing() {
    setTitle(task.title);
    setDescription(task.description);
    setIsEditing(true);
  }

  function save() {
    onChange({ ...task, title: title.trim(), description: description.trim() });
    setIsEditing(false);
  }

  if (isEditing) {
    return (
      <li className={styles.card}>
        <input
          className={`${styles.field} ${styles.titleInput}`}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          aria-label="Titre de la tâche"
          maxLength={200}
        />
        <textarea
          className={`${styles.field} ${styles.descriptionInput}`}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          aria-label="Description de la tâche"
          maxLength={1000}
          rows={3}
        />
        <div className={styles.actions}>
          <button type="button" className={styles.action} onClick={() => setIsEditing(false)}>
            Annuler
          </button>
          <span aria-hidden="true">|</span>
          <button type="button" className={styles.action} onClick={save} disabled={!canSave}>
            Valider
          </button>
        </div>
      </li>
    );
  }

  return (
    <li className={styles.card}>
      <h3 className={styles.title}>{task.title}</h3>
      {task.description && <p className={styles.description}>{task.description}</p>}
      <div className={styles.actions}>
        <button
          type="button"
          className={styles.action}
          onClick={onDelete}
          aria-label={`Supprimer « ${task.title} »`}
        >
          <Image src="/icons/trash.svg" alt="" width={14} height={14} />
          Supprimer
        </button>
        <span aria-hidden="true">|</span>
        <button
          type="button"
          className={styles.action}
          onClick={startEditing}
          aria-label={`Modifier « ${task.title} »`}
        >
          <Image src="/icons/edit.svg" alt="" width={14} height={14} />
          Modifier
        </button>
      </div>
    </li>
  );
}
