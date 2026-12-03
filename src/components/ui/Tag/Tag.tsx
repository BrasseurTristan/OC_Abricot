import styles from "./Tag.module.css";

type TagProps = {
  children: React.ReactNode;
  tone?: "brand" | "neutral" | "danger" | "warning" | "success";
  className?: string;
};

export function Tag({ children, tone = "brand", className }: TagProps) {
  return (
    <span className={[styles.tag, styles[tone], className].filter(Boolean).join(" ")}>
      {children}
    </span>
  );
}
