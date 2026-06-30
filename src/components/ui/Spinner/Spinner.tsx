"use client";

import styles from "./Spinner.module.css";

interface SpinnerProps {
  size?: number; // tamanho em pixels
  color?: string; // opcional, cor do spinner
}

export default function Spinner({
  size = 24,
  color = "var(--primary-color)",
}: SpinnerProps) {
  return (
    <div
      className={styles.spinner}
      style={{
        width: size,
        height: size,
        borderColor: `${color} transparent transparent transparent`,
      }}
    />
  );
}
