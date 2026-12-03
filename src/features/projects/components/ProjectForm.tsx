"use client";

import { useActionState, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import type { Project } from "@/types";
import { createProject } from "../actions/create-project";
import type { ProjectFormState } from "../actions/project-form-state";
import { updateProject } from "../actions/update-project";
import { ContributorPicker } from "./ContributorPicker";
import styles from "./ProjectForm.module.css";

type ProjectFormProps = {
  titleId: string;
  onDone: () => void;
  project?: Project;
};

export function ProjectForm({ titleId, onDone, project }: ProjectFormProps) {
  const [name, setName] = useState(project?.name ?? "");
  const [description, setDescription] = useState(project?.description ?? "");
  const [state, formAction, isPending] = useActionState(
    async (previousState: ProjectFormState, formData: FormData) => {
      const result = project
        ? await updateProject(project.id, previousState, formData)
        : await createProject(previousState, formData);
      if (result?.status === "success") onDone();
      return result;
    },
    null,
  );

  const contributors = project
    ? project.members.map((member) => member.user).filter((user) => user.id !== project.owner.id)
    : [];
  const canSubmit = name.trim() !== "" && description.trim() !== "" && !isPending;

  let submitLabel = project ? "Enregistrer" : "Ajouter un projet";
  if (isPending) submitLabel = project ? "Enregistrement…" : "Création…";

  return (
    <form action={formAction} className={styles.form} noValidate>
      <div className={styles.body}>
        <h2 id={titleId} className={styles.title}>
          {project ? "Modifier un projet" : "Créer un projet"}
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
          <ContributorPicker
            initialSelected={contributors}
            excludedIds={project ? [project.owner.id] : []}
          />
        </div>
      </div>

      {state?.status === "error" && (
        <p role="alert" className={styles.error}>
          {state.message}
        </p>
      )}

      <Button type="submit" className={styles.submit} disabled={!canSubmit}>
        {submitLabel}
      </Button>
    </form>
  );
}
