"use client";

import styles from "./StartBtn.module.css";

interface StartBtnProps {
  closing?: boolean;
  onClick?: () => void;
}

export default function StartBtn({ closing = false, onClick }: StartBtnProps) {
  return (
    <div className={styles.container}>
      <div
        className={`${styles.overlay} ${closing ? styles.overlayActive : ""}`}
      />

      <div className={`${styles.element} ${closing ? styles.active : ""}`}>
        <div className={styles.pulse} />

        <button className={styles.btn} onClick={onClick} disabled={closing}>
          Iniciar
        </button>
      </div>
    </div>
  );
}
