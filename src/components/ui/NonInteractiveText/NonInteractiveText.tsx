import React from 'react';
import { NoInteractionWrapper, InteractionProps } from '@/utils/interactionUtils';

interface NonInteractiveTextProps extends InteractionProps {
  children: React.ReactNode;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
}

/**
 * Componente wrapper para textos e elementos informativos que não devem ser interativos
 * Por padrão, desativa a seleção de texto
 */
export default function NonInteractiveText({
  children,
  className = '',
  as = 'div',
  interaction = 'select',
  ...props
}: NonInteractiveTextProps) {
  return (
    <NoInteractionWrapper
      className={className}
      as={as}
      interaction={interaction}
      {...props}
    >
      {children}
    </NoInteractionWrapper>
  );
}

/**
 * Componentes específicos para casos comuns
 */
export const NonInteractiveHeading = ({ children, level = 2, className = '', ...props }: {
  children: React.ReactNode;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  className?: string;
} & InteractionProps) => (
  <NonInteractiveText 
    as={`h${level}` as any} 
    className={className} 
    interaction="select"
    {...props}
  >
    {children}
  </NonInteractiveText>
);

export const NonInteractiveParagraph = ({ children, className = '', ...props }: {
  children: React.ReactNode;
  className?: string;
} & InteractionProps) => (
  <NonInteractiveText 
    as="p" 
    className={className} 
    interaction="select"
    {...props}
  >
    {children}
  </NonInteractiveText>
);

export const NonInteractiveLabel = ({ children, className = '', ...props }: {
  children: React.ReactNode;
  className?: string;
} & InteractionProps) => (
  <NonInteractiveText 
    as="label" 
    className={className} 
    interaction="select"
    {...props}
  >
    {children}
  </NonInteractiveText>
);