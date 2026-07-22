# SAST Metrics Coverage — eslint1

This repository extends [nodesecurity/nsp](https://github.com/nodesecurity/nsp) with intentional security sample code to cover all SAST classification metrics when scanned with [eslint-plugin-security](https://github.com/eslint-community/eslint-plugin-security).

## Quick Start

```bash
npm install
npm run sast:scan
npm run sast:audit
```

## Metric Coverage Matrix

| Technique | Classification | Metric | Sample Path | eslint-plugin-security Rules |
|---|---|---|---|---|
| Static Vulnerabilities (SAST) | Secure Coding Validation | Best Practice Compliance | `sast-samples/01-secure-coding-validation/` | `detect-new-buffer`, `detect-buffer-noassert`, `detect-pseudoRandomBytes` |
| Static Vulnerabilities (SAST) | Input Validation Testing | Entry Point Sanitization | `sast-samples/02-input-validation-sanitization/` | `detect-object-injection`, `detect-non-literal-fs-filename`, `detect-non-literal-require`, `detect-disable-mustache-escape` |
| Static Vulnerabilities (SAST) | Data Flow Security Analysis | Sensitive Information Tracking | `sast-samples/03-data-flow-sensitive-info/` | Pattern-based sinks (pair with Semgrep/CodeQL for full taint analysis) |
| Static Vulnerabilities (SAST) | Authentication & Authorization Weakness Detection | Access Control Verification | `sast-samples/04-auth-access-control/` | `detect-no-csrf-before-method-override`, `detect-possible-timing-attacks` |
| Static Vulnerabilities (SAST) | Dependency & Library Vulnerability Detection | Supply Chain Security | `sast-samples/05-supply-chain-security/` | `npm audit` / `nsp check` (lodash CVE-2019-10744) |
| Static Vulnerabilities (SAST) | Compliance & Security Standard Validation | Regulatory Alignment | `sast-samples/06-compliance-regulatory/` | OWASP Top 10 mapped patterns + ESLint rules |
| Static Vulnerabilities (SAST) | Security Vulnerability Detection | Exploit Surface Identification | `sast-samples/07-exploit-surface-identification/` | `detect-eval-with-expression`, `detect-child-process`, `detect-non-literal-regexp`, `detect-unsafe-regex`, `detect-bidi-characters` |

## All 14 eslint-plugin-security Rules

| Rule | Covered In |
|---|---|
| `detect-bidi-characters` | `07-exploit-surface-identification/exploit-surface.js` |
| `detect-buffer-noassert` | `01-secure-coding-validation/best-practice-compliance.js` |
| `detect-child-process` | `07-exploit-surface-identification/exploit-surface.js`, `06-compliance-regulatory/regulatory-alignment.js` |
| `detect-disable-mustache-escape` | `02-input-validation-sanitization/entry-point-sanitization.js` |
| `detect-eval-with-expression` | `07-exploit-surface-identification/exploit-surface.js`, `06-compliance-regulatory/regulatory-alignment.js` |
| `detect-new-buffer` | `01-secure-coding-validation/best-practice-compliance.js` |
| `detect-no-csrf-before-method-override` | `04-auth-access-control/access-control-verification.js` |
| `detect-non-literal-fs-filename` | `02-input-validation-sanitization/entry-point-sanitization.js`, `03-data-flow-sensitive-info/sensitive-information-tracking.js`, `06-compliance-regulatory/regulatory-alignment.js` |
| `detect-non-literal-regexp` | `07-exploit-surface-identification/exploit-surface.js` |
| `detect-non-literal-require` | `02-input-validation-sanitization/entry-point-sanitization.js` |
| `detect-object-injection` | `02-input-validation-sanitization/entry-point-sanitization.js` |
| `detect-possible-timing-attacks` | `04-auth-access-control/access-control-verification.js` |
| `detect-pseudoRandomBytes` | `01-secure-coding-validation/best-practice-compliance.js`, `06-compliance-regulatory/regulatory-alignment.js` |
| `detect-unsafe-regex` | `07-exploit-surface-identification/exploit-surface.js` |

## Original nsp Codebase

The original `nsp` CLI source (`lib/`, `commands/`, `reporters/`, `bin/`) additionally triggers:

- `detect-non-literal-require` — dynamic plugin loading
- `detect-non-literal-fs-filename` — variable advisory file paths
- `detect-object-injection` — dynamic property access

## Scan Commands

```bash
# ESLint SAST scan (eslint-plugin-security recommended rules)
npm run sast:scan

# Supply chain vulnerability scan
npm run sast:audit

# Original nsp dependency check
npm run nsp
```
