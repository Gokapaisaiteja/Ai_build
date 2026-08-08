# Security, Privacy & Guardrail Architecture

## PII Masking & Data Privacy
- **Phone Numbers**: Masked in UI as `+1 (555) ***-5678`.
- **Email Addresses**: Masked as `an***@domain.com`.
- **Synthetic Data**: Uses purely synthetic mock data for sales prospects and transactions.

## Explicit Call Recording & AI Consent
- The application requires explicit agent acknowledgement (`consent_given: true`) before passing dialogue to AI services.
- If consent is toggled OFF, the AI endpoint blocks processing with HTTP 403.

## Server-Side Secret Isolation
- `GEMINI_API_KEY` is kept strictly on the backend server (`server.ts`). It is never bundled or sent to the client browser.

## Self-Check Compliance Guardrails
The `runSelfCheckGuardrails` module runs post-generation:
1. Detects unapproved financial claims (e.g. "guaranteed $5,000 credit limit", "no late fees ever").
2. Sets `human_review_required = true` when sensitive financial waivers are detected.
3. Logs event to `audit_logs` table for compliance review.
