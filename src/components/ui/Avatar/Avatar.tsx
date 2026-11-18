import styles from "./Avatar.module.css";

type AvatarProps = {
  initials: string;
  size?: "sm" | "lg";
  className?: string;
};

export function Avatar({ initials, size = "sm", className }: AvatarProps) {
  return (
    <span className={[styles.avatar, styles[size], className].filter(Boolean).join(" ")}>
      {initials}
    </span>
  );
}
