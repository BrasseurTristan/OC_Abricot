import Image from "next/image";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <Image src="/images/logo-black.svg" alt="Abricot" width={101} height={13} />
      <p className={styles.copyright}>Abricot 2025</p>
    </footer>
  );
}
