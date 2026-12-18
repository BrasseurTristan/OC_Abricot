"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import type { GeneratedTask } from "@/types";
import { generateTasks } from "../actions/generate-tasks";
import { saveGeneratedTasks } from "../actions/save-generated-tasks";
import { AiPromptBar } from "./AiPromptBar";
import { GeneratedTaskCard } from "./GeneratedTaskCard";
import styles from "./AiAssistant.module.css";

const NETWORK_ERROR = "Connexion impossible. Vérifiez votre réseau et réessayez.";

type DraftTask = GeneratedTask & { id: string };

type AiAssistantProps = {
  projectId: string;
  titleId: string;
  onDone: () => void;
};

function withIds(tasks: GeneratedTask[]): DraftTask[] {
  return tasks.map((task) => ({ ...task, id: crypto.randomUUID() }));
}

function withoutIds(tasks: DraftTask[]): GeneratedTask[] {
  return tasks.map(({ title, description, priority }) => ({ title, description, priority }));
}

export function AiAssistant({ projectId, titleId, onDone }: AiAssistantProps) {
  const [tasks, setTasks] = useState<DraftTask[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const hasTasks = tasks.length > 0;

  async function handleGenerate(prompt: string): Promise<boolean> {
    setIsGenerating(true);
    setError(null);
    try {
      const result = await generateTasks(projectId, prompt, withoutIds(tasks));
      if (result.status === "error") {
        setError(result.message);
        return false;
      }
      setTasks(withIds(result.tasks));
      return true;
    } catch {
      setError(NETWORK_ERROR);
      return false;
    } finally {
      setIsGenerating(false);
    }
  }

  async function handleSave() {
    setIsSaving(true);
    setError(null);
    try {
      const result = await saveGeneratedTasks(projectId, withoutIds(tasks));
      if (result.status === "success") {
        onDone();
        return;
      }
      setTasks((current) => current.slice(result.created));
      setError(result.message);
    } catch {
      setError(NETWORK_ERROR);
    } finally {
      setIsSaving(false);
    }
  }

  function updateTask(id: string, updated: GeneratedTask) {
    setTasks((current) => current.map((task) => (task.id === id ? { ...updated, id } : task)));
  }

  function deleteTask(id: string) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  return (
    <div className={styles.assistant}>
      <div className={styles.body}>
        <h2 id={titleId} className={styles.title}>
          <Image src="/icons/sparkle-accent.svg" alt="" width={18} height={18} />
          {hasTasks ? "Vos tâches…" : "Créer une tâche"}
        </h2>

        {hasTasks && (
          <ul className={styles.list}>
            {tasks.map((task) => (
              <GeneratedTaskCard
                key={task.id}
                task={task}
                onChange={(updated) => updateTask(task.id, updated)}
                onDelete={() => deleteTask(task.id)}
              />
            ))}
          </ul>
        )}

        {isGenerating && (
          <p role="status" className={styles.status}>
            Génération en cours…
          </p>
        )}
        {error && (
          <p role="alert" className={styles.error}>
            {error}
          </p>
        )}

        {hasTasks && (
          <Button
            type="button"
            className={styles.save}
            onClick={handleSave}
            disabled={isSaving || isGenerating}
          >
            {isSaving ? "Ajout…" : "+ Ajouter les tâches"}
          </Button>
        )}
      </div>

      <div className={hasTasks ? `${styles.footer} ${styles.separated}` : styles.footer}>
        <AiPromptBar onSubmit={handleGenerate} isPending={isGenerating || isSaving} />
      </div>
    </div>
  );
}
