"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { useEscrow } from "@/hooks/useEscrow";
import { useWallet } from "@/hooks/useWallet";
import { EscrowCard } from "@/components/escrow/EscrowCard";
import { Button } from "@/components/ui/Button";

export default function DashboardPage() {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const { wallet } = useWallet();
  const { escrows, loading, fetchEscrows } = useEscrow();
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) router.push("/login");
  }, [isAuthenticated, authLoading, router]);

  useEffect(() => {
    if (wallet.address) fetchEscrows(wallet.address);
  }, [wallet.address, fetchEscrows]);

  if (authLoading) return <div className="flex justify-center py-20">Loading…</div>;

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">My Escrows</h1>
        <Link href="/escrow/new">
          <Button>+ New Escrow</Button>
        </Link>
      </div>

      {!wallet.connected && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6 text-sm text-yellow-800">
          Connect your Stellar wallet to view and manage escrows.
        </div>
      )}

      {loading ? (
        <div className="text-center py-20 text-gray-500">Loading escrows…</div>
      ) : escrows.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          <p className="text-lg mb-4">No escrows yet.</p>
          <Link href="/escrow/new">
            <Button>Create your first escrow</Button>
          </Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {escrows.map((e) => <EscrowCard key={e.id} escrow={e} />)}
        </div>
      )}
    </div>
  );
}
