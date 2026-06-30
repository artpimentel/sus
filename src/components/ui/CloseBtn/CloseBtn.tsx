import styles from "./CloseBtn.module.css";
import { IoClose } from "react-icons/io5";

interface CloseBtnProps {
  onClose: () => void;
}

export default function CloseBtn({ onClose }: CloseBtnProps) {
  return (
    <button
      type="button"
      onClick={onClose}
      className={styles.closeBtn}
      aria-label="Fechar"
    >
      <IoClose aria-hidden="true" />
    </button>
  );
}
