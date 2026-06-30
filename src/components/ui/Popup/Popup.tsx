"use client";

import { ReactNode, useRef } from "react";
import styles from "./Popup.module.css";
import CloseBtn from "@/components/ui/CloseBtn/CloseBtn";

import { useEffect, useState } from "react";

function useLockBodyScroll(active: boolean) {
  useEffect(() => {
    if (!active) return;

    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = original;
    };
  }, [active]);
}

function usePopupDismiss(
  ref: React.RefObject<HTMLElement | null>,
  open: boolean,
  onClose: () => void,
) {
  useEffect(() => {
    if (!open) return;

    function onMouseDown(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    }

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose, ref]);
}

function useControllableState({
  value,
  defaultValue,
  onChange,
}: {
  value?: boolean;
  defaultValue: boolean;
  onChange?: (v: boolean) => void;
}) {
  const [internal, setInternal] = useState(defaultValue);
  const isControlled = value !== undefined;

  const state = isControlled ? value : internal;

  const setState = (v: boolean) => {
    if (!isControlled) setInternal(v);
    onChange?.(v);
  };

  return [state, setState] as const;
}

interface PopupProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: ReactNode;
  title?: ReactNode;
  children: ReactNode;
  dismissible?: boolean;
}

export default function Popup({
  open,
  defaultOpen,
  onOpenChange,
  trigger,
  title,
  children,
  dismissible = true,
}: PopupProps) {
  const popupRef = useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen] = useControllableState({
    value: open,
    defaultValue: defaultOpen ?? !trigger,
    onChange: onOpenChange,
  });

  useLockBodyScroll(isOpen);
  usePopupDismiss(popupRef, isOpen && dismissible, () => setIsOpen(false));

  const [render, setRender] = useState(isOpen);

  useEffect(() => {
    if (isOpen) {
      setRender(true);
    } else {
      const t = setTimeout(() => setRender(false), 180);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  return (
    <>
      {trigger && (
        <div className={styles.trigger} onClick={() => setIsOpen(true)}>
          {trigger}
        </div>
      )}

      {render && (
        <div
          className={styles.backdrop}
          data-state={isOpen ? "open" : "closed"}
        >
          <article
            ref={popupRef}
            className={styles.popup}
            data-state={isOpen ? "open" : "closed"}
          >
            <header className={styles.header}>
              {title && <h2 className={styles.title}>{title}</h2>}
              {dismissible && <CloseBtn onClose={() => setIsOpen(false)} />}
            </header>

            <section className={styles.content}>{children}</section>
          </article>
        </div>
      )}
    </>
  );
}
