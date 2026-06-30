export interface PatientData {
  cpf?: string;
  context: "self" | "other";
  dataSource: "cpf" | "interview";
  susData?: SusPatientData; // Dados consultados na API do SUS
}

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

export interface InterviewData {
  completed: boolean;
  timestamp: string;
  // Dados coletados na entrevista básica
  fullName?: string;
  gender?: "male" | "female";
  birthDate?: string;
  // Dados coletados na triagem (opcionais porque são preenchidos em etapas diferentes)
  isSmoker?: boolean;
  hasDiabetes?: boolean;
  hasHypertension?: boolean;
}

export interface InterviewStep {
  id: number;
  title: string;
  type: "radio" | "date" | "text" | "name" | "body" | "conditional" | "conditional-dropdown";
  options?: Array<{ value: string; label: string }>;
  completed: boolean;
}

export interface ScreeningContextData {
  patientData: PatientData | null;
  interviewData: InterviewData | null;
}