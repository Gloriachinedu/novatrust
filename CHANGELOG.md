# Changelog

All notable changes to NovaTrust are documented here.

Format: [Keep a Changelog](https://keepachangelog.com/en/1.0.0/)
Versioning: [Semantic Versioning](https://semver.org/)

---

## [1.0.0] - 2026-05-17

### Added
- Initial release of the NovaTrust P2P escrow frontend.
- Firebase Email/Password authentication (register, login, sign out).
- Stellar wallet connection via Freighter.
- Escrow creation, funding, completion, and cancellation via TrustlessWork API.
- Dashboard with paginated escrow list.
- Escrow detail page with status-aware action buttons.
- Apollo Client + Hasura GraphQL integration with Firebase JWT auth.
- MSW mock handlers for all TrustlessWork API endpoints.
- Jest + React Testing Library unit tests.
- Cypress E2E tests for home, auth, and escrow flows.
- CI workflow: lint, type-check, unit tests, build, E2E.
- Tag-triggered release workflow.
- GitHub issue templates and PR template.
