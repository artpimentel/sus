"use client";

import type { ReactNode, CSSProperties } from "react";

import styles from "./Card.module.css";

interface CardProps {
  children: ReactNode;

  // Header
  title?: string;
  description?: string;
  actions?: ReactNode;

  // Aparência
  size?: "small" | "medium" | "large";
  backgroundColor?: string;
  animated?: boolean;

  className?: string;
}

export default function Card({
  children,
  title,
  description,
  actions,
  size = "medium",
  backgroundColor = "var(--light-color)",
  animated = false,
  className = "",
}: CardProps) {
  const sizeClass = styles[size];
  const animatedClass = animated ? styles.animated : "";

  return (
    <div
      className={`${styles.card} ${sizeClass} ${animatedClass} ${className}`}
      style={
        {
          "--card-bg": backgroundColor,
        } as CSSProperties
      }
    >
      {(title || actions) && (
        <div className={styles.header}>
          <div>
            {title && <h3 className={styles.title}>{title}</h3>}

            {description && <p className={styles.description}>{description}</p>}
          </div>

          {actions && <div className={styles.actions}>{actions}</div>}
        </div>
      )}

      <div className={styles.content}>{children}</div>
    </div>
  );
}
