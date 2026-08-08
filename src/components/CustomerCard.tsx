import React from 'react';
import { motion } from 'motion/react';
import {
  Phone,
  Mail,
  CreditCard,
  CheckCircle2,
  Clock,
  AlertTriangle,
  TrendingUp,
  User,
  ShieldCheck,
  Calendar,
  Sparkles,
} from 'lucide-react';
import { Customer, KycStatus, OnboardingStatus, InterestStatus } from '../types';

interface CustomerCardProps {
  customer: Customer | null;
}

export const CustomerCard: React.FC<CustomerCardProps> = ({ customer }) => {
  if (!customer) {
    return (
      <div className="bg-[#0d182a]/90 backdrop-blur-md border border-slate-800/80 rounded-2xl p-6 text-center text-slate-400 shadow-xl">
        Select a customer prospect from above to view profile and start AI Co-Pilot session.
      </div>
    );
  }

  // PII Phone and Email Masking
  const maskPhone = (phone: string) => {
    if (!phone) return '***-***-****';
    const parts = phone.split(' ');
    if (parts.length > 1) {
      return `${parts[0]} (555) ***-${phone.slice(-4)}`;
    }
    return phone.slice(0, 4) + '***' + phone.slice(-4);
  };

  const maskEmail = (email: string) => {
    if (!email) return '***@example.com';
    const [name, domain] = email.split('@');
    return `${name.slice(0, 2)}***@${domain}`;
  };

  const getInterestBadge = (status: InterestStatus) => {
    switch (status) {
      case 'HIGH_INTENT':
      case 'INTERESTED':
        return (
          <span className="inline-flex items-center gap-1.5 bg-emerald-950/80 text-emerald-300 border border-emerald-800/60 px-2.5 py-1 rounded-lg text-xs font-bold">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Interested</span>
          </span>
        );
      case 'PRICE_CONCERN':
      case 'TRUST_CONCERN':
      case 'KYC_PENDING':
      case 'ONBOARDING_PENDING':
        return (
          <span className="inline-flex items-center gap-1.5 bg-amber-950/80 text-amber-300 border border-amber-800/60 px-2.5 py-1 rounded-lg text-xs font-bold">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>{status.replace('_', ' ')}</span>
          </span>
        );
      case 'NOT_INTERESTED':
        return (
          <span className="inline-flex items-center gap-1.5 bg-slate-800/80 text-slate-400 border border-slate-700/60 px-2.5 py-1 rounded-lg text-xs font-bold">
            <AlertTriangle className="w-3.5 h-3.5 text-slate-400" />
            <span>Inactive</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 bg-slate-800/80 text-slate-400 border border-slate-700/60 px-2.5 py-1 rounded-lg text-xs font-medium">
            <span>{status.replace('_', ' ')}</span>
          </span>
        );
    }
  };

  const getKycBadge = (status: KycStatus) => {
    switch (status) {
      case 'VERIFIED':
        return (
          <span className="inline-flex items-center gap-1.5 bg-emerald-950/80 text-emerald-300 border border-emerald-800/60 px-2.5 py-1 rounded-lg text-xs font-bold">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Verified</span>
          </span>
        );
      case 'PENDING':
        return (
          <span className="inline-flex items-center gap-1.5 bg-amber-950/80 text-amber-300 border border-amber-800/60 px-2.5 py-1 rounded-lg text-xs font-bold">
            <Clock className="w-3.5 h-3.5 text-amber-400 animate-spin" />
            <span>Pending</span>
          </span>
        );
      case 'FAILED':
        return (
          <span className="inline-flex items-center gap-1.5 bg-red-950/80 text-red-300 border border-red-800/60 px-2.5 py-1 rounded-lg text-xs font-bold">
            <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
            <span>Failed</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 bg-slate-800/80 text-slate-400 border border-slate-700/60 px-2.5 py-1 rounded-lg text-xs font-medium">
            <span>Not Started</span>
          </span>
        );
    }
  };

  const getOnboardingBadge = (status: OnboardingStatus) => {
    switch (status) {
      case 'COMPLETED':
        return (
          <span className="inline-flex items-center gap-1.5 bg-emerald-950/80 text-emerald-300 border border-emerald-800/60 px-2.5 py-1 rounded-lg text-xs font-bold">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Completed</span>
          </span>
        );
      case 'IN_PROGRESS':
        return (
          <span className="inline-flex items-center gap-1.5 bg-blue-950/80 text-blue-300 border border-blue-800/60 px-2.5 py-1 rounded-lg text-xs font-bold">
            <TrendingUp className="w-3.5 h-3.5 text-blue-400" />
            <span>In Progress</span>
          </span>
        );
      case 'DROPPED_OFF':
        return (
          <span className="inline-flex items-center gap-1.5 bg-red-950/80 text-red-300 border border-red-800/60 px-2.5 py-1 rounded-lg text-xs font-bold">
            <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
            <span>Dropped Off</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 bg-slate-800/80 text-slate-400 border border-slate-700/60 px-2.5 py-1 rounded-lg text-xs font-medium">
            <span>Not Started</span>
          </span>
        );
    }
  };

  const getFollowupBadge = (status: string) => {
    if (status === 'SCHEDULED' || status === 'NEEDS_FOLLOWUP') {
      return (
        <span className="inline-flex items-center gap-1.5 bg-purple-950/80 text-purple-300 border border-purple-800/60 px-2.5 py-1 rounded-lg text-xs font-bold">
          <Calendar className="w-3.5 h-3.5 text-purple-400" />
          <span>Needs Follow-up</span>
        </span>
      );
    } else if (status === 'COMPLETED') {
      return (
        <span className="inline-flex items-center gap-1.5 bg-emerald-950/80 text-emerald-300 border border-emerald-800/60 px-2.5 py-1 rounded-lg text-xs font-bold">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span>Completed</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 bg-slate-800/80 text-slate-400 border border-slate-700/60 px-2.5 py-1 rounded-lg text-xs font-medium">
        <span>No Action</span>
      </span>
    );
  };

  return (
    <div className="bg-[#0d182a]/90 backdrop-blur-md rounded-2xl border border-slate-800/80 shadow-xl p-4 text-slate-100 relative overflow-hidden">
      {/* Decorative top accent line */}
      <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-blue-600 via-purple-500 to-blue-600" />

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800/80 pb-3.5 mb-3.5">
        {/* Customer Profile Info */}
        <div className="flex items-center gap-3.5">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white flex items-center justify-center font-bold text-base shadow-lg shadow-blue-500/20 border border-blue-400/30"
          >
            {customer.name
              .split(' ')
              .map((n) => n[0])
              .join('')}
          </motion.div>

          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white flex items-center gap-1.5">
                {customer.name}
              </h2>
              <span className="text-xs font-mono bg-[#070f1e] text-blue-300 px-2 py-0.5 rounded-md border border-slate-800 font-semibold">
                {customer.customer_id}
              </span>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-400 mt-1">
              <span className="flex items-center gap-1" title="PII Masked Phone">
                <Phone className="w-3.5 h-3.5 text-blue-400" />
                {maskPhone(customer.phone)}
              </span>
              <span className="flex items-center gap-1" title="PII Masked Email">
                <Mail className="w-3.5 h-3.5 text-purple-400" />
                {maskEmail(customer.email)}
              </span>
            </div>
          </div>
        </div>

        {/* Product Interest Box */}
        <div className="bg-[#070f1e] border border-slate-800 rounded-xl px-4 py-2 text-xs flex items-center gap-3 shadow-inner">
          <div className="p-1.5 bg-blue-950/80 border border-blue-800/60 rounded-lg text-blue-400">
            <CreditCard className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">
              Cart Target Product
            </span>
            <span className="font-bold text-white">{customer.product_interest}</span>
          </div>
        </div>
      </div>

      {/* Status Indicators Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div className="bg-[#070f1e]/80 border border-slate-800/80 rounded-xl p-3">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1.5">
            Interest Status
          </span>
          <div>{getInterestBadge(customer.interest_status)}</div>
        </div>

        <div className="bg-[#070f1e]/80 border border-slate-800/80 rounded-xl p-3">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1.5">
            KYC Status
          </span>
          <div>{getKycBadge(customer.kyc_status)}</div>
        </div>

        <div className="bg-[#070f1e]/80 border border-slate-800/80 rounded-xl p-3">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1.5">
            Onboarding Status
          </span>
          <div>{getOnboardingBadge(customer.onboarding_status)}</div>
        </div>

        <div className="bg-[#070f1e]/80 border border-slate-800/80 rounded-xl p-3">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1.5">
            Follow-up Status
          </span>
          <div>{getFollowupBadge(customer.followup_status)}</div>
        </div>
      </div>
    </div>
  );
};
