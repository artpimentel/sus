"use client";

interface BadgeProps {
  label: string;
  color?: string;
}

export default function Badge({ label, color = "#6c757d" }: BadgeProps) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "4px 8px",
        borderRadius: "4px",
        fontSize: "12px",
        fontWeight: 600,
        backgroundColor: color + "20",
        color: color,
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </span>
  );
}
