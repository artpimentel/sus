"use client";

import styles from "./InterviewFlow.module.css";
import { useState, useMemo } from "react";
import StepHeader from "@/components/StepHeader/StepHeader";
import RadioGroup from "@/components/ui/RadioGroup/RadioGroup";
import Label from "@/components/ui/Label/Label";
import Dropdown from "@/components/ui/Dropdown/Dropdown";
import InteractiveBody from "@/components/ui/InteractiveBody";
import { InterviewStep } from "@/types/screening";
import {
  formatDateInput,
  convertToISODate,
  convertFromISODate,
} from "@/utils/dateUtils";

export interface InterviewQuestion {
  id: string;
  title: string;
  titleForSelf: string;
  titleForOther: string;
  type:
    | "radio"
    | "date"
    | "text"
    | "name"
    | "body"
    | "conditional"
    | "conditional-dropdown";
  options?: Array<{ value: string; label: string }>;
  required?: boolean;
  placeholder?: string;
  maxLength?: number;
  multiple?: boolean; // Para tipo "body" - permitir múltiplas seleções
  verticalLayout?: boolean; // Para forçar opções de radio em layout vertical
  conditional?: {
    primaryQuestion: string;
    secondaryLabel?: string;
    secondaryPlaceholder?: string;
    checkboxLabel?: string;
  };
}

export interface InterviewFlowProps {
  questions: InterviewQuestion[];
  isForSelf: boolean;
  title: string;
  description: string;
  onComplete: (answers: Record<string, any>) => void;
  onBack: () => void;
  initialAnswers?: Record<string, any>;
  showSummary?: boolean;
  summaryLabels?: Record<string, string>;
  confirmationText?: string;
  isLoading?: boolean;
  startFromQuestion?: number; // Nova prop para pular perguntas iniciais
  onAnswerChange?: (answers: Record<string, any>) => void; // Callback para mudanças nas respostas
}

export default function InterviewFlow({
  questions,
  isForSelf,
  title,
  description,
  onComplete,
  onBack,
  initialAnswers = {},
  showSummary = true,
  summaryLabels = {},
  confirmationText = "Ao confirmar declaro que as informações fornecidas são verdadeiras e que estou ciente da confidencialidade desses dados.",
  isLoading = false,
  startFromQuestion = 0, // Nova prop com valor padrão 0
  onAnswerChange, // Callback para mudanças nas respostas
}: InterviewFlowProps) {
  const [currentStep, setCurrentStep] = useState(startFromQuestion);
  const [answers, setAnswers] = useState<Record<string, any>>(initialAnswers);
  const [showSummaryScreen, setShowSummaryScreen] = useState(false);

  // Converte as perguntas para o formato InterviewStep
  const steps: InterviewStep[] = useMemo(
    () =>
      questions.map((question, index) => ({
        id: parseInt(question.id) || index + 1,
        title: isForSelf ? question.titleForSelf : question.titleForOther,
        type: question.type,
        options: question.options,
        completed: (() => {
          const answer = answers[question.id];

          // Se a pergunta está antes do startFromQuestion, considera automaticamente completa
          if (index < startFromQuestion) {
            return true;
          }

          if (!answer) return false;

          if (question.type === "date") {
            // Para datas, verifica se está no formato completo
            if (typeof answer === "string") {
              if (answer.includes("/")) {
                return answer.length === 10;
              }
              if (answer.includes("-")) {
                return answer.length === 10;
              }
            }
            return false;
          }

          if (question.type === "text") {
            // Para texto, verifica se não está vazio (apenas se for obrigatório)
            if (question.required === false) {
              return true; // Campo não obrigatório sempre é válido
            }
            return typeof answer === "string" && answer.trim().length > 0;
          }

          if (question.type === "name") {
            // Para nome, verifica se ambos os campos estão preenchidos
            return (
              typeof answer === "object" &&
              answer?.firstName?.trim() &&
              answer?.lastName?.trim()
            );
          }

          if (question.type === "body") {
            // Para body, verifica se pelo menos uma parte foi selecionada (apenas se obrigatório)
            if (question.required === false) {
              return true; // Campo não obrigatório sempre é válido
            }
            return Array.isArray(answer) && answer.length > 0;
          }

          if (question.type === "conditional") {
            // Para conditional, verifica se respondeu sim/não
            if (!answer || !answer.primary) return false;

            // Se respondeu "true" (sim), verifica se preencheu o campo secundário ou marcou "não sei"
            if (answer.primary === "true") {
              return (
                answer.dontKnow === true ||
                (answer.secondary && answer.secondary.trim().length > 0)
              );
            }

            // Se respondeu "false" (não), está completo
            return true;
          }

          if (question.type === "conditional-dropdown") {
            // Para conditional-dropdown, verifica se respondeu sim/não
            if (!answer || !answer.primary) return false;

            // Se respondeu "true" (sim), verifica se selecionou uma opção (sem opção "não sei")
            if (answer.primary === "true") {
              return answer.secondary && answer.secondary.trim().length > 0;
            }

            // Se respondeu "false" (não), está completo
            return true;
          }

          return !!answer;
        })(),
      })),
    [questions, isForSelf, answers, startFromQuestion],
  );

  // Proteção contra índice inválido
  const safeCurrentStep = Math.max(
    startFromQuestion,
    Math.min(currentStep, steps.length - 1),
  );
  const currentStepData = steps[safeCurrentStep];
  const currentQuestion = questions[safeCurrentStep];
  const isLastStep = safeCurrentStep === steps.length - 1;

  // Verifica se todas as perguntas relevantes (a partir de startFromQuestion) estão completas
  const allStepsCompleted = steps
    .slice(startFromQuestion)
    .every((step) => step.completed);

  // Proteção adicional: se não há steps ou currentStepData/currentQuestion são undefined
  if (steps.length === 0 || !currentStepData || !currentQuestion) {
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
        <h2>Carregando...</h2>
        <p>Preparando as perguntas da triagem.</p>
      </div>
    );
  }

  const handleAnswerChange = (
    questionId: string,
    value: string | string[] | object,
  ) => {
    const newAnswers = {
      ...answers,
      [questionId]: value,
    };
    setAnswers(newAnswers);

    // Chama o callback se fornecido
    if (onAnswerChange) {
      onAnswerChange(newAnswers);
    }
  };

  const getCurrentAnswer = () => {
    const answer = answers[currentQuestion.id];
    if (currentQuestion.type === "date" && answer) {
      return convertFromISODate(answer);
    }
    if (currentQuestion.type === "name" && answer) {
      return answer; // Retorna o objeto { firstName, lastName }
    }
    if (currentQuestion.type === "body" && answer) {
      return Array.isArray(answer) ? answer : []; // Retorna array de partes selecionadas
    }
    if (currentQuestion.type === "conditional" && answer) {
      return answer; // Retorna o objeto { primary, secondary, dontKnow }
    }
    return answer || "";
  };

  const handleNext = () => {
    if (safeCurrentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else if (isLastStep && currentStepData.completed && allStepsCompleted) {
      if (showSummary) {
        setShowSummaryScreen(true);
      } else {
        onComplete(answers);
      }
    }
  };

  const handleBack = () => {
    if (showSummaryScreen) {
      setShowSummaryScreen(false);
    } else if (safeCurrentStep > startFromQuestion) {
      setCurrentStep((prev) => prev - 1);
    } else {
      onBack();
    }
  };

  const handleComplete = () => {
    onComplete(answers);
  };

  const renderAnswer = (questionId: string, type: string, answer: any) => {
    if (!answer) return "Não informado";

    if (type === "date") {
      return typeof answer === "string" && answer.includes("-")
        ? convertFromISODate(answer)
        : answer;
    }

    if (type === "name") {
      if (typeof answer === "object" && answer.firstName && answer.lastName) {
        return `${answer.firstName} ${answer.lastName}`;
      }
      return "Não informado";
    }

    if (type === "body") {
      if (Array.isArray(answer) && answer.length > 0) {
        // Mapear IDs para nomes das partes do corpo
        const bodyPartsMap: Record<string, string> = {
          head: "Cabeça",
          neck: "Pescoço",
          chest: "Peito",
          shoulders: "Ombros",
          arms: "Braços",
          elbows: "Cotovelos",
          forearms: "Antebraços",
          hands: "Mãos",
          abdomen: "Abdômen",
          pelvis: "Pelve",
          hip: "Quadril",
          thighs: "Coxas",
          knees: "Joelhos",
          shins: "Canelas",
          feet: "Pés",
        };
        return answer
          .map((partId) => bodyPartsMap[partId] || partId)
          .join(", ");
      }
      return "Nenhuma parte selecionada";
    }

    if (type === "radio") {
      const question = questions.find((q) => q.id === questionId);
      const option = question?.options?.find((opt) => opt.value === answer);
      return option?.label || answer;
    }

    if (type === "conditional") {
      if (!answer || !answer.primary) return "Não informado";

      if (answer.primary === "false") {
        return "Não";
      }

      if (answer.primary === "true") {
        if (answer.dontKnow === true) {
          return "Sim - Não sei o valor";
        }
        if (answer.secondary && answer.secondary.trim()) {
          return `Sim - ${answer.secondary}`;
        }
        return "Sim";
      }

      return "Não informado";
    }

    if (type === "conditional-dropdown") {
      if (!answer || !answer.primary) return "Não informado";

      if (answer.primary === "false") {
        return "Não";
      }

      if (answer.primary === "true") {
        if (answer.secondary && answer.secondary.trim()) {
          // Busca o label da opção selecionada
          const question = questions.find((q) => q.id === questionId);
          const option = question?.options?.find(
            (opt) => opt.value === answer.secondary,
          );
          return `Sim - ${option?.label || answer.secondary}`;
        }
        return "Sim";
      }

      return "Não informado";
    }

    return answer;
  };

  const renderSummary = () => (
    <div className={styles.summary}>
      <h3>Resumo das Respostas</h3>
      {questions.slice(startFromQuestion).map((question) => {
        const label = summaryLabels[question.id] || question.title;
        const answer = answers[question.id];

        return (
          <div key={question.id} className={styles.summaryItem}>
            <strong>{label}:</strong>{" "}
            {renderAnswer(question.id, question.type, answer)}
          </div>
        );
      })}
    </div>
  );

  if (showSummaryScreen && showSummary) {
    return (
      <section className={styles.container}>
        <StepHeader
          title="Confirmação"
          description="Revise suas respostas antes de finalizar."
        />
        <div className={styles.content}>
          {renderSummary()}
          <div className={styles.bottom}>
            <p className={styles.confirmationText}>{confirmationText}</p>
            <div className={styles.actions}>
              <button
                className={`${styles.button} ${styles.secondary}`}
                onClick={handleBack}
                disabled={isLoading}
              >
                Voltar
              </button>
              <button
                className={`${styles.button} ${styles.primary}`}
                onClick={handleComplete}
                disabled={isLoading}
              >
                {isLoading ? "Finalizando..." : "Confirmar"}
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.container}>
      <StepHeader title={title} description={description} />

      <div className={styles.content}>
        <div className={styles.question}>
          {currentQuestion.type !== "body" && <h2>{currentStepData.title}</h2>}

          {currentStepData.type === "radio" && currentStepData.options && (
            <RadioGroup
              name={`question-${safeCurrentStep}`}
              options={currentStepData.options}
              value={getCurrentAnswer()}
              onChange={(value) =>
                handleAnswerChange(currentQuestion.id, value)
              }
              vertical={currentQuestion.verticalLayout}
            />
          )}

          {currentQuestion.type === "conditional" &&
            currentQuestion.conditional && (
              <div className={styles.conditionalQuestion}>
                <RadioGroup
                  name={`question-${safeCurrentStep}-primary`}
                  options={[
                    { value: "true", label: "Sim" },
                    { value: "false", label: "Não" },
                  ]}
                  value={getCurrentAnswer()?.primary || ""}
                  onChange={(value) => {
                    const currentAnswer = getCurrentAnswer() || {};
                    handleAnswerChange(currentQuestion.id, {
                      ...currentAnswer,
                      primary: value,
                      // Reset secondary fields when changing primary answer
                      secondary:
                        value === "false" ? "" : currentAnswer.secondary || "",
                      dontKnow:
                        value === "false"
                          ? false
                          : currentAnswer.dontKnow || false,
                    });
                  }}
                />

                {getCurrentAnswer()?.primary === "true" && (
                  <div className={styles.conditionalFields}>
                    <Label
                      label={
                        currentQuestion.conditional.secondaryLabel || "Valor"
                      }
                      htmlFor={`${currentQuestion.id}-secondary`}
                    >
                      <input
                        type="text"
                        id={`${currentQuestion.id}-secondary`}
                        placeholder={
                          currentQuestion.conditional.secondaryPlaceholder || ""
                        }
                        value={getCurrentAnswer()?.secondary || ""}
                        onChange={(e) => {
                          const currentAnswer = getCurrentAnswer() || {};
                          handleAnswerChange(currentQuestion.id, {
                            ...currentAnswer,
                            secondary: e.target.value,
                            dontKnow: false, // Desabilita checkbox se digitou algo
                          });
                        }}
                        disabled={getCurrentAnswer()?.dontKnow === true}
                      />
                    </Label>

                    <label className={styles.checkboxLabel}>
                      <input
                        type="checkbox"
                        checked={getCurrentAnswer()?.dontKnow === true}
                        onChange={(e) => {
                          const currentAnswer = getCurrentAnswer() || {};
                          handleAnswerChange(currentQuestion.id, {
                            ...currentAnswer,
                            dontKnow: e.target.checked,
                            secondary: e.target.checked
                              ? ""
                              : currentAnswer.secondary || "",
                          });
                        }}
                      />
                      {currentQuestion.conditional.checkboxLabel || "Não sei"}
                    </label>
                  </div>
                )}
              </div>
            )}

          {currentQuestion.type === "conditional-dropdown" &&
            currentQuestion.conditional && (
              <div className={styles.conditionalQuestion}>
                <RadioGroup
                  name={`question-${safeCurrentStep}-primary`}
                  options={[
                    { value: "true", label: "Sim" },
                    { value: "false", label: "Não" },
                  ]}
                  value={getCurrentAnswer()?.primary || ""}
                  onChange={(value) => {
                    const currentAnswer = getCurrentAnswer() || {};
                    handleAnswerChange(currentQuestion.id, {
                      ...currentAnswer,
                      primary: value,
                      // Reset secondary fields when changing primary answer
                      secondary:
                        value === "false" ? "" : currentAnswer.secondary || "",
                      dontKnow:
                        value === "false"
                          ? false
                          : currentAnswer.dontKnow || false,
                    });
                  }}
                />

                {getCurrentAnswer()?.primary === "true" && (
                  <div className={styles.conditionalFields}>
                    <Label
                      label={
                        currentQuestion.conditional.secondaryLabel || "Opção"
                      }
                      htmlFor={`${currentQuestion.id}-secondary`}
                    >
                      <Dropdown
                        options={currentQuestion.options || []}
                        value={getCurrentAnswer()?.secondary || ""}
                        placeholder={
                          currentQuestion.conditional.secondaryPlaceholder ||
                          "Selecione"
                        }
                        onSelect={(value) => {
                          const currentAnswer = getCurrentAnswer() || {};
                          handleAnswerChange(currentQuestion.id, {
                            ...currentAnswer,
                            secondary: value,
                            dontKnow: false, // Desabilita checkbox se selecionou algo
                          });
                        }}
                        searchable={true}
                      />
                    </Label>

                    {currentQuestion.conditional.checkboxLabel && (
                      <label className={styles.checkboxLabel}>
                        <input
                          type="checkbox"
                          checked={getCurrentAnswer()?.dontKnow === true}
                          onChange={(e) => {
                            const currentAnswer = getCurrentAnswer() || {};
                            handleAnswerChange(currentQuestion.id, {
                              ...currentAnswer,
                              dontKnow: e.target.checked,
                              secondary: e.target.checked
                                ? ""
                                : currentAnswer.secondary || "",
                            });
                          }}
                        />
                        {currentQuestion.conditional.checkboxLabel}
                      </label>
                    )}
                  </div>
                )}
              </div>
            )}

          {currentStepData.type === "date" && (
            <Label label="Data de nascimento" htmlFor="birthDate">
              <input
                type="text"
                placeholder="dd/mm/aaaa"
                value={getCurrentAnswer()}
                onChange={(e) => {
                  const formattedValue = formatDateInput(e.target.value);
                  // Só converte para ISO se a data estiver completa (10 caracteres)
                  if (formattedValue.length === 10) {
                    const isoDate = convertToISODate(formattedValue);
                    handleAnswerChange(currentQuestion.id, isoDate);
                  } else {
                    // Armazena o valor parcial formatado
                    handleAnswerChange(currentQuestion.id, formattedValue);
                  }
                }}
                maxLength={10}
              />
            </Label>
          )}

          {currentQuestion.type === "text" && (
            <Label label={currentQuestion.title} htmlFor={currentQuestion.id}>
              <input
                type="text"
                id={currentQuestion.id}
                placeholder={currentQuestion.placeholder || ""}
                value={getCurrentAnswer()}
                onChange={(e) =>
                  handleAnswerChange(currentQuestion.id, e.target.value)
                }
                maxLength={currentQuestion.maxLength}
              />
            </Label>
          )}

          {currentQuestion.type === "name" && (
            <div className={styles.nameFields}>
              <Label
                label="Primeiro nome"
                htmlFor={`${currentQuestion.id}-first`}
              >
                <input
                  type="text"
                  id={`${currentQuestion.id}-first`}
                  placeholder="Digite o primeiro nome"
                  value={getCurrentAnswer()?.firstName || ""}
                  onChange={(e) => {
                    const currentAnswer = getCurrentAnswer() || {};
                    handleAnswerChange(currentQuestion.id, {
                      ...currentAnswer,
                      firstName: e.target.value,
                    });
                  }}
                  maxLength={50}
                />
              </Label>
              <Label label="Último nome" htmlFor={`${currentQuestion.id}-last`}>
                <input
                  type="text"
                  id={`${currentQuestion.id}-last`}
                  placeholder="Digite o último nome"
                  value={getCurrentAnswer()?.lastName || ""}
                  onChange={(e) => {
                    const currentAnswer = getCurrentAnswer() || {};
                    handleAnswerChange(currentQuestion.id, {
                      ...currentAnswer,
                      lastName: e.target.value,
                    });
                  }}
                  maxLength={50}
                />
              </Label>
            </div>
          )}

          {currentQuestion.type === "body" && (
            <InteractiveBody
              selectedParts={getCurrentAnswer()}
              onChange={(selectedParts) =>
                handleAnswerChange(currentQuestion.id, selectedParts)
              }
              multiple={currentQuestion.multiple !== false} // Default: true
              questionTitle={currentStepData.title}
            />
          )}
        </div>

        {/* Indicador de progresso */}
        <div className={styles.progressContainer}>
          <div className={styles.progressBar}>
            <div
              className={styles.progressFill}
              style={{
                width: `${((safeCurrentStep - startFromQuestion + 1) / (steps.length - startFromQuestion)) * 100}%`,
              }}
            />
          </div>
          <span className={styles.progressText}>
            {safeCurrentStep - startFromQuestion + 1} de{" "}
            {steps.length - startFromQuestion}
          </span>
        </div>

        <div className={styles.actions}>
          <button
            className={`${styles.button} ${styles.secondary}`}
            onClick={handleBack}
          >
            Voltar
          </button>

          {!isLastStep ? (
            <button
              className={`${styles.button} ${styles.primary}`}
              onClick={handleNext}
              disabled={!currentStepData.completed}
            >
              Próximo
            </button>
          ) : (
            <button
              className={`${styles.button} ${styles.primary}`}
              onClick={handleNext}
              disabled={!currentStepData.completed}
            >
              {showSummary ? "Finalizar" : "Confirmar"}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
