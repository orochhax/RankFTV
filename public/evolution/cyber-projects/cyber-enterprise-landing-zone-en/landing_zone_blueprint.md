# Enterprise AWS Multi-Account Landing Zone + AI Agent Security (Bilingual Capstone C6)

## Business & Technical Scope (PT-BR / EN)
- **Organization Structure:** `Management Account` -> OUs: `Security` (Log Archive + Audit/Security Tooling), `Infrastructure` (Shared Network / Transit Gateway Dual-Stack IPv4+IPv6), `Workloads` (`Prod`, `Staging`, `Sandbox`).
- **Mandatory Guardrails (SCPs):** Deny disabling CloudTrail/GuardDuty/Security Hub, enforce IMDSv2, deny unencrypted S3/EBS, enforce allowed AWS regions, protect root user actions.
- **AI Security Triage Agent:** Serverless EventBridge -> Lambda/Python agent reading high-severity GuardDuty/Security Hub findings, enriching context with strict read-only tools, redacting PII, and opening structured remediation PRs/tickets with Human-in-the-Loop approval.
- **Bilingual Deliverable:** Full English README + ADR-002 in English + 2-minute English video pitch for European/Global Cloud Security interviews.
