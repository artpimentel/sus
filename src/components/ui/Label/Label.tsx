"use client";

import { ReactNode } from "react";
import styles from "./Label.module.css";

interface LabelProps {
  label: string;
  children: ReactNode;
  htmlFor?: string;
  required?: boolean;
}

export default function Label({
  label,
  children,
  htmlFor,
  required,
}: LabelProps) {
  return (
    <label className={styles.label} htmlFor={htmlFor}>
      <span className={styles.text}>
        {label}
        {required && <span className={styles.required}> *</span>}
      </span>

      {children}
    </label>
  );
}
