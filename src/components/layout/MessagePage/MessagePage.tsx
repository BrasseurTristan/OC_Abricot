import Image from "next/image";
import styles from "./MessagePage.module.css";

type MessagePageProps = {
  code?: string;
  title: string;
  description: string;
  children: React.ReactNode;
  fullPage?: boolean;
};

export function MessagePage({
  code,
  title,
  description,
  children,
  fullPage = false,
}: MessagePageProps) {
  return (
    <main className={fullPage ? `${styles.page} ${styles.fullPage}` : styles.page}>
      {fullPage && (
        <Image
          src="/images/logo.svg"
          alt="Abricot"
          width={252}
          height={32}
          className={styles.logo}
        />
      )}
      <div className={styles.message}>
        {code && <p className={styles.code}>{code}</p>}
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.description}>{description}</p>
        {children}
      </div>
    </main>
  );
}
