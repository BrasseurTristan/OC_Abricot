import styles from "./Tag.module.css";

type TagProps = {
  children: React.ReactNode;
  className?: string;
};

export function Tag({ children, className }: TagProps) {
  return <span className={[styles.tag, className].filter(Boolean).join(" ")}>{children}</span>;
}
