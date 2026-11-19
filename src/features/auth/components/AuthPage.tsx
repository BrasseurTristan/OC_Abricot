import Image from "next/image";
import styles from "./AuthPage.module.css";

type AuthPageProps = {
  illustration: string;
  children: React.ReactNode;
};

export function AuthPage({ illustration, children }: AuthPageProps) {
  return (
    <div className={styles.shell}>
      <main className={styles.panel}>{children}</main>
      <div className={styles.illustration}>
        <Image src={illustration} alt="" fill sizes="61vw" priority className={styles.image} />
      </div>
    </div>
  );
}
