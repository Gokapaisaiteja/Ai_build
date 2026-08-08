import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Calendar, CheckCircle2, Plus } from 'lucide-react';
import { Customer } from '../types';

interface FollowupModalProps {
  isOpen: boolean;
  onClose: () => void;
  customer: Customer | null;
  onSubmitFollowup: (reason: string, scheduledTime: string, notes: string) => Promise<void>;
}

export const FollowupModal: React.FC<FollowupModalProps> = ({
  isOpen,
  onClose,
  customer,
  onSubmitFollowup,
}) => {
  const [reason, setReason] = useState('Price & Fee Clarification Call');
  const [date, setDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [time, setTime] = useState('15:00');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState(false);

  if (!isOpen || !customer) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason || !date) return;

    setIsSubmitting(true);
    try {
      const scheduledTimeIso = new Date(`${date}T${time}:00`).toISOString();
      await onSubmitFollowup(reason, scheduledTimeIso, notes);
      setSuccessMsg(true);
      setTimeout(() => {
        setSuccessMsg(false);
        onClose();
      }, 1500);
    } catch (err) {
      console.error('Failed to create followup:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-stone-900/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="bg-[#fdfbf7] rounded-2xl border border-[#e8e2d8] shadow-xl max-w-md w-full overflow-hidden relative text-stone-800"
      >
        <div className="bg-[#f5f0e6] text-stone-900 p-4 flex items-center justify-between border-b border-[#e2dcd0]">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-[#ede7da] border border-[#d8d0c2] rounded-lg text-amber-900">
              <Calendar className="w-5 h-5 text-amber-800" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-900">Schedule CRM Follow-Up Task</h3>
              <p className="text-xs text-stone-500">Prospect: {customer.name} ({customer.customer_id})</p>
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

        {successMsg ? (
          <div className="p-8 text-center flex flex-col items-center justify-center text-emerald-800">
            <CheckCircle2 className="w-12 h-12 mb-2 animate-bounce text-emerald-700" />
            <h4 className="text-base font-bold text-stone-900">Follow-Up Saved!</h4>
            <p className="text-xs text-stone-500 mt-1">
              Task persisted to database & CRM records updated.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs text-stone-700">
            <div>
              <label className="block font-bold text-stone-900 mb-1">
                Follow-Up Reason / Action Item
              </label>
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full p-2.5 bg-[#f5f0e6] border border-[#e2dcd0] rounded-xl focus:outline-none focus:border-amber-600 text-stone-900 font-medium"
              >
                <option value="Price & Fee Clarification Call">Price & Fee Clarification Call</option>
                <option value="Aadhaar OTP Assistance for KYC">Aadhaar OTP Assistance for KYC</option>
                <option value="Auto-Debit Mandate Authorization">Auto-Debit Mandate Authorization</option>
                <option value="Product Comparison & EMI Calculator">Product Comparison & EMI Calculator</option>
                <option value="Security & Compliance Assurance">Security & Compliance Assurance</option>
                <option value="General Sales Callback">General Sales Callback</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-stone-900 mb-1">Scheduled Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full p-2.5 bg-[#f5f0e6] border border-[#e2dcd0] rounded-xl focus:outline-none focus:border-amber-600 text-stone-900 font-medium"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-stone-900 mb-1">Time</label>
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full p-2.5 bg-[#f5f0e6] border border-[#e2dcd0] rounded-xl focus:outline-none focus:border-amber-600 text-stone-900 font-medium"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-stone-900 mb-1">Call Notes / Instructions</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Customer requested 3 PM call after work to review zero-cost fee schedule."
                rows={3}
                className="w-full p-2.5 bg-[#f5f0e6] border border-[#e2dcd0] rounded-xl focus:outline-none focus:border-amber-600 text-stone-900 font-sans resize-none placeholder-stone-400"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#e2dcd0]">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-[#f5f0e6] hover:bg-[#ede7da] font-bold text-stone-700 rounded-xl transition-all cursor-pointer"
              >
                Cancel
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isSubmitting}
                className="px-4 py-2 bg-amber-800 hover:bg-amber-900 font-bold text-white rounded-xl shadow-xs transition-all flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
              >
                <Plus className="w-4 h-4 text-white" />
                <span>{isSubmitting ? 'Saving...' : 'Save Follow-Up'}</span>
              </motion.button>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
};
