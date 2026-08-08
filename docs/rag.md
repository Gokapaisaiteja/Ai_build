# Retrieval-Augmented Generation (RAG) Architecture

## Overview
The RAG engine ensures that all AI-generated talking points and responses are 100% grounded in official, approved Pay-in-3 product manuals and regulatory compliance guides.

## Approved Knowledge Base Content
1. **Pay-in-3 Product Overview**: Split total into 3 equal parts (33.3% today, 33.3% in 30d, 33.4% in 60d) with 0% interest and 0 setup fees.
2. **Eligibility Criteria**: Age 21+, valid Aadhaar/PAN, active debit card or UPI mandate, minimum $1,000 monthly income.
3. **Fee Schedule & Zero Hidden Fee Policy**: $0 interest, $0 processing fee, $0 annual fee. 5-day grace period before $5 flat late fee.
4. **Digital KYC Verification**: 60-second digital verification via Aadhaar OTP or document scan.
5. **Onboarding Journey**: Merchant checkout -> Digital KYC -> UPI AutoPay mandate -> First installment paid -> Order shipped.
6. **Value Proposition & Consumer Benefits**: Higher purchasing power without straining cash flow.
7. **Objection Playbook - Pricing & Fees**: Verified zero-cost script response.
8. **Objection Playbook - Trust & Security**: ISO-27001 & RBI bank partner credentials.
9. **Customer Self-Service FAQs**: Early foreclosure ($0 penalty), card expiry update, soft credit check.
10. **Compliance Code of Conduct**: Mandatory disclosures and prohibited financial claims.

## Vector Matching Logic
- **Tokenizer**: Clean, lower-case, stopword removal.
- **Scoring**: Term-frequency TF-IDF cosine similarity + category boosting (e.g. +0.4 boost if "KYC" matched in KYC category).
- **Grounding Reference**: Output snippet passes exact source title and manual section (e.g. "Section 3.1: Zero-Cost EMI Terms") to the UI.
