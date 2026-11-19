import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { updateAccount } from "../actions/update-account";
import type { Account } from "../types";
import styles from "./AccountForm.module.css";

type AccountFormProps = {
  account: Account;
};

export function AccountForm({ account }: AccountFormProps) {
  return (
    <section className={styles.card}>
      <header className={styles.heading}>
        <h1 className={styles.title}>Mon compte</h1>
        <p className={styles.subtitle}>
          {account.firstName} {account.lastName}
        </p>
      </header>

      <form action={updateAccount} className={styles.form}>
        <div className={styles.fields}>
          <Input
            label="Nom"
            name="lastName"
            defaultValue={account.lastName}
            autoComplete="family-name"
            required
          />
          <Input
            label="Prénom"
            name="firstName"
            defaultValue={account.firstName}
            autoComplete="given-name"
            required
          />
          <Input
            label="Email"
            name="email"
            type="email"
            defaultValue={account.email}
            autoComplete="email"
            required
          />
          <Input
            label="Mot de passe"
            name="password"
            type="password"
            placeholder="••••••••••••"
            autoComplete="new-password"
          />
        </div>

        <Button type="submit" className={styles.submit}>
          Modifier les informations
        </Button>
      </form>
    </section>
  );
}
