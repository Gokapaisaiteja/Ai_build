# AI Voice Co-Pilot for Inside Sales (Pay-in-3 EMI Product)

> **Hackathon MVP Application**
> An AI-powered real-time co-pilot for inside sales agents selling zero-cost Pay-in-3 EMI affordability products.

---

## 🌟 Overview

The **AI Voice Co-Pilot for Inside Sales** assists sales representatives during customer interactions by providing real-time conversation analysis, intent classification, objection detection, grounded product knowledge retrieval (RAG), recommended sales scripts, and self-check compliance guardrails.

### Key Capabilities
- 🧠 **Real-Time AI Analysis**: Integrates Google Gemini 3.6 Flash for intelligent conversation processing.
- 📚 **RAG Product Knowledge Base**: Vector TF-IDF cosine retrieval over approved Pay-in-3 product manuals.
- 🛡️ **Self-Check Compliance Guardrails**: Prevents hallucination of financial terms, interest rates, or loan guarantees.
- 📊 **Enterprise Sales Dashboard**: Customer selector, PII protection, live conversation panel, structured AI insights, and CRM follow-up management.
- 🔄 **Hybrid AI Fallback Engine**: Guaranteed local demo reliability with zero single-point-of-failure.

---

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js**: v18+ or v20+
- **npm** or **bun**

### 1. Installation
```bash
npm install
```

### 2. Environment Configuration
Create or inspect `.env`:
```env
GEMINI_API_KEY="your_gemini_api_key_here"
```
*(Note: If `GEMINI_API_KEY` is not set, the app seamlessly runs on its deterministic fallback NLP analyzer.)*

### 3. Start Development Server
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

---

## 📁 Repository Structure

```
├── server.ts                 # Express backend API & Vite server entrypoint
├── src/
│   ├── backend/
│   │   ├── ai/               # Gemini AI service, fallback analyzer, self-check guardrails
│   │   ├── db/               # Embedded relational database engine & synthetic seed data
│   │   └── rag/              # Product knowledge base & vector RAG search engine
│   ├── components/           # Enterprise React UI components
│   ├── pages/                # SalesDashboard page
│   ├── services/             # API HTTP client service
│   └── types.ts              # Shared TypeScript definitions
├── docs/                     # Full hackathon documentation suite
└── package.json
```

---

## 📖 Complete Documentation

Explore the detailed documentation in the `docs/` folder or click **"Docs & Pitch"** in the top navigation bar of the application:

- [Business Pitch](docs/business-pitch.md)
- [Demo Script](docs/demo-script.md)
- [System Architecture](docs/architecture.md)
- [AI Pipeline & Workflow](docs/ai-workflow.md)
- [Database Schema](docs/database.md)
- [API Specifications](docs/api.md)
- [RAG Engine Details](docs/rag.md)
- [Security & Compliance](docs/security.md)
- [Automated Testing](docs/testing.md)
- [Cost & Token Analysis](docs/cost-analysis.md)
<<<<<<< HEAD
=======
"# Ai_build" 
>>>>>>> 198b8cdefb36869930a73f9f15eb54aa76935b7b
