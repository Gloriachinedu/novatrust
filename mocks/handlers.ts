import { http, HttpResponse } from "msw";

const BASE = "https://api.trustlesswork.com";

const mockEscrow = {
  id: "escrow-001",
  title: "Test Escrow",
  description: "A test escrow for unit testing",
  amount: 100,
  token: "XLM",
  status: "pending" as const,
  depositor: "GDEPOSITOR123",
  beneficiary: "GBENEFICIARY456",
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

export const handlers = [
  http.post(`${BASE}/escrow/initiate`, () =>
    HttpResponse.json({ success: true, data: mockEscrow })
  ),

  http.post(`${BASE}/escrow/fund`, () =>
    HttpResponse.json({ success: true, data: { ...mockEscrow, status: "funded" } })
  ),

  http.post(`${BASE}/escrow/complete`, () =>
    HttpResponse.json({ success: true, data: { ...mockEscrow, status: "completed" } })
  ),

  http.post(`${BASE}/escrow/cancel`, () =>
    HttpResponse.json({ success: true, data: { ...mockEscrow, status: "cancelled" } })
  ),

  http.get(`${BASE}/escrow/:id`, ({ params }) =>
    HttpResponse.json({ success: true, data: { ...mockEscrow, id: params.id } })
  ),

  http.get(`${BASE}/escrow`, () =>
    HttpResponse.json({ success: true, data: [mockEscrow] })
  ),
];
