"use client";

import { bodyPartQuestions, limbBodyParts, limbQuestions, priorityQuestions } from "@/data/bodyPartQuestions";
import styles from "./BodyPartSummary.module.css";
import { NonInteractiveText, NonInteractiveHeading, NonInteractiveParagraph } from "@/components/ui/NonInteractiveText";

interface BodyPartSummaryProps {
  selectedBodyParts: string[];
  gender: 'male' | 'female';
}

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
  feet: "Pés"
};

export default function BodyPartSummary({ selectedBodyParts, gender }: BodyPartSummaryProps) {
  const getQuestionCountForBodyPart = (bodyPartId: string): number => {
    const specificQuestions = bodyPartQuestions.find(group => group.bodyPartId === bodyPartId);
    
    if (specificQuestions) {
      let count = specificQuestions.questions.length;
      
      // Adiciona perguntas específicas por sexo para pelve
      if (bodyPartId === 'pelvis') {
        count += 2; // 2 perguntas adicionais baseadas no sexo
      }
      
      return count;
    } else if (limbBodyParts.includes(bodyPartId)) {
      return limbQuestions.length;
    }
    
    return 0;
  };

  const totalBodyPartQuestions = selectedBodyParts.reduce((total, partId) => {
    return total + getQuestionCountForBodyPart(partId);
  }, 0);

  const totalQuestions = totalBodyPartQuestions + priorityQuestions.length;

  return (
    <NonInteractiveText className={styles.container}>
      <div className={styles.header}>
        <NonInteractiveHeading level={3}>Resumo das partes selecionadas</NonInteractiveHeading>
        <NonInteractiveParagraph className={styles.totalQuestions}>
          {totalQuestions} pergunta{totalQuestions !== 1 ? 's' : ''} adiciona{totalQuestions !== 1 ? 'is' : 'l'}
        </NonInteractiveParagraph>
      </div>
      
      <div className={styles.bodyPartsList}>
        {selectedBodyParts.map((partId) => {
          const partName = bodyPartsMap[partId] || partId;
          const questionCount = getQuestionCountForBodyPart(partId);
          
          return (
            <NonInteractiveText key={partId} className={styles.bodyPartItem}>
              <div className={styles.bodyPartInfo}>
                <NonInteractiveText as="span" className={styles.bodyPartName}>{partName}</NonInteractiveText>
                <NonInteractiveText as="span" className={styles.questionCount}>
                  {questionCount} pergunta{questionCount !== 1 ? 's' : ''}
                </NonInteractiveText>
              </div>
            </NonInteractiveText>
          );
        })}
      </div>

      <div className={styles.standardQuestions}>
        <NonInteractiveText className={styles.bodyPartItem}>
          <div className={styles.bodyPartInfo}>
            <NonInteractiveText as="span" className={styles.bodyPartName}>Perguntas gerais</NonInteractiveText>
            <NonInteractiveText as="span" className={styles.questionCount}>
              {priorityQuestions.length} pergunta{priorityQuestions.length !== 1 ? 's' : ''}
            </NonInteractiveText>
          </div>
        </NonInteractiveText>
      </div>
    </NonInteractiveText>
  );
}