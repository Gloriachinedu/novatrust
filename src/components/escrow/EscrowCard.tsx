import Link from "next/link";
import type { Escrow } from "@/types";
import { StatusBadge } from "@/components/ui/Badge";

interface EscrowCardProps {
  escrow: Escrow;
}

export function EscrowCard({ escrow }: EscrowCardProps) {
  return (
    <Link
      href={`/escrow/${escrow.id}`}
      className="block bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 truncate">{escrow.title}</h3>
          <p className="text-sm text-gray-500 mt-1 line-clamp-2">{escrow.description}</p>
        </div>
        <StatusBadge status={escrow.status} />
      </div>
      <div className="mt-4 flex items-center justify-between text-sm">
        <span className="font-mono text-nova-purple font-semibold">
          {escrow.amount} {escrow.token}
        </span>
        <span className="text-gray-400 text-xs">
          {new Date(escrow.createdAt).toLocaleDateString()}
        </span>
      </div>
    </Link>
  );
}
