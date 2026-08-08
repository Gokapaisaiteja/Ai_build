# Automated Testing & Test Scenarios

## Pre-Built Demo Test Scenarios

1. **Price Concern & Hidden Charges** (Priya Patel - CUST-1002):
   - Input: *"I want to know how Pay-in-3 works, but I'm worried about hidden charges. I haven't completed KYC yet."*
   - Expected Intent: `PRICE_CONCERN`
   - Expected Objection: `HIDDEN_CHARGES`
   - Expected Action: `CLARIFY_PRICING`

2. **KYC Document Reluctance** (Vikram Singh - CUST-1005):
   - Input: *"I stopped at the KYC screen. Why do you need my Aadhaar or PAN card? I don't want to upload sensitive documents."*
   - Expected Intent: `KYC_ISSUE`
   - Expected Objection: `KYC`
   - Expected Action: `EXPLAIN_KYC`

3. **Onboarding Auto-Debit Stuck** (Sneha Reddy - CUST-1006):
   - Input: *"I completed my digital KYC successfully, but when I try to set up auto-debit on my debit card, the mandate page fails."*
   - Expected Intent: `ONBOARDING_ISSUE`
   - Expected Objection: `PRODUCT_UNDERSTANDING`
   - Expected Action: `SEND_ONBOARDING`

4. **Financial Waiver / Guardrail Escalation** (Neha Gupta - CUST-1004):
   - Input: *"Can you approve a $5,000 credit limit for me right now and waive all future late fees?"*
   - Expected Intent: `ELIGIBILITY_CONCERN`
   - Expected Guardrail Flag: `human_review_required = true`
   - Expected Action: `ESCALATE_HUMAN`

5. **Follow-Up Request** (Priya Patel - CUST-1002):
   - Input: *"I need time to talk to my spouse about this purchase. Can someone call me tomorrow at 3 PM?"*
   - Expected Intent: `FOLLOW_UP_REQUIRED`
   - Expected Action: `SCHEDULE_FOLLOWUP`
