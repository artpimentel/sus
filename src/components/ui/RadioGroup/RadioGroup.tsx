"use client";

import { ReactNode } from "react";
import styles from "./RadioGroup.module.css";

export interface RadioOption {
  label: ReactNode;
  value: string;
}

interface RadioGroupProps {
  name: string;
  options: RadioOption[];
  value?: string;
  onChange: (value: string) => void;
  vertical?: boolean;
}

export default function RadioGroup({
  name,
  options,
  value,
  onChange,
  vertical = false,
}: RadioGroupProps) {
  return (
    <div className={`${styles.options} ${vertical ? styles.vertical : ''}`}>
      {options.map((option) => (
        <label key={option.value} className={styles.option}>
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={(e) => onChange(e.target.value)}
          />
          <span>{option.label}</span>
        </label>
      ))}
    </div>
  );
}
