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
  const { firstName, lastName } = splitName(account.name);

  return (
    <section className={styles.card}>
      <header className={styles.heading}>
        <h1 className={styles.title}>Mon compte</h1>
        <p className={styles.subtitle}>{account.name}</p>
      </header>

      <form action={updateAccount} className={styles.form}>
        <div className={styles.fields}>
          <Input
            label="Nom"
            name="lastName"
            defaultValue={lastName}
            autoComplete="family-name"
            required
          />
          <Input
            label="Prénom"
            name="firstName"
            defaultValue={firstName}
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
