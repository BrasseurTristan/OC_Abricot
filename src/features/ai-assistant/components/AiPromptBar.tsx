"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./AiPromptBar.module.css";

const PROMPT_MAX_LENGTH = 1000;

type AiPromptBarProps = {
  onSubmit: (prompt: string) => Promise<boolean>;
  isPending: boolean;
};

export function AiPromptBar({ onSubmit, isPending }: AiPromptBarProps) {
  const [prompt, setPrompt] = useState("");
  const canSubmit = prompt.trim() !== "" && !isPending;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit) return;

    const succeeded = await onSubmit(prompt.trim());
    if (succeeded) setPrompt("");
  }

  return (
    <form className={styles.bar} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        value={prompt}
        onChange={(event) => setPrompt(event.target.value)}
        placeholder="Décrivez les tâches que vous souhaitez ajouter…"
        aria-label="Décrivez les tâches que vous souhaitez ajouter"
        maxLength={PROMPT_MAX_LENGTH}
        readOnly={isPending}
        data-autofocus
      />
      <button
        type="submit"
        className={styles.send}
        disabled={!canSubmit}
        aria-label="Générer les tâches"
      >
        <Image src="/icons/sparkle.svg" alt="" width={10} height={10} />
      </button>
    </form>
  );
}
