"use client";

import Popup from "@/components/ui/Popup/Popup";
import styles from "./ConfirmPopup.module.css";
import { useState } from "react";
import Spinner from "@/components/ui/Spinner/Spinner"; // import do spinner

interface ConfirmPopupProps {
  open: boolean;
  title?: string;
  description?: string;
  onCancel: () => void;
  onConfirm: () => Promise<void> | void; // permitir async
}

export default function ConfirmPopup({
  open,
  title = "Confirmação",
  description = "Tem certeza que deseja prosseguir?",
  onCancel,
  onConfirm,
}: ConfirmPopupProps) {
  const [isLoading, setIsLoading] = useState(false);

  async function handleConfirm() {
    try {
      setIsLoading(true);
      await onConfirm();
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Popup open={open} onOpenChange={onCancel} title={title}>
      <div className={styles.content}>
        <p>{description}</p>
        <div className={styles.actions}>
          <button onClick={onCancel} disabled={isLoading}>
            Cancelar
          </button>
          <button
            onClick={handleConfirm}
            disabled={isLoading}
            className={styles.confirmBtn}
          >
            {isLoading ? <Spinner size={12} color="#fff" /> : "Confirmar"}
          </button>
        </div>
      </div>
    </Popup>
  );
}
