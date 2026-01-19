import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FileText, TrendingUp, Shield, Users, CheckCircle, ArrowRight } from 'lucide-react';

const caseStudies = [
  {
    id: 1,
    category: 'Tax Planning',
    icon: TrendingUp,
    color: '#628ca2',
    title: 'Manufacturing Sector - Tax Optimization',
    industry: 'Manufacturing',
    challenge: 'A mid-sized manufacturing company was facing high tax liability due to improper structuring of operations and lack of strategic tax planning. The company was not utilizing available deductions and exemptions effectively.',
    solution: [
      'Conducted comprehensive analysis of business structure and operations',
      'Identified eligible deductions under various sections',
      'Restructured capital investments to maximize depreciation benefits',
      'Implemented proper documentation for R&D expenses',
      'Optimized working capital management for tax efficiency'
    ],
    results: [
      'Reduced effective tax rate by 23%',
      'Annual tax savings of ₹40+ lakhs',
      'Improved cash flow management',
      'Better compliance documentation',
      'Strategic roadmap for future tax planning'
    ],
    timeline: '6 months',
    savings: '23% reduction in tax liability'
  },
  {
    id: 2,
    category: 'GST Compliance',
    icon: Shield,
    color: '#7a9fb2',
    title: 'E-commerce Business - GST Restructuring',
    industry: 'E-commerce',
    challenge: 'An e-commerce business operating across multiple states was struggling with GST compliance, ITC reconciliation, and managing registrations. Faced multiple notices due to reporting discrepancies and delayed filings.',
    solution: [
      'Centralized GST compliance management system',
      'Automated ITC reconciliation process',
      'Proper invoice management and documentation',
      'State-wise registration optimization',
      'Regular compliance audits and monitoring'
    ],
    results: [
      'Zero penalty notices in past 18 months',
      '95% improvement in ITC claim accuracy',
      'Reduced compliance time by 60%',
      'Proper inter-state transaction tracking',
      'Enhanced vendor compliance monitoring'
    ],
    timeline: '4 months implementation + ongoing',
    savings: 'Avoided penalties worth ₹15+ lakhs'
  },
  {
    id: 3,
    category: 'Audit & Assurance',
    icon: FileText,
    color: '#8ab2c5',
    title: 'Family Business - Financial Controls Implementation',
    industry: 'Retail',
    challenge: 'A family-owned retail chain lacked proper financial controls, internal audit mechanisms, and systematic documentation. This created challenges in decision-making and exposed the business to financial risks.',
    solution: [
      'Designed and implemented robust internal control systems',
      'Established regular internal audit procedures',
      'Created financial reporting templates and dashboards',
      'Implemented inventory management controls',
      'Developed fraud prevention mechanisms'
    ],
    results: [
      'Reduced inventory discrepancies by 85%',
      'Improved financial reporting accuracy',
      'Better cash management and controls',
      'Enhanced decision-making with real-time data',
      'Prepared business for institutional funding'
    ],
    timeline: '8 months',
    savings: 'Prevented losses worth ₹25+ lakhs'
  },
  {
    id: 4,
    category: 'Startup Advisory',
    icon: Users,
    color: '#9ac5d8',
    title: 'Tech Startup - Incorporation to Funding',
    industry: 'Technology',
    challenge: 'A tech startup needed complete setup including incorporation, compliance management, financial structuring, and preparation for angel funding round. Limited knowledge of regulatory requirements.',
    solution: [
      'Handled company incorporation and all registrations',
      'Set up accounting systems and financial processes',
      'Prepared investor-ready financial projections',
      'Managed all statutory compliances',
      'Assisted in due diligence for funding round'
    ],
    results: [
      'Successfully raised ₹3 crore in angel funding',
      'Clean compliance record from day one',
      'Investor-appreciated financial documentation',
      'Optimized shareholding structure',
      'Established scalable financial systems'
    ],
    timeline: '12 months',
    savings: 'Prevented future restructuring costs'
  },
  {
    id: 5,
    category: 'ROC Compliance',
    icon: Shield,
    color: '#628ca2',
    title: 'Private Limited Company - Compliance Revival',
    industry: 'Services',
    challenge: 'A private limited company had not filed annual returns for 3 years, accumulated significant penalties, and was at risk of being struck off. Directors faced potential disqualification.',
    solution: [
      'Assessed complete compliance default situation',
      'Prepared and filed all pending annual returns',
      'Applied for condonation of delay with proper justification',
      'Updated director KYC and other statutory registers',
      'Implemented automated compliance calendar'
    ],
    results: [
      'Successfully revived company status',
      'Negotiated penalty reduction of 40%',
      'All directors\' DINs restored',
      'Established systematic compliance process',
      'Zero defaults in subsequent 2 years'
    ],
    timeline: '5 months',
    savings: '₹12 lakhs in penalty reduction'
  },
  {
    id: 6,
    category: 'Business Advisory',
    icon: TrendingUp,
    color: '#7a9fb2',
    title: 'Partnership Firm - Business Restructuring',
    industry: 'Real Estate',
    challenge: 'A partnership firm wanted to convert to LLP for better liability protection and operational flexibility. Needed seamless transition without disrupting ongoing projects and client relationships.',
    solution: [
      'Detailed analysis of conversion implications',
      'Managed complete conversion process',
      'Handled asset transfer and liabilities',
      'Updated all contracts and agreements',
      'Ensured tax neutrality in conversion'
    ],
    results: [
      'Smooth conversion without business disruption',
      'Enhanced credibility with institutional clients',
      'Better liability protection for partners',
      'Simplified compliance requirements',
      'Tax-efficient structure achieved'
    ],
    timeline: '4 months',
    savings: 'Long-term cost optimization'
  }
];

export default function CaseStudiesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [expandedCase, setExpandedCase] = useState<number | null>(null);

  const categories = Array.from(new Set(caseStudies.map(cs => cs.category)));

  const filteredCases = selectedCategory
    ? caseStudies.filter(cs => cs.category === selectedCategory)
    : caseStudies;

  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block mb-6"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-[#628ca2] to-[#527a8a] rounded-2xl flex items-center justify-center mx-auto">
              <FileText className="w-10 h-10 text-white" />
            </div>
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl mb-6 tracking-wider">
            CASE <span className="text-[#628ca2]">STUDIES</span>
          </h1>
          <p className="text-xl text-white/60 max-w-3xl mx-auto leading-relaxed mb-6">
            Real success stories demonstrating our expertise in solving complex business challenges.
          </p>
          <div className="inline-block bg-[#628ca2]/10 border border-[#628ca2]/30 rounded-xl px-6 py-3">
            <p className="text-white/80 text-sm">
              ⚡ All case studies are anonymized to protect client confidentiality as per CA regulations
            </p>
          </div>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-8 py-3 rounded-full border transition-all duration-300 ${
                selectedCategory === null
                  ? 'bg-[#628ca2] border-[#628ca2] text-white'
                  : 'bg-white/5 border-[#628ca2]/20 text-white/60 hover:border-[#628ca2]/60'
              }`}
            >
              All Categories
            </button>
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-8 py-3 rounded-full border transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-[#628ca2] border-[#628ca2] text-white'
                    : 'bg-white/5 border-[#628ca2]/20 text-white/60 hover:border-[#628ca2]/60'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Case Studies Grid */}
        <div className="space-y-8">
          {filteredCases.map((caseStudy, index) => {
            const Icon = caseStudy.icon;
            const isExpanded = expandedCase === caseStudy.id;

            return (
              <motion.div
                key={caseStudy.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white/5 border border-[#628ca2]/20 rounded-2xl overflow-hidden hover:bg-white/[0.07] transition-all duration-300"
              >
                {/* Case Header */}
                <div className="p-8">
                  <div className="flex flex-col md:flex-row gap-6 mb-6">
                    <div 
                      className="w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${caseStudy.color}20` }}
                    >
                      <Icon className="w-8 h-8" style={{ color: caseStudy.color }} />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span 
                          className="px-4 py-1 rounded-full text-sm"
                          style={{ 
                            backgroundColor: `${caseStudy.color}20`,
                            color: caseStudy.color 
                          }}
                        >
                          {caseStudy.category}
                        </span>
                        <span className="text-white/40">|</span>
                        <span className="text-white/60">{caseStudy.industry}</span>
                      </div>
                      <h3 className="text-2xl md:text-3xl mb-4">{caseStudy.title}</h3>
                      
                      <div className="flex flex-wrap gap-6 text-sm text-white/60 mb-6">
                        <div>
                          <span className="text-white/40">Timeline:</span>{' '}
                          <span className="text-[#628ca2]">{caseStudy.timeline}</span>
                        </div>
                        <div>
                          <span className="text-white/40">Impact:</span>{' '}
                          <span className="text-[#628ca2]">{caseStudy.savings}</span>
                        </div>
                      </div>

                      <p className="text-white/70 leading-relaxed mb-6">
                        <span className="text-[#628ca2]">Challenge:</span> {caseStudy.challenge}
                      </p>

                      <button
                        onClick={() => setExpandedCase(isExpanded ? null : caseStudy.id)}
                        className="flex items-center gap-2 text-[#628ca2] hover:text-white transition-colors"
                      >
                        {isExpanded ? 'Hide Details' : 'View Full Case Study'}
                        <ArrowRight className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="border-t border-[#628ca2]/20 p-8 bg-black/30"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      {/* Solution */}
                      <div>
                        <h4 className="text-2xl mb-6 flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-[#628ca2]/20 flex items-center justify-center">
                            <span className="text-[#628ca2]">✓</span>
                          </div>
                          Our Solution
                        </h4>
                        <ul className="space-y-3">
                          {caseStudy.solution.map((item, i) => (
                            <li key={i} className="flex items-start gap-3 text-white/70">
                              <CheckCircle className="w-5 h-5 text-[#628ca2] flex-shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Results */}
                      <div>
                        <h4 className="text-2xl mb-6 flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-[#628ca2]/20 flex items-center justify-center">
                            <TrendingUp className="w-5 h-5 text-[#628ca2]" />
                          </div>
                          Results Achieved
                        </h4>
                        <ul className="space-y-3">
                          {caseStudy.results.map((result, i) => (
                            <li key={i} className="flex items-start gap-3 text-white/70">
                              <div className="w-2 h-2 rounded-full bg-[#628ca2] flex-shrink-0 mt-2" />
                              <span>{result}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { number: '100+', label: 'Cases Handled' },
            { number: '₹5Cr+', label: 'Savings Generated' },
            { number: '95%', label: 'Client Satisfaction' },
            { number: '24/7', label: 'Support Available' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-gradient-to-br from-[#628ca2]/10 to-[#527a8a]/10 border border-[#628ca2]/20 rounded-xl p-6 text-center"
            >
              <div className="text-4xl mb-2 text-[#628ca2]">{stat.number}</div>
              <div className="text-white/60 text-sm tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20 text-center bg-gradient-to-br from-[#628ca2]/10 to-[#527a8a]/10 border border-[#628ca2]/20 rounded-2xl p-12"
        >
          <h3 className="text-3xl mb-4 tracking-wider">
            Ready to Transform Your <span className="text-[#628ca2]">Business?</span>
          </h3>
          <p className="text-white/60 mb-8 text-lg max-w-2xl mx-auto">
            Let's discuss how we can help you achieve similar results with our professional CA services.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:dinkarsahni@gmail.com"
              className="px-8 py-4 bg-gradient-to-r from-[#628ca2] to-[#527a8a] hover:from-white hover:to-white hover:text-black rounded-xl transition-all duration-300 tracking-wider"
            >
              DISCUSS YOUR PROJECT
            </a>
            <button className="px-8 py-4 border border-[#628ca2]/40 hover:bg-[#628ca2]/10 rounded-xl transition-all duration-300 tracking-wider">
              SCHEDULE CONSULTATION
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
