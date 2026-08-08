import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { analyzeConversationWithGemini } from './src/backend/ai/geminiService';
import { db } from './src/backend/db/database';
import { searchKnowledgeBase } from './src/backend/rag/ragEngine';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Request logger for debugging & audit tracking
  app.use((req, res, next) => {
    if (req.path.startsWith('/api')) {
      console.log(`[API] ${req.method} ${req.path}`);
    }
    next();
  });

  // --- HEALTH CHECK ---
  app.get('/health', (req, res) => {
    res.json({
      status: 'ok',
      service: 'AI Voice Co-Pilot for Inside Sales',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
      database: 'connected',
      gemini_configured: Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY'),
    });
  });

  // --- CUSTOMER API ENDPOINTS ---
  app.get('/api/customers', (req, res) => {
    try {
      const customers = db.getCustomers();
      res.json({ success: true, data: customers });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.get('/api/customers/:customer_id', (req, res) => {
    try {
      const customer = db.getCustomerById(req.params.customer_id);
      if (!customer) {
        return res.status(404).json({ success: false, error: 'Customer not found' });
      }
      res.json({ success: true, data: customer });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.get('/api/customers/:customer_id/interactions', (req, res) => {
    try {
      const interactions = db.getInteractionsByCustomer(req.params.customer_id);
      res.json({ success: true, data: interactions });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.get('/api/customers/:customer_id/followups', (req, res) => {
    try {
      const followups = db.getFollowupsByCustomer(req.params.customer_id);
      res.json({ success: true, data: followups });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.put('/api/customers/:customer_id', (req, res) => {
    try {
      const updated = db.updateCustomer(req.params.customer_id, req.body);
      if (!updated) {
        return res.status(404).json({ success: false, error: 'Customer not found' });
      }
      res.json({ success: true, data: updated });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // --- SESSIONS API ---
  app.post('/api/sessions', (req, res) => {
    try {
      const { customer_id, agent_id, consent_given, ai_assisted } = req.body;
      if (!customer_id) {
        return res.status(400).json({ success: false, error: 'customer_id is required' });
      }

      const session = db.createSession({
        session_id: `SESS-${Math.floor(1000 + Math.random() * 9000)}`,
        customer_id,
        agent_id: agent_id || 'AGT-201',
        consent_given: Boolean(consent_given),
        ai_assisted: ai_assisted !== undefined ? Boolean(ai_assisted) : true,
        status: 'ACTIVE',
      });

      db.createAuditLog({
        user_id: agent_id || 'AGT-201',
        action: 'CREATE_SESSION',
        entity: 'session',
        entity_id: session.id,
        details: `Started call session for customer ${customer_id}. Consent given: ${session.consent_given}`,
      });

      res.status(201).json({ success: true, data: session });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.get('/api/sessions/:session_id', (req, res) => {
    try {
      const session = db.getSessionById(req.params.session_id);
      if (!session) {
        return res.status(404).json({ success: false, error: 'Session not found' });
      }
      res.json({ success: true, data: session });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // --- CONVERSATIONS & AI ANALYSIS API ---
  app.post('/api/conversations/analyze', async (req, res) => {
    try {
      const { transcript, customer_id, session_id, consent_given } = req.body;

      if (!transcript || typeof transcript !== 'string' || transcript.trim() === '') {
        return res.status(400).json({ success: false, error: 'Transcript string is required' });
      }

      if (consent_given === false) {
        return res.status(403).json({
          success: false,
          error: 'Consent is required before AI analysis can process customer conversation.',
        });
      }

      // Execute AI Pipeline (RAG + Gemini / Fallback + Self Check Guardrails)
      const kbList = db.getProductKnowledge();
      const aiResult = await analyzeConversationWithGemini(transcript, kbList);

      // Save interaction record if customer_id provided
      if (customer_id) {
        const interaction = db.createInteraction({
          customer_id,
          session_id: session_id || 'SESS-ONLINE',
          transcript,
          intent: aiResult.intent,
          sentiment: aiResult.sentiment,
          objection: aiResult.objection,
          recommendation: aiResult.recommendation,
          next_best_action: aiResult.next_best_action,
          confidence: aiResult.confidence,
          human_review_required: aiResult.human_review_required,
        });

        // Auto-update customer status if high intent or dropped off
        if (aiResult.intent === 'KYC_ISSUE') {
          db.updateCustomer(customer_id, { interest_status: 'KYC_PENDING', kyc_status: 'PENDING' });
        } else if (aiResult.intent === 'ONBOARDING_ISSUE') {
          db.updateCustomer(customer_id, { interest_status: 'ONBOARDING_PENDING', onboarding_status: 'IN_PROGRESS' });
        } else if (aiResult.intent === 'NOT_INTERESTED') {
          db.updateCustomer(customer_id, { interest_status: 'NOT_INTERESTED', onboarding_status: 'DROPPED_OFF' });
        } else if (aiResult.intent === 'INTERESTED') {
          db.updateCustomer(customer_id, { interest_status: 'HIGH_INTENT' });
        }
      }

      res.json({ success: true, data: aiResult });
    } catch (err: any) {
      console.error('[API /conversations/analyze Error]', err);
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.post('/api/conversations', (req, res) => {
    try {
      const { customer_id, session_id, transcript, intent, sentiment, objection, recommendation, next_best_action, confidence, human_review_required } = req.body;
      const interaction = db.createInteraction({
        customer_id,
        session_id: session_id || 'SESS-8001',
        transcript,
        intent: intent || 'PRODUCT_INQUIRY',
        sentiment: sentiment || 'NEUTRAL',
        objection: objection || 'NONE',
        recommendation: recommendation || '',
        next_best_action: next_best_action || 'EXPLAIN_PRODUCT',
        confidence: confidence !== undefined ? Number(confidence) : 0.9,
        human_review_required: Boolean(human_review_required),
      });
      res.status(201).json({ success: true, data: interaction });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // --- FOLLOWUPS API ---
  app.post('/api/followups', (req, res) => {
    try {
      const { customer_id, reason, scheduled_time, notes } = req.body;
      if (!customer_id || !reason) {
        return res.status(400).json({ success: false, error: 'customer_id and reason are required' });
      }

      const followup = db.createFollowup({
        customer_id,
        reason,
        scheduled_time: scheduled_time || new Date(Date.now() + 86400000).toISOString(),
        status: 'SCHEDULED',
        notes: notes || '',
      });

      res.status(201).json({ success: true, data: followup });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.get('/api/followups', (req, res) => {
    try {
      const followups = db.getAllFollowups();
      res.json({ success: true, data: followups });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // --- PRODUCT KNOWLEDGE API ---
  app.get('/api/product/knowledge', (req, res) => {
    try {
      const articles = db.getProductKnowledge();
      res.json({ success: true, data: articles });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.post('/api/product/knowledge/search', (req, res) => {
    try {
      const { query, limit } = req.body;
      const customKb = db.getProductKnowledge();
      const results = searchKnowledgeBase(query || '', limit || 5, customKb);
      res.json({ success: true, data: results });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // --- AUDIT LOGS API ---
  app.get('/api/audit-logs', (req, res) => {
    try {
      const logs = db.getAuditLogs();
      res.json({ success: true, data: logs });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // --- VITE MIDDLEWARE / STATIC SERVING ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Server] AI Voice Co-Pilot running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
