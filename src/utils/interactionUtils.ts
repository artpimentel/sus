/**
 * Utilitários para controle de interação do usuário
 */

/**
 * Classes CSS para desativar diferentes tipos de interação
 */
export const InteractionClasses = {
  /** Desativa apenas a seleção de texto */
  NO_SELECT: 'no-select',
  /** Desativa seleção de texto e cliques/hover */
  NO_INTERACTION: 'no-interaction',
  /** Desativa completamente o elemento (visual + funcional) */
  DISABLED: 'disabled-element',
  /** Permite seleção de texto (sobrescreve regras globais) */
  SELECTABLE: 'selectable',
} as const;

/**
 * Função utilitária para combinar classes de interação com outras classes CSS
 */
export function withInteractionClass(
  baseClasses: string = '',
  interactionType: keyof typeof InteractionClasses
): string {
  const interactionClass = InteractionClasses[interactionType];
  return `${baseClasses} ${interactionClass}`.trim();
}

/**
 * Props para componentes que suportam controle de interação
 */
export interface InteractionProps {
  /** Tipo de desativação de interação a ser aplicada */
  interaction?: 'select' | 'none' | 'disabled' | 'selectable';
  /** Se true, permite seleção de texto mesmo em elementos normalmente não selecionáveis */
  selectable?: boolean;
  /** Se true, desativa completamente a interação */
  disabled?: boolean;
}

/**
 * Hook para determinar a classe CSS de interação baseada nas props
 */
export function getInteractionClass(props: InteractionProps): string {
  if (props.disabled) {
    return InteractionClasses.DISABLED;
  }
  
  if (props.selectable) {
    return InteractionClasses.SELECTABLE;
  }
  
  switch (props.interaction) {
    case 'none':
      return InteractionClasses.NO_INTERACTION;
    case 'disabled':
      return InteractionClasses.DISABLED;
    case 'selectable':
      return InteractionClasses.SELECTABLE;
    case 'select':
    default:
      return InteractionClasses.NO_SELECT;
  }
}

/**
 * Componente wrapper para aplicar facilmente controle de interação
 */
import React from 'react';

interface NoInteractionWrapperProps extends InteractionProps {
  children: React.ReactNode;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
}

export function NoInteractionWrapper({
  children,
  className = '',
  as: Component = 'div',
  ...interactionProps
}: NoInteractionWrapperProps) {
  const interactionClass = getInteractionClass(interactionProps);
  const finalClassName = `${className} ${interactionClass}`.trim();
  
  return React.createElement(Component, { className: finalClassName }, children);
}