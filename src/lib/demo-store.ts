import type {
  AuditEntry,
  ComplianceInquiry,
  DocumentRequest,
  EscrowCase,
  SupportMessage,
  UserAccount,
  WithdrawalRequest,
} from "./types";

/** In-memory store для демо без Firebase. */
const demoUser: UserAccount = {
  id: "demo-user-1",
  accountId: "7777666111333",
  email: "client@demo.globalsafe.finance",
  fullName: "Demo Client",
  status: "verified",
  amlProgress: 92,
  amlSteps: [
    { id: "identity", label: "Удостоверение личности", done: true },
    { id: "address", label: "Подтверждение адреса", done: true },
    { id: "source_of_funds", label: "Источник средств", done: true },
    { id: "enhanced_aml", label: "Расширенная AML (опционально)", done: false },
  ],
  balanceKzt: 8472350,
  balanceUsd: 16840,
  portfolioSyncPct: 77,
  monthlyGrowthPct: 3.7,
  createdAt: new Date().toISOString(),
};

let withdrawals: WithdrawalRequest[] = [];
let cases: EscrowCase[] = [
  {
    id: "case-1",
    userId: demoUser.id,
    title: "Эскроу: возврат средств по договору №124",
    progressPct: 65,
    status: "in_review",
    amountKzt: 2500000,
    updatedAt: new Date().toISOString(),
  },
];
let documents: DocumentRequest[] = [];
let messages: SupportMessage[] = [
  {
    id: "msg-0",
    userId: demoUser.id,
    role: "support",
    text: "Добро пожаловать в GlobalSafe Finance. Все комиссии отображаются до подтверждения операции.",
    createdAt: new Date().toISOString(),
  },
];
let inquiries: ComplianceInquiry[] = [];
let auditLog: AuditEntry[] = [];

export const demoStore = {
  getUser: () => ({ ...demoUser }),
  updateUser: (patch: Partial<UserAccount>) => {
    Object.assign(demoUser, patch);
    return { ...demoUser };
  },
  getWithdrawals: () => [...withdrawals],
  addWithdrawal: (w: WithdrawalRequest) => {
    withdrawals = [w, ...withdrawals];
    return w;
  },
  updateWithdrawal: (id: string, patch: Partial<WithdrawalRequest>) => {
    withdrawals = withdrawals.map((w) =>
      w.id === id ? { ...w, ...patch, updatedAt: new Date().toISOString() } : w
    );
    return withdrawals.find((w) => w.id === id);
  },
  getCases: () => [...cases],
  getDocuments: () => [...documents],
  addDocument: (d: DocumentRequest) => {
    documents = [d, ...documents];
    return d;
  },
  getMessages: () => [...messages],
  addMessage: (m: SupportMessage) => {
    messages = [...messages, m];
    return m;
  },
  getInquiries: () => [...inquiries],
  addInquiry: (i: ComplianceInquiry) => {
    inquiries = [i, ...inquiries];
    return i;
  },
  getAudit: () => [...auditLog],
  addAudit: (e: Omit<AuditEntry, "id" | "createdAt">) => {
    const entry: AuditEntry = {
      ...e,
      id: `audit-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    auditLog = [entry, ...auditLog].slice(0, 500);
    return entry;
  },
};
