import axios from "axios";
import { env } from "@/config/env";
import type { CreateEscrowInput, FundEscrowInput, ApiResponse, Escrow } from "@/types";

const isDev = env.trustlessWork.network === "testnet";
const baseURL = isDev ? env.trustlessWork.apiUrlDev : env.trustlessWork.apiUrl;

const client = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${env.trustlessWork.apiKey}`,
  },
});

export async function initiateEscrow(
  input: CreateEscrowInput,
  depositor: string
): Promise<ApiResponse<Escrow>> {
  const { data } = await client.post("/escrow/initiate", { ...input, depositor });
  return data;
}

export async function fundEscrow(
  input: FundEscrowInput
): Promise<ApiResponse<Escrow>> {
  const { data } = await client.post("/escrow/fund", input);
  return data;
}

export async function completeEscrow(
  escrowId: string
): Promise<ApiResponse<Escrow>> {
  const { data } = await client.post("/escrow/complete", { escrowId });
  return data;
}

export async function cancelEscrow(
  escrowId: string
): Promise<ApiResponse<Escrow>> {
  const { data } = await client.post("/escrow/cancel", { escrowId });
  return data;
}

export async function getEscrow(escrowId: string): Promise<ApiResponse<Escrow>> {
  const { data } = await client.get(`/escrow/${escrowId}`);
  return data;
}

export async function listEscrows(
  walletAddress: string
): Promise<ApiResponse<Escrow[]>> {
  const { data } = await client.get("/escrow", { params: { wallet: walletAddress } });
  return data;
}
