# Live Hackathon Demonstration Script

## Overview
Follow this 3-minute script during live hackathon judging to demonstrate all major application features.

---

### Minute 1: The Problem & Sales Dashboard Setup
1. **Presenter Statement**:
   *"Inside sales reps selling Pay-in-3 EMI products lose 40%+ of buyers due to fee confusion and KYC friction. Our AI Voice Co-Pilot gives reps real-time intelligence during live calls."*
2. **Action**: Point to the top status bar. Show the **"Gemini 3.6 Flash / RAG Active"** badge and **"Call Consent: Granted"** security status.

---

### Minute 2: Real-Time AI Analysis & Grounded Pitch
1. **Action**: Click the quick test scenario **"Hidden Charges & Pricing"** or select **Priya Patel (CUST-1002)**.
2. **Action**: Click **"Analyze Conversation"**.
3. **Observe**:
   - Detected Intent: **`PRICE_CONCERN`** (amber badge)
   - Sentiment: **`CONFUSED`**
   - Core Objection: **`HIDDEN_CHARGES`**
   - Recommended Sales Pitch: Exact 0% zero-cost breakdown from the approved manual with **One-Click Copy** button.
   - Grounding Source: **`Pay-in-3 Fee Schedule Manual (Section 3.1)`**.

---

### Minute 3: Compliance Guardrail & CRM Persistence
1. **Action**: Click quick test scenario **"Financial Waiver / Guardrail Escalation"**.
2. **Action**: Click **"Analyze Conversation"**.
3. **Observe**:
   - Red Alert Banner: **"Human Manager Review Required"** triggers automatically because the customer asked for custom credit limits & fee waivers.
4. **Action**: Click **"Schedule Follow-Up"**, select tomorrow at 3:00 PM, and click **"Save Follow-Up"**.
5. **Observe**: Scheduled task persists instantly into the CRM Activity feed and database.
6. **Action**: Click **"Docs & Pitch"** in the header to review full system architecture and cost analysis.
