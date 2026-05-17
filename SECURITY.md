# Security Policy

## Supported Versions

| Version | Supported |
|---------|-----------|
| 1.x     | ✅        |

## Reporting a Vulnerability

**Do not open a public GitHub issue for security vulnerabilities.**

Email **security@novatrust.dev** with:

1. Description of the vulnerability and its potential impact
2. Steps to reproduce or proof-of-concept
3. Any suggested mitigations

We will acknowledge within **48 hours** and aim to resolve critical issues within **7 days**.

## Scope

In-scope:
- Authentication bypass or session hijacking
- Escrow fund manipulation or unauthorized release
- Wallet address spoofing
- XSS, CSRF, or injection vulnerabilities
- Exposed secrets or API keys in client code

Out-of-scope:
- Issues in Firebase, Stellar, or TrustlessWork infrastructure (report upstream)
- Theoretical attacks without a practical exploit path
