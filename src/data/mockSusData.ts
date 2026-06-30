/**
 * Dados fictícios para simular consulta na API do SUS
 * Contém CPFs cadastrados com informações das entrevistas
 */

export interface SusPatientData {
  cpf: string;
  name: string;
  gender: "male" | "female";
  birthDate: string; // formato YYYY-MM-DD
  isSmoker: boolean;
  hasDiabetes: boolean;
  hasHypertension: boolean;
  registrationDate: string;
  lastUpdate: string;
}

// Base de dados fictícia com CPFs já "cadastrados"
export const mockSusDatabase: SusPatientData[] = [
  {
    cpf: "13612699792",
    name: "Arthur de Oliveira Pimentel",
    gender: "male",
    birthDate: "2005-09-12",
    isSmoker: true,
    hasDiabetes: false,
    hasHypertension: false,
    registrationDate: "2020-01-15T10:30:00Z",
    lastUpdate: "2024-06-10T14:22:00Z",
  },
  {
    cpf: "00996065776",
    name: "Liliana Ricardo de Oliveira",
    gender: "female",
    birthDate: "1968-01-13",
    isSmoker: false,
    hasDiabetes: false,
    hasHypertension: true,
    registrationDate: "2020-01-15T10:30:00Z",
    lastUpdate: "2024-06-10T14:22:00Z",
  },
  {
    cpf: "17060396705",
    name: "Arthur Sequeira Campos Alexandrino",
    gender: "male",
    birthDate: "2000-10-11",
    isSmoker: false,
    hasDiabetes: false,
    hasHypertension: false,
    registrationDate: "2020-01-15T10:30:00Z",
    lastUpdate: "2024-06-10T14:22:00Z",
  },
];

/**
 * Simula uma consulta à API do SUS
 * @param cpf CPF sem formatação (apenas números)
 * @returns Promise com dados do paciente ou null se não encontrado
 */
export async function consultSusApi(
  cpf: string,
): Promise<SusPatientData | null> {
  // Simula delay da API (500ms a 2s)
  const delay = Math.random() * 1500 + 500;
  await new Promise((resolve) => setTimeout(resolve, delay));

  // Simula falha de rede ocasional (5% de chance)
  if (Math.random() < 0.05) {
    throw new Error("Erro de conexão com a API do SUS. Tente novamente.");
  }

  // Remove formatação do CPF para busca
  const cleanCpf = cpf.replace(/\D/g, "");

  // Busca na base de dados fictícia
  const patient = mockSusDatabase.find((p) => p.cpf === cleanCpf);

  return patient || null;
}

/**
 * Simula verificação se a API do SUS está disponível
 * @returns Promise<boolean>
 */
export async function checkSusApiStatus(): Promise<boolean> {
  const delay = Math.random() * 1000 + 200;
  await new Promise((resolve) => setTimeout(resolve, delay));

  // 95% de chance de estar disponível
  return Math.random() > 0.05;
}
