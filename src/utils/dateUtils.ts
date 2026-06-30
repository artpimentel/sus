/**
 * Utilitários para formatação e conversão de datas
 */

/**
 * Formata um valor de entrada aplicando máscara de data dd/mm/aaaa
 * @param value - String com números para ser formatada
 * @returns String formatada com máscara dd/mm/aaaa
 */
export const formatDateInput = (value: string): string => {
  // Remove todos os caracteres não numéricos
  const numbers = value.replace(/\D/g, "");

  // Aplica a máscara dd/mm/aaaa
  if (numbers.length <= 2) {
    return numbers;
  } else if (numbers.length <= 4) {
    return `${numbers.slice(0, 2)}/${numbers.slice(2)}`;
  } else if (numbers.length <= 8) {
    return `${numbers.slice(0, 2)}/${numbers.slice(2, 4)}/${numbers.slice(4, 8)}`;
  }

  return `${numbers.slice(0, 2)}/${numbers.slice(2, 4)}/${numbers.slice(4, 8)}`;
};

/**
 * Converte data no formato dd/mm/aaaa para formato ISO (aaaa-mm-dd)
 * @param dateStr - Data no formato dd/mm/aaaa
 * @returns Data no formato ISO (aaaa-mm-dd) ou a string original se inválida
 */
export const convertToISODate = (dateStr: string): string => {
  if (dateStr.length === 10) {
    const [day, month, year] = dateStr.split("/");
    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  }
  return dateStr;
};

/**
 * Converte data no formato ISO (aaaa-mm-dd) para dd/mm/aaaa
 * @param isoDate - Data no formato ISO (aaaa-mm-dd)
 * @returns Data no formato dd/mm/aaaa ou a string original se inválida
 */
export const convertFromISODate = (isoDate: string): string => {
  if (isoDate && isoDate.includes("-")) {
    const [year, month, day] = isoDate.split("-");
    return `${day}/${month}/${year}`;
  }
  return isoDate;
};