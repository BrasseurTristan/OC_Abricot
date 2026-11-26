"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import type { User } from "@/types";
import { updateAccount } from "../actions/update-account";
import styles from "./AccountForm.module.css";

type AccountFormProps = {
  account: User;
};

function splitName(name: string | null) {
  const [firstName = "", ...rest] = (name ?? "").trim().split(/\s+/);
  return { firstName, lastName: rest.join(" ") };
}

export function AccountForm({ account }: AccountFormProps) {
  const [state, formAction, isPending] = useActionState(updateAccount, null);
  const values = state?.values ?? { ...splitName(account.name), email: account.email };

  return (
    <section className={styles.card}>
      <header className={styles.heading}>
        <h1 className={styles.title}>Mon compte</h1>
        <p className={styles.subtitle}>{account.name}</p>
      </header>

      <form action={formAction} className={styles.form} noValidate>
        <div className={styles.fields}>
          <Input
            label="Nom"
            name="lastName"
            defaultValue={values.lastName}
            autoComplete="family-name"
            required
          />
          <Input
            label="Prénom"
            name="firstName"
            defaultValue={values.firstName}
            autoComplete="given-name"
            required
          />
          <Input
            label="Email"
            name="email"
            type="email"
            defaultValue={values.email}
            autoComplete="email"
            required
          />
          <Input
            label="Mot de passe actuel"
            name="currentPassword"
            type="password"
            placeholder="••••••••••••"
            autoComplete="current-password"
          />
          <Input
            label="Nouveau mot de passe"
            name="newPassword"
            type="password"
            placeholder="••••••••••••"
            autoComplete="new-password"
          />
        </div>

        {state && (
          <p
            role={state.status === "error" ? "alert" : "status"}
            className={state.status === "error" ? styles.error : styles.success}
          >
            {state.message}
          </p>
        )}

        <Button type="submit" className={styles.submit} disabled={isPending}>
          {isPending ? "Enregistrement…" : "Modifier les informations"}
        </Button>
      </form>
    </section>
  );
}
