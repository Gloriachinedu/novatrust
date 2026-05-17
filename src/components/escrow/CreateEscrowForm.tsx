"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import type { CreateEscrowInput } from "@/types";

const schema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  amount: z.coerce.number().positive("Amount must be positive"),
  token: z.string().min(1, "Token is required"),
  beneficiary: z.string().min(56, "Enter a valid Stellar address").max(56),
  terms: z.string().optional(),
});

interface Props {
  onSubmit: (data: CreateEscrowInput) => Promise<void>;
  loading?: boolean;
}

export function CreateEscrowForm({ onSubmit, loading }: Props) {
  const { register, handleSubmit, formState: { errors } } = useForm<CreateEscrowInput>({
    resolver: zodResolver(schema),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <Input
        id="title"
        label="Title"
        placeholder="e.g. Apartment deposit"
        error={errors.title?.message}
        {...register("title")}
      />
      <div className="flex flex-col gap-1">
        <label htmlFor="description" className="text-sm font-medium text-gray-700">
          Description
        </label>
        <textarea
          id="description"
          rows={3}
          placeholder="Describe the terms of this escrow..."
          className={`w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-nova-purple ${errors.description ? "border-red-500" : "border-gray-300"}`}
          {...register("description")}
        />
        {errors.description && <p className="text-xs text-red-500">{errors.description.message}</p>}
      </div>
      <div className="grid grid-cols-2 gap-4">
        <Input
          id="amount"
          label="Amount"
          type="number"
          step="0.0000001"
          placeholder="100"
          error={errors.amount?.message}
          {...register("amount")}
        />
        <Input
          id="token"
          label="Token"
          placeholder="XLM"
          error={errors.token?.message}
          {...register("token")}
        />
      </div>
      <Input
        id="beneficiary"
        label="Beneficiary Wallet Address"
        placeholder="G..."
        error={errors.beneficiary?.message}
        {...register("beneficiary")}
      />
      <Button type="submit" loading={loading} className="w-full" size="lg">
        Create Escrow
      </Button>
    </form>
  );
}
