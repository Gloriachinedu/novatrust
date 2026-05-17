"use client";

import { useState, useCallback } from "react";
import toast from "react-hot-toast";
import type { WalletState } from "@/types";

const DEFAULT_STATE: WalletState = {
  address: null,
  provider: null,
  connected: false,
  network: "testnet",
};

export function useWallet() {
  const [wallet, setWallet] = useState<WalletState>(DEFAULT_STATE);

  const connectFreighter = useCallback(async () => {
    try {
      const freighter = await import("@stellar/freighter-api");
      const connected = await freighter.isConnected();
      if (!connected) {
        toast.error("Freighter extension not found. Please install it.");
        return;
      }
      const { address } = await freighter.getAddress();
      setWallet({ address, provider: "freighter", connected: true, network: "testnet" });
      toast.success("Wallet connected");
    } catch {
      toast.error("Failed to connect Freighter");
    }
  }, []);

  const disconnect = useCallback(() => {
    setWallet(DEFAULT_STATE);
    toast.success("Wallet disconnected");
  }, []);

  return { wallet, connectFreighter, disconnect };
}
