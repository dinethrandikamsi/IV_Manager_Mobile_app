// ==========================================================================
// MODULE  : Core TypeScript Interfaces
// FILE    : src/types/models.ts
// ==========================================================================

// Singlish: App eke inna roles 4ma (ADMIN, DOCTOR, NURSE_IN_CHARGE, NURSE) - okkoma UPPERCASE
export type UserRole = 'ADMIN' | 'DOCTOR' | 'NURSE_IN_CHARGE' | 'NURSE';

// Singlish: Hospital ward ekaka model eka
export interface WardModel {
  id: number;
  name: string;
}

// Singlish: Login una user / Admin portal eke users list eke model eka
export interface UserModel {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  wardId?: number | null;
  ward?: WardModel | null;
  isActive?: boolean;
}

// Singlish: Ward ekaka thiyena bed ekaka model eka
export interface BedModel {
  id: number;
  bedNumber: string;
  wardId: number;
  ward: WardModel;
}

// Singlish: Admin portal eken manage karana IoT IV monitor device eke model eka
export interface DeviceModel {
  id: number;
  deviceCode: string;
  bedId: number;
  status?: string;
  bed?: BedModel | null;
}

// Singlish: Saline / Blood product ekaka model eka
export interface ProductModel {
  id: number;
  name: string;
  type: 'IV' | 'BLOOD' | string;
  volumeMl: number;
  isActive?: boolean;
}

// Singlish: Active ho ended IV drip monitoring session ekaka data
export interface IVSessionModel {
  id: number;
  bedAssignmentId: number;
  prescriptionId: number;
  monitoringVersion: number;
  startedAt?: string;
  endedAt?: string | null;
  deliveredPercentage?: number | null;
  lowLevelAt?: string | null;
  device?: { deviceCode: string } | null;
  prescription?: {
    product?: ProductModel;
  };
  bedAssignment?: BedAssignmentModel;
}

// Singlish: Doctor kenek patient ta liyana IV prescription eka
export interface PrescriptionModel {
  id: number;
  patientId: number;
  doctorId: number;
  productId: number;
  status: 'ACTIVE' | 'CANCELLED' | 'COMPLETED' | string;
  prescribedAt: string;
  patient?: PatientModel;
  doctor: { id?: number; name: string };
  product: ProductModel;
  ivSessions?: IVSessionModel[];
}

// Singlish: Patient kenekge details saha eyage prescriptions
export interface PatientModel {
  id: number;
  name: string;
  nic: string;
  dateOfBirth?: string;
  address?: string;
  prescriptions?: PrescriptionModel[];
}

// Singlish: Patient kenekwa bed ekakata admit karala primary/backup nurse assign karana record eka
export interface BedAssignmentModel {
  id: number;
  patientId: number;
  bedId: number;
  nurseId: number | null;
  backupNurseId?: number | null;
  admittedAt?: string;
  dischargedAt: string | null;
  isBackup?: boolean;
  patient: PatientModel;
  bed: BedModel;
  ivSessions?: IVSessionModel[];
  monitor?: IVSessionModel;
}

// Singlish: Saline level adu unama Socket.IO/API haraha ena critical alert eka
export interface AlertModel {
  sessionId: number;
  bedNumber: string;
  patientName: string;
  wardName: string;
  isPrimary: boolean;
  backupName: string | null;
  escalated: boolean;
  deadline: string;
}

// Singlish: Forms.tsx wala dropdown / picker options walata generic type eka
export interface SelectOption<T = number | string | boolean | null> {
  id: T;
  label: string;
}

// Singlish: Workspace.tsx eken Admin/Ward forms walata pass karana common save callback type eka
export type SaveHandler = (
  path: string,
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
  body?: unknown,
) => Promise<boolean>;
