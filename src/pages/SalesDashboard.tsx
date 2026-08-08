import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Header } from '../components/Header';
import { CustomerSelector } from '../components/CustomerSelector';
import { CustomerCard } from '../components/CustomerCard';
import { ConversationPanel } from '../components/ConversationPanel';
import { AiInsightsCard } from '../components/AiInsightsCard';
import { CrmActivityFeed } from '../components/CrmActivityFeed';
import { FollowupModal } from '../components/FollowupModal';
import { ProductKbDrawer } from '../components/ProductKbDrawer';
import { AuditLogViewer } from '../components/AuditLogViewer';
import { DocsViewer } from '../components/DocsViewer';

import { apiService } from '../services/apiService';
import {
  AiAnalysisResult,
  AuditLog,
  Customer,
  Followup,
  Interaction,
  ProductKnowledge,
  SalesAgent,
  TestScenario,
} from '../types';

export const SalesDashboard: React.FC = () => {
  // State
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [currentAgent, setCurrentAgent] = useState<SalesAgent>({
    id: 'a-1',
    agent_id: 'AGT-201',
    name: 'Alex Mercer',
    email: 'alex.mercer@company.com',
    created_at: new Date().toISOString(),
  });

  const [consentGiven, setConsentGiven] = useState<boolean>(true);
  const [geminiConfigured, setGeminiConfigured] = useState<boolean>(false);

  const [transcript, setTranscript] = useState<string>(
    "I want to know how Pay-in-3 works, but I'm worried about hidden charges. I haven't completed KYC yet."
  );
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [aiAnalysis, setAiAnalysis] = useState<AiAnalysisResult | null>(null);
  const [analysisError, setAnalysisError] = useState<string | null>(null);

  const [interactions, setInteractions] = useState<Interaction[]>([]);
  const [followups, setFollowups] = useState<Followup[]>([]);
  const [knowledgeList, setKnowledgeList] = useState<ProductKnowledge[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);

  // Modals / Drawers
  const [isFollowupOpen, setIsFollowupOpen] = useState(false);
  const [isKbOpen, setIsKbOpen] = useState(false);
  const [isAuditOpen, setIsAuditOpen] = useState(false);
  const [isDocsOpen, setIsDocsOpen] = useState(false);

  // Call State
  const [isCallActive, setIsCallActive] = useState<boolean>(false);
  const [callId, setCallId] = useState<string | null>(null);
  const [callSummary, setCallSummary] = useState<{
    callId: string;
    duration: string;
    customerName: string;
    customer_id: string;
    outcome: string;
    recommendedAction: string;
  } | null>(null);

  // Start Call
  const handleStartCall = () => {
    const newCallId = `CALL-${Math.floor(100 + Math.random() * 900)}`;
    setCallId(newCallId);
    setIsCallActive(true);
    setCallSummary(null);
  };

  // End Call
  const handleEndCall = () => {
    if (!callId) return;
    setIsCallActive(false);
    setCallSummary({
      callId,
      duration: '02m 45s',
      customerName: selectedCustomer ? selectedCustomer.name : 'Priya Patel',
      customer_id: selectedCustomer ? selectedCustomer.customer_id : 'CUST-1002',
      outcome: aiAnalysis ? aiAnalysis.intent.replace('_', ' ') : 'Price & Fee Clarification Handled',
      recommendedAction: aiAnalysis ? aiAnalysis.next_best_action.replace('_', ' ') : 'CLARIFY_PRICING',
    });
  };

  // Load initial backend data
  useEffect(() => {
    async function loadInitialData() {
      try {
        const health = await apiService.getHealth();
        setGeminiConfigured(Boolean(health.gemini_configured));

        const custList = await apiService.getCustomers();
        setCustomers(custList);
        if (custList.length > 0) {
          setSelectedCustomer(custList[1]); // Pre-select Priya Patel (Price Concern)
        }

        const kb = await apiService.getProductKnowledge();
        setKnowledgeList(kb);

        const logs = await apiService.getAuditLogs();
        setAuditLogs(logs);
      } catch (err) {
        console.error('[Dashboard] Error loading initial data:', err);
      }
    }
    loadInitialData();
  }, []);

  // Fetch customer specific interactions & followups when selected customer changes
  useEffect(() => {
    if (!selectedCustomer) return;

    async function loadCustomerDetails() {
      try {
        const custInteractions = await apiService.getCustomerInteractions(selectedCustomer.customer_id);
        setInteractions(custInteractions);

        const custFollowups = await apiService.getCustomerFollowups(selectedCustomer.customer_id);
        setFollowups(custFollowups);
      } catch (err) {
        console.error('[Dashboard] Error loading customer details:', err);
      }
    }
    loadCustomerDetails();
  }, [selectedCustomer]);

  // Handle Analyze Conversation
  const handleAnalyze = async () => {
    if (!transcript.trim()) return;

    setIsAnalyzing(true);
    setAnalysisError(null);
    console.log('[Dashboard] Triggering conversation analysis...', {
      transcriptLength: transcript.length,
      customerId: selectedCustomer?.customer_id,
      consentGiven,
    });

    try {
      const result = await apiService.analyzeConversation(
        transcript,
        selectedCustomer?.customer_id,
        'SESS-LIVE',
        consentGiven
      );
      console.log('[Dashboard] Analysis succeeded:', result);
      setAiAnalysis(result);

      // Refresh customer list & interactions if customer selected
      if (selectedCustomer) {
        try {
          const updatedCust = await apiService.getCustomerById(selectedCustomer.customer_id);
          setSelectedCustomer(updatedCust);

          const updatedCusts = await apiService.getCustomers();
          setCustomers(updatedCusts);

          const updatedInteractions = await apiService.getCustomerInteractions(selectedCustomer.customer_id);
          setInteractions(updatedInteractions);
        } catch (e) {
          console.warn('[Dashboard] Optional customer refresh error post-analysis:', e);
        }
      }

      try {
        const updatedLogs = await apiService.getAuditLogs();
        setAuditLogs(updatedLogs);
      } catch (e) {
        console.warn('[Dashboard] Optional audit logs refresh error post-analysis:', e);
      }
    } catch (err: any) {
      console.error('[Dashboard] Error analyzing conversation:', err);
      const errorMessage = err.message || 'Error analyzing conversation. Please try again.';
      setAnalysisError(errorMessage);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Clear button function
  const handleClear = () => {
    setTranscript('');
    setAiAnalysis(null);
    setAnalysisError(null);
  };

  // Quick Scenario Selection
  const handleSelectScenario = (scenario: TestScenario) => {
    setTranscript(scenario.transcript);
    setAiAnalysis(null);
    setAnalysisError(null);

    // Find customer for scenario if exists
    const matchedCust = customers.find((c) => c.customer_id === scenario.customer_id);
    if (matchedCust) {
      setSelectedCustomer(matchedCust);
    }
  };

  // Submit Follow-Up
  const handleSubmitFollowup = async (reason: string, scheduledTime: string, notes: string) => {
    if (!selectedCustomer) return;

    await apiService.createFollowup(selectedCustomer.customer_id, reason, scheduledTime, notes);

    // Refresh followups & customer data
    const updatedFollowups = await apiService.getCustomerFollowups(selectedCustomer.customer_id);
    setFollowups(updatedFollowups);

    const updatedCust = await apiService.getCustomerById(selectedCustomer.customer_id);
    setSelectedCustomer(updatedCust);

    const updatedCusts = await apiService.getCustomers();
    setCustomers(updatedCusts);

    const updatedLogs = await apiService.getAuditLogs();
    setAuditLogs(updatedLogs);
  };

  return (
    <div className="min-h-screen bg-[#07111F] font-sans text-slate-100 flex flex-col antialiased selection:bg-blue-600 selection:text-white relative overflow-x-hidden">
      {/* Background ambient lighting */}
      <div className="fixed top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <Header
        currentAgent={currentAgent}
        consentGiven={consentGiven}
        onToggleConsent={setConsentGiven}
        geminiConfigured={geminiConfigured}
        isCallActive={isCallActive}
        callId={callId}
        onStartCall={handleStartCall}
        onEndCall={handleEndCall}
        onOpenKb={() => setIsKbOpen(true)}
        onOpenAudit={() => setIsAuditOpen(true)}
        onOpenDocs={() => setIsDocsOpen(true)}
      />

      {/* Main Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 space-y-5 relative z-10">
        {/* Call Summary Banner (shown after ending a call) */}
        {callSummary && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-purple-950/90 via-blue-950/90 to-purple-950/90 border border-purple-500/40 rounded-2xl p-4 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-purple-900/60 border border-purple-500/50 rounded-xl text-purple-300">
                <span className="font-mono text-xs font-bold">{callSummary.callId}</span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                    Call Ended • Summary Logged
                  </h4>
                  <span className="text-[10px] bg-purple-950 text-purple-300 border border-purple-800 px-2 py-0.5 rounded-full font-mono">
                    Duration: {callSummary.duration}
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-0.5">
                  Customer: <strong className="text-white">{callSummary.customerName}</strong> ({callSummary.customer_id}) • Intent: <span className="text-emerald-400 font-bold">{callSummary.outcome}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsFollowupOpen(true)}
                className="px-3.5 py-1.5 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer transition-all"
              >
                Schedule Follow-up
              </button>
              <button
                onClick={() => setCallSummary(null)}
                className="px-2.5 py-1.5 text-xs text-slate-400 hover:text-white cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          </motion.div>
        )}
        {/* Row 1: Customer Selector Dropdown & Profile Card */}
        <section className="space-y-4">
          <CustomerSelector
            customers={customers}
            selectedCustomer={selectedCustomer}
            onSelectCustomer={setSelectedCustomer}
          />
          <CustomerCard customer={selectedCustomer} />
        </section>

        {/* Row 2: Live Conversation Panel (Left) + AI Insights Card (Right) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-6 flex flex-col">
            <ConversationPanel
              transcript={transcript}
              onTranscriptChange={setTranscript}
              onAnalyze={handleAnalyze}
              onClear={handleClear}
              isAnalyzing={isAnalyzing}
              consentGiven={consentGiven}
              onSelectScenario={handleSelectScenario}
            />
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <AiInsightsCard
              analysis={aiAnalysis}
              analysisError={analysisError}
              onScheduleFollowup={() => setIsFollowupOpen(true)}
              onOpenKbModal={() => setIsKbOpen(true)}
            />
          </div>
        </section>

        {/* Row 3: CRM Activity Feed */}
        <section>
          <CrmActivityFeed
            customer={selectedCustomer}
            interactions={interactions}
            followups={followups}
            onOpenFollowupModal={() => setIsFollowupOpen(true)}
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#070f1e] border-t border-slate-800/80 py-4 px-6 text-center text-xs text-slate-400 relative z-10 mt-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>AI Voice Co-Pilot for Inside Sales — Pay-in-3 Enterprise Sales Platform</span>
          </span>
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              onClick={() => setIsDocsOpen(true)}
              className="text-blue-400 hover:text-blue-300 hover:underline font-bold cursor-pointer"
            >
              View Documentation & Business Pitch
            </motion.button>
            <span className="text-slate-700">|</span>
            <motion.button
              whileHover={{ scale: 1.02 }}
              onClick={() => setIsKbOpen(true)}
              className="text-purple-400 hover:text-purple-300 hover:underline font-bold cursor-pointer"
            >
              Knowledge Base
            </motion.button>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <FollowupModal
        isOpen={isFollowupOpen}
        onClose={() => setIsFollowupOpen(false)}
        customer={selectedCustomer}
        onSubmitFollowup={handleSubmitFollowup}
      />

      <ProductKbDrawer
        isOpen={isKbOpen}
        onClose={() => setIsKbOpen(false)}
        knowledgeList={knowledgeList}
      />

      <AuditLogViewer
        isOpen={isAuditOpen}
        onClose={() => setIsAuditOpen(false)}
        logs={auditLogs}
      />

      <DocsViewer isOpen={isDocsOpen} onClose={() => setIsDocsOpen(false)} />
    </div>
  );
};
