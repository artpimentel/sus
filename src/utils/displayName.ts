/**
 * Utilitários para formatação de nomes de exibição
 */

/**
 * Formata um nome completo para exibir apenas o primeiro e último nome
 * @param fullName Nome completo do paciente
 * @returns Nome formatado com primeiro e último nome apenas
 * 
 * @example
 * formatDisplayName("João Silva Santos") // "João Santos"
 * formatDisplayName("Maria Oliveira Costa") // "Maria Costa"
 * formatDisplayName("Ana") // "Ana"
 * formatDisplayName("Pedro Henrique") // "Pedro Henrique"
 * formatDisplayName("") // ""
 */
export function formatDisplayName(fullName: string): string {
  if (!fullName || typeof fullName !== 'string') {
    return '';
  }

  // Remove espaços extras e quebras de linha
  const cleanName = fullName.trim().replace(/\s+/g, ' ');
  
  if (!cleanName) {
    return '';
  }

  // Separa o nome em partes
  const nameParts = cleanName.split(' ').filter(part => part.length > 0);

  // Se tem apenas uma parte (nome único)
  if (nameParts.length <= 1) {
    return cleanName;
  }

  // Se tem apenas duas partes (já é primeiro e último)
  if (nameParts.length === 2) {
    return cleanName;
  }

  // Se tem mais de duas partes, pega primeira e última
  const firstName = nameParts[0];
  const lastName = nameParts[nameParts.length - 1];

  return `${firstName} ${lastName}`;
}

/**
 * Capitaliza corretamente o nome (primeira letra de cada palavra em maiúscula)
 * @param name Nome para capitalizar
 * @returns Nome capitalizado
 * 
 * @example
 * capitalizeName("joão silva") // "João Silva"
 * capitalizeName("MARIA COSTA") // "Maria Costa"
 */
export function capitalizeName(name: string): string {
  if (!name || typeof name !== 'string') {
    return '';
  }

  return name
    .toLowerCase()
    .split(' ')
    .map(word => {
      if (word.length === 0) return word;
      
      // Palavras conectoras em minúscula
      const connectors = ['de', 'da', 'do', 'das', 'dos', 'e'];
      if (connectors.includes(word.toLowerCase())) {
        return word.toLowerCase();
      }
      
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
}

/**
 * Combina formatação de display name com capitalização
 * @param fullName Nome completo
 * @returns Nome formatado e capitalizado
 * 
 * @example
 * formatAndCapitalizeDisplayName("joão silva santos") // "João Santos"
 * formatAndCapitalizeDisplayName("MARIA OLIVEIRA COSTA") // "Maria Costa"
 */
export function formatAndCapitalizeDisplayName(fullName: string): string {
  const displayName = formatDisplayName(fullName);
  return capitalizeName(displayName);
}

/**
 * Obtém as iniciais do nome completo
 * @param fullName Nome completo
 * @returns Iniciais do nome
 * 
 * @example
 * getNameInitials("João Silva Santos") // "JSS"
 * getNameInitials("Maria Costa") // "MC"
 */
export function getNameInitials(fullName: string): string {
  if (!fullName || typeof fullName !== 'string') {
    return '';
  }

  const cleanName = fullName.trim().replace(/\s+/g, ' ');
  
  return cleanName
    .split(' ')
    .filter(part => part.length > 0)
    .map(part => part.charAt(0).toUpperCase())
    .join('');
}