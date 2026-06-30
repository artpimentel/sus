"use client";

import type React from "react";

import { useEffect, useRef, useState, useMemo } from "react";

import styles from "./Dropdown.module.css";
import { IoIosArrowDown } from "react-icons/io";

interface DropdownOption {
  label: string;
  value: string;
}

interface DropdownProps {
  searchable?: boolean;
  searchPlaceholder?: string;
  options?: DropdownOption[];
  value?: string;
  placeholder?: string;
  onSelect?: (value: string) => void;
}

function Dropdown({
  searchable = false,
  searchPlaceholder = "Buscar...",
  options = [],
  value = "",
  placeholder = "Selecione",
  onSelect,
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const selectedOption = options.find((o) => o.value === value);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const closeMenu = () => {
    setOpen(false);
    setSearchTerm("");
  };

  const filteredOptions = useMemo(() => {
    if (!searchable || !searchTerm.trim()) return options;

    const normalizedSearch = searchTerm
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    return options.filter((option) =>
      option.label
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .startsWith(normalizedSearch),
    );
  }, [options, searchTerm, searchable]);

  const optionsToRender = useMemo(() => {
    if (!options.length) return [];

    if (!searchable) return options;

    if (!searchTerm.trim()) return options;

    return filteredOptions;
  }, [options, searchable, searchTerm, filteredOptions]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        closeMenu();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleScroll = () => closeMenu();
    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (open && searchable && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open, searchable]);

  const handleOptionClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.tagName === "BUTTON") {
      closeMenu();
    }
  };

  const handleSelectOption = (value: string) => {
    onSelect?.(value);
    closeMenu();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    if (!open) {
      setOpen(true);
    }
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      closeMenu();
    } else if (e.key === "Enter" && filteredOptions.length === 1) {
      handleSelectOption(filteredOptions[0].value);
    }
  };

  const handleTriggerClick = (e: React.MouseEvent) => {
    // Impede a propagação do evento para o elemento <label> pai,
    // evitando conflito que impedia o dropdown de abrir
    e.stopPropagation();
    e.preventDefault();
    setOpen((prev) => !prev);
  };

  return (
    <div className={`${styles.dropdown}`} ref={dropdownRef}>
      <div className={styles.trigger} onClick={handleTriggerClick}>
        {searchable && open ? (
          <input
            ref={inputRef}
            type="text"
            value={searchTerm}
            onChange={handleInputChange}
            onKeyDown={handleInputKeyDown}
            placeholder={searchPlaceholder}
            className={styles.triggerInput}
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            onClick={(e) => e.stopPropagation()}
          />
        ) : (
          <span className={styles.triggerValue}>
            {selectedOption?.label || placeholder}
          </span>
        )}
        <IoIosArrowDown
          className={`${styles.arrow} ${open ? styles.arrowOpen : ""}`}
        />
      </div>

      <div
        className={`${styles.menu} ${open ? styles.open : ""}`}
        onClick={handleOptionClick}
      >
        <div className={`${styles.layout} scrollbar`}>
          {optionsToRender.length > 0 ? (
            optionsToRender.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  onSelect?.(option.value);
                  closeMenu();
                }}
                className={`${styles.option} ${
                  option.value === value ? styles.optionSelected : ""
                }`}
              >
                {option.label}
              </button>
            ))
          ) : (
            <div className={styles.noResults}>Nenhum resultado encontrado</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dropdown;
