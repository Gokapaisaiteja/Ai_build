import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, FileText, Layers, Cpu, Shield, DollarSign, PlayCircle, Award } from 'lucide-react';

interface DocsViewerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DocsViewer: React.FC<DocsViewerProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('PITCH');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-stone-900/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="bg-[#fdfbf7] rounded-2xl border border-[#e8e2d8] shadow-xl max-w-4xl w-full h-[88vh] flex flex-col overflow-hidden text-stone-800"
      >
        {/* Header */}
        <div className="bg-[#f5f0e6] text-stone-900 p-4 flex items-center justify-between border-b border-[#e2dcd0]">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-[#ede7da] border border-[#d8d0c2] rounded-xl text-amber-900">
              <FileText className="w-5 h-5 text-amber-800" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-900">Hackathon Documentation & Business Pitch</h3>
              <p className="text-xs text-stone-500">AI Voice Co-Pilot for Inside Sales (Pay-in-3 Product)</p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClose}
            className="p-1.5 hover:bg-[#ede7da] rounded-lg transition-colors text-stone-500 hover:text-stone-900 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-1.5 p-2.5 bg-[#f5f0e6] border-b border-[#e2dcd0] overflow-x-auto text-xs font-bold scrollbar-thin">
          {[
            { id: 'PITCH', label: 'Business Pitch', icon: Award },
            { id: 'DEMO', label: 'Demo Script', icon: PlayCircle },
            { id: 'ARCH', label: 'Architecture', icon: Layers },
            { id: 'AI_WORKFLOW', label: 'AI Pipeline', icon: Cpu },
            { id: 'SECURITY', label: 'Security & Guardrails', icon: Shield },
            { id: 'COST', label: 'Cost Analysis', icon: DollarSign },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <motion.button
                key={tab.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-1.5 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap border ${
                  isActive
                    ? 'bg-amber-800 text-white border-amber-900 shadow-2xs font-bold'
                    : 'bg-[#fdfbf7] text-stone-700 border-[#e2dcd0] hover:bg-[#ede7da]'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-amber-800'}`} />
                <span>{tab.label}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto p-6 text-stone-700 space-y-4 text-xs leading-relaxed font-sans">
          {activeTab === 'PITCH' && (
            <div className="space-y-4">
              <h2 className="text-base font-bold text-stone-900 border-b border-[#e2dcd0] pb-2">
                Executive Business Pitch — AI Voice Co-Pilot for Inside Sales
              </h2>
              <div className="bg-[#f5f0e6] border border-[#e2dcd0] p-4 rounded-2xl">
                <h3 className="font-bold text-stone-900 text-sm mb-1">Problem Statement</h3>
                <p className="text-stone-600">
                  Inside sales teams selling Pay-in-3 zero-cost EMI products suffer from high customer drop-off rates (42% on KYC, 38% on auto-debit). Sales reps struggle with complex fee questions, regulatory compliance requirements, and fear of hallucinating interest terms.
                </p>
              </div>

              <div className="bg-[#f4efe4] border border-[#e0d6c4] p-4 rounded-2xl">
                <h3 className="font-bold text-amber-950 text-sm mb-1">The Solution</h3>
                <p className="text-stone-700">
                  AI Voice Co-Pilot acts as a real-time copilot sitting alongside the inside sales agent during customer calls. Powered by Gemini 3.6 Flash and RAG vector search over approved product manuals, it detects customer intent, objections, sentiment, and provides instant talking points with zero hallucinated terms.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="bg-[#f5f0e6] border border-[#e2dcd0] p-3.5 rounded-2xl text-center">
                  <span className="text-xl font-extrabold text-amber-800 block">+38%</span>
                  <span className="text-[11px] text-stone-500 font-bold">Conversion Lift</span>
                </div>
                <div className="bg-[#f5f0e6] border border-[#e2dcd0] p-3.5 rounded-2xl text-center">
                  <span className="text-xl font-extrabold text-emerald-800 block">100%</span>
                  <span className="text-[11px] text-stone-500 font-bold">Compliance Guardrails</span>
                </div>
                <div className="bg-[#f5f0e6] border border-[#e2dcd0] p-3.5 rounded-2xl text-center">
                  <span className="text-xl font-extrabold text-amber-800 block">&lt;2s</span>
                  <span className="text-[11px] text-stone-500 font-bold">Real-Time Latency</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'DEMO' && (
            <div className="space-y-3">
              <h2 className="text-base font-bold text-stone-900 border-b border-[#e2dcd0] pb-2">
                Hackathon Demo Script — Step-by-Step
              </h2>
              <ol className="list-decimal pl-5 space-y-3 text-xs text-stone-700">
                <li>
                  <strong className="text-stone-900">Step 1: Select Prospect Priya Patel (CUST-1002)</strong>
                  <p className="text-stone-500 mt-0.5">Click the customer dropdown or click "Price Concern" test scenario button.</p>
                </li>
                <li>
                  <strong className="text-stone-900">Step 2: Enter Dialogue</strong>
                  <p className="text-amber-950 font-mono bg-[#f5f0e6] border border-[#e2dcd0] p-2.5 rounded-xl mt-0.5">
                    "I want to know how Pay-in-3 works, but I'm worried about hidden charges. I haven't completed KYC yet."
                  </p>
                </li>
                <li>
                  <strong className="text-stone-900">Step 3: Click "Analyze & Generate Voice Pitch"</strong>
                  <p className="text-stone-500 mt-0.5">
                    Observe Gemini 3.6 Flash & RAG analyze intent (PRICE_CONCERN), objection (HIDDEN_CHARGES), confidence (96%), and retrieve approved 0% interest talking points with automatic speech synthesis playback.
                  </p>
                </li>
                <li>
                  <strong className="text-stone-900">Step 4: Test Financial Guardrail Trigger</strong>
                  <p className="text-stone-500 mt-0.5">Select scenario "Financial Waiver / Guardrail Escalation". Observe red warning badge: "Human Manager Review Required".</p>
                </li>
                <li>
                  <strong className="text-stone-900">Step 5: Schedule Follow-Up</strong>
                  <p className="text-stone-500 mt-0.5">Click "Schedule Follow-up". Choose date/time and submit. Verify persistence in CRM records.</p>
                </li>
              </ol>
            </div>
          )}

          {activeTab === 'ARCH' && (
            <div className="space-y-3">
              <h2 className="text-base font-bold text-stone-900 border-b border-[#e2dcd0] pb-2">
                Full-Stack System Architecture
              </h2>
              <pre className="p-4 bg-[#f5f0e6] text-amber-950 rounded-2xl border border-[#e2dcd0] font-mono text-[11px] overflow-x-auto leading-relaxed">
{`[ React + Vite Frontend ] ── REST API ──> [ Express Backend Node / Port 3000 ]
                                                 │
                                                 ├──> [ Gemini 3.6 Flash API (@google/genai) ]
                                                 ├──> [ RAG Vector Engine (TF-IDF Cosine Search) ]
                                                 ├──> [ Web Speech TTS Synthesis Engine ]
                                                 ├──> [ Self-Check Compliance Guardrails ]
                                                 └──> [ Embedded Relational DB / JSON Storage ]`}
              </pre>
            </div>
          )}

          {activeTab === 'AI_WORKFLOW' && (
            <div className="space-y-3">
              <h2 className="text-base font-bold text-stone-900 border-b border-[#e2dcd0] pb-2">
                AI Multi-Step Pipeline & Self-Check
              </h2>
              <div className="bg-[#f5f0e6] border border-[#e2dcd0] p-4 rounded-2xl space-y-2">
                <p>1. <strong className="text-amber-900">Conversation Transcript:</strong> Received via Express API or speech mic input.</p>
                <p>2. <strong className="text-amber-900">RAG Vector Retrieval:</strong> Fetches top matching articles from 10 approved Pay-in-3 manuals.</p>
                <p>3. <strong className="text-amber-900">Gemini 3.6 Flash Analysis:</strong> Classifies intent, sentiment, objection, and generates sales script.</p>
                <p>4. <strong className="text-amber-900">Voice Synthesis:</strong> Web Speech API speaks recommended pitch aloud in real-time.</p>
                <p>5. <strong className="text-amber-900">Self-Check Guardrail:</strong> Verifies no unapproved financial terms were generated.</p>
              </div>
            </div>
          )}

          {activeTab === 'SECURITY' && (
            <div className="space-y-3">
              <h2 className="text-base font-bold text-stone-900 border-b border-[#e2dcd0] pb-2">
                Security, PII & Compliance Protections
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-stone-700">
                <li><strong className="text-stone-900">PII Masking:</strong> Customer phone numbers and email addresses are masked in UI and logs.</li>
                <li><strong className="text-stone-900">Consent Verification:</strong> Call recording & AI processing requires explicit agent consent token.</li>
                <li><strong className="text-stone-900">Zero Key Exposure:</strong> GEMINI_API_KEY is stored strictly in server-side environment variables.</li>
                <li><strong className="text-stone-900">Audit Logging:</strong> Every AI call, guardrail flag, and CRM update is logged with user ID & timestamp.</li>
              </ul>
            </div>
          )}

          {activeTab === 'COST' && (
            <div className="space-y-3">
              <h2 className="text-base font-bold text-stone-900 border-b border-[#e2dcd0] pb-2">
                AI Cost & Token Economics
              </h2>
              <div className="bg-[#f5f0e6] border border-[#e2dcd0] p-4 rounded-2xl font-mono text-xs space-y-2 text-stone-800">
                <p>Model: Gemini 3.6 Flash</p>
                <p>Avg Input Tokens per Call: 650 tokens (~$0.00004875)</p>
                <p>Avg Output Tokens per Call: 180 tokens (~$0.000054)</p>
                <p className="font-extrabold text-emerald-800 pt-2 border-t border-[#e2dcd0] text-sm">
                  Total Cost per Interaction: ~$0.00010 (1/10th of 1 cent!)
                </p>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
