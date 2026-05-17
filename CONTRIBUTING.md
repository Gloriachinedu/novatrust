# Contributing to NovaTrust

Thank you for contributing! NovaTrust is open source and welcomes all contributions.

## Getting Started

1. Fork the repo and clone your fork.
2. Install dependencies: `npm install`
3. Copy env: `cp .env.example .env.local` and fill in values.
4. Start dev server: `npm run dev`
5. Create a branch: `git checkout -b feat/your-feature`

## Development Commands

```bash
npm run dev          # start dev server
npm run lint         # ESLint
npm run type-check   # TypeScript
npm test             # Jest unit tests
npm run test:e2e     # Cypress E2E
npm run build        # production build
```

## Code Style

- TypeScript strict mode — no `any` without justification.
- Components in `src/components/`, pages in `src/app/`.
- Hooks in `src/hooks/`, API clients in `src/lib/`.
- All new features need tests.

## Commits

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add dispute resolution flow
fix: wallet disconnect not clearing state
docs: update env variable instructions
test: add escrow card snapshot test
```

## Pull Requests

- One feature or fix per PR.
- Fill out the PR template.
- All CI checks must pass.
- Link the related issue with `Closes #N`.

## Security

Do **not** open public issues for security vulnerabilities. See [SECURITY.md](SECURITY.md).
