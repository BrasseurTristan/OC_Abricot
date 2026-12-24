import Link from "next/link";
import styles from "./Button.module.css";

export function ButtonLink({ className, ...props }: React.ComponentProps<typeof Link>) {
  return (
    <Link
      className={[styles.button, styles.primary, className].filter(Boolean).join(" ")}
      {...props}
    />
  );
}
