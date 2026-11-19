import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { register } from "../actions/register";
import styles from "./AuthForm.module.css";

export function RegisterForm() {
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
        <h1 className={styles.title}>Inscription</h1>

        <form action={register} className={styles.form}>
          <Input label="Email" name="email" type="email" autoComplete="email" required />
          <Input
            label="Mot de passe"
            name="password"
            type="password"
            autoComplete="new-password"
            required
          />
          <Button type="submit" className={styles.submit}>
            S’inscrire
          </Button>
        </form>
      </div>

      <p className={styles.footer}>
        Déjà inscrit ?{" "}
        <Link href="/login" className={styles.link}>
          Se connecter
        </Link>
      </p>
    </div>
  );
}
