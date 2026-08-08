# System Architecture

## Architecture Overview

The **AI Voice Co-Pilot for Inside Sales** uses a modular full-stack architecture combining Express.js, Vite, React, Google Gemini API, RAG vector retrieval, and an embedded persistent relational database.

```
+-----------------------------------------------------------------------+
|                         React + Vite Frontend                         |
|  (Sales Dashboard, Customer Selector, Conversation Panel, AI Insights) |
+-----------------------------------------------------------------------+
                                   |
                             REST API (/api)
                                   v
+-----------------------------------------------------------------------+
|                        Express Backend (server.ts)                    |
|   - Request Validation                                                |
|   - PII Masking & Consent Check                                       |
+-----------------------------------------------------------------------+
        |                                   |                    |
        v                                   v                    v
+-----------------------+   +----------------------+   +------------------+
|  RAG Vector Engine    |   | Google Gemini 3.6    |   | Self-Check Guard |
|  - TF-IDF Cosine Search|  | - @google/genai SDK  |   | - Financial Term |
|  - 10 Approved Manuals |   | - Structured JSON    |   |   Hallucination  |
+-----------------------+   +----------------------+   +------------------+
                                                                 |
                                                                 v
                                                       +--------------------+
                                                       | Embedded Relational|
                                                       | Database Engine    |
                                                       | (/data/db.json)    |
                                                       +--------------------+
```

## Core Modules

1. **Frontend (React + Vite + Tailwind CSS)**: Enterprise sales dashboard optimized for low latency and quick agent workflow.
2. **Backend API (Express.js + TypeScript)**: Server-side REST endpoints handling sessions, interactions, follow-ups, audit logs, and AI orchestrations.
3. **AI Pipeline (Gemini 3.6 Flash + Hybrid Fallback)**: Multi-step pipeline extracting intent, sentiment, objections, and generating recommended sales scripts.
4. **RAG Retrieval Engine**: Vector TF-IDF similarity search over 10 approved Pay-in-3 product knowledge manuals.
5. **Database Layer**: Embedded persistent relational store maintaining customers, agents, sessions, interactions, follow-ups, and audit trails.
