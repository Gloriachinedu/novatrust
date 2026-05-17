"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { useEscrow } from "@/hooks/useEscrow";
import { useWallet } from "@/hooks/useWallet";
import { CreateEscrowForm } from "@/components/escrow/CreateEscrowForm";
import type { CreateEscrowInput } from "@/types";

export default function NewEscrowPage() {
  const { isAuthenticated } = useAuth();
  const { wallet } = useWallet();
  const { create, loading } = useEscrow();
  const router = useRouter();

  const handleSubmit = async (data: CreateEscrowInput) => {
    if (!wallet.address) return;
    const escrow = await create(data, wallet.address);
    if (escrow) router.push(`/escrow/${escrow.id}`);
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-lg mx-auto px-6 py-20 text-center text-gray-500">
        Please <a href="/login" className="text-nova-purple underline">sign in</a> to create an escrow.
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold mb-2">Create Escrow</h1>
      <p className="text-gray-500 text-sm mb-8">
        Funds will be held securely on Stellar until all terms are met.
      </p>
      {!wallet.connected && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6 text-sm text-yellow-800">
          Connect your wallet before creating an escrow.
        </div>
      )}
      <CreateEscrowForm onSubmit={handleSubmit} loading={loading} />
    </div>
  );
}
