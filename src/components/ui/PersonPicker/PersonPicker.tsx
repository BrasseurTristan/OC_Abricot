"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { getInitials } from "@/lib/user/initials";
import styles from "./PersonPicker.module.css";

export type Person = {
  id: string;
  email: string;
  name: string | null;
};

type PersonPickerProps = {
  label: string;
  name: string;
  getValue: (person: Person) => string;
  selected: Person[];
  onToggle: (person: Person) => void;
  options: Person[];
  query: string;
  onQueryChange: (query: string) => void;
  hint?: string;
};

export function PersonPicker({
  label,
  name,
  getValue,
  selected,
  onToggle,
  options,
  query,
  onQueryChange,
  hint,
}: PersonPickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const labelId = useId();
  const panelId = useId();
  const valueId = useId();

  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isOpen]);

  const visibleOptions = [
    ...selected,
    ...options.filter((person) => !selected.some((item) => item.id === person.id)),
  ];
  const summary = selected.map((person) => person.name ?? person.email).join(", ");

  return (
    <div
      ref={containerRef}
      className={styles.field}
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          event.preventDefault();
          event.stopPropagation();
          setIsOpen(false);
        }
      }}
    >
      <span id={labelId} className={styles.label}>
        {label}
      </span>

      <button
        type="button"
        className={styles.trigger}
        aria-labelledby={`${labelId} ${valueId}`}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span id={valueId} className={summary ? styles.value : styles.placeholder}>
          {summary || "Choisir un ou plusieurs collaborateurs"}
        </span>
        <Image
          src="/icons/chevron.svg"
          alt=""
          width={16.7071}
          height={9.06066}
          className={isOpen ? undefined : styles.chevronDown}
        />
      </button>

      {selected.map((person) => (
        <input key={person.id} type="hidden" name={name} value={getValue(person)} />
      ))}

      {isOpen && (
        <div id={panelId} className={styles.panel}>
          <input
            type="search"
            className={styles.search}
            placeholder="Rechercher par nom ou email"
            aria-label="Rechercher un collaborateur"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            autoFocus
          />

          {visibleOptions.length > 0 && (
            <ul className={styles.options}>
              {visibleOptions.map((person) => (
                <li key={person.id}>
                  <label className={styles.option}>
                    <input
                      type="checkbox"
                      checked={selected.some((item) => item.id === person.id)}
                      onChange={() => onToggle(person)}
                    />
                    <Avatar initials={getInitials(person)} tone="neutral" />
                    <span className={styles.identity}>
                      <span className={styles.name}>{person.name ?? person.email}</span>
                      {person.name && <span className={styles.email}>{person.email}</span>}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          )}

          {hint && (
            <p className={styles.hint} aria-live="polite">
              {hint}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
