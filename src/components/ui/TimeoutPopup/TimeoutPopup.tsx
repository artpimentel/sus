"use client";

import { useEffect, useState } from "react";
import Popup from "@/components/ui/Popup/Popup";
import Spinner from "@/components/ui/Spinner/Spinner";
import styles from "./TimeoutPopup.module.css";

interface TimeoutPopupProps {
  open: boolean;
  title?: string;
  description?: string;
  onCancel: () => void;
  onConfirm: () => Promise<void> | void;
  autoCloseTimeout?: number; // tempo em ms para fechar automaticamente
  onAutoClose?: () => void; // callback quando fechar automaticamente
}

export default function TimeoutPopup({
  open,
  title = "Confirmação",
  description = "Notamos que você está inativo. Deseja continuar o atendimento?",
  onCancel,
  onConfirm,
  autoCloseTimeout = 5000, // 5 segundos por padrão
  onAutoClose,
}: TimeoutPopupProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [countdown, setCountdown] = useState(
    Math.ceil(autoCloseTimeout / 1000),
  );

  // Contador regressivo
  useEffect(() => {
    if (!open) {
      setCountdown(Math.ceil(autoCloseTimeout / 1000));
      return;
    }

    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          // Chama onAutoClose se fornecido, senão chama onCancel
          if (onAutoClose) {
            onAutoClose();
          } else {
            onCancel();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [open, autoCloseTimeout, onAutoClose, onCancel]);

  async function handleConfirm() {
    try {
      setIsLoading(true);
      await onConfirm();
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Popup
      open={open}
      onOpenChange={onCancel}
      title={title}
      dismissible={false}
    >
      <div className={styles.content}>
        <p>{description}</p>
        <div className={styles.countdown}>
          <span className={styles.countdownText}>
            Encerrando automaticamente em: <strong>{countdown}s</strong>
          </span>
        </div>
        <div className={styles.actions}>
          <button onClick={onCancel} disabled={isLoading}>
            Encerrar
          </button>
          <button
            onClick={handleConfirm}
            disabled={isLoading}
            className={styles.confirmBtn}
          >
            {isLoading ? <Spinner size={12} color="#fff" /> : "Continuar"}
          </button>
        </div>
      </div>
    </Popup>
  );
}
