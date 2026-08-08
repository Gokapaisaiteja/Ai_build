import fs from 'fs';
import path from 'path';
import {
  AuditLog,
  Customer,
  Followup,
  Interaction,
  ProductKnowledge,
  SalesAgent,
  Session,
} from '../../types';
import { APPROVED_PRODUCT_KNOWLEDGE } from '../rag/knowledgeBase';
import {
  INITIAL_AGENTS,
  INITIAL_AUDIT_LOGS,
  INITIAL_CUSTOMERS,
  INITIAL_FOLLOWUPS,
  INITIAL_INTERACTIONS,
  INITIAL_SESSIONS,
} from './seedData';

interface DbSchema {
  customers: Customer[];
  sales_agents: SalesAgent[];
  sessions: Session[];
  interactions: Interaction[];
  followups: Followup[];
  product_knowledge: ProductKnowledge[];
  audit_logs: AuditLog[];
}

class EmbeddedDatabase {
  private data: DbSchema;
  private dbFilePath: string;

  constructor() {
    const dataDir = path.join(process.cwd(), 'data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    this.dbFilePath = path.join(dataDir, 'db.json');

    if (fs.existsSync(this.dbFilePath)) {
      try {
        const raw = fs.readFileSync(this.dbFilePath, 'utf-8');
        this.data = JSON.parse(raw);
        console.log('[Database] Loaded existing database state from /data/db.json');
      } catch (err) {
        console.error('[Database] Failed to parse db.json, re-initializing seed data:', err);
        this.data = this.getInitialSeed();
        this.save();
      }
    } else {
      console.log('[Database] Initializing new database with seed data...');
      this.data = this.getInitialSeed();
      this.save();
    }
  }

  private getInitialSeed(): DbSchema {
    return {
      customers: INITIAL_CUSTOMERS,
      sales_agents: INITIAL_AGENTS,
      sessions: INITIAL_SESSIONS,
      interactions: INITIAL_INTERACTIONS,
      followups: INITIAL_FOLLOWUPS,
      product_knowledge: APPROVED_PRODUCT_KNOWLEDGE,
      audit_logs: INITIAL_AUDIT_LOGS,
    };
  }

  private save() {
    try {
      fs.writeFileSync(this.dbFilePath, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (err) {
      console.error('[Database] Error persisting data to disk:', err);
    }
  }

  // --- CUSTOMERS ---
  public getCustomers(): Customer[] {
    return this.data.customers;
  }

  public getCustomerById(customerId: string): Customer | undefined {
    return this.data.customers.find(
      (c) => c.customer_id === customerId || c.id === customerId
    );
  }

  public updateCustomer(customerId: string, updates: Partial<Customer>): Customer | undefined {
    const idx = this.data.customers.findIndex(
      (c) => c.customer_id === customerId || c.id === customerId
    );
    if (idx === -1) return undefined;

    this.data.customers[idx] = {
      ...this.data.customers[idx],
      ...updates,
      updated_at: new Date().toISOString(),
    };
    this.save();
    return this.data.customers[idx];
  }

  // --- SALES AGENTS ---
  public getSalesAgents(): SalesAgent[] {
    return this.data.sales_agents;
  }

  // --- SESSIONS ---
  public createSession(session: Omit<Session, 'id' | 'started_at'>): Session {
    const newSession: Session = {
      id: `s-${Date.now()}`,
      ...session,
      started_at: new Date().toISOString(),
    };
    this.data.sessions.unshift(newSession);
    this.save();
    return newSession;
  }

  public getSessionById(sessionId: string): Session | undefined {
    return this.data.sessions.find(
      (s) => s.session_id === sessionId || s.id === sessionId
    );
  }

  // --- INTERACTIONS ---
  public createInteraction(
    interaction: Omit<Interaction, 'id' | 'created_at'>
  ): Interaction {
    const newInteraction: Interaction = {
      id: `i-${Date.now()}`,
      ...interaction,
      created_at: new Date().toISOString(),
    };
    this.data.interactions.unshift(newInteraction);

    // Add Audit Log
    this.createAuditLog({
      user_id: 'SYSTEM',
      action: 'NEW_INTERACTION',
      entity: 'interaction',
      entity_id: newInteraction.id,
      details: `Recorded conversation for customer ${interaction.customer_id} (Intent: ${interaction.intent}, Action: ${interaction.next_best_action})`,
    });

    this.save();
    return newInteraction;
  }

  public getInteractionsByCustomer(customerId: string): Interaction[] {
    return this.data.interactions.filter((i) => i.customer_id === customerId);
  }

  // --- FOLLOWUPS ---
  public createFollowup(followup: Omit<Followup, 'id' | 'created_at' | 'updated_at'>): Followup {
    const now = new Date().toISOString();
    const newFollowup: Followup = {
      id: `f-${Date.now()}`,
      ...followup,
      created_at: now,
      updated_at: now,
    };
    this.data.followups.unshift(newFollowup);

    // Update Customer's followup_status
    this.updateCustomer(followup.customer_id, {
      followup_status: 'SCHEDULED',
    });

    // Add Audit Log
    this.createAuditLog({
      user_id: 'AGENT-SYSTEM',
      action: 'CREATE_FOLLOWUP',
      entity: 'followup',
      entity_id: newFollowup.id,
      details: `Scheduled follow-up for customer ${followup.customer_id} at ${followup.scheduled_time}: ${followup.reason}`,
    });

    this.save();
    return newFollowup;
  }

  public getFollowupsByCustomer(customerId: string): Followup[] {
    return this.data.followups.filter((f) => f.customer_id === customerId);
  }

  public getAllFollowups(): Followup[] {
    return this.data.followups;
  }

  // --- PRODUCT KNOWLEDGE ---
  public getProductKnowledge(): ProductKnowledge[] {
    return this.data.product_knowledge;
  }

  // --- AUDIT LOGS ---
  public createAuditLog(log: Omit<AuditLog, 'id' | 'timestamp'>): AuditLog {
    const newLog: AuditLog = {
      id: `al-${Date.now()}`,
      ...log,
      timestamp: new Date().toISOString(),
    };
    this.data.audit_logs.unshift(newLog);
    this.save();
    return newLog;
  }

  public getAuditLogs(): AuditLog[] {
    return this.data.audit_logs;
  }
}

export const db = new EmbeddedDatabase();
