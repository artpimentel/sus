import styles from "./StepHeader.module.css";
import { withInteractionClass, InteractionClasses } from "../../utils/interactionUtils";

interface StepHeaderProps {
  title: string;
  description?: string;
}
export default function StepHeader({ title, description }: StepHeaderProps) {
  return (
    <header className={withInteractionClass(styles.header, 'NO_SELECT')}>
      <h1 className={styles.title}>{title}</h1>

      {description && <p className={styles.description}>{description}</p>}
    </header>
  );
}
