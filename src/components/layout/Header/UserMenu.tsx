"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Avatar } from "@/components/ui/Avatar";
import styles from "./UserMenu.module.css";

type UserMenuProps = {
  initials: string;
  logoutAction: () => Promise<void>;
};

export function UserMenu({ initials, logoutAction }: UserMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  function handleBlur(event: React.FocusEvent<HTMLDivElement>) {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
      setIsOpen(false);
    }
  }

  return (
    <div ref={containerRef} className={styles.container} onBlur={handleBlur}>
      <button
        ref={triggerRef}
        type="button"
        className={styles.trigger}
        aria-label={`${initials}, menu du compte`}
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen((open) => !open)}
      >
        <Avatar initials={initials} size="lg" />
      </button>

      {isOpen && (
        <div id={menuId} className={styles.menu}>
          <Link href="/account" className={styles.item} onClick={() => setIsOpen(false)}>
            Mon compte
          </Link>
          <form action={logoutAction}>
            <button type="submit" className={styles.item}>
              Se déconnecter
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export function UserMenuPlaceholder() {
  return (
    <div className={styles.container}>
      <span className={styles.trigger} aria-hidden="true">
        <Avatar initials="" size="lg" />
      </span>
    </div>
  );
}
