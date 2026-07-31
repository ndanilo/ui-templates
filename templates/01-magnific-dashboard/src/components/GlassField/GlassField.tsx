import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from "react";
import styles from "./GlassField.module.css";

type GlassInputProps = {
  label: string;
  hideLabel?: boolean;
  leading?: ReactNode;
  trailing?: ReactNode;
} & InputHTMLAttributes<HTMLInputElement>;

export function GlassInput({
  label,
  hideLabel = false,
  leading,
  trailing,
  className,
  id,
  ...rest
}: GlassInputProps) {
  const fieldId = id ?? rest.name ?? label.toLowerCase().replace(/\s+/g, "-");
  return (
    <label className={[styles.field, className].filter(Boolean).join(" ")} htmlFor={fieldId}>
      <span className={hideLabel ? "visuallyHidden" : styles.label}>{label}</span>
      <span className={styles.control}>
        {leading}
        <input id={fieldId} className={styles.input} {...rest} />
        {trailing}
      </span>
    </label>
  );
}

type GlassSelectProps = {
  label: string;
  hideLabel?: boolean;
  children: ReactNode;
} & SelectHTMLAttributes<HTMLSelectElement>;

export function GlassSelect({
  label,
  hideLabel = false,
  children,
  className,
  id,
  ...rest
}: GlassSelectProps) {
  const fieldId = id ?? rest.name ?? label.toLowerCase().replace(/\s+/g, "-");
  return (
    <label className={[styles.field, className].filter(Boolean).join(" ")} htmlFor={fieldId}>
      <span className={hideLabel ? "visuallyHidden" : styles.label}>{label}</span>
      <span className={styles.control}>
        <select id={fieldId} className={styles.select} {...rest}>
          {children}
        </select>
      </span>
    </label>
  );
}
