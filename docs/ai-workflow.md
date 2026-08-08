# AI Conversation Analysis Workflow

## Pipeline Execution Flow

```
   Conversation Transcript
              │
              ▼
   1. Consent & Input Validation
              │
              ▼
   2. RAG Knowledge Retrieval (TF-IDF Vector Search over Approved KB)
              │
              ▼
   3. AI Analysis Generation (Gemini 3.6 Flash / Fallback)
              │
              ▼
   4. Structured Field Extraction (Intent, Sentiment, Objection, Next Action)
              │
              ▼
   5. Self-Check Compliance Guardrails Verification
              │
              ├── [Pass]  ──> Return Recommended Sales Pitch + Grounding Source
              │
              └── [Fail / Financial Request] ──> Set human_review_required = true
                                             ──> Display Compliance Escalate Notice
```

## Intent Categories
- `INTERESTED`: Ready to buy or complete checkout.
- `PRODUCT_INQUIRY`: Questions about how Pay-in-3 operates.
- `PRICE_CONCERN`: Questions about fees, costs, or processing charges.
- `TRUST_CONCERN`: Security, bank safety, or legitimacy worries.
- `ELIGIBILITY_CONCERN`: Income, age, or credit score criteria.
- `KYC_ISSUE`: Reluctance to upload documents or complete Aadhaar OTP.
- `ONBOARDING_ISSUE`: Auto-debit or mandate authorization friction.
- `NOT_INTERESTED`: Explicit refusal or request to stop calling.
- `FOLLOW_UP_REQUIRED`: Request for scheduled callback or time to decide.

## Self-Check Guardrails
The self-check step verifies:
1. Is the generated pitch supported by approved product KB?
2. Did the AI invent unapproved fees, discounts, or loan guarantees?
3. Is the customer requesting custom credit approvals or waivers?
4. Is confidence score >= 0.65?
