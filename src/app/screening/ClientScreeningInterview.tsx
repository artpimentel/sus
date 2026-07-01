"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useScreening } from "../provider";
import InterviewFlow, {
  InterviewQuestion,
} from "@/components/InterviewFlow/InterviewFlow";
import { ErrorBoundary } from "@/components/ErrorBoundary/ErrorBoundary";
import StepHeader from "@/components/StepHeader/StepHeader";
import styles from "@/components/InterviewFlow/InterviewFlow.module.css";
import {
  getQuestionsForBodyParts,
  formatQuestionsForInterview,
} from "@/data/bodyPartQuestions";

type ScreeningPhase = "data-review" | "unified-screening" | "result";

export default function ClientScreeningInterview() {
  const router = useRouter();
  const { patientData, interviewData } = useScreening();
  const [currentPhase, setCurrentPhase] = useState<ScreeningPhase>(
    patientData?.susData ? "data-review" : "unified-screening",
  );
  const [isLoading, setIsLoading] = useState(false);
  const [generatedPassword, setGeneratedPassword] = useState<string>("");
  const [susDataConfirmed, setSusDataConfirmed] = useState(false);
  const [currentAnswers, setCurrentAnswers] = useState<Record<string, any>>({});

  // Determina se as perguntas são para o próprio paciente ou terceiros
  const isForSelf = patientData?.context === "self";

  // Gera dinamicamente as perguntas baseadas na seleção do mapa corporal
  const generateDynamicQuestions = useMemo((): InterviewQuestion[] => {
    const baseQuestions: InterviewQuestion[] = [
      // Perguntas básicas de triagem (puladas se dados SUS confirmados)
      {
        id: "isSmoker",
        title: "Hábito de fumar",
        titleForSelf: "Você é fumante?",
        titleForOther: "O paciente é fumante?",
        type: "radio",
        options: [
          { value: "true", label: "Sim" },
          { value: "false", label: "Não" },
        ],
        required: true,
      },
      {
        id: "hasDiabetes",
        title: "Diabetes",
        titleForSelf: "Você sofre de diabetes?",
        titleForOther: "O paciente sofre de diabetes?",
        type: "radio",
        options: [
          { value: "true", label: "Sim" },
          { value: "false", label: "Não" },
        ],
        required: true,
      },
      {
        id: "hasHypertension",
        title: "Hipertensão",
        titleForSelf: "Você sofre de hipertensão?",
        titleForOther: "O paciente sofre de hipertensão?",
        type: "radio",
        options: [
          { value: "true", label: "Sim" },
          { value: "false", label: "Não" },
        ],
        required: true,
      },

      // PRIMEIRA PERGUNTA: Localização do incômodo
      {
        id: "bodyParts",
        title: "Localização do incômodo",
        titleForSelf: "Aponte onde te incomoda",
        titleForOther: "Aponte onde incomoda o paciente",
        type: "body",
        required: true,
        multiple: false, // Seleção única
      },

      // SEGUNDA PERGUNTA: Tempo de incômodo
      {
        id: "duration",
        title: "Tempo de incômodo",
        titleForSelf: "A quanto tempo isso te incomoda?",
        titleForOther: "A quanto tempo isso incomoda o paciente?",
        type: "radio",
        options: [
          { value: "less_than_day", label: "Menos de 1 dia" },
          { value: "1_to_3_days", label: "1 a 3 dias" },
          { value: "4_to_7_days", label: "4 a 7 dias" },
          { value: "1_to_2_weeks", label: "1 a 2 semanas" },
          { value: "2_to_4_weeks", label: "2 a 4 semanas" },
          { value: "more_than_month", label: "Mais de 1 mês" },
        ],
        verticalLayout: true,
        required: true,
      },

      // TERCEIRA PERGUNTA: Febre
      {
        id: "fever",
        title: "Febre",
        titleForSelf: "Apresenta febre?",
        titleForOther: "O paciente apresenta febre?",
        type: "conditional",
        conditional: {
          primaryQuestion: isForSelf
            ? "Apresenta febre?"
            : "O paciente apresenta febre?",
          secondaryLabel: "Quanto?",
          secondaryPlaceholder: "Ex: 38°C, 39°C",
          checkboxLabel: "Não sei",
        },
        required: true,
      },
    ];

    // Se há partes do corpo selecionadas, adiciona as perguntas específicas
    const selectedBodyParts = currentAnswers.bodyParts || [];
    if (selectedBodyParts.length > 0) {
      const gender = interviewData?.gender || "male";
      const bodyPartQuestions = getQuestionsForBodyParts(
        selectedBodyParts,
        gender,
      );
      // Remove as perguntas de tempo e febre das específicas, pois já estão acima
      const filteredQuestions = bodyPartQuestions.filter(
        (q) => q.id !== "duration" && q.id !== "fever",
      );
      const formattedQuestions = formatQuestionsForInterview(
        filteredQuestions,
        isForSelf,
        currentAnswers,
      );

      // Adiciona as perguntas específicas ao final
      baseQuestions.push(...formattedQuestions);
    }

    return baseQuestions;
  }, [currentAnswers, interviewData?.gender, isForSelf]);

  // Labels para o resumo
  const summaryLabels = useMemo(() => {
    const baseLabels: Record<string, string> = {
      isSmoker: "Fumante",
      hasDiabetes: "Diabetes",
      hasHypertension: "Hipertensão",
      duration: "Tempo de incômodo",
      fever: "Febre",
      bodyParts: "Localização do incômodo",
    };

    // Adiciona labels das perguntas específicas
    const selectedBodyParts = currentAnswers.bodyParts || [];
    if (selectedBodyParts.length > 0) {
      const gender = interviewData?.gender || "male";
      const bodyPartQuestions = getQuestionsForBodyParts(
        selectedBodyParts,
        gender,
      );
      // Remove as perguntas de tempo e febre das específicas
      const filteredQuestions = bodyPartQuestions.filter(
        (q) => q.id !== "duration" && q.id !== "fever",
      );
      const formattedQuestions = formatQuestionsForInterview(
        filteredQuestions,
        isForSelf,
        currentAnswers,
      );

      formattedQuestions.forEach((question) => {
        baseLabels[question.id] = question.title;
      });
    }

    return baseLabels;
  }, [currentAnswers, interviewData?.gender, isForSelf]);

  // Função para gerar senha aleatória
  const generatePassword = () => {
    const chars = "0123456789";
    let result = "";
    for (let i = 0; i < 3; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  // Tela de revisão dos dados do SUS
  const renderDataReview = () => {
    const susData = patientData?.susData;
    if (!susData) return null;

    return (
      <section className={styles.container}>
        <StepHeader
          title="Encontramos os seguintes dados"
          description="Verifique se as informações encontradas em seu cadastro SUS ainda estão corretas."
        />

        <div className={styles.content}>
          <div className={styles.summary}>
            <h3>Dados de Saúde</h3>
            <div className={styles.summaryItem}>
              <strong>Fumante:</strong> {susData.isSmoker ? "Sim" : "Não"}
            </div>
            <div className={styles.summaryItem}>
              <strong>Diabetes:</strong> {susData.hasDiabetes ? "Sim" : "Não"}
            </div>
            <div className={styles.summaryItem}>
              <strong>Hipertensão:</strong>{" "}
              {susData.hasHypertension ? "Sim" : "Não"}
            </div>
          </div>

          <div className={styles.bottom}>
            <p className={styles.confirmationText}>
              Essas informações ainda estão corretas?
            </p>

            <div className={styles.actions}>
              <button
                className={`${styles.button} ${styles.secondary}`}
                onClick={() => {
                  setSusDataConfirmed(false);
                  setCurrentPhase("unified-screening");
                }}
              >
                Corrigir
              </button>
              <button
                className={`${styles.button} ${styles.primary}`}
                onClick={() => {
                  setSusDataConfirmed(true);
                  setCurrentPhase("unified-screening");
                }}
              >
                Confirmar
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  };

  const handleScreeningComplete = async (answers: Record<string, any>) => {
    setIsLoading(true);

    try {
      // Simula o processamento do prontuário
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Gera senha para o atendimento
      const password = generatePassword();
      setGeneratedPassword(password);

      // Separa as respostas básicas das específicas
      const basicAnswers = {
        isSmoker: answers.isSmoker,
        hasDiabetes: answers.hasDiabetes,
        hasHypertension: answers.hasHypertension,
        duration: answers.duration,
        fever: answers.fever,
        bodyParts: answers.bodyParts,
      };

      const specificAnswers = Object.keys(answers)
        .filter(
          (key) =>
            ![
              "isSmoker",
              "hasDiabetes",
              "hasHypertension",
              "duration",
              "fever",
              "bodyParts",
            ].includes(key),
        )
        .reduce(
          (obj, key) => {
            obj[key] = answers[key];
            return obj;
          },
          {} as Record<string, any>,
        );

      // Dados finais da triagem
      const finalTriagemData = {
        timestamp: new Date().toISOString(),
        // Se confirmou dados SUS, usa eles; senão usa as respostas do formulário
        isSmoker:
          patientData?.susData && susDataConfirmed
            ? patientData.susData.isSmoker
            : basicAnswers.isSmoker === "true",
        hasDiabetes:
          patientData?.susData && susDataConfirmed
            ? patientData.susData.hasDiabetes
            : basicAnswers.hasDiabetes === "true",
        hasHypertension:
          patientData?.susData && susDataConfirmed
            ? patientData.susData.hasHypertension
            : basicAnswers.hasHypertension === "true",
        // Dados fixos de tempo e febre
        duration: basicAnswers.duration,
        fever: basicAnswers.fever,
        // Partes do corpo selecionadas (agora apenas uma)
        bodyParts: basicAnswers.bodyParts || [],
        // Respostas das perguntas específicas
        bodySpecificAnswers: specificAnswers,
        // Dados adicionais
        password: password,
        patientData: patientData,
        interviewData: interviewData,
      };

      console.log("Dados completos de triagem salvos:", finalTriagemData);

      // Mostra o resultado
      setCurrentPhase("result");
    } catch (error) {
      console.error("Erro ao processar triagem:", error);
      // Adiciona tratamento de erro para não travar na tela de resumo
      alert("Ocorreu um erro ao processar a triagem. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    switch (currentPhase) {
      case "data-review":
        router.push("/menu");
        break;
      case "unified-screening":
        if (patientData?.susData) {
          setCurrentPhase("data-review");
        } else {
          router.push("/menu");
        }
        break;
      case "result":
        router.push("/menu");
        break;
    }
  };

  const handleFinish = () => {
    router.push("/");
  };

  // Tela de resultado com a senha
  if (currentPhase === "result") {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          textAlign: "center",
          padding: "2rem",
        }}
      >
        <h1 style={{ color: "var(--primary-color)", marginBottom: "2rem" }}>
          Agradecemos pela
          <br /> sua paciência...
        </h1>
        <div
          style={{
            background: "var(--light-complementary-color)",
            padding: "2rem",
            borderRadius: "var(--radius-md)",
            marginBottom: "2rem",
          }}
        >
          <h2 style={{ marginBottom: "1rem" }}>Sua senha de atendimento:</h2>
          <div
            style={{
              fontSize: "3rem",
              fontWeight: "bold",
              color: "var(--primary-color)",
              marginBottom: "1rem",
              fontFamily: "monospace",
            }}
          >
            {generatedPassword}
          </div>
          <p style={{ color: "var(--dark-complementary-color)" }}>
            Guarde esta senha e aguarde ser chamado.
          </p>
        </div>
        <button
          onClick={handleFinish}
          style={{
            background: "var(--primary-color)",
            color: "white",
            border: "none",
            padding: "var(--space-lg)",
            borderRadius: "var(--radius-md)",
            fontFamily: "inherit",
            fontSize: "var(--ft-md)",
            cursor: "pointer",
            width: "100%",
          }}
        >
          Finalizar
        </button>
      </div>
    );
  }

  // Tela de revisão de dados do SUS
  if (currentPhase === "data-review") {
    return renderDataReview();
  }

  // Formulário unificado de triagem
  if (currentPhase === "unified-screening") {
    // Se tem dados SUS e não confirmou, pré-preenche as 3 primeiras
    const initialAnswers: Record<string, any> = {};

    if (patientData?.susData && !susDataConfirmed) {
      initialAnswers.isSmoker = patientData.susData.isSmoker.toString();
      initialAnswers.hasDiabetes = patientData.susData.hasDiabetes.toString();
      initialAnswers.hasHypertension =
        patientData.susData.hasHypertension.toString();
    }

    // Se confirmou os dados SUS, adiciona as respostas confirmadas e pula as 3 primeiras perguntas
    if (patientData?.susData && susDataConfirmed) {
      initialAnswers.isSmoker = patientData.susData.isSmoker.toString();
      initialAnswers.hasDiabetes = patientData.susData.hasDiabetes.toString();
      initialAnswers.hasHypertension =
        patientData.susData.hasHypertension.toString();
    }

    // Se confirmou os dados SUS, pula as 3 primeiras perguntas (começa na pergunta 4 = índice 3)
    const startFromQuestion = patientData?.susData && susDataConfirmed ? 3 : 0;

    return (
      <ErrorBoundary>
        <InterviewFlow
          questions={generateDynamicQuestions}
          isForSelf={isForSelf}
          title="Triagem para consulta médica"
          description="Algumas perguntas sobre sua saúde para melhor direcionamento do atendimento."
          onComplete={handleScreeningComplete}
          onBack={handleBack}
          initialAnswers={{ ...initialAnswers, ...currentAnswers }}
          showSummary={true}
          summaryLabels={summaryLabels}
          confirmationText="Ao confirmar declaro que as informações de saúde fornecidas são verdadeiras e atuais."
          isLoading={isLoading}
          startFromQuestion={startFromQuestion}
          // Callback para monitorar mudanças nas respostas
          onAnswerChange={(answers) => setCurrentAnswers(answers)}
        />
      </ErrorBoundary>
    );
  }

  return null;
}
