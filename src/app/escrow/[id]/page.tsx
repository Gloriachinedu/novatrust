"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import toast from "react-hot-toast";
import { getEscrow } from "@/lib/trustlesswork";
import { useEscrow } from "@/hooks/useEscrow";
import { useWallet } from "@/hooks/useWallet";
import { StatusBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { Escrow } from "@/types";

export default function EscrowDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [escrow, setEscrow] = useState<Escrow | null>(null);
  const [fetching, setFetching] = useState(true);
  const { fund, complete, cancel, loading } = useEscrow();
  const { wallet } = useWallet();

  useEffect(() => {
    getEscrow(id)
      .then((r) => setEscrow(r.data))
      .catch(() => toast.error("Escrow not found"))
      .finally(() => setFetching(false));
  }, [id]);

  const refresh = async () => {
    const r = await getEscrow(id);
    setEscrow(r.data);
  };

  if (fetching) return <div className="flex justify-center py-20">Loading…</div>;
  if (!escrow) return <div className="text-center py-20 text-gray-500">Escrow not found.</div>;

  const isDepositor = wallet.address === escrow.depositor;
  const isBeneficiary = wallet.address === escrow.beneficiary;

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <div className="flex items-start justify-between mb-6">
        <h1 className="text-2xl font-bold">{escrow.title}</h1>
        <StatusBadge status={escrow.status} />
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4">
        <p className="text-gray-600">{escrow.description}</p>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-500">Amount</p>
            <p className="font-semibold font-mono">{escrow.amount} {escrow.token}</p>
          </div>
          <div>
            <p className="text-gray-500">Created</p>
            <p className="font-semibold">{new Date(escrow.createdAt).toLocaleDateString()}</p>
          </div>
          <div className="col-span-2">
            <p className="text-gray-500">Beneficiary</p>
            <p className="font-mono text-xs break-all">{escrow.beneficiary}</p>
          </div>
          {escrow.contractId && (
            <div className="col-span-2">
              <p className="text-gray-500">Contract ID</p>
              <p className="font-mono text-xs break-all">{escrow.contractId}</p>
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-3 mt-6 flex-wrap">
        {escrow.status === "pending" && isDepositor && (
          <Button
            onClick={async () => { await fund(escrow.id, escrow.amount, escrow.token); await refresh(); }}
            loading={loading}
          >
            Fund Escrow
          </Button>
        )}
        {escrow.status === "funded" && isBeneficiary && (
          <Button
            onClick={async () => { await complete(escrow.id); await refresh(); }}
            loading={loading}
          >
            Mark Complete
          </Button>
        )}
        {["pending", "funded"].includes(escrow.status) && isDepositor && (
          <Button
            variant="danger"
            onClick={async () => { await cancel(escrow.id); await refresh(); }}
            loading={loading}
          >
            Cancel
          </Button>
        )}
      </div>
    </div>
  );
}
