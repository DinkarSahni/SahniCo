import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, Calculator, FileText, BookOpen, TrendingUp, ArrowRight } from 'lucide-react';
import { Input } from './ui/input';

interface SearchResult {
  id: string;
  title: string;
  description: string;
  page: string;
  category: string;
  icon: any;
}

interface GlobalSearchProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: string) => void;
}

export default function GlobalSearch({ isOpen, onClose, onNavigate }: GlobalSearchProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);

  // Searchable content database
  const searchableContent: SearchResult[] = [
    // Services
    { id: 's1', title: 'Taxation Services', description: 'Income tax, GST, TDS filing and planning', page: 'services', category: 'Services', icon: FileText },
    { id: 's2', title: 'Audit & Assurance', description: 'Statutory audit, internal audit, tax audit', page: 'services', category: 'Services', icon: FileText },
    { id: 's3', title: 'Financial Advisory', description: 'Investment planning, risk management', page: 'services', category: 'Services', icon: TrendingUp },
    { id: 's4', title: 'ROC Compliance', description: 'Company registrations, annual filings', page: 'services', category: 'Services', icon: FileText },
    
    // Calculators
    { id: 'c1', title: 'Income Tax Calculator', description: 'Calculate tax liability for FY 2024-25', page: 'calculators', category: 'Calculators', icon: Calculator },
    { id: 'c2', title: 'GST Calculator', description: 'Calculate GST including and excluding', page: 'calculators', category: 'Calculators', icon: Calculator },
    { id: 'c3', title: 'EMI Calculator', description: 'Calculate monthly loan installments', page: 'calculators', category: 'Calculators', icon: Calculator },
    { id: 'c4', title: 'SIP Calculator', description: 'Mutual fund SIP returns calculator', page: 'calculators', category: 'Calculators', icon: Calculator },
    { id: 'c5', title: 'HRA Calculator', description: 'House Rent Allowance exemption calculator', page: 'calculators', category: 'Calculators', icon: Calculator },
    { id: 'c6', title: 'ROC Compliance Checker', description: 'Check company filing requirements', page: 'calculators', category: 'Calculators', icon: Calculator },
    { id: 'c7', title: 'GST Rate Finder', description: 'Find applicable GST rates', page: 'calculators', category: 'Calculators', icon: Calculator },
    
    // Knowledge
    { id: 'k1', title: 'Tax Laws & Updates', description: 'Latest income tax and GST updates', page: 'knowledge', category: 'Knowledge', icon: BookOpen },
    { id: 'k2', title: 'Compliance Guides', description: 'Step-by-step compliance guides', page: 'knowledge', category: 'Knowledge', icon: BookOpen },
    { id: 'k3', title: 'Financial Planning', description: 'Investment and retirement planning', page: 'knowledge', category: 'Knowledge', icon: BookOpen },
    { id: 'k4', title: 'Blog & Articles', description: 'Expert insights on taxation and finance', page: 'blog', category: 'Knowledge', icon: BookOpen },
    { id: 'k5', title: 'FAQ', description: 'Frequently asked questions', page: 'faq', category: 'Knowledge', icon: BookOpen },
    { id: 'k6', title: 'Case Studies', description: 'Real success stories', page: 'case-studies', category: 'Knowledge', icon: BookOpen },
    
    // Tools
    { id: 't1', title: 'TaxMate AI', description: 'AI-powered tax assistant chatbot', page: 'taxmate', category: 'AI Tools', icon: TrendingUp },
    { id: 't2', title: 'Client Portal', description: 'Access your documents and reports', page: 'login', category: 'Tools', icon: FileText },
    { id: 't3', title: 'Quick Reference Guide', description: 'Tax deadlines and rates', page: 'quick-reference', category: 'Tools', icon: BookOpen },
    
    // Pages
    { id: 'p1', title: 'About Us', description: 'Learn about our team and values', page: 'about', category: 'Pages', icon: FileText },
    { id: 'p2', title: 'Contact Us', description: 'Get in touch with us', page: 'contact', category: 'Pages', icon: FileText },
    { id: 'p3', title: 'Our Team', description: 'Meet our professional team', page: 'team', category: 'Pages', icon: FileText },
    { id: 'p4', title: 'Career Opportunities', description: 'Join our growing team', page: 'careers', category: 'Pages', icon: FileText },
    { id: 'p5', title: 'Newsletter', description: 'Subscribe to tax updates', page: 'newsletter', category: 'Pages', icon: FileText },
  ];

  useEffect(() => {
    if (query.trim() === '') {
      setResults([]);
      return;
    }

    const searchQuery = query.toLowerCase();
    const filtered = searchableContent.filter(item =>
      item.title.toLowerCase().includes(searchQuery) ||
      item.description.toLowerCase().includes(searchQuery) ||
      item.category.toLowerCase().includes(searchQuery)
    );

    setResults(filtered.slice(0, 8)); // Limit to 8 results
  }, [query]);

  const handleResultClick = (page: string) => {
    onNavigate(page);
    onClose();
    setQuery('');
  };

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/90 backdrop-blur-xl z-50 flex items-start justify-center pt-20 px-8"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -50, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="w-full max-w-3xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Search Input */}
          <div className="bg-white/10 backdrop-blur-xl border border-[#628ca2]/30 rounded-2xl p-6 mb-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-[#628ca2]" />
              <Input
                type="text"
                placeholder="Search services, calculators, articles..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-14 pr-14 py-7 bg-black/50 border-[#628ca2]/20 text-white text-xl placeholder:text-white/40"
                autoFocus
              />
              <button
                onClick={onClose}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Keyboard shortcuts */}
            <div className="mt-4 flex items-center gap-4 text-sm text-white/40">
              <div className="flex items-center gap-2">
                <kbd className="px-2 py-1 bg-white/10 rounded text-xs">↑↓</kbd>
                <span>Navigate</span>
              </div>
              <div className="flex items-center gap-2">
                <kbd className="px-2 py-1 bg-white/10 rounded text-xs">Enter</kbd>
                <span>Select</span>
              </div>
              <div className="flex items-center gap-2">
                <kbd className="px-2 py-1 bg-white/10 rounded text-xs">Esc</kbd>
                <span>Close</span>
              </div>
            </div>
          </div>

          {/* Search Results */}
          {results.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/10 backdrop-blur-xl border border-[#628ca2]/30 rounded-2xl p-4 max-h-[60vh] overflow-y-auto custom-scrollbar"
            >
              <div className="space-y-2">
                {results.map((result, index) => {
                  const Icon = result.icon;
                  return (
                    <motion.button
                      key={result.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => handleResultClick(result.page)}
                      className="w-full flex items-center gap-4 p-4 rounded-xl bg-black/30 hover:bg-[#628ca2]/20 border border-transparent hover:border-[#628ca2]/40 transition-all duration-300 group"
                    >
                      <div className="w-12 h-12 bg-[#628ca2]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-[#628ca2]" />
                      </div>
                      
                      <div className="flex-1 text-left">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-white group-hover:text-[#628ca2] transition-colors">
                            {result.title}
                          </span>
                          <span className="text-xs text-white/40 px-2 py-1 bg-white/10 rounded">
                            {result.category}
                          </span>
                        </div>
                        <p className="text-sm text-white/60">{result.description}</p>
                      </div>
                      
                      <ArrowRight className="w-5 h-5 text-white/40 group-hover:text-[#628ca2] group-hover:translate-x-2 transition-all" />
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* No Results */}
          {query.trim() !== '' && results.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white/10 backdrop-blur-xl border border-[#628ca2]/30 rounded-2xl p-12 text-center"
            >
              <Search className="w-16 h-16 text-white/20 mx-auto mb-4" />
              <p className="text-xl text-white/60 mb-2">No results found for "{query}"</p>
              <p className="text-white/40">Try different keywords or browse our services</p>
            </motion.div>
          )}

          {/* Quick Links */}
          {query.trim() === '' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white/10 backdrop-blur-xl border border-[#628ca2]/30 rounded-2xl p-6"
            >
              <p className="text-white/60 mb-4 text-sm">QUICK ACCESS</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'TaxMate AI', page: 'taxmate', icon: TrendingUp },
                  { label: 'Calculators', page: 'calculators', icon: Calculator },
                  { label: 'Knowledge Portal', page: 'knowledge', icon: BookOpen },
                  { label: 'Services', page: 'services', icon: FileText },
                ].map((link) => {
                  const Icon = link.icon;
                  return (
                    <button
                      key={link.page}
                      onClick={() => handleResultClick(link.page)}
                      className="flex items-center gap-3 p-3 rounded-lg bg-black/30 hover:bg-[#628ca2]/20 border border-transparent hover:border-[#628ca2]/40 transition-all duration-300"
                    >
                      <Icon className="w-5 h-5 text-[#628ca2]" />
                      <span className="text-white/80">{link.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
