"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { login } from "../actions/login";
import styles from "./AuthForm.module.css";

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(login, null);

  return (
    <div className={styles.wrapper}>
      <Image
        src="/images/logo.svg"
        alt="Abricot"
        width={252}
        height={32}
        priority
        className={styles.logo}
      />

      <div className={styles.content}>
        <h1 className={styles.title}>Connexion</h1>

        <form action={formAction} className={styles.form} noValidate>
          <Input
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={state?.email}
            required
          />
          <Input
            label="Mot de passe"
            name="password"
            type="password"
            autoComplete="current-password"
            required
          />

          {state?.error && (
            <p role="alert" className={styles.error}>
              {state.error}
            </p>
          )}

          <Button type="submit" className={styles.submit} disabled={isPending}>
            {isPending ? "Connexion…" : "Se connecter"}
          </Button>
        </form>

        <Link href="/forgot-password" className={styles.link}>
          Mot de passe oublié?
        </Link>
      </div>

      <p className={styles.footer}>
        Pas encore de compte ?{" "}
        <Link href="/register" className={styles.link}>
          Créer un compte
        </Link>
      </p>
    </div>
  );
}
