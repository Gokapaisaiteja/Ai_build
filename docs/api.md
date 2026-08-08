# API Specifications

All endpoints return JSON and use standard HTTP status codes.

## Endpoints Summary

### System Health
- `GET /health`
  - Returns service status, version, database connection, and Gemini API configuration state.

### Customers API
- `GET /api/customers`
  - Returns list of all sales prospects.
- `GET /api/customers/:customer_id`
  - Returns customer profile by ID.
- `GET /api/customers/:customer_id/interactions`
  - Returns recorded conversation interactions for customer.
- `GET /api/customers/:customer_id/followups`
  - Returns scheduled follow-up tasks for customer.
- `PUT /api/customers/:customer_id`
  - Updates customer interest status, KYC status, or onboarding status.

### Sessions API
- `POST /api/sessions`
  - Body: `{ customer_id, agent_id, consent_given, ai_assisted }`
  - Starts call session.

### AI Conversation Analysis API
- `POST /api/conversations/analyze`
  - Body: `{ transcript, customer_id, session_id, consent_given }`
  - Executes RAG retrieval, Gemini 3.6 Flash analysis, and self-check guardrails.
  - Persists interaction record to database.

### Follow-ups API
- `POST /api/followups`
  - Body: `{ customer_id, reason, scheduled_time, notes }`
  - Saves follow-up task to database and updates customer follow-up status.

### Product Knowledge Base API
- `GET /api/product/knowledge`
  - Returns list of approved Pay-in-3 KB articles.
- `POST /api/product/knowledge/search`
  - Body: `{ query, limit }`
  - Performs TF-IDF cosine RAG vector search over knowledge base.

### Audit Trail API
- `GET /api/audit-logs`
  - Returns security and compliance audit logs.
