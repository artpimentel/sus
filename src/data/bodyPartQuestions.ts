// Perguntas específicas baseadas nas partes do corpo selecionadas

import { InterviewQuestion } from "@/components/InterviewFlow/InterviewFlow";

export interface BodyPartQuestion {
  id: string;
  question: string;
  type:
    | "boolean"
    | "text"
    | "duration"
    | "conditional"
    | "conditional-dropdown";
  required?: boolean;
  options?: Array<{ value: string; label: string }>;
  conditionalOn?: string; // ID da pergunta da qual esta depende
}

export interface BodyPartQuestionsGroup {
  bodyPartId: string;
  bodyPartName: string;
  questions: BodyPartQuestion[];
}

// Definição das perguntas por parte do corpo
export const bodyPartQuestions: BodyPartQuestionsGroup[] = [
  {
    bodyPartId: "head",
    bodyPartName: "Cabeça",
    questions: [
      {
        id: "head_trauma",
        question: "Sofreu alguma pancada na cabeça?",
        type: "boolean",
        required: true,
      },
      {
        id: "head_consciousness",
        question: "Houve perda de consciência?",
        type: "boolean",
        required: true,
      },
      {
        id: "head_vision",
        question: "Está enxergando normalmente?",
        type: "boolean",
        required: true,
      },
      {
        id: "head_pain_type",
        question: "Sente dor aguda ou constante?",
        type: "boolean",
        required: true,
      },
      {
        id: "head_dizziness",
        question: "Sente tontura ou desorientação?",
        type: "boolean",
        required: true,
      },
    ],
  },
  {
    bodyPartId: "neck",
    bodyPartName: "Pescoço",
    questions: [
      {
        id: "neck_stiffness",
        question: "O pescoço está rígido?",
        type: "boolean",
        required: true,
      },
      {
        id: "neck_cough",
        question: "Tem tossido?",
        type: "boolean",
        required: true,
      },
      {
        id: "neck_throat_pain",
        question: "Sente dor na garganta?",
        type: "boolean",
        required: true,
      },
      {
        id: "neck_swallowing",
        question: "Está com dificuldade para engolir?",
        type: "boolean",
        required: true,
      },
      {
        id: "neck_swallowing",
        question: "Está com dificuldade para respirar?",
        type: "boolean",
        required: true,
      },
    ],
  },
  {
    bodyPartId: "chest",
    bodyPartName: "Peito",
    questions: [
      {
        id: "chest_pain_type",
        question: "Sente dor aguda ou constante?",
        type: "boolean",
        required: true,
      },
      {
        id: "chest_pain_breathing",
        question: "A dor piora ao respirar?",
        type: "boolean",
        required: true,
      },
      {
        id: "chest_shortness_breath",
        question: "Está com dificuldade para respirar?",
        type: "boolean",
        required: true,
      },
      {
        id: "chest_palpitations",
        question: "Está com palpitações?",
        type: "boolean",
        required: true,
      },
      {
        id: "chest_weakness",
        question: "Sente fraqueza?",
        type: "boolean",
        required: true,
      },
    ],
  },
  {
    bodyPartId: "abdomen",
    bodyPartName: "Abdômen",
    questions: [
      {
        id: "abdomen_pain_type",
        question: "Sente dor aguda ou constante?",
        type: "boolean",
        required: true,
      },
      {
        id: "abdomen_nausea",
        question: "Sente enjoo?",
        type: "boolean",
        required: true,
      },
      {
        id: "abdomen_diarrhea",
        question: "Está com diarreia?",
        type: "boolean",
        required: true,
      },
      {
        id: "abdomen_vomiting",
        question: "Está vomitando?",
        type: "boolean",
        required: true,
      },
      {
        id: "abdomen_bleeding",
        question: "Há sangramento?",
        type: "boolean",
        required: true,
      },
    ],
  },
  {
    bodyPartId: "pelvis",
    bodyPartName: "Pelve",
    questions: [
      {
        id: "pelvis_itching",
        question: "Sente coceira?",
        type: "boolean",
        required: true,
      },
      {
        id: "pelvis_urination_pain",
        question: "Sente dor ao urinar?",
        type: "boolean",
        required: true,
      },
      {
        id: "pelvis_bleeding",
        question: "Há sangramento?",
        type: "boolean",
        required: true,
      },
      {
        id: "pelvis_sexual_activity",
        question: "É sexualmente ativo?",
        type: "boolean",
        required: true,
      },
      {
        id: "pelvis_std_diagnosis",
        question: "Possui diagnóstico recente de alguma IST?",
        type: "conditional-dropdown",
        required: false,
        conditionalOn: "pelvis_pelvis_sexual_activity", // ID completo com prefixo
        options: [
          { value: "sifilis", label: "Sífilis" },
          { value: "gonorreia", label: "Gonorreia" },
          { value: "clamídia", label: "Clamídia" },
          { value: "herpes", label: "Herpes genital" },
          { value: "hpv", label: "HPV" },
          { value: "hepatite_b", label: "Hepatite B" },
          { value: "hiv", label: "HIV" },
          { value: "tricomonas", label: "Tricomoníase" },
          { value: "candida", label: "Candidíase" },
          { value: "other", label: "Outra" },
        ],
      },
    ],
  },
];

// Perguntas específicas para sexo masculino quando pelve for selecionada
export const maleSpecificQuestions: BodyPartQuestion[] = [];

// Perguntas específicas para sexo feminino quando pelve for selecionada
export const femaleSpecificQuestions: BodyPartQuestion[] = [
  {
    id: "pelvis_pregnancy",
    question: "Está grávida?",
    type: "boolean",
    required: true,
    conditionalOn: "pelvis_pelvis_sexual_activity", // ID completo com prefixo
  },
  {
    id: "pelvis_discharge",
    question: "Está com corrimento?",
    type: "boolean",
    required: true,
    conditionalOn: "pelvis_pelvis_sexual_activity", // ID completo com prefixo
  },
];

// Perguntas para membros (braços, pernas, mãos, pés, etc.)
export const limbQuestions: BodyPartQuestion[] = [
  {
    id: "limb_trauma",
    question: "Sofreu algum trauma no local?",
    type: "boolean",
    required: true,
  },
  {
    id: "limb_pain_type",
    question: "Sente dor aguda ou constante?",
    type: "boolean",
    required: true,
  },
  {
    id: "limb_swelling",
    question: "O local está inchado?",
    type: "boolean",
    required: true,
  },
  {
    id: "limb_movement",
    question: "Consegue movimentar o local?",
    type: "boolean",
    required: true,
  },
  {
    id: "limb_pain_movement",
    question: "A dor piora ao movimento?",
    type: "boolean",
    required: true,
  },
  {
    id: "limb_tingling",
    question: "Sente formigamento?",
    type: "boolean",
    required: true,
  },
];

// IDs das partes do corpo que são consideradas membros
export const limbBodyParts = [
  "arms",
  "elbows",
  "forearms",
  "hands",
  "thighs",
  "knees",
  "shins",
  "feet",
  "shoulders",
  "hip",
];

// Perguntas padrão que sempre devem ser feitas PRIMEIRO (tempo e febre)
export const priorityQuestions: BodyPartQuestion[] = [
  {
    id: "duration",
    question: "A quanto tempo isso te incomoda?",
    type: "duration",
    required: true,
  },
  {
    id: "fever",
    question: "Apresenta febre?",
    type: "conditional",
    required: true,
  },
];

// Função para obter as perguntas baseadas nas partes do corpo selecionadas
export function getQuestionsForBodyParts(
  selectedBodyParts: string[],
  gender: "male" | "female",
): BodyPartQuestion[] {
  const allQuestions: BodyPartQuestion[] = [];

  // PRIMEIRO: Adiciona as perguntas prioritárias (tempo e febre)
  allQuestions.push(...priorityQuestions);

  selectedBodyParts.forEach((partId) => {
    // Verifica se é uma parte específica com perguntas definidas
    const specificQuestions = bodyPartQuestions.find(
      (group) => group.bodyPartId === partId,
    );

    if (specificQuestions) {
      // Adiciona as perguntas específicas da parte do corpo
      allQuestions.push(
        ...specificQuestions.questions.map((q) => ({
          ...q,
          id: `${partId}_${q.id}`,
        })),
      );

      // Se for pelve, adiciona perguntas específicas por sexo
      if (partId === "pelvis") {
        const genderSpecificQuestions =
          gender === "male" ? maleSpecificQuestions : femaleSpecificQuestions;
        allQuestions.push(
          ...genderSpecificQuestions.map((q) => ({
            ...q,
            id: `${partId}_${q.id}`,
          })),
        );
      }
    } else if (limbBodyParts.includes(partId)) {
      // Para membros, usa as perguntas padrão de membros
      allQuestions.push(
        ...limbQuestions.map((q) => ({
          ...q,
          id: `${partId}_${q.id}`,
        })),
      );
    }
  });

  return allQuestions;
}

// Função para formatar as perguntas para o formato do InterviewFlow
export function formatQuestionsForInterview(
  questions: BodyPartQuestion[],
  isForSelf: boolean,
  answers: Record<string, any> = {},
): InterviewQuestion[] {
  console.log("formatQuestionsForInterview chamada com:", {
    questionsLength: questions.length,
    answers,
    questionsIds: questions.map((q) => ({
      id: q.id,
      conditionalOn: q.conditionalOn,
    })),
  });

  return questions
    .filter((question) => {
      // Se a pergunta tem dependência condicional, verifica se deve ser mostrada
      if (question.conditionalOn) {
        const dependentAnswer = answers[question.conditionalOn];
        const shouldShow = dependentAnswer === "true";
        console.log(`Pergunta condicional ${question.id}:`, {
          conditionalOn: question.conditionalOn,
          dependentAnswer,
          shouldShow,
        });
        return shouldShow;
      }
      return true;
    })
    .map((question) => {
      const baseQuestion = {
        id: question.id,
        title: question.question,
        titleForSelf: isForSelf
          ? question.question
          : question.question.replace(/você|te|seu|sua/gi, (match) => {
              switch (match.toLowerCase()) {
                case "você":
                  return "o paciente";
                case "te":
                  return "o";
                case "seu":
                  return "do paciente";
                case "sua":
                  return "da paciente";
                default:
                  return match;
              }
            }),
        titleForOther: !isForSelf
          ? question.question.replace(/você|te|seu|sua/gi, (match) => {
              switch (match.toLowerCase()) {
                case "você":
                  return "o paciente";
                case "te":
                  return "o";
                case "seu":
                  return "do paciente";
                case "sua":
                  return "da paciente";
                default:
                  return match;
              }
            })
          : question.question,
        required: question.required !== false,
      };

      switch (question.type) {
        case "boolean":
          return {
            ...baseQuestion,
            type: "radio" as const,
            options: [
              { value: "true", label: "Sim" },
              { value: "false", label: "Não" },
            ],
          };

        case "text":
          return {
            ...baseQuestion,
            type: "text" as const,
            placeholder:
              question.id === "fever"
                ? 'Ex: 38°C, 39°C ou "não sei"'
                : question.id.includes("std_diagnosis")
                  ? 'Ex: Sífilis, Gonorreia, etc. ou "Não"'
                  : "Digite sua resposta",
          };

        case "duration":
          return {
            ...baseQuestion,
            type: "radio" as const,
            options: [
              { value: "less_than_day", label: "Menos de 1 dia" },
              { value: "1_to_3_days", label: "1 a 3 dias" },
              { value: "4_to_7_days", label: "4 a 7 dias" },
              { value: "1_to_2_weeks", label: "1 a 2 semanas" },
              { value: "2_to_4_weeks", label: "2 a 4 semanas" },
              { value: "more_than_month", label: "Mais de 1 mês" },
            ],
            verticalLayout: true,
          };

        case "conditional":
          return {
            ...baseQuestion,
            type: "conditional" as const,
            conditional: {
              primaryQuestion: baseQuestion.title,
              secondaryLabel: "Quanto?",
              secondaryPlaceholder: "Ex: 38°C, 39°C",
              checkboxLabel: "Não sei",
            },
          };

        case "conditional-dropdown":
          return {
            ...baseQuestion,
            type: "conditional-dropdown" as const,
            conditional: {
              primaryQuestion: baseQuestion.title,
              secondaryLabel: "Qual IST?",
              secondaryPlaceholder: "Selecione a IST",
            },
            options: question.options || [],
          };

        default:
          return {
            ...baseQuestion,
            type: "text" as const,
          };
      }
    });
}
