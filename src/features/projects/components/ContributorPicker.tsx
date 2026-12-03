"use client";

import { useEffect, useState } from "react";
import { PersonPicker } from "@/components/ui/PersonPicker";
import type { ProjectPerson } from "@/types";

const MIN_QUERY_LENGTH = 2;
const SEARCH_DELAY_MS = 250;

type SearchResponse = {
  users: ProjectPerson[];
};

type ContributorPickerProps = {
  initialSelected?: ProjectPerson[];
  excludedIds?: string[];
};

export function ContributorPicker({
  initialSelected = [],
  excludedIds = [],
}: ContributorPickerProps) {
  const [selected, setSelected] = useState<ProjectPerson[]>(initialSelected);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ProjectPerson[]>([]);
  const [searchedQuery, setSearchedQuery] = useState("");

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

  const isSearching = canSearch && searchedQuery !== trimmedQuery;
  const visibleResults =
    canSearch && !isSearching ? results.filter((user) => !excludedIds.includes(user.id)) : [];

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

  const removed = initialSelected.filter((user) => !selected.some((item) => item.id === user.id));

  return (
    <>
      <PersonPicker
        label="Contributeurs"
        name="contributors"
        getValue={(user) => user.email}
        selected={selected}
        onToggle={toggle}
        options={visibleResults}
        query={query}
        onQueryChange={setQuery}
        hint={hint}
      />
      {removed.map((user) => (
        <input key={user.id} type="hidden" name="removedContributors" value={user.id} />
      ))}
    </>
  );
}
