"use client";

import { useId, useState } from "react";
import { Modal } from "@/components/ui/Modal";
import type { Project } from "@/types";
import { ProjectForm } from "./ProjectForm";

type EditProjectButtonProps = {
  project: Project;
  className?: string;
};

export function EditProjectButton({ project, className }: EditProjectButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const titleId = useId();

  return (
    <>
      <button type="button" className={className} onClick={() => setIsOpen(true)}>
        Modifier
      </button>
      <Modal open={isOpen} onClose={() => setIsOpen(false)} labelledBy={titleId}>
        <ProjectForm titleId={titleId} project={project} onDone={() => setIsOpen(false)} />
      </Modal>
    </>
  );
}
