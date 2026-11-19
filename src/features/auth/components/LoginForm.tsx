import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { login } from "../actions/login";
import styles from "./AuthForm.module.css";

export function LoginForm() {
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

        <form action={login} className={styles.form}>
          <Input label="Email" name="email" type="email" autoComplete="email" required />
          <Input
            label="Mot de passe"
            name="password"
            type="password"
            autoComplete="current-password"
            required
          />
          <Button type="submit" className={styles.submit}>
            Se connecter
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
