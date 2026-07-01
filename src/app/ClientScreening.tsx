"use client";

import styles from "./ClientScreening.module.css";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useScreening } from "./provider";
import StepHeader from "@/components/StepHeader/StepHeader";
import Label from "@/components/ui/Label/Label";
import RadioGroup from "@/components/ui/RadioGroup/RadioGroup";
import {
  formatCPF,
  validateCPF,
  isCPFComplete,
  unformatCPF,
} from "@/utils/cpf";
import { consultSusApi, SusPatientData } from "@/data/mockSusData";
import Spinner from "@/components/ui/Spinner/Spinner";

export default function ClientScreening() {
  const router = useRouter();
  const { patientData, setPatientData } = useScreening();

  // Inicializa o contexto selecionado com base nos dados existentes
  const [selectedContext, setSelectedContext] = useState<string>(
    patientData?.context || "",
  );
  const [cpf, setCpf] = useState<string>(
    patientData?.cpf ? formatCPF(patientData.cpf) : "",
  );
  const [cpfError, setCpfError] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [dontInformCpf, setDontInformCpf] = useState<boolean>(false);

  // Sincroniza o estado local com os dados do contexto
  useEffect(() => {
    if (patientData?.context && !selectedContext) {
      setSelectedContext(patientData.context);
    }
    if (patientData?.cpf && !cpf) {
      setCpf(formatCPF(patientData.cpf));
    }
  }, [patientData?.context, patientData?.cpf, selectedContext, cpf]);

  function handleContextChange(value: string) {
    setSelectedContext(value);
    console.log("Contexto selecionado:", value);
  }

  function handleCPFChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    const formattedCPF = formatCPF(value);

    setCpf(formattedCPF);

    // Se digitou algo no CPF, desabilita o checkbox
    if (value.length > 0) {
      setDontInformCpf(false);
    }

    // Limpa erro anterior
    setCpfError("");

    // Valida apenas se o CPF estiver completo
    if (isCPFComplete(formattedCPF)) {
      if (!validateCPF(formattedCPF)) {
        setCpfError("CPF inválido");
      }
      // Removida a consulta automática - agora só valida o formato
    }
  }

  function handleCheckboxChange(checked: boolean) {
    setDontInformCpf(checked);
    if (checked) {
      setCpf("");
      setCpfError("");
    }
  }

  function onBack() {
    setSelectedContext("");
    setCpf("");
    setCpfError("");
    setDontInformCpf(false);
  }

  async function handleConfirm() {
    // Se o checkbox estiver marcado, vai direto para a entrevista
    if (dontInformCpf) {
      const patientData = {
        context: selectedContext as "self" | "other",
        dataSource: "interview" as const,
      };

      setPatientData(patientData);
      router.push("/interview");
      return;
    }

    if (cpf && !validateCPF(cpf)) {
      setCpfError("CPF inválido");
      return;
    }

    setIsLoading(true);
    setCpfError("");

    let susDataResult = null;

    // Se há CPF, faz a consulta
    if (cpf) {
      try {
        susDataResult = await consultSusApi(cpf);

        if (!susDataResult) {
          setCpfError("CPF não encontrado na base do SUS");
        }
      } catch (error) {
        setCpfError("Erro ao consultar CPF. Tente novamente.");
        console.error("Erro na consulta SUS:", error);
        setIsLoading(false);
        return;
      }
    }

    // Salva dados do paciente com CPF e dados do SUS (se disponível)
    const patientData = {
      cpf: unformatCPF(cpf),
      context: selectedContext as "self" | "other",
      dataSource: "cpf" as const,
      susData: susDataResult || undefined,
    };

    setPatientData(patientData);

    console.log("Dados salvos:", patientData);

    // Se tem dados do SUS, vai direto para o menu
    // Se não tem dados do SUS, vai para a entrevista para coletar informações básicas
    if (susDataResult) {
      router.push("/menu");
    } else {
      router.push("/interview");
    }
  }

  const isCPFValid = cpf === "" || (isCPFComplete(cpf) && validateCPF(cpf));
  const canConfirm =
    !isLoading && ((cpf !== "" && isCPFValid) || dontInformCpf);
  const canBack = !isLoading && selectedContext !== "";

  return (
    <>
      <section className={styles.container}>
        {!selectedContext ? (
          <>
            <StepHeader title="Para quem é o atendimento?" />

            <RadioGroup
              name="screening-context"
              options={[
                { label: "Para outra pessoa", value: "other" },
                { label: "Para mim mesmo", value: "self" },
              ]}
              value={selectedContext}
              onChange={handleContextChange}
            />
          </>
        ) : (
          <>
            <StepHeader
              title={`Digite ${selectedContext === "self" ? "seu CPF..." : "o CPF do paciente..."}`}
              description={`Com ele, podemos localizar ${selectedContext === "self" ? "seu cadastro SUS" : "o cadastro SUS do paciente"} e agilizar o atendimento.`}
            />

            <Label label="CPF" htmlFor="cpf">
              <input
                id="cpf"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                placeholder="000.000.000-00"
                value={cpf}
                onChange={handleCPFChange}
                maxLength={14}
                className={cpfError ? styles.inputError : ""}
                disabled={isLoading || dontInformCpf}
              />

              {cpfError && (
                <span className={styles.errorMessage}>{cpfError}</span>
              )}
            </Label>

            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={dontInformCpf}
                onChange={(e) => handleCheckboxChange(e.target.checked)}
                disabled={isLoading}
              />
              Não sei, não tenho ou não quero informar o CPF
            </label>

            {dontInformCpf && (
              <p className={styles.infoMessage}>
                <strong>Atenção:</strong> Será necessário preencher um pequeno
                formulário com informações básicas para continuar com o
                atendimento.
              </p>
            )}

            <div className={styles.actions}>
              {isLoading ? (
                <Spinner size={24} color="var(--primary-color)" />
              ) : (
                <>
                  <button 
                    className={`${styles.button} ${styles.secondary}`}
                    onClick={onBack} 
                    disabled={!canBack}
                  >
                    Voltar
                  </button>
                  <button
                    className={`${styles.button} ${styles.primary}`}
                    onClick={handleConfirm}
                    disabled={!canConfirm}
                  >
                    Continuar
                  </button>
                </>
              )}
            </div>
          </>
        )}
      </section>
    </>
  );
}
