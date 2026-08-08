import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, UserCheck, ChevronDown, Sparkles } from 'lucide-react';
import { Customer, InterestStatus } from '../types';

interface CustomerSelectorProps {
  customers: Customer[];
  selectedCustomer: Customer | null;
  onSelectCustomer: (customer: Customer) => void;
}

export const CustomerSelector: React.FC<CustomerSelectorProps> = ({
  customers,
  selectedCustomer,
  onSelectCustomer,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const filteredCustomers = customers.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.customer_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = statusFilter === 'ALL' || c.interest_status === statusFilter;
    return matchesSearch && matchesFilter;
  });

  const getStatusBadgeClass = (status: InterestStatus) => {
    switch (status) {
      case 'HIGH_INTENT':
      case 'INTERESTED':
        return 'bg-emerald-950/80 text-emerald-300 border-emerald-800/60';
      case 'PRICE_CONCERN':
      case 'TRUST_CONCERN':
        return 'bg-amber-950/80 text-amber-300 border-amber-800/60';
      case 'KYC_PENDING':
      case 'ONBOARDING_PENDING':
        return 'bg-blue-950/80 text-blue-300 border-blue-800/60';
      case 'NOT_INTERESTED':
        return 'bg-red-950/80 text-red-300 border-red-800/60';
      default:
        return 'bg-slate-800/80 text-slate-300 border-slate-700/60';
    }
  };

  return (
    <div className="bg-[#0d182a]/90 backdrop-blur-md rounded-2xl border border-slate-800/80 shadow-xl p-4 text-slate-100 relative overflow-hidden">
      {/* Top ambient glow line */}
      <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-blue-600 via-purple-500 to-blue-600" />

      <div className="flex items-center justify-between gap-3 mb-3">
        <label className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <div className="p-1.5 bg-blue-950/80 border border-blue-800/60 rounded-lg text-blue-400">
            <UserCheck className="w-4 h-4" />
          </div>
          <span>Active Sales Prospect Directory</span>
        </label>
        <span className="text-xs text-slate-400 font-medium flex items-center gap-1.5 bg-[#070f1e] px-2.5 py-1 rounded-lg border border-slate-800">
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span className="text-slate-200 font-bold">{filteredCustomers.length}</span> of {customers.length} Prospects
        </span>
      </div>

      <div className="flex flex-col sm:flex-row gap-2.5 mb-3">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search name, ID (e.g. CUST-1001), or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-[#070f1e] border border-slate-800 focus:border-blue-500/80 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all font-medium"
          />
        </div>

        {/* Status Filter */}
        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full sm:w-48 px-3 py-2 bg-[#070f1e] border border-slate-800 focus:border-blue-500/80 rounded-xl text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 appearance-none font-medium cursor-pointer"
          >
            <option value="ALL">All Statuses</option>
            <option value="INTERESTED">Interested</option>
            <option value="HIGH_INTENT">High Intent</option>
            <option value="PRICE_CONCERN">Price Concern</option>
            <option value="TRUST_CONCERN">Trust Concern</option>
            <option value="KYC_PENDING">KYC Pending</option>
            <option value="ONBOARDING_PENDING">Onboarding Pending</option>
            <option value="NOT_INTERESTED">Not Interested</option>
          </select>
          <ChevronDown className="w-3.5 h-3.5 absolute right-3 top-2.5 text-slate-400 pointer-events-none" />
        </div>
      </div>

      {/* Dropdown Customer Selector List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-48 overflow-y-auto pr-1">
        {filteredCustomers.map((customer) => {
          const isSelected = selectedCustomer?.id === customer.id;
          return (
            <motion.button
              key={customer.id}
              whileHover={{ scale: 1.01, y: -1 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectCustomer(customer)}
              className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-1.5 ${
                isSelected
                  ? 'bg-gradient-to-r from-blue-950/90 to-purple-950/70 border-blue-500 ring-1 ring-blue-500/50 shadow-lg shadow-blue-500/10'
                  : 'bg-[#070f1e]/80 hover:bg-[#111e33] border-slate-800/80'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span className={`font-bold text-xs truncate ${isSelected ? 'text-white' : 'text-slate-200'}`}>
                  {customer.name}
                </span>
                <span className="text-[10px] font-mono text-blue-300 bg-[#0d1b2e] px-1.5 py-0.5 rounded border border-slate-800">
                  {customer.customer_id}
                </span>
              </div>

              <div className="flex items-center justify-between w-full gap-1">
                <span className="text-[11px] text-slate-400 truncate max-w-[140px]">
                  {customer.product_interest.split('(')[0]}
                </span>
                <span
                  className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md border ${getStatusBadgeClass(
                    customer.interest_status
                  )}`}
                >
                  {customer.interest_status.replace('_', ' ')}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
