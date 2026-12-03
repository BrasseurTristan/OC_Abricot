"use client";

import { useActionState, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { createProject, type CreateProjectState } from "../actions/create-project";
import { ContributorPicker } from "./ContributorPicker";
import styles from "./CreateProjectForm.module.css";

type CreateProjectFormProps = {
  titleId: string;
  onCreated: () => void;
};

export function CreateProjectForm({ titleId, onCreated }: CreateProjectFormProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [state, formAction, isPending] = useActionState(
    async (previousState: CreateProjectState, formData: FormData) => {
      const result = await createProject(previousState, formData);
      if (result?.status === "success") onCreated();
      return result;
    },
    null,
  );

  const canSubmit = name.trim() !== "" && description.trim() !== "" && !isPending;

  return (
    <form action={formAction} className={styles.form} noValidate>
      <div className={styles.body}>
        <h2 id={titleId} className={styles.title}>
          Créer un projet
        </h2>
        <div className={styles.fields}>
          <Input
            label="Titre*"
            name="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={100}
            autoComplete="off"
            data-autofocus
            required
          />
          <Input
            label="Description*"
            name="description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            maxLength={500}
            autoComplete="off"
            required
          />
          <ContributorPicker />
        </div>
      </div>

      {state?.status === "error" && (
        <p role="alert" className={styles.error}>
          {state.message}
        </p>
      )}

      <Button type="submit" className={styles.submit} disabled={!canSubmit}>
        {isPending ? "Création…" : "Ajouter un projet"}
      </Button>
    </form>
  );
}
