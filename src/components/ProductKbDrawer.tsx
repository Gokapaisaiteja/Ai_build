import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Search, BookOpen } from 'lucide-react';
import { ProductKnowledge } from '../types';

interface ProductKbDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  knowledgeList: ProductKnowledge[];
}

export const ProductKbDrawer: React.FC<ProductKbDrawerProps> = ({
  isOpen,
  onClose,
  knowledgeList,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  if (!isOpen) return null;

  const categories = ['ALL', 'OVERVIEW', 'ELIGIBILITY', 'FEES', 'KYC', 'ONBOARDING', 'OBJECTIONS', 'COMPLIANCE'];

  const filteredKb = knowledgeList.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.source_section.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'ALL' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="fixed inset-0 bg-stone-900/40 backdrop-blur-xs z-50 flex justify-end">
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="bg-[#fdfbf7] max-w-xl w-full h-full shadow-2xl flex flex-col border-l border-[#e8e2d8] text-stone-800"
      >
        {/* Top Header */}
        <div className="bg-[#f5f0e6] text-stone-900 p-4 flex items-center justify-between border-b border-[#e2dcd0]">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-[#ede7da] border border-[#d8d0c2] rounded-xl text-amber-900">
              <BookOpen className="w-5 h-5 text-amber-800" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-900">Approved Pay-in-3 Knowledge Base</h3>
              <p className="text-xs text-stone-500">RAG Grounding Truth Source (v2.4)</p>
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

        {/* Search & Categories */}
        <div className="p-4 border-b border-[#e2dcd0] bg-[#f5f0e6]/50 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-3 text-stone-400" />
            <input
              type="text"
              placeholder="Search approved product terms, fees, KYC, or objections..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-[#fdfbf7] border border-[#e2dcd0] rounded-xl text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:border-amber-600"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-xl text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap border ${
                  selectedCategory === cat
                    ? 'bg-amber-800 text-white border-amber-900 shadow-2xs'
                    : 'bg-[#fdfbf7] text-stone-700 border-[#e2dcd0] hover:bg-[#ede7da]'
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Knowledge Articles List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {filteredKb.length === 0 ? (
            <div className="text-center py-12 text-xs text-stone-500">
              No product articles found matching query.
            </div>
          ) : (
            filteredKb.map((item) => (
              <motion.div
                key={item.id}
                whileHover={{ scale: 1.01, y: -1 }}
                className="p-4 bg-[#f5f0e6]/80 border border-[#e2dcd0] hover:border-amber-400 rounded-2xl shadow-2xs transition-all space-y-2 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-stone-900 text-xs">{item.title}</span>
                  <span className="bg-[#ede7da] text-amber-950 text-[10px] font-bold px-2 py-0.5 rounded-lg border border-[#d8d0c2]">
                    {item.category}
                  </span>
                </div>

                <p className="text-stone-700 leading-relaxed text-xs">{item.content}</p>

                <div className="flex items-center justify-between text-[10px] text-stone-500 pt-2 border-t border-[#e2dcd0]">
                  <span className="font-mono text-stone-600">{item.source_section}</span>
                  <span className="bg-[#fdfbf7] text-stone-600 px-2 py-0.5 rounded-md font-mono border border-[#e2dcd0]">
                    {item.version}
                  </span>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </motion.div>
    </div>
  );
};
