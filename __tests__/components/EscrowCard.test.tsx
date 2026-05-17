import { render, screen } from "@testing-library/react";
import { EscrowCard } from "@/components/escrow/EscrowCard";
import type { Escrow } from "@/types";

const mockEscrow: Escrow = {
  id: "escrow-001",
  title: "Apartment Deposit",
  description: "Security deposit for apartment rental",
  amount: 500,
  token: "XLM",
  status: "pending",
  depositor: "GDEPOSITOR",
  beneficiary: "GBENEFICIARY",
  createdAt: "2026-01-01T00:00:00Z",
  updatedAt: "2026-01-01T00:00:00Z",
};

describe("EscrowCard", () => {
  it("renders title and amount", () => {
    render(<EscrowCard escrow={mockEscrow} />);
    expect(screen.getByText("Apartment Deposit")).toBeInTheDocument();
    expect(screen.getByText(/500 XLM/)).toBeInTheDocument();
  });

  it("renders status badge", () => {
    render(<EscrowCard escrow={mockEscrow} />);
    expect(screen.getByText("pending")).toBeInTheDocument();
  });

  it("links to escrow detail page", () => {
    render(<EscrowCard escrow={mockEscrow} />);
    expect(screen.getByRole("link")).toHaveAttribute("href", "/escrow/escrow-001");
  });
});
