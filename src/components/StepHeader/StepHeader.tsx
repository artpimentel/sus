import styles from "./StepHeader.module.css";

interface StepHeaderProps {
  title: string;
  description?: string;
}
export default function StepHeader({ title, description }: StepHeaderProps) {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>{title}</h1>

      {description && <p className={styles.description}>{description}</p>}
    </header>
  );
}
