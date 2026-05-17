import { server } from "../../mocks/server";
import { initiateEscrow, fundEscrow, completeEscrow, listEscrows } from "@/lib/trustlesswork";

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

const depositor = "GDEPOSITOR123";
const input = {
  title: "Test",
  description: "Test escrow description",
  amount: 100,
  token: "XLM",
  beneficiary: "G" + "A".repeat(55),
};

describe("trustlesswork API", () => {
  it("initiates an escrow", async () => {
    const res = await initiateEscrow(input, depositor);
    expect(res.success).toBe(true);
    expect(res.data.status).toBe("pending");
  });

  it("funds an escrow", async () => {
    const res = await fundEscrow({ escrowId: "escrow-001", amount: 100, token: "XLM" });
    expect(res.success).toBe(true);
    expect(res.data.status).toBe("funded");
  });

  it("completes an escrow", async () => {
    const res = await completeEscrow("escrow-001");
    expect(res.success).toBe(true);
    expect(res.data.status).toBe("completed");
  });

  it("lists escrows for a wallet", async () => {
    const res = await listEscrows(depositor);
    expect(res.success).toBe(true);
    expect(Array.isArray(res.data)).toBe(true);
    expect(res.data.length).toBeGreaterThan(0);
  });
});
