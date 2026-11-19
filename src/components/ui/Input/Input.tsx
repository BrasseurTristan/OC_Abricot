import { useId } from "react";
import styles from "./Input.module.css";

type InputProps = React.ComponentProps<"input"> & {
  label: string;
};

export function Input({ label, id, className, ...props }: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div className={[styles.field, className].filter(Boolean).join(" ")}>
      <label htmlFor={inputId} className={styles.label}>
        {label}
      </label>
      <input id={inputId} className={styles.input} {...props} />
    </div>
  );
}
