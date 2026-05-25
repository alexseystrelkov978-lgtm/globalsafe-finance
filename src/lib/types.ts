export type AccountStatus = "pending_kyc" | "verified" | "suspended" | "rejected";

export type WithdrawalStatus =
  | "draft"
  | "pending_fee_ack"
  | "submitted"
  | "compliance_review"
  | "approved"
  | "processing"
  | "completed"
  | "rejected";

export type KycStepId =
  | "identity"
  | "address"
  | "source_of_funds"
  | "enhanced_aml";

export interface UserAccount {
  id: string;
  accountId: string;
  email: string;
  fullName: string;
  status: AccountStatus;
  amlProgress: number;
  amlSteps: { id: KycStepId; label: string; done: boolean }[];
  balanceKzt: number;
  balanceUsd: number;
  portfolioSyncPct: number;
  monthlyGrowthPct: number;
  createdAt: string;
}

export interface WithdrawalRequest {
  id: string;
  userId: string;
  amountKzt: number;
  method: "kaspi" | "halyk" | "visa" | "swift" | "crypto";
  destination: string;
  feeId: string;
  platformFeeKzt: number;
  fixedFeeKzt: number;
  totalFeeKzt: number;
  netAmountKzt: number;
  status: WithdrawalStatus;
  statusMessage: string;
  feeAcknowledged: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface EscrowCase {
  id: string;
  userId: string;
  title: string;
  progressPct: number;
  status: "open" | "in_review" | "released" | "closed";
  amountKzt: number;
  updatedAt: string;
}

export interface DocumentRequest {
  id: string;
  userId: string;
  type: string;
  title: string;
  status: "requested" | "uploaded" | "approved" | "rejected";
  feeKzt: number;
  note: string;
  createdAt: string;
}

export interface SupportMessage {
  id: string;
  userId: string;
  role: "user" | "support" | "compliance";
  text: string;
  createdAt: string;
}

export interface AuditEntry {
  id: string;
  actor: string;
  action: string;
  entityType: string;
  entityId: string;
  meta: Record<string, unknown>;
  createdAt: string;
}

export interface ComplianceInquiry {
  id: string;
  userId: string;
  topic: string;
  regulatorInfo: string;
  message: string;
  status: "open" | "answered" | "closed";
  createdAt: string;
}
