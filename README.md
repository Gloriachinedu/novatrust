# 🌟 NovaTrust

**Decentralized P2P escrow and payments powered by Stellar blockchain and trustless technology.**

[![CI](https://github.com/Gloriachinedu/novatrust/actions/workflows/ci.yml/badge.svg)](https://github.com/Gloriachinedu/novatrust/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Stellar](https://img.shields.io/badge/Stellar-Soroban-blueviolet)](https://soroban.stellar.org)
[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org)

---

## 🚀 Why NovaTrust?

- 🔐 **Trustless Escrow** — funds held on-chain until all terms are met, no intermediaries
- 🔎 **Blockchain Transparency** — every transaction logged on Stellar, fully auditable
- 💰 **Crypto Payments** — secure, irreversible XLM and token payments
- 📤 **Automated Refunds** — funds released automatically based on contract terms

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 15, TypeScript, Tailwind CSS |
| Auth | Firebase Authentication (Email/Password) |
| GraphQL | Apollo Client 4, Hasura GraphQL Engine |
| Blockchain | Stellar, TrustlessWork API |
| Wallet | Freighter, Albedo, LOBSTR |
| Testing | Jest, React Testing Library, Cypress, MSW |

---

## 📋 Prerequisites

- Node.js v18 or later
- A Stellar wallet — [Freighter](https://www.freighter.app/) recommended
- [TrustlessWork API](https://docs.trustlesswork.com) access
- Firebase project with Email/Password auth enabled

---

## ⚡ Quick Start

```bash
# 1. Clone
git clone https://github.com/Gloriachinedu/novatrust.git
cd novatrust

# 2. Install
npm install

# 3. Configure environment
cp .env.example .env.local
# Fill in .env.local — see Environment Variables below

# 4. Start
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## 🔧 Environment Variables

Copy `.env.example` to `.env.local` and fill in each value.

### Firebase Client SDK

From [Firebase Console](https://console.firebase.google.com) → Project Settings → Your Apps → SDK Config:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSy...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456:web:abc123
```

Enable Email/Password auth: Firebase Console → Authentication → Sign-in method → Email/Password → Enable.

### TrustlessWork API

```env
NEXT_PUBLIC_API_KEY=your_trustlesswork_api_key
NEXT_PUBLIC_TRUSTLESS_API_URL=https://api.trustlesswork.com
NEXT_PUBLIC_TRUSTLESS_API_URL_DEV=https://dev.api.trustlesswork.com
NEXT_PUBLIC_TRUSTLESS_NETWORK=testnet
```

Obtain your API key from [docs.trustlesswork.com](https://docs.trustlesswork.com).

### Hasura & Backend

```env
NEXT_PUBLIC_HASURA_GRAPHQL_URL=http://localhost:8080/v1/graphql
NEXT_PUBLIC_BACKEND_URL=http://localhost:3000
```

Requires the backend docker-compose to be running.

---

## 🧪 Testing

```bash
npm test                # unit tests (Jest)
npm run test:coverage   # with coverage report
npm run test:e2e        # E2E tests (Cypress)
npm run test:e2e:open   # Cypress interactive mode
```

**Test structure:**
- Unit tests: `__tests__/` (components, hooks, lib)
- E2E tests: `cypress/e2e/`
- API mocks: `mocks/handlers.ts` (MSW)

---

## ⚙️ How It Works

1. 🏗️ **Create Escrow** — set title, amount, beneficiary, and terms
2. 💵 **Fund Escrow** — deposit the agreed amount on Stellar
3. 📃 **Agreement Stored** — terms recorded immutably on-chain
4. 🎯 **Completion** — funds released automatically on fulfilment

---

## 📡 API Reference

| Endpoint | Description |
|----------|-------------|
| `POST /escrow/initiate` | Create a new escrow |
| `POST /escrow/fund` | Fund an existing escrow |
| `POST /escrow/complete` | Release funds to beneficiary |
| `POST /escrow/cancel` | Cancel and refund depositor |
| `GET /escrow/:id` | Get escrow details |

---

## 🗂️ Project Structure

```
novatrust/
├── src/
│   ├── app/                  # Next.js App Router pages
│   │   ├── dashboard/
│   │   ├── escrow/[id]/
│   │   ├── escrow/new/
│   │   ├── login/
│   │   └── register/
│   ├── components/
│   │   ├── escrow/           # EscrowCard, CreateEscrowForm
│   │   ├── layout/           # Navbar
│   │   └── ui/               # Button, Input, Badge
│   ├── config/               # firebase, apollo, env
│   ├── hooks/                # useAuth, useEscrow, useWallet
│   ├── lib/                  # auth.ts, trustlesswork.ts
│   └── types/                # TypeScript types
├── __tests__/                # Jest unit tests
├── cypress/e2e/              # Cypress E2E tests
├── mocks/                    # MSW handlers
└── .github/workflows/        # CI/CD
```

---

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). All contributions welcome.

## 🔒 Security

See [SECURITY.md](SECURITY.md) for responsible disclosure.

## 📄 License

[MIT](LICENSE) © 2026 NovaTrust Contributors
