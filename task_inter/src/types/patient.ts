export type Patient = {
  patient_id: number;
  patient_name: string;
  age: number;
  photo_url: string;
  medical_issue: string;
  contact?: {
    address?: string;
    number?: string;
    email?: string;
  };
};