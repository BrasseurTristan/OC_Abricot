"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import styles from "./Modal.module.css";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  flush?: boolean;
  children: React.ReactNode;
};

export function Modal({ open, onClose, labelledBy, flush = false, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      dialog.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby={labelledBy}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className={flush ? `${styles.content} ${styles.flush}` : styles.content}>
        <button type="button" className={styles.close} aria-label="Fermer" onClick={onClose}>
          <Image src="/icons/close.svg" alt="" width={14.3339} height={14.3339} />
        </button>
        {open && children}
      </div>
    </dialog>
  );
}
