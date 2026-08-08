import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  ShieldAlert,
  CheckCircle2,
  Copy,
  Check,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Bot,
} from 'lucide-react';
import { AiAnalysisResult, CustomerIntent, CustomerSentiment, NextBestAction } from '../types';
import { VoiceOutputPlayer } from './VoiceOutputPlayer';

interface AiInsightsCardProps {
  analysis: AiAnalysisResult | null;
  onScheduleFollowup: () => void;
  onOpenKbModal: () => void;
  analysisError?: string | null;
}

export const AiInsightsCard: React.FC<AiInsightsCardProps> = ({
  analysis,
  onScheduleFollowup,
  onOpenKbModal,
  analysisError,
}) => {
  const [copied, setCopied] = useState(false);

  if (analysisError) {
    return (
      <div className="p-[1px] bg-gradient-to-r from-red-600/40 via-amber-600/40 to-red-600/40 rounded-2xl h-full shadow-2xl">
        <div className="bg-[#0d182a]/95 backdrop-blur-md rounded-2xl border border-red-800/80 p-8 text-center text-slate-300 flex flex-col items-center justify-center h-full min-h-[380px] relative overflow-hidden">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-14 h-14 rounded-2xl bg-red-950/90 border border-red-500/50 text-red-400 flex items-center justify-center mb-3.5 shadow-lg shadow-red-500/20"
          >
            <ShieldAlert className="w-7 h-7 text-red-400" />
          </motion.div>
          <h3 className="text-base font-bold text-white mb-1.5">Analysis Failed</h3>
          <div className="text-xs text-red-200 max-w-md leading-relaxed mb-4 bg-red-950/80 p-3.5 rounded-xl border border-red-800/80 font-mono text-left w-full shadow-inner">
            <span className="font-bold block text-red-400 mb-1">Error Details:</span>
            {analysisError}
          </div>
          <p className="text-xs text-slate-400">
            Please check your input or connection and click <span className="text-blue-400 font-bold">"Analyze Conversation"</span> to retry.
          </p>
        </div>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="p-[1px] bg-gradient-to-r from-blue-600/30 via-purple-600/30 to-blue-600/30 rounded-2xl h-full shadow-xl">
        <div className="bg-[#0d182a]/90 backdrop-blur-md rounded-2xl border border-slate-800/80 p-8 text-center text-slate-400 flex flex-col items-center justify-center h-full min-h-[380px] relative overflow-hidden">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-blue-500/30 text-blue-400 flex items-center justify-center mb-3.5 shadow-lg shadow-blue-500/10"
          >
            <Bot className="w-7 h-7 text-blue-400" />
          </motion.div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.8)] animate-pulse" />
            <h3 className="text-base font-bold text-white">AI Sales Assistant Ready</h3>
          </div>
          <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
            Enter customer dialogue on the left and click <span className="text-blue-400 font-bold">"Analyze Conversation"</span> to generate AI sales pitches, intent detection, and Next Best Actions.
          </p>
        </div>
      </div>
    );
  }

  const handleCopy = () => {
    if (analysis.recommendation) {
      navigator.clipboard.writeText(analysis.recommendation);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const getIntentBadge = (intent: CustomerIntent) => {
    switch (intent) {
      case 'INTERESTED':
        return 'bg-emerald-950/80 text-emerald-300 border-emerald-800/60';
      case 'PRICE_CONCERN':
      case 'TRUST_CONCERN':
        return 'bg-amber-950/80 text-amber-300 border-amber-800/60';
      case 'KYC_ISSUE':
      case 'ONBOARDING_ISSUE':
        return 'bg-blue-950/80 text-blue-300 border-blue-800/60';
      case 'NOT_INTERESTED':
        return 'bg-red-950/80 text-red-300 border-red-800/60';
      default:
        return 'bg-slate-800/80 text-slate-300 border-slate-700/60';
    }
  };

  const getSentimentBadge = (sentiment: CustomerSentiment) => {
    switch (sentiment) {
      case 'POSITIVE':
        return 'bg-emerald-950/80 text-emerald-300 border-emerald-800/60';
      case 'FRUSTRATED':
      case 'NEGATIVE':
        return 'bg-red-950/80 text-red-300 border-red-800/60';
      case 'CONFUSED':
        return 'bg-amber-950/80 text-amber-300 border-amber-800/60';
      default:
        return 'bg-slate-800/80 text-slate-300 border-slate-700/60';
    }
  };

  const getNextActionBadge = (action: NextBestAction) => {
    switch (action) {
      case 'CLARIFY_PRICING':
        return { label: 'Clarify Pricing & Zero Fees', color: 'bg-amber-950/90 text-amber-300 border border-amber-800/60 font-bold' };
      case 'EXPLAIN_KYC':
        return { label: 'Guide Digital 60s KYC', color: 'bg-blue-950/90 text-blue-300 border border-blue-800/60 font-bold' };
      case 'SEND_ONBOARDING':
        return { label: 'Send Auto-Debit Link', color: 'bg-emerald-950/90 text-emerald-300 border border-emerald-800/60 font-bold' };
      case 'SCHEDULE_FOLLOWUP':
        return { label: 'Schedule CRM Follow-Up', color: 'bg-purple-950/90 text-purple-300 border border-purple-800/60 font-bold' };
      case 'ESCALATE_HUMAN':
        return { label: 'Escalate to Manager Review', color: 'bg-red-950/90 text-red-300 border border-red-800/60 font-bold' };
      case 'STOP_SELLING':
        return { label: 'Stop Selling & Mark DNC', color: 'bg-slate-800/90 text-slate-300 border border-slate-700/60 font-bold' };
      default:
        return { label: 'Explain Pay-in-3 Value Prop', color: 'bg-blue-950/90 text-blue-300 border border-blue-800/60 font-bold' };
    }
  };

  const actionInfo = getNextActionBadge(analysis.next_best_action);
  const confidencePercent = Math.round(analysis.confidence * 100);

  return (
    <div className="p-[1px] bg-gradient-to-r from-blue-600/40 via-purple-600/40 to-blue-600/40 rounded-2xl shadow-2xl h-full">
      <div className="bg-[#0d182a]/95 backdrop-blur-md rounded-2xl border border-slate-800/80 p-5 text-slate-100 flex flex-col justify-between gap-4 h-full relative overflow-hidden">
        {/* Top Header */}
        <div>
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 mb-3.5">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-gradient-to-br from-blue-600/30 to-purple-600/30 border border-blue-500/40 rounded-xl text-blue-400">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-white">AI Sales Assistant</h3>
                  <span className="w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(59,130,246,0.8)] animate-pulse" />
                </div>
                <p className="text-[11px] text-slate-400">Real-time co-pilot guidance</p>
              </div>
            </div>

            {/* Confidence Progress Bar */}
            <div className="flex items-center gap-2 text-xs bg-[#070f1e] px-3 py-1.5 rounded-xl border border-slate-800">
              <span className="text-slate-400 font-medium">Confidence:</span>
              <div className="flex items-center gap-2">
                <div className="w-16 bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-emerald-400 h-full rounded-full transition-all"
                    style={{ width: `${confidencePercent}%` }}
                  />
                </div>
                <span className="font-mono font-bold text-emerald-400">
                  {confidencePercent}%
                </span>
              </div>
            </div>
          </div>

          {/* Human Manager Review Warning Alert */}
          {analysis.human_review_required && (
            <div className="mb-3.5 bg-red-950/60 border border-red-800/80 rounded-xl p-3 text-xs text-red-200 flex items-start gap-2.5 shadow-md">
              <ShieldAlert className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-bold block text-white">Human Manager Review Required</span>
                <p className="text-[11px] text-red-300 mt-0.5 leading-snug">
                  Financial threshold trigger detected. AI guardrails enforced compliance mode.
                </p>
              </div>
            </div>
          )}

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs mb-3.5">
            {/* Detected Intent */}
            <div className="bg-[#070f1e]/80 border border-slate-800/80 rounded-xl p-2.5">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">
                Detected Intent
              </span>
              <span className={`inline-block font-bold text-[11px] px-2 py-0.5 rounded-lg border ${getIntentBadge(analysis.intent)}`}>
                {analysis.intent.replace('_', ' ')}
              </span>
            </div>

            {/* Sentiment */}
            <div className="bg-[#070f1e]/80 border border-slate-800/80 rounded-xl p-2.5">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">
                Sentiment
              </span>
              <span className={`inline-block font-bold text-[11px] px-2 py-0.5 rounded-lg border ${getSentimentBadge(analysis.sentiment)}`}>
                {analysis.sentiment}
              </span>
            </div>

            {/* Core Objection */}
            <div className="bg-[#070f1e]/80 border border-slate-800/80 rounded-xl p-2.5">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">
                Core Objection
              </span>
              <span className="font-bold text-white text-[11px] truncate block">
                {analysis.objection.replace('_', ' ')}
              </span>
            </div>

            {/* Dropoff Risk */}
            <div className="bg-[#070f1e]/80 border border-slate-800/80 rounded-xl p-2.5">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">
                Dropoff Risk
              </span>
              <span
                className={`font-bold text-[11px] ${
                  analysis.dropoff_risk === 'HIGH'
                    ? 'text-red-400'
                    : analysis.dropoff_risk === 'MEDIUM'
                    ? 'text-amber-400'
                    : 'text-emerald-400'
                }`}
              >
                {analysis.dropoff_risk || 'LOW'} RISK
              </span>
            </div>
          </div>

          {/* AI Voice Output Player Embedded */}
          <div className="mb-3.5">
            <VoiceOutputPlayer
              textToSpeak={analysis.recommendation}
              title="AI Voice Co-Pilot Pitch"
              subtitle="Spoken response generator for sales representative"
              autoPlayDefault={true}
            />
          </div>

          {/* Suggested Agent Response Box */}
          <div className="bg-[#070f1e] border border-blue-900/40 rounded-2xl p-4 mb-3.5 relative shadow-inner">
            <div className="flex items-center justify-between mb-2 border-b border-slate-800/80 pb-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-400" />
                <span className="text-xs font-bold text-blue-300 uppercase tracking-wider">
                  Suggested Agent Response
                </span>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCopy}
                className="px-2.5 py-1 bg-[#0d182a] hover:bg-[#13233a] border border-slate-800 rounded-xl text-xs text-slate-300 transition-all flex items-center gap-1 cursor-pointer"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                )}
                <span className="text-[10px] font-bold">{copied ? 'Copied!' : 'Copy'}</span>
              </motion.button>
            </div>

            <p className="text-xs leading-relaxed text-slate-100 font-medium italic">
              "{analysis.recommendation}"
            </p>

            {analysis.reasoning && (
              <p className="mt-2.5 text-[11px] text-slate-400 border-t border-slate-800/80 pt-2 font-mono">
                💡 AI RAG Reasoning: {analysis.reasoning}
              </p>
            )}
          </div>

          {/* Highlighted Next Best Action Card & Source Reference */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {/* Highlighted Next Best Action Card */}
            <div className="bg-gradient-to-br from-purple-950/60 to-blue-950/60 border border-purple-800/60 rounded-2xl p-3.5 flex flex-col justify-between shadow-md">
              <div className="flex items-center justify-between text-[10px] text-purple-300 font-bold uppercase tracking-wider mb-1.5">
                <span>NEXT BEST ACTION</span>
                <ArrowRight className="w-3.5 h-3.5 text-purple-400" />
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className={`px-2.5 py-1 rounded-xl text-xs ${actionInfo.color}`}>
                  {actionInfo.label}
                </span>
                {analysis.next_best_action === 'SCHEDULE_FOLLOWUP' && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onScheduleFollowup}
                    className="text-xs text-purple-300 hover:text-white font-bold underline cursor-pointer"
                  >
                    Schedule
                  </motion.button>
                )}
              </div>
            </div>

            {/* Source Reference Card */}
            <motion.div
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={onOpenKbModal}
              className="bg-[#070f1e]/90 hover:bg-[#112038] border border-slate-800/80 hover:border-blue-500/50 rounded-2xl p-3.5 flex flex-col justify-between cursor-pointer transition-all shadow-md"
            >
              <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">
                <span>Grounding RAG Source</span>
                <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <p className="text-xs font-bold text-emerald-400 truncate">
                {analysis.source || 'Local Rule Engine'}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
