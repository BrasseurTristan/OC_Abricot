"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { AiAssistant } from "./AiAssistant";

type AiAssistantButtonProps = {
  projectId: string;
  className?: string;
};

export function AiAssistantButton({ projectId, className }: AiAssistantButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const titleId = useId();

  return (
    <>
      <Button type="button" variant="brand" className={className} onClick={() => setIsOpen(true)}>
        <Image src="/icons/sparkle.svg" alt="" width={18.2961} height={18.2961} />
        IA
      </Button>
      <Modal open={isOpen} onClose={() => setIsOpen(false)} labelledBy={titleId} flush>
        <AiAssistant projectId={projectId} titleId={titleId} onDone={() => setIsOpen(false)} />
      </Modal>
    </>
  );
}
