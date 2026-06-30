"use client";

import { useEffect, useRef, useState } from "react";
import { MoreVertical } from "lucide-react";
import styles from "./ActionsMenu.module.css";

export interface ActionMenuItem {
  label: string;
  onClick: () => void;
  variant?: "default" | "danger" | "primary";
  disabled?: boolean;
}

interface ActionsMenuProps {
  items: ActionMenuItem[];
}

export default function ActionsMenu({ items }: ActionsMenuProps) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [open]);

  const handleItemClick = (item: ActionMenuItem) => {
    if (!item.disabled) {
      item.onClick();
      setOpen(false);
    }
  };

  // Filtrar itens desabilitados
  const visibleItems = items.filter(item => !item.disabled);

  if (visibleItems.length === 0) {
    return null;
  }

  return (
    <div className={styles.container} ref={menuRef}>
      <button
        className={styles.trigger}
        onClick={(e) => {
          e.stopPropagation();
          setOpen(!open);
        }}
        title="Ações"
      >
        <MoreVertical size={16} />
      </button>

      {open && (
        <div className={styles.menu}>
          {visibleItems.map((item, index) => (
            <button
              key={index}
              className={`${styles.item} ${styles[item.variant || "default"]}`}
              onClick={(e) => {
                e.stopPropagation();
                handleItemClick(item);
              }}
              disabled={item.disabled}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
