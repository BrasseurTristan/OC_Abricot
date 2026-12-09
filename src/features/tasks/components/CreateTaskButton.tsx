"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import type { ProjectPerson } from "@/types";
import { TaskForm } from "./TaskForm";

type CreateTaskButtonProps = {
  projectId: string;
  members: ProjectPerson[];
  className?: string;
};

export function CreateTaskButton({ projectId, members, className }: CreateTaskButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const titleId = useId();

  return (
    <>
      <Button type="button" className={className} onClick={() => setIsOpen(true)}>
        Créer une tâche
      </Button>
      <Modal open={isOpen} onClose={() => setIsOpen(false)} labelledBy={titleId}>
        <TaskForm
          projectId={projectId}
          members={members}
          titleId={titleId}
          onDone={() => setIsOpen(false)}
        />
      </Modal>
    </>
  );
}
