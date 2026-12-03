"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { ProjectForm } from "./ProjectForm";

export function CreateProjectButton() {
  const [isOpen, setIsOpen] = useState(false);
  const titleId = useId();

  return (
    <>
      <Button type="button" onClick={() => setIsOpen(true)}>
        + Créer un projet
      </Button>
      <Modal open={isOpen} onClose={() => setIsOpen(false)} labelledBy={titleId}>
        <ProjectForm titleId={titleId} onDone={() => setIsOpen(false)} />
      </Modal>
    </>
  );
}
