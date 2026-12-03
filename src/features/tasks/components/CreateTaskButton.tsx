"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import type { ProjectPerson } from "@/types";
import { CreateTaskForm } from "./CreateTaskForm";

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
        <CreateTaskForm
          projectId={projectId}
          members={members}
          titleId={titleId}
          onCreated={() => setIsOpen(false)}
        />
      </Modal>
    </>
  );
}
