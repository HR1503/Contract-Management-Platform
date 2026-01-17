export enum FieldType {
  TEXT = 'TEXT',
  DATE = 'DATE',
  SIGNATURE = 'SIGNATURE',
  CHECKBOX = 'CHECKBOX'
}

export enum ContractStatus {
  CREATED = 'CREATED',
  APPROVED = 'APPROVED',
  SENT = 'SENT',
  SIGNED = 'SIGNED',
  LOCKED = 'LOCKED',
  REVOKED = 'REVOKED'
}

export interface BlueprintField {
  id?: string;
  fieldType: FieldType;
  label: string;
  positionX?: number;
  positionY?: number;
  fieldOrder?: number;
}

export interface Blueprint {
  id: string;
  name: string;
  description?: string;
  fields: BlueprintField[];
  createdAt: string;
  updatedAt: string;
}

export interface ContractFieldValue {
  id?: string;
  blueprintFieldId: string;
  value: string;
  field?: BlueprintField;
}

export interface Contract {
  id: string;
  name: string;
  blueprintId: string;
  blueprintName: string;
  status: ContractStatus;
  fieldValues: ContractFieldValue[];
  createdAt: string;
  updatedAt: string;
}

export interface DashboardStats {
  active: number;
  pending: number;
  signed: number;
  total: number;
}
