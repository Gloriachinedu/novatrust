"use client";

import { useState, useCallback } from "react";
import toast from "react-hot-toast";
import {
  initiateEscrow,
  fundEscrow,
  completeEscrow,
  cancelEscrow,
  listEscrows,
} from "@/lib/trustlesswork";
import type { CreateEscrowInput, Escrow } from "@/types";

export function useEscrow() {
  const [escrows, setEscrows] = useState<Escrow[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchEscrows = useCallback(async (walletAddress: string) => {
    setLoading(true);
    try {
      const res = await listEscrows(walletAddress);
      setEscrows(res.data);
    } catch {
      toast.error("Failed to load escrows");
    } finally {
      setLoading(false);
    }
  }, []);

  const create = useCallback(async (input: CreateEscrowInput, depositor: string) => {
    setLoading(true);
    try {
      const res = await initiateEscrow(input, depositor);
      toast.success("Escrow created successfully");
      return res.data;
    } catch {
      toast.error("Failed to create escrow");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const fund = useCallback(async (escrowId: string, amount: number, token: string) => {
    setLoading(true);
    try {
      const res = await fundEscrow({ escrowId, amount, token });
      toast.success("Escrow funded successfully");
      return res.data;
    } catch {
      toast.error("Failed to fund escrow");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const complete = useCallback(async (escrowId: string) => {
    setLoading(true);
    try {
      const res = await completeEscrow(escrowId);
      toast.success("Escrow completed — funds released");
      return res.data;
    } catch {
      toast.error("Failed to complete escrow");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const cancel = useCallback(async (escrowId: string) => {
    setLoading(true);
    try {
      const res = await cancelEscrow(escrowId);
      toast.success("Escrow cancelled");
      return res.data;
    } catch {
      toast.error("Failed to cancel escrow");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return { escrows, loading, fetchEscrows, create, fund, complete, cancel };
}
