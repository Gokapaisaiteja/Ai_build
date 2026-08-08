import React from 'react';
import { motion } from 'motion/react';
import { X, Shield } from 'lucide-react';
import { AuditLog } from '../types';

interface AuditLogViewerProps {
  isOpen: boolean;
  onClose: () => void;
  logs: AuditLog[];
}

export const AuditLogViewer: React.FC<AuditLogViewerProps> = ({ isOpen, onClose, logs }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-stone-900/40 backdrop-blur-xs z-50 flex justify-end">
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="bg-[#fdfbf7] max-w-lg w-full h-full shadow-2xl flex flex-col border-l border-[#e8e2d8] text-stone-800"
      >
        <div className="bg-[#f5f0e6] text-stone-900 p-4 flex items-center justify-between border-b border-[#e2dcd0]">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-[#ede7da] border border-[#d8d0c2] rounded-xl text-emerald-800">
              <Shield className="w-5 h-5 text-emerald-700" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-900">Security & Compliance Audit Logs</h3>
              <p className="text-xs text-stone-500">Real-time system event & guardrail log</p>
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

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {logs.length === 0 ? (
            <div className="text-center py-12 text-xs text-stone-500">No audit logs recorded.</div>
          ) : (
            logs.map((log) => (
              <motion.div
                key={log.id}
                whileHover={{ scale: 1.01 }}
                className="p-3 bg-[#f5f0e6]/80 border border-[#e2dcd0] hover:border-[#d8d0c2] rounded-xl text-xs space-y-1.5 shadow-2xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-stone-900">{log.action}</span>
                  <span className="text-[10px] font-mono text-stone-500">
                    {new Date(log.timestamp).toLocaleString()}
                  </span>
                </div>
                <p className="text-stone-700 text-[11px]">{log.details}</p>
                <div className="flex items-center justify-between text-[10px] text-stone-500 pt-1.5 border-t border-[#e2dcd0]">
                  <span>User: <strong className="text-stone-800">{log.user_id}</strong></span>
                  <span>Entity: <strong className="text-stone-800">{log.entity} ({log.entity_id})</strong></span>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </motion.div>
    </div>
  );
};
