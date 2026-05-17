// ── User ──────────────────────────────────────────────────────────────────────

export interface User {
  uid: string;
  email: string;
  displayName: string | null;
  walletAddress: string | null;
}

// ── Escrow ────────────────────────────────────────────────────────────────────

export type EscrowStatus =
  | "pending"
  | "funded"
  | "in_progress"
  | "completed"
  | "cancelled"
  | "disputed";

export interface Escrow {
  id: string;
  title: string;
  description: string;
  amount: number;
  token: string;
  status: EscrowStatus;
  depositor: string;
  beneficiary: string;
  createdAt: string;
  updatedAt: string;
  contractId?: string;
  terms?: string;
}

export interface CreateEscrowInput {
  title: string;
  description: string;
  amount: number;
  token: string;
  beneficiary: string;
  terms?: string;
}

export interface FundEscrowInput {
  escrowId: string;
  amount: number;
  token: string;
}

// ── Wallet ────────────────────────────────────────────────────────────────────

export type WalletProvider = "freighter" | "albedo" | "lobstr";

export interface WalletState {
  address: string | null;
  provider: WalletProvider | null;
  connected: boolean;
  network: string;
}

// ── API ───────────────────────────────────────────────────────────────────────

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}
