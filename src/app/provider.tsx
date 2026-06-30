"use client";

import { createContext, useContext, useState, useEffect, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import StartBtn from "@/components/StartBtn/StartBtn";
import TimeoutPopup from "@/components/ui/TimeoutPopup/TimeoutPopup";
import { PatientData, InterviewData, ScreeningContextData } from "@/types/screening";

interface ScreeningContextType extends ScreeningContextData {
  setPatientData: (data: PatientData) => void;
  setInterviewData: (data: InterviewData) => void;
  clearAllData: () => void;
  clearInterviewData: () => void;
}

const ScreeningContext = createContext<ScreeningContextType | undefined>(
  undefined,
);

const INACTIVITY_TIME = 30000;
const POPUP_TIMEOUT = 5000;

export function ScreeningProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isStandby, setIsStandby] = useState(true);
  const [isClosingStart, setIsClosingStart] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [patientData, setPatientData] = useState<PatientData | null>(null);
  const [interviewData, setInterviewData] = useState<InterviewData | null>(null);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Força redirecionamento para / quando em standby e não estiver na rota correta
  useEffect(() => {
    if (isStandby && pathname !== '/') {
      router.replace('/');
    }
  }, [isStandby, pathname, router]);

  // Função para resetar o timer de inatividade
  const resetTimer = () => {
    if (timerRef.current) clearTimeout(timerRef.current);

    // Se estiver em standby ou o popup estiver aberto, não inicia o timer de inatividade comum
    if (isStandby || showPopup) return;

    timerRef.current = setTimeout(() => {
      setShowPopup(true);
    }, INACTIVITY_TIME);
  };

  // Monitora interações do usuário para resetar o timer
  useEffect(() => {
    const events = ["pointerdown", "keydown", "touchstart"];

    const handleActivity = () => {
      resetTimer();
    };

    if (!isStandby && !showPopup) {
      events.forEach((event) => window.addEventListener(event, handleActivity));
      resetTimer(); // Inicia o timer inicial
    }

    return () => {
      events.forEach((event) =>
        window.removeEventListener(event, handleActivity),
      );
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isStandby, showPopup]);

  // Ação de clicar em "Iniciar" no Standby
  const handleStart = () => {
    setIsClosingStart(true);
    // Espera a animação de fade/fechamento do StartBtn terminar (ajuste o tempo se necessário)
    setTimeout(() => {
      setIsStandby(false);
      setIsClosingStart(false);
    }, 1000);
  };

  // Usuário clicou em "Continuar" no popup
  const handleKeepAlive = () => {
    setShowPopup(false);
    resetTimer();
  };

  // Usuário clicou em "Encerrar" ou o tempo do popup esgotou
  const handleTimeoutOrCancel = () => {
    setShowPopup(false);
    clearAllData();
    setIsStandby(true);
    
    // Força o redirecionamento para a página inicial (início do fluxo)
    // Usa replace para não manter histórico
    router.replace('/');
  };

  // Função para limpar todos os dados
  const clearAllData = () => {
    setPatientData(null);
    setInterviewData(null);
  };

  // Função para limpar apenas os dados da entrevista
  const clearInterviewData = () => {
    setInterviewData(null);
  };

  return (
    <ScreeningContext.Provider value={{
      patientData,
      interviewData,
      setPatientData,
      setInterviewData,
      clearAllData,
      clearInterviewData,
    }}>
      {/* Se estiver em standby, renderiza o StartBtn bloqueando a tela */}
      {isStandby && <StartBtn closing={isClosingStart} onClick={handleStart} />}

      {children}

      {/* Popup de fim de atividade */}
      <TimeoutPopup
        open={showPopup}
        autoCloseTimeout={POPUP_TIMEOUT}
        onConfirm={handleKeepAlive}
        onCancel={handleTimeoutOrCancel}
        onAutoClose={handleTimeoutOrCancel}
      />
    </ScreeningContext.Provider>
  );
}

// Hook personalizado - agora expõe as funcionalidades do contexto
export function useScreening() {
  const context = useContext(ScreeningContext);
  if (!context) {
    throw new Error(
      "useScreening deve ser usado dentro de um ScreeningProvider",
    );
  }
  return context;
}
