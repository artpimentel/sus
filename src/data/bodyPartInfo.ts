export interface BodyPartInfo {
  id: string;
  name: string;
  description: string;
  commonSymptoms: string[];
  possibleCauses: string[];
}

export const bodyPartInfoData: BodyPartInfo[] = [
  {
    id: "head",
    name: "Cabeça",
    description:
      "Você indicou desconforto na cabeça. As próximas perguntas ajudam a entender melhor seus sintomas e orientar a triagem.",
    commonSymptoms: [
      "Dor de cabeça",
      "Tontura",
      "Enjoo",
      "Sensibilidade à luz ou ao som",
      "Alterações na visão",
    ],
    possibleCauses: [
      "Enxaqueca",
      "Sinusite",
      "Desidratação",
      "Trauma recente",
      "Alterações da pressão arterial",
    ],
  },

  {
    id: "neck",
    name: "Pescoço",
    description:
      "Você indicou desconforto no pescoço. Vamos avaliar a dor, os movimentos e outros sintomas relacionados.",
    commonSymptoms: [
      "Dor ao movimentar o pescoço",
      "Rigidez",
      "Dor na garganta",
      "Dificuldade para engolir",
      "Dor irradiando para os ombros",
    ],
    possibleCauses: [
      "Tensão muscular",
      "Torcicolo",
      "Infecção na garganta",
      "Trauma",
      "Problemas na coluna cervical",
    ],
  },

  {
    id: "chest",
    name: "Peito",
    description:
      "Você indicou desconforto no peito. Algumas perguntas são importantes para compreender melhor a característica da dor.",
    commonSymptoms: [
      "Dor ou pressão no peito",
      "Falta de ar",
      "Dor ao respirar",
      "Palpitações",
      "Fraqueza",
    ],
    possibleCauses: [
      "Dor muscular",
      "Ansiedade",
      "Problemas respiratórios",
      "Refluxo",
      "Alterações cardíacas",
    ],
  },

  {
    id: "shoulders",
    name: "Ombros",
    description:
      "Você indicou desconforto nos ombros. Vamos avaliar como esse incômodo afeta seus movimentos.",
    commonSymptoms: [
      "Dor ao levantar o braço",
      "Limitação de movimento",
      "Rigidez",
      "Fraqueza",
      "Inchaço",
    ],
    possibleCauses: [
      "Sobrecarga muscular",
      "Tendinite",
      "Bursite",
      "Trauma",
      "Problemas articulares",
    ],
  },

  {
    id: "arms",
    name: "Braços",
    description:
      "Você indicou desconforto nos braços. As próximas perguntas ajudam a entender a intensidade e as características da dor.",
    commonSymptoms: [
      "Dor",
      "Fraqueza",
      "Formigamento",
      "Dormência",
      "Dificuldade para movimentar",
    ],
    possibleCauses: [
      "Esforço excessivo",
      "Lesão muscular",
      "Compressão de nervos",
      "Trauma",
      "Problemas circulatórios",
    ],
  },

  {
    id: "elbows",
    name: "Cotovelos",
    description:
      "Você indicou desconforto nos cotovelos. Vamos investigar dor, mobilidade e sinais associados aos seus sintomas.",
    commonSymptoms: [
      "Dor ao dobrar ou estender",
      "Inchaço",
      "Rigidez",
      "Dor ao apoiar",
      "Sensibilidade ao toque",
    ],
    possibleCauses: [
      "Uso repetitivo",
      "Tendinite",
      "Bursite",
      "Trauma",
      "Inflamação articular",
    ],
  },

  {
    id: "forearms",
    name: "Antebraços",
    description:
      "Você indicou desconforto nos antebraços. Vamos avaliar sintomas relacionados aos movimentos e à sensibilidade.",
    commonSymptoms: [
      "Dor muscular",
      "Formigamento",
      "Queimação",
      "Fraqueza",
      "Fadiga",
    ],
    possibleCauses: [
      "Esforço repetitivo",
      "Sobrecarga muscular",
      "Compressão nervosa",
      "Tendinite",
      "Trauma",
    ],
  },

  {
    id: "hands",
    name: "Mãos",
    description:
      "Você indicou desconforto nas mãos. As próximas perguntas ajudam a compreender melhor os sintomas.",
    commonSymptoms: [
      "Dor",
      "Inchaço",
      "Formigamento",
      "Dormência",
      "Dificuldade para segurar objetos",
    ],
    possibleCauses: [
      "Uso repetitivo",
      "Tendinite",
      "Compressão nervosa",
      "Trauma",
      "Problemas articulares",
    ],
  },

  {
    id: "abdomen",
    name: "Abdômen",
    description:
      "Você indicou desconforto no abdômen. Vamos investigar características da dor e sintomas digestivos associados.",
    commonSymptoms: [
      "Dor abdominal",
      "Enjoo",
      "Vômitos",
      "Diarreia",
      "Inchaço abdominal",
    ],
    possibleCauses: [
      "Problemas digestivos",
      "Infecção gastrointestinal",
      "Gastrite",
      "Constipação",
      "Inflamações abdominais",
    ],
  },

  {
    id: "pelvis",
    name: "Pelve",
    description:
      "Você indicou desconforto na região pélvica. Algumas perguntas ajudam a compreender melhor seus sintomas.",
    commonSymptoms: [
      "Dor pélvica",
      "Dor ao urinar",
      "Sangramento",
      "Corrimento",
      "Dor durante a caminhada",
    ],
    possibleCauses: [
      "Infecção urinária",
      "Problemas ginecológicos ou urológicos",
      "Inflamação",
      "Hérnia",
      "Trauma",
    ],
  },

  {
    id: "hip",
    name: "Quadril",
    description:
      "Você indicou desconforto no quadril. Vamos avaliar como esse incômodo interfere na movimentação.",
    commonSymptoms: [
      "Dor ao caminhar",
      "Dor na virilha",
      "Rigidez",
      "Dificuldade para apoiar o peso",
      "Limitação de movimento",
    ],
    possibleCauses: [
      "Sobrecarga",
      "Bursite",
      "Artrose",
      "Trauma",
      "Inflamação",
    ],
  },

  {
    id: "thighs",
    name: "Coxas",
    description:
      "Você indicou desconforto nas coxas. As próximas perguntas ajudam a caracterizar melhor os sintomas.",
    commonSymptoms: [
      "Dor muscular",
      "Fraqueza",
      "Cãibras",
      "Rigidez",
      "Dificuldade para caminhar",
    ],
    possibleCauses: [
      "Distensão muscular",
      "Sobrecarga",
      "Trauma",
      "Problemas circulatórios",
      "Compressão nervosa",
    ],
  },

  {
    id: "knees",
    name: "Joelhos",
    description:
      "Você indicou desconforto nos joelhos. Vamos avaliar dor, estabilidade e mobilidade da articulação.",
    commonSymptoms: [
      "Dor ao caminhar",
      "Dor ao dobrar",
      "Inchaço",
      "Rigidez",
      "Sensação de instabilidade",
    ],
    possibleCauses: [
      "Sobrecarga",
      "Lesão ligamentar",
      "Lesão de menisco",
      "Artrose",
      "Inflamação",
    ],
  },

  {
    id: "shins",
    name: "Canelas",
    description:
      "Você indicou desconforto nas canelas. As próximas perguntas ajudam a compreender melhor a intensidade e o comportamento da dor.",
    commonSymptoms: [
      "Dor ao caminhar",
      "Dor ao correr",
      "Sensibilidade ao toque",
      "Inchaço",
      "Dor após esforço",
    ],
    possibleCauses: [
      "Sobrecarga",
      "Trauma",
      "Inflamação",
      "Fratura por estresse",
      "Problemas biomecânicos",
    ],
  },

  {
    id: "feet",
    name: "Pés",
    description:
      "Você indicou desconforto nos pés. Vamos investigar sintomas relacionados ao apoio e à locomoção.",
    commonSymptoms: [
      "Dor ao caminhar",
      "Dor no calcanhar",
      "Inchaço",
      "Formigamento",
      "Dificuldade para apoiar o pé",
    ],
    possibleCauses: [
      "Sobrecarga",
      "Trauma",
      "Inflamação",
      "Problemas na pisada",
      "Problemas circulatórios",
    ],
  },
];

export function getBodyPartInfo(partId: string): BodyPartInfo | undefined {
  return bodyPartInfoData.find((part) => part.id === partId);
}
