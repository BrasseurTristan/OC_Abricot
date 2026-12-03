"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { getInitials } from "@/lib/user/initials";
import type { ProjectPerson } from "@/types";
import styles from "./ContributorPicker.module.css";

const MIN_QUERY_LENGTH = 2;
const SEARCH_DELAY_MS = 250;

type SearchResponse = {
  users: ProjectPerson[];
};

export function ContributorPicker() {
  const [selected, setSelected] = useState<ProjectPerson[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ProjectPerson[]>([]);
  const [searchedQuery, setSearchedQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const labelId = useId();
  const panelId = useId();
  const valueId = useId();

  const trimmedQuery = query.trim();
  const canSearch = trimmedQuery.length >= MIN_QUERY_LENGTH;

  useEffect(() => {
    if (!canSearch) return;

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const response = await fetch(
          `/api/users/search?query=${encodeURIComponent(trimmedQuery)}`,
          { signal: controller.signal },
        );
        const data = (await response.json()) as SearchResponse;
        setResults(data.users);
      } catch {
        if (controller.signal.aborted) return;
        setResults([]);
      }
      setSearchedQuery(trimmedQuery);
    }, SEARCH_DELAY_MS);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [canSearch, trimmedQuery]);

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

  const isSearching = canSearch && searchedQuery !== trimmedQuery;
  const visibleResults = canSearch && !isSearching ? results : [];
  const options = [
    ...selected,
    ...visibleResults.filter((user) => !selected.some((item) => item.id === user.id)),
  ];

  let hint = "";
  if (!canSearch) {
    hint = `Saisissez au moins ${MIN_QUERY_LENGTH} caractères pour rechercher.`;
  } else if (isSearching) {
    hint = "Recherche…";
  } else if (visibleResults.length === 0) {
    hint = "Aucun utilisateur trouvé.";
  }

  function toggle(user: ProjectPerson) {
    setSelected((current) =>
      current.some((item) => item.id === user.id)
        ? current.filter((item) => item.id !== user.id)
        : [...current, user],
    );
  }

  const summary = selected.map((user) => user.name ?? user.email).join(", ");

  return (
    <div
      ref={containerRef}
      className={styles.field}
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          event.preventDefault();
          setIsOpen(false);
        }
      }}
    >
      <span id={labelId} className={styles.label}>
        Contributeurs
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

      {selected.map((user) => (
        <input key={user.id} type="hidden" name="contributors" value={user.email} />
      ))}

      {isOpen && (
        <div id={panelId} className={styles.panel}>
          <input
            type="search"
            className={styles.search}
            placeholder="Rechercher par nom ou email"
            aria-label="Rechercher un collaborateur"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            autoFocus
          />

          {options.length > 0 && (
            <ul className={styles.options}>
              {options.map((user) => (
                <li key={user.id}>
                  <label className={styles.option}>
                    <input
                      type="checkbox"
                      checked={selected.some((item) => item.id === user.id)}
                      onChange={() => toggle(user)}
                    />
                    <Avatar initials={getInitials(user)} tone="neutral" />
                    <span className={styles.identity}>
                      <span className={styles.name}>{user.name ?? user.email}</span>
                      {user.name && <span className={styles.email}>{user.email}</span>}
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
