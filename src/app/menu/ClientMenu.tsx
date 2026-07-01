"use client";

import styles from "./ClientMenu.module.css";
import { useRouter } from "next/navigation";
import { useScreening } from "../provider";
import { formatAndCapitalizeDisplayName } from "@/utils/displayName";
import StepHeader from "@/components/StepHeader/StepHeader";
import { NonInteractiveText, NonInteractiveHeading, NonInteractiveParagraph } from "@/components/ui/NonInteractiveText";
import { Stethoscope, Pill, FileText, Syringe } from "lucide-react";

interface MenuCard {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  imageUrl?: string; // Optional para usar imagens em vez de ícones
}

const menuOptions: MenuCard[] = [
  {
    id: "medical-care",
    title: "Consulta",
    description:
      "Consulte profissionais da saúde para diagnóstico e tratamento.",
    icon: Stethoscope,
  },
  {
    id: "medications",
    title: "Medicamentos",
    description:
      "Veja medicamentos disponíveis e retire suas prescrições médicas.",
    icon: Pill,
  },
  {
    id: "exams",
    title: "Exames",
    description: "Marque e realize exames laboratoriais e de imagem.",
    icon: FileText,
  },
  {
    id: "vaccination",
    title: "Vacinação",
    description:
      "Mantenha sua carteira de vacinação em dia com as vacinas disponíveis.",
    icon: Syringe,
  },
];

export default function ClientMenu() {
  const router = useRouter();
  const { patientData, interviewData } = useScreening();
  const hasSusData = patientData?.susData;

  const handleCardClick = (cardId: string) => {
    console.log(`Card clicked: ${cardId}`);

    switch (cardId) {
      case "medical-care":
        router.push("/screening");
        break;
      case "medications":
        // TODO: Implementar rota de medicamentos
        console.log("Navegando para medicamentos");
        break;
      case "exams":
        // TODO: Implementar rota de exames
        console.log("Navegando para exames");
        break;
      case "vaccination":
        // TODO: Implementar rota de vacinação
        console.log("Navegando para vacinação");
        break;
      default:
        console.log(`Opção não implementada: ${cardId}`);
    }
  };

  // Determina o nome a ser exibido
  const getDisplayName = () => {
    if (patientData?.susData?.name) {
      return formatAndCapitalizeDisplayName(patientData.susData.name);
    }
    if (interviewData?.fullName) {
      return interviewData.fullName;
    }
    return patientData?.context === "self" ? "Paciente" : "Acompanhante";
  };

  return (
    <div className={styles.container}>
      <StepHeader
        title={`Olá, ${getDisplayName()}!`}
        description="Selecione uma opção abaixo para continuar."
      />

      <div className={styles.menuGrid}>
        {menuOptions.map((option) => (
          <div
            key={option.id}
            className={styles.card}
            onClick={() => handleCardClick(option.id)}
          >
            <div className={styles.iconContainer}>
              {option.imageUrl ? (
                <img
                  src={option.imageUrl}
                  alt={option.title}
                  className={styles.cardImage}
                />
              ) : (
                <option.icon size={80} className={styles.cardIcon} />
              )}
            </div>
            <NonInteractiveText className={styles.intro}>
              <NonInteractiveHeading level={2} className={styles.cardTitle}>{option.title}</NonInteractiveHeading>
              <NonInteractiveParagraph className={styles.cardDescription}>{option.description}</NonInteractiveParagraph>
            </NonInteractiveText>
          </div>
        ))}
      </div>
    </div>
  );
}
