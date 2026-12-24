"use client";

import { useActionState, useState } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { getInitials } from "@/lib/user/initials";
import type { User } from "@/types";
import { createComment } from "../actions/create-comment";
import type { TaskFormState } from "../actions/task-form-data";
import { COMMENT_MAX_LENGTH } from "../comment-rules";
import styles from "./CommentForm.module.css";

type CommentFormProps = {
  projectId: string;
  taskId: string;
  currentUser: User;
};

export function CommentForm({ projectId, taskId, currentUser }: CommentFormProps) {
  const [content, setContent] = useState("");
  const [state, formAction, isPending] = useActionState(
    async (previousState: TaskFormState, formData: FormData) => {
      const result = await createComment(projectId, taskId, previousState, formData);
      if (result?.status === "success") setContent("");
      return result;
    },
    null,
  );

  return (
    <form action={formAction} className={styles.form}>
      <div className={styles.row}>
        <Avatar initials={getInitials(currentUser)} />
        <textarea
          name="content"
          className={styles.input}
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="Ajouter un commentaire..."
          aria-label="Ajouter un commentaire"
          maxLength={COMMENT_MAX_LENGTH}
          readOnly={isPending}
          required
        />
      </div>

      {state?.status === "error" && (
        <p role="alert" className={styles.error}>
          {state.message}
        </p>
      )}

      <Button
        type="submit"
        className={styles.submit}
        disabled={content.trim() === "" || isPending}
      >
        {isPending ? "Envoi…" : "Envoyer"}
      </Button>
    </form>
  );
}
