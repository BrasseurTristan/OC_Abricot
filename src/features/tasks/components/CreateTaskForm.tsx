"use client";

import Image from "next/image";
import { useActionState, useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { PersonPicker } from "@/components/ui/PersonPicker";
import { Tag } from "@/components/ui/Tag";
import type { ProjectPerson, TaskStatus } from "@/types";
import { createTask, type CreateTaskState } from "../actions/create-task";
import { TASK_FORM_STATUSES, TASK_STATUS_LABELS, TASK_STATUS_TONES } from "../task-status";
import styles from "./CreateTaskForm.module.css";

type CreateTaskFormProps = {
  projectId: string;
  members: ProjectPerson[];
  titleId: string;
  onCreated: () => void;
};

export function CreateTaskForm({ projectId, members, titleId, onCreated }: CreateTaskFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [status, setStatus] = useState<TaskStatus>("TODO");
  const [assignees, setAssignees] = useState<ProjectPerson[]>([]);
  const [query, setQuery] = useState("");
  const dueDateId = useId();
  const statusLabelId = useId();
  const [state, formAction, isPending] = useActionState(
    async (previousState: CreateTaskState, formData: FormData) => {
      const result = await createTask(projectId, previousState, formData);
      if (result?.status === "success") onCreated();
      return result;
    },
    null,
  );

  const search = query.trim().toLowerCase();
  const options = members.filter(
    (person) =>
      search === "" ||
      person.email.toLowerCase().includes(search) ||
      (person.name ?? "").toLowerCase().includes(search),
  );

  function toggleAssignee(person: ProjectPerson) {
    setAssignees((current) =>
      current.some((item) => item.id === person.id)
        ? current.filter((item) => item.id !== person.id)
        : [...current, person],
    );
  }

  const canSubmit =
    title.trim() !== "" && description.trim() !== "" && dueDate !== "" && !isPending;

  return (
    <form action={formAction} className={styles.form} noValidate>
      <div className={styles.body}>
        <h2 id={titleId} className={styles.title}>
          Créer une tâche
        </h2>
        <div className={styles.fields}>
          <Input
            label="Titre*"
            name="title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength={200}
            autoComplete="off"
            data-autofocus
            required
          />
          <Input
            label="Description*"
            name="description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            maxLength={1000}
            autoComplete="off"
            required
          />

          <div className={styles.field}>
            <label htmlFor={dueDateId} className={styles.label}>
              Échéance*
            </label>
            <div className={styles.dateControl}>
              <input
                id={dueDateId}
                type="date"
                name="dueDate"
                className={styles.date}
                value={dueDate}
                onChange={(event) => setDueDate(event.target.value)}
                required
              />
              <Image
                src="/icons/calendar-muted.svg"
                alt=""
                width={15}
                height={16.5381}
                className={styles.dateIcon}
              />
            </div>
          </div>

          <PersonPicker
            label="Assigné à :"
            name="assigneeIds"
            getValue={(person) => person.id}
            selected={assignees}
            onToggle={toggleAssignee}
            options={options}
            query={query}
            onQueryChange={setQuery}
            hint={options.length === 0 ? "Aucun membre ne correspond." : undefined}
          />

          <fieldset className={styles.statusField} aria-labelledby={statusLabelId}>
            <span id={statusLabelId} className={styles.label}>
              Statut :
            </span>
            <div className={styles.statuses}>
              {TASK_FORM_STATUSES.map((value) => (
                <label key={value} className={styles.statusOption}>
                  <input
                    type="radio"
                    name="status"
                    value={value}
                    checked={status === value}
                    onChange={() => setStatus(value)}
                    className="visually-hidden"
                  />
                  <Tag tone={TASK_STATUS_TONES[value]}>{TASK_STATUS_LABELS[value]}</Tag>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      </div>

      {state?.status === "error" && (
        <p role="alert" className={styles.error}>
          {state.message}
        </p>
      )}

      <Button type="submit" className={styles.submit} disabled={!canSubmit}>
        {isPending ? "Création…" : "+ Ajouter une tâche"}
      </Button>
    </form>
  );
}
