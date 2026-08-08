import {
  AiAnalysisResult,
  AuditLog,
  Customer,
  Followup,
  Interaction,
  ProductKnowledge,
  Session,
} from '../types';

export const apiService = {
  // Health check
  async getHealth() {
    const res = await fetch('/health');
    return res.json();
  },

  // Customers
  async getCustomers(): Promise<Customer[]> {
    const res = await fetch('/api/customers');
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Failed to fetch customers');
    return json.data;
  },

  async getCustomerById(id: string): Promise<Customer> {
    const res = await fetch(`/api/customers/${id}`);
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Failed to fetch customer');
    return json.data;
  },

  async getCustomerInteractions(customerId: string): Promise<Interaction[]> {
    const res = await fetch(`/api/customers/${customerId}/interactions`);
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Failed to fetch interactions');
    return json.data;
  },

  async getCustomerFollowups(customerId: string): Promise<Followup[]> {
    const res = await fetch(`/api/customers/${customerId}/followups`);
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Failed to fetch followups');
    return json.data;
  },

  async updateCustomer(customerId: string, updates: Partial<Customer>): Promise<Customer> {
    const res = await fetch(`/api/customers/${customerId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Failed to update customer');
    return json.data;
  },

  // Sessions
  async createSession(customerId: string, consentGiven: boolean): Promise<Session> {
    const res = await fetch('/api/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customer_id: customerId,
        consent_given: consentGiven,
        ai_assisted: true,
      }),
    });
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Failed to create session');
    return json.data;
  },

  // Analyze Conversation
  async analyzeConversation(
    transcript: string,
    customerId?: string,
    sessionId?: string,
    consentGiven: boolean = true
  ): Promise<AiAnalysisResult> {
    console.log('[apiService] POST /api/conversations/analyze sending request...', { customerId, consentGiven });
    let res: Response;
    try {
      res = await fetch('/api/conversations/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transcript,
          customer_id: customerId,
          session_id: sessionId,
          consent_given: consentGiven,
        }),
      });
    } catch (netErr: any) {
      console.error('[apiService] Network error during analyzeConversation:', netErr);
      throw new Error(`Network connection error: ${netErr.message || 'Server unreachable'}`);
    }

    let json: any;
    try {
      json = await res.json();
    } catch (parseErr: any) {
      console.error('[apiService] Invalid JSON response from server:', parseErr);
      throw new Error(`Server error (${res.status} ${res.statusText}): Received non-JSON response from server.`);
    }

    if (!res.ok || !json.success) {
      const errorMsg = json.error || `HTTP ${res.status} ${res.statusText}`;
      console.error('[apiService] Server returned error for analyzeConversation:', errorMsg);
      throw new Error(errorMsg);
    }

    console.log('[apiService] analyzeConversation succeeded:', json.data);
    return json.data;
  },

  // Follow-ups
  async createFollowup(
    customerId: string,
    reason: string,
    scheduledTime?: string,
    notes?: string
  ): Promise<Followup> {
    const res = await fetch('/api/followups', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customer_id: customerId,
        reason,
        scheduled_time: scheduledTime,
        notes,
      }),
    });
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Failed to create followup');
    return json.data;
  },

  async getAllFollowups(): Promise<Followup[]> {
    const res = await fetch('/api/followups');
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Failed to fetch followups');
    return json.data;
  },

  // Knowledge Base
  async getProductKnowledge(): Promise<ProductKnowledge[]> {
    const res = await fetch('/api/product/knowledge');
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Failed to fetch knowledge base');
    return json.data;
  },

  async searchProductKnowledge(query: string) {
    const res = await fetch('/api/product/knowledge/search', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query }),
    });
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Failed to search knowledge base');
    return json.data;
  },

  // Audit Logs
  async getAuditLogs(): Promise<AuditLog[]> {
    const res = await fetch('/api/audit-logs');
    const json = await res.json();
    if (!json.success) throw new Error(json.error || 'Failed to fetch audit logs');
    return json.data;
  },
};
