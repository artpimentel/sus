"use client";

import { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100vh',
          textAlign: 'center',
          padding: '2rem'
        }}>
          <h1 style={{ color: 'var(--error-color, #e53e3e)', marginBottom: '1rem' }}>
            Ops! Algo deu errado
          </h1>
          <p style={{ marginBottom: '2rem', color: 'var(--dark-complementary-color)' }}>
            Ocorreu um erro inesperado. Tente reiniciar o processo.
          </p>
          <button 
            onClick={() => window.location.href = '/'}
            style={{
              background: 'var(--primary-color)',
              color: 'white',
              border: 'none',
              padding: '1rem 2rem',
              borderRadius: 'var(--radius-md)',
              fontSize: '1rem',
              cursor: 'pointer'
            }}
          >
            Voltar ao Início
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}