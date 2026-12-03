import styles from "./Avatar.module.css";

type AvatarProps = {
  initials: string;
  size?: "sm" | "lg";
  tone?: "brand" | "neutral";
  className?: string;
};

export function Avatar({ initials, size = "sm", tone = "brand", className }: AvatarProps) {
  return (
    <span
      className={[styles.avatar, styles[size], styles[tone], className].filter(Boolean).join(" ")}
    >
      {initials}
    </span>
  );
}
