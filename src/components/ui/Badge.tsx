import type { EscrowStatus } from "@/types";

const statusStyles: Record<EscrowStatus, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  funded: "bg-blue-100 text-blue-800",
  in_progress: "bg-purple-100 text-purple-800",
  completed: "bg-green-100 text-green-800",
  cancelled: "bg-gray-100 text-gray-800",
  disputed: "bg-red-100 text-red-800",
};

export function StatusBadge({ status }: { status: EscrowStatus }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusStyles[status]}`}>
      {status.replace("_", " ")}
    </span>
  );
}
