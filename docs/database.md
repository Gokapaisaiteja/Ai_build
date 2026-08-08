# Database Schema & Data Models

## Relational Data Models

### 1. `customers`
- `id` (string, PK)
- `customer_id` (string, e.g. "CUST-1001")
- `name` (string)
- `phone` (string, PII masked in UI)
- `email` (string, PII masked in UI)
- `interest_status` (enum: INTERESTED, HIGH_INTENT, PRICE_CONCERN, TRUST_CONCERN, KYC_PENDING, ONBOARDING_PENDING, NOT_INTERESTED, CONFUSED, INQUIRY)
- `kyc_status` (enum: NOT_STARTED, PENDING, VERIFIED, FAILED)
- `onboarding_status` (enum: NOT_STARTED, IN_PROGRESS, COMPLETED, DROPPED_OFF)
- `followup_status` (enum: NONE, SCHEDULED, COMPLETED, OVERDUE)
- `product_interest` (string)
- `created_at`, `updated_at` (ISO timestamp)

### 2. `sales_agents`
- `id` (string, PK)
- `agent_id` (string, e.g. "AGT-201")
- `name` (string)
- `email` (string)
- `created_at` (ISO timestamp)

### 3. `sessions`
- `id` (string, PK)
- `session_id` (string, e.g. "SESS-8001")
- `customer_id` (FK -> customers.customer_id)
- `agent_id` (FK -> sales_agents.agent_id)
- `consent_given` (boolean)
- `ai_assisted` (boolean)
- `status` (enum: ACTIVE, COMPLETED, TERMINATED)
- `started_at`, `ended_at` (ISO timestamp)

### 4. `interactions`
- `id` (string, PK)
- `customer_id` (FK -> customers.customer_id)
- `session_id` (FK -> sessions.session_id)
- `transcript` (text)
- `intent` (enum)
- `sentiment` (enum: POSITIVE, NEUTRAL, NEGATIVE, FRUSTRATED, CONFUSED)
- `objection` (enum: COST, HIDDEN_CHARGES, ELIGIBILITY, TRUST, KYC, DOCUMENTATION, PRODUCT_UNDERSTANDING, TIMING, NONE)
- `recommendation` (text)
- `next_best_action` (enum)
- `confidence` (float, 0.0 - 1.0)
- `human_review_required` (boolean)
- `created_at` (ISO timestamp)

### 5. `followups`
- `id` (string, PK)
- `customer_id` (FK -> customers.customer_id)
- `reason` (string)
- `scheduled_time` (ISO timestamp)
- `status` (enum: SCHEDULED, COMPLETED, CANCELLED)
- `notes` (text)
- `created_at`, `updated_at` (ISO timestamp)

### 6. `product_knowledge`
- `id` (string, PK)
- `title` (string)
- `category` (enum: OVERVIEW, ELIGIBILITY, BENEFITS, FEES, KYC, ONBOARDING, FAQS, OBJECTIONS, COMPLIANCE)
- `content` (text)
- `source` (string)
- `source_section` (string)
- `version` (string)
- `created_at`, `updated_at` (ISO timestamp)

### 7. `audit_logs`
- `id` (string, PK)
- `user_id` (string)
- `action` (string)
- `entity` (string)
- `entity_id` (string)
- `details` (text)
- `timestamp` (ISO timestamp)
