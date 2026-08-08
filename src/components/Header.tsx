import React from 'react';
import { motion } from 'motion/react';
import {
  Bot,
  FileText,
  ShieldCheck,
  ShieldAlert,
  Sparkles,
  User,
  Database,
  History,
  Phone,
  PhoneOff,
  Crown,
  Activity,
} from 'lucide-react';
import { SalesAgent } from '../types';

interface HeaderProps {
  currentAgent: SalesAgent;
  consentGiven: boolean;
  onToggleConsent: (val: boolean) => void;
  geminiConfigured: boolean;
  isCallActive: boolean;
  callId: string | null;
  onStartCall: () => void;
  onEndCall: () => void;
  onOpenKb: () => void;
  onOpenAudit: () => void;
  onOpenDocs: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentAgent,
  consentGiven,
  onToggleConsent,
  geminiConfigured,
  isCallActive,
  callId,
  onStartCall,
  onEndCall,
  onOpenKb,
  onOpenAudit,
  onOpenDocs,
}) => {
  return (
    <header className="bg-[#0b1528]/95 backdrop-blur-md border-b border-slate-800 text-slate-100 sticky top-0 z-40 shadow-2xl relative overflow-hidden">
      {/* Top ambient glow line */}
      <div className="h-0.5 w-full bg-gradient-to-r from-blue-600 via-purple-500 to-blue-600" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
        {/* Logo & Branding */}
        <div className="flex items-center gap-3">
          <div className="p-0.5 bg-gradient-to-br from-blue-500 via-purple-500 to-blue-600 rounded-2xl shadow-lg shadow-blue-500/20">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#0a1220] p-2.5 rounded-[14px] text-blue-400 cursor-pointer flex items-center justify-center"
            >
              <Bot className="w-6 h-6 text-blue-400" />
            </motion.div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-1.5">
                AI Voice Co-Pilot
                <Crown className="w-4 h-4 text-purple-400 inline" />
              </h1>
              <span className="bg-blue-950/80 text-blue-300 border border-blue-800/60 text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full font-bold shadow-xs">
                Pay-in-3 Sales Assistant
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
              <span>Inside Sales Co-Pilot & Real-Time Affordability Engine</span>
            </div>
          </div>
        </div>

        {/* Center: AI Online Status & Call Control Status */}
        <div className="flex items-center gap-3">
          {/* AI Status Indicator */}
          <div className="bg-[#0d1b2e] border border-slate-800 rounded-xl px-3 py-1.5 flex items-center gap-2 text-slate-300 text-xs shadow-inner">
            <div className="relative flex items-center justify-center">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.8)] animate-pulse" />
            </div>
            <span className="text-slate-400 font-medium">AI Status:</span>
            <span className="font-bold text-emerald-400 flex items-center gap-1">
              AI Assistant Online
            </span>
          </div>

          {/* Call Status Badge & Quick Toggle */}
          <div className="bg-[#0d1b2e] border border-slate-800 rounded-xl px-3 py-1.5 flex items-center gap-2 text-xs">
            <div className="flex items-center gap-1.5">
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  isCallActive
                    ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.9)] animate-pulse'
                    : 'bg-slate-500'
                }`}
              />
              <span className="text-slate-400 font-medium">Call Status:</span>
              <span
                className={`font-bold ${
                  isCallActive ? 'text-emerald-400 font-mono' : 'text-slate-400'
                }`}
              >
                {isCallActive ? `Call Active — ${callId || 'CALL001'}` : 'Call Inactive'}
              </span>
            </div>

            {/* Start / End Call quick button in Header */}
            {isCallActive ? (
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onEndCall}
                className="ml-2 px-2.5 py-1 bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-500/40 rounded-lg text-[11px] font-bold flex items-center gap-1 transition-all cursor-pointer"
              >
                <PhoneOff className="w-3 h-3 text-red-400" />
                <span>End Call</span>
              </motion.button>
            ) : (
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onStartCall}
                className="ml-2 px-2.5 py-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white rounded-lg text-[11px] font-bold flex items-center gap-1 shadow-md shadow-blue-500/20 transition-all cursor-pointer"
              >
                <Phone className="w-3 h-3 text-white" />
                <span>Start Call</span>
              </motion.button>
            )}
          </div>
        </div>

        {/* Right Side: Tools & Consent Badges */}
        <div className="flex items-center flex-wrap gap-2 text-xs">
          {/* AI Engine Model */}
          <div className="bg-[#0d1b2e] border border-slate-800 rounded-xl px-2.5 py-1.5 flex items-center gap-1.5 text-slate-300">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span className="text-slate-400 font-medium">Engine:</span>
            <span className="font-semibold text-blue-400 text-[11px]">
              {geminiConfigured ? 'Gemini 3.6 Flash' : 'Hybrid Rule-Engine'}
            </span>
          </div>

          {/* RAG Knowledge Base */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onOpenKb}
            className="bg-[#0d1b2e] hover:bg-[#13233a] border border-slate-800 hover:border-blue-500/50 rounded-xl px-2.5 py-1.5 flex items-center gap-1.5 text-slate-300 transition-all cursor-pointer"
          >
            <Database className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-slate-400 font-medium">KB:</span>
            <span className="text-emerald-400 font-bold text-[11px]">RAG Active</span>
          </motion.button>

          {/* Consent Status Toggle */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onToggleConsent(!consentGiven)}
            className={`border rounded-xl px-2.5 py-1.5 flex items-center gap-1.5 cursor-pointer transition-all select-none ${
              consentGiven
                ? 'bg-emerald-950/40 border-emerald-800/60 text-emerald-300 hover:bg-emerald-900/40'
                : 'bg-amber-950/40 border-amber-800/60 text-amber-300 hover:bg-amber-900/40'
            }`}
          >
            {consentGiven ? (
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
            )}
            <span className="text-slate-400 font-medium">Consent:</span>
            <span className="font-bold text-[11px]">{consentGiven ? 'Granted' : 'Required'}</span>
          </motion.button>

          {/* Agent Badge */}
          <div className="bg-[#0d1b2e] border border-slate-800 rounded-xl px-2.5 py-1.5 flex items-center gap-1.5 text-slate-300">
            <User className="w-3.5 h-3.5 text-blue-400" />
            <span className="font-bold text-slate-200 text-[11px]">{currentAgent.name}</span>
          </div>

          {/* Navigation Action Buttons */}
          <div className="flex items-center gap-1.5 border-l border-slate-800 pl-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onOpenAudit}
              title="View Security & Compliance Audit Logs"
              className="p-2 bg-[#0d1b2e] hover:bg-[#13233a] text-slate-300 hover:text-white rounded-xl border border-slate-800 transition-all cursor-pointer"
            >
              <History className="w-4 h-4 text-purple-400" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onOpenDocs}
              className="px-3 py-1.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white rounded-xl font-bold transition-all cursor-pointer shadow-md shadow-blue-500/20 flex items-center gap-1.5 text-xs"
            >
              <FileText className="w-3.5 h-3.5 text-blue-100" />
              <span>Pitch & Docs</span>
            </motion.button>
          </div>
        </div>
      </div>
    </header>
  );
};
