import React from 'react';
import { motion } from 'motion/react';
import { History, Calendar, Clock, MessageSquare, Plus, RefreshCw, CheckCircle2 } from 'lucide-react';
import { Customer, Followup, Interaction } from '../types';

interface CrmActivityFeedProps {
  customer: Customer | null;
  interactions: Interaction[];
  followups: Followup[];
  onOpenFollowupModal: () => void;
}

export const CrmActivityFeed: React.FC<CrmActivityFeedProps> = ({
  customer,
  interactions,
  followups,
  onOpenFollowupModal,
}) => {
  if (!customer) return null;

  return (
    <div className="bg-[#0d182a]/90 backdrop-blur-md rounded-2xl border border-slate-800/80 shadow-xl p-5 text-slate-100 relative overflow-hidden">
      {/* Top accent line */}
      <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-blue-600 via-purple-500 to-blue-600" />

      {/* Header Bar */}
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-3.5 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-blue-950/80 border border-blue-800/60 text-blue-400 rounded-xl shadow-md shadow-blue-500/10">
            <History className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Customer CRM</h3>
            <p className="text-xs text-slate-400">
              Interaction history, AI recommendations & follow-up schedule
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpenFollowupModal}
            className="px-3.5 py-1.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white text-xs font-bold rounded-xl shadow-md shadow-blue-500/20 transition-all flex items-center gap-1.5 cursor-pointer border border-blue-400/20"
          >
            <Plus className="w-3.5 h-3.5 text-blue-200" />
            <span>Update CRM / Schedule</span>
          </motion.button>
        </div>
      </div>

      {/* CRM Quick Status Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4 text-xs">
        <div className="bg-[#070f1e] border border-slate-800 rounded-xl p-2.5">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Interest Status</span>
          <span className="font-bold text-emerald-400 text-xs mt-0.5 block">{customer.interest_status.replace('_', ' ')}</span>
        </div>
        <div className="bg-[#070f1e] border border-slate-800 rounded-xl p-2.5">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">KYC Verification</span>
          <span className="font-bold text-amber-400 text-xs mt-0.5 block">{customer.kyc_status}</span>
        </div>
        <div className="bg-[#070f1e] border border-slate-800 rounded-xl p-2.5">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Onboarding Progress</span>
          <span className="font-bold text-blue-400 text-xs mt-0.5 block">{customer.onboarding_status.replace('_', ' ')}</span>
        </div>
        <div className="bg-[#070f1e] border border-slate-800 rounded-xl p-2.5">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Follow-up Status</span>
          <span className="font-bold text-purple-400 text-xs mt-0.5 block">{customer.followup_status}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Recent Analyzed Interactions Column */}
        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2.5 flex items-center gap-2">
            <MessageSquare className="w-3.5 h-3.5 text-blue-400" />
            <span>Call Interactions ({interactions.length})</span>
          </h4>

          {interactions.length === 0 ? (
            <div className="bg-[#070f1e] border border-slate-800 rounded-xl p-4 text-center text-xs text-slate-500">
              No call interactions logged yet. Run AI analysis to persist records.
            </div>
          ) : (
            <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
              {interactions.map((i) => (
                <div
                  key={i.id}
                  className="p-3 bg-[#070f1e]/80 hover:bg-[#112038] border border-slate-800 rounded-xl text-xs space-y-1.5 transition-all shadow-inner"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">
                      Intent: {i.intent.replace('_', ' ')}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {new Date(i.created_at).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>

                  <p className="text-slate-300 text-[11px] italic line-clamp-2">
                    "{i.transcript}"
                  </p>

                  <div className="flex items-center justify-between text-[10px] pt-1.5 border-t border-slate-800/80 text-slate-400">
                    <span>
                      Objection: <strong className="text-slate-200">{i.objection}</strong>
                    </span>
                    <span className="text-blue-300 font-bold bg-blue-950/80 border border-blue-800/60 px-1.5 py-0.5 rounded">
                      {i.next_best_action.replace('_', ' ')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Scheduled Follow-ups Column */}
        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2.5 flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-purple-400" />
            <span>Scheduled Follow-Ups ({followups.length})</span>
          </h4>

          {followups.length === 0 ? (
            <div className="bg-[#070f1e] border border-slate-800 rounded-xl p-4 text-center text-xs text-slate-500">
              No scheduled follow-ups. Click "Update CRM / Schedule" to create one.
            </div>
          ) : (
            <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
              {followups.map((f) => (
                <div
                  key={f.id}
                  className="p-3 bg-[#070f1e] border border-slate-800 rounded-xl text-xs space-y-1.5 shadow-inner"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">{f.reason}</span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-lg border ${
                        f.status === 'SCHEDULED'
                          ? 'bg-purple-950/80 text-purple-300 border-purple-800/60'
                          : 'bg-emerald-950/80 text-emerald-300 border-emerald-800/60'
                      }`}
                    >
                      {f.status}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-400 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-purple-400" />
                    <span>
                      {new Date(f.scheduled_time).toLocaleString([], {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </p>

                  {f.notes && (
                    <p className="text-[11px] text-slate-300 bg-[#0d182a] p-2 rounded-lg border border-slate-800">
                      Note: {f.notes}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
