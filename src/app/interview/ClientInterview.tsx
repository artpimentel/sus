"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useScreening } from "../provider";
import InterviewFlow, { InterviewQuestion } from "@/components/InterviewFlow/InterviewFlow";

export default function ClientInterview() {
  const router = useRouter();
  const { patientData, setInterviewData } = useScreening();
  const [isLoading, setIsLoading] = useState(false);

  // Determina se as perguntas são para o próprio paciente ou terceiros
  const isForSelf = patientData?.context === "self";

  // Configuração das perguntas básicas (incluindo nome unificado)
  const questions: InterviewQuestion[] = [
    {
      id: "fullName",
      title: "Nome completo",
      titleForSelf: "Como podemos te chamar?",
      titleForOther: "Como podemos chamar o paciente?",
      type: "name",
      required: true,
    },
    {
      id: "gender",
      title: "Sexo atribuído no nascimento",
      titleForSelf: "Qual sexo foi atribuído a você no nascimento?",
      titleForOther: "Qual sexo foi atribuído ao paciente no nascimento?",
      type: "radio",
      options: [
        { value: "male", label: "Homem" },
        { value: "female", label: "Mulher" },
      ],
      required: true,
    },
    {
      id: "birthDate",
      title: "Data de nascimento",
      titleForSelf: "Qual a sua data de nascimento?",
      titleForOther: "Qual a data de nascimento do paciente?",
      type: "date",
      required: true,
    },
  ];

  // Labels para o resumo
  const summaryLabels = {
    fullName: "Nome",
    gender: "Sexo",
    birthDate: "Data de nascimento",
  };

  const handleComplete = (answers: Record<string, any>) => {
    setIsLoading(true);

    const interviewData = {
      completed: true,
      timestamp: new Date().toISOString(),
      fullName: `${answers.fullName?.firstName} ${answers.fullName?.lastName}`.trim(),
      gender: answers.gender as "male" | "female",
      birthDate: answers.birthDate,
      // Não incluímos as perguntas de triagem aqui
    };

    setInterviewData(interviewData);
    router.push("/menu");
  };

  const handleBack = () => {
    // Volta para tela inicial
    router.push("/");
  };

  return (
    <InterviewFlow
      questions={questions}
      isForSelf={isForSelf}
      title={`Precisamos saber um pouco sobre ${isForSelf ? "você" : "o paciente"}...`}
      description="Esta entrevista é rápida e as informações são confidenciais."
      onComplete={handleComplete}
      onBack={handleBack}
      showSummary={true}
      summaryLabels={summaryLabels}
      isLoading={isLoading}
    />
  );
}
