import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, ChevronDown, BookOpen, Calculator, FileText, Users, HelpCircle } from 'lucide-react';
import { Input } from './ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';

const faqCategories = [
  {
    id: 'taxation',
    title: 'Taxation Services',
    icon: Calculator,
    color: '#628ca2',
    faqs: [
      {
        question: 'What documents are required for income tax filing?',
        answer: 'For salaried individuals: Form 16, salary slips, bank statements, investment proofs (80C, 80D), home loan interest certificate, and capital gains statements if applicable. For business owners: Audited financial statements, GST returns, TDS certificates, and purchase/sale invoices.'
      },
      {
        question: 'When is the deadline for filing income tax returns?',
        answer: 'For individuals (non-audit cases): July 31st of the assessment year. For audit cases: October 31st. For businesses requiring tax audit: September 30th for report and October 31st for return filing. Late filing attracts penalties and interest.'
      },
      {
        question: 'What is the difference between Old and New Tax Regime?',
        answer: 'Old Tax Regime: Allows deductions under Sections 80C, 80D, HRA, etc., with higher tax slabs. New Tax Regime: Lower tax rates but no deductions/exemptions except standard deduction. Choice depends on your investments and deductions - we can help you optimize this decision.'
      },
      {
        question: 'How can I claim deductions under Section 80C?',
        answer: 'Section 80C allows deductions up to ₹1.5 lakh for investments in PPF, ELSS, LIC, EPF, NSC, principal repayment of home loan, tuition fees, and 5-year tax-saving FDs. Maintain proper documentation and submit investment proofs before filing.'
      },
      {
        question: 'What are TDS requirements for businesses?',
        answer: 'Businesses must deduct TDS on various payments like salaries, professional fees, rent, commission, etc. TDS rates vary (2% to 30%) based on payment type. File quarterly TDS returns and issue Form 16/16A to deductees. Non-compliance attracts penalties and interest.'
      }
    ]
  },
  {
    id: 'gst',
    title: 'GST & Compliance',
    icon: FileText,
    color: '#7a9fb2',
    faqs: [
      {
        question: 'Who needs to register for GST?',
        answer: 'GST registration is mandatory if annual turnover exceeds ₹40 lakhs for services (₹20 lakhs for special category states) or ₹20 lakhs for goods (₹10 lakhs for special states). Inter-state suppliers, e-commerce sellers, and certain specific categories must register regardless of turnover.'
      },
      {
        question: 'What are the different types of GST returns?',
        answer: 'GSTR-1 (monthly/quarterly outward supplies), GSTR-3B (monthly summary), GSTR-9 (annual return), and GSTR-9C (reconciliation statement for audit cases). Filing timelines vary - GSTR-1 by 11th, GSTR-3B by 20th of next month. Regular filing is crucial to avoid penalties.'
      },
      {
        question: 'How to claim Input Tax Credit (ITC)?',
        answer: 'ITC can be claimed on GST paid on business purchases. Requirements: Valid tax invoice, goods/services received, supplier has filed returns, and payment made within 180 days. ITC is auto-populated in GSTR-2B. Match with purchase records before claiming to avoid reversals.'
      },
      {
        question: 'What is the GST composition scheme?',
        answer: 'Composition scheme is for small businesses with turnover up to ₹1.5 crore. Pay lower tax rates (1-6%) but cannot claim ITC, charge GST on invoices, or make interstate supplies. Suitable for retailers and service providers with minimal input tax.'
      },
      {
        question: 'What are penalties for late GST filing?',
        answer: 'Late fee: ₹50 per day per return (CGST + SGST = ₹100/day), max ₹5,000. Interest @ 18% p.a. on outstanding tax. Repeated defaults may lead to cancellation of GST registration. File on time to avoid these charges and maintain good compliance history.'
      }
    ]
  },
  {
    id: 'audit',
    title: 'Audit & Assurance',
    icon: BookOpen,
    color: '#8ab2c5',
    faqs: [
      {
        question: 'What is statutory audit and who requires it?',
        answer: 'Statutory audit is mandatory examination of financial statements by qualified CA. Required for: All companies (regardless of size), LLPs with turnover > ₹40 lakhs or contribution > ₹25 lakhs, and partnership firms with turnover > ₹1 crore. Ensures accuracy and compliance with accounting standards.'
      },
      {
        question: 'What is tax audit under Section 44AB?',
        answer: 'Tax audit is required if business turnover exceeds ₹1 crore (or ₹10 crore for businesses maintaining digital records with cash transactions < 5%). Professionals with gross receipts > ₹50 lakhs also need tax audit. Due date: September 30th. Report filed in Form 3CA/3CB/3CD.'
      },
      {
        question: 'How long does an audit typically take?',
        answer: 'Timeline varies based on organization size and complexity. Small businesses: 2-4 weeks. Medium enterprises: 4-8 weeks. Large companies: 2-3 months. Includes planning, fieldwork, review, and report finalization. Timely document submission speeds up the process significantly.'
      },
      {
        question: 'What documents are needed for audit?',
        answer: 'Books of accounts, vouchers, bank statements, invoices, inventory records, fixed asset register, financial statements, tax returns, agreements, statutory registers, and previous audit reports. Digital records should be well-organized with proper backup. Early preparation ensures smooth audit.'
      },
      {
        question: 'What is internal audit and its benefits?',
        answer: 'Internal audit evaluates internal controls, risk management, and operational efficiency. Not mandatory for all but recommended. Benefits: Fraud detection, process improvement, compliance verification, cost control, and better governance. Frequency: Quarterly or annually based on need.'
      }
    ]
  },
  {
    id: 'roc',
    title: 'ROC & Corporate Compliance',
    icon: Users,
    color: '#9ac5d8',
    faqs: [
      {
        question: 'What are annual ROC filing requirements for companies?',
        answer: 'Companies must file: Annual return in AOC-4/AOC-4 XBRL (within 30 days of AGM), Financial statements in Form MGT-7/MGT-7A (within 60 days of AGM). Additional forms for changes in directors, registered office, share capital. Non-filing attracts heavy penalties and prosecution.'
      },
      {
        question: 'What is the penalty for late ROC filing?',
        answer: 'Penalties vary: Form AOC-4 - ₹100/day, Form MGT-7 - ₹100/day. Additional penalties on company and officers. After 270 days, company name may be struck off. File on time using our ROC compliance checker to avoid penalties and maintain active company status.'
      },
      {
        question: 'When should directors\' KYC be updated?',
        answer: 'Director KYC (DIR-3 KYC) must be filed annually by September 30th for all directors with DIN. Required documents: PAN, address proof, photo. Non-filing results in DIN deactivation. All active directors, even in multiple companies, must file individually each year.'
      },
      {
        question: 'What is the procedure for striking off a company?',
        answer: 'Voluntary strike-off via Form STK-2 for dormant companies with no business for 2 years and no assets/liabilities. Fast Track Exit Scheme (FTE) also available. Process takes 3-6 months. Alternative: Close through voluntary winding up if assets exist. Professional guidance recommended for smooth closure.'
      },
      {
        question: 'How to change company name or registered office?',
        answer: 'Name change: Pass special resolution, file Form INC-24, get RoC approval. Office change (within state): Board resolution + Form INC-22 within 30 days. Interstate: Special resolution + INC-23. Update PAN, GST, bank accounts after approval. Process takes 30-60 days.'
      }
    ]
  },
  {
    id: 'services',
    title: 'Our Services & Engagement',
    icon: HelpCircle,
    color: '#628ca2',
    faqs: [
      {
        question: 'How do I engage your services?',
        answer: 'Book an appointment through our website, call us, or email dinkarsahni@gmail.com. We\'ll discuss your requirements, provide transparent service scope, and share timelines. No consultation fee for initial discussion. Engagement letter clearly defines deliverables and responsibilities.'
      },
      {
        question: 'What information do I need to provide initially?',
        answer: 'Basic details: Business name, PAN, registration numbers (GST/CIN if applicable), nature of work required, and approximate turnover. For specific services, we\'ll request relevant documents after initial consultation. Your data confidentiality is our priority - covered by CA-client privilege.'
      },
      {
        question: 'How do you ensure data confidentiality?',
        answer: 'We follow strict confidentiality protocols: Secure document portals, encrypted communications, limited access on need-to-know basis, and professional ethics as per ICAI guidelines. All client data is protected under CA-client privilege. Regular security audits ensure data safety.'
      },
      {
        question: 'Can you handle urgent compliance requirements?',
        answer: 'Yes, we handle urgent matters with priority service. Inform us about deadlines upfront. While we strive to meet tight timelines, some processes have statutory waiting periods. For best results, engage us well before deadlines. Last-minute work may attract premium charges.'
      },
      {
        question: 'Do you provide services for startups?',
        answer: 'Absolutely! We offer startup-friendly packages including company incorporation, GST registration, accounting setup, compliance calendars, and tax planning. Our digital tools (TaxMate AI, calculators) help startups manage finances efficiently. Special attention to early-stage compliance and funding support.'
      },
      {
        question: 'How can I access my documents and reports?',
        answer: 'All clients get secure portal access to view/download documents, tax reports, and compliance status. Login through our website using credentials shared post-onboarding. Enable two-factor authentication for enhanced security. Mobile-friendly interface ensures access anywhere, anytime.'
      },
      {
        question: 'What is your response time for queries?',
        answer: 'Email queries: Within 24 hours on business days. Urgent matters: Same day response. Use TaxMate AI chatbot for instant answers to common tax questions. For complex issues requiring research, we provide timeline upfront. Client satisfaction is our priority.'
      }
    ]
  }
];

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Filter FAQs based on search
  const filteredCategories = faqCategories.map(category => ({
    ...category,
    faqs: category.faqs.filter(faq =>
      searchQuery === '' ||
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => category.faqs.length > 0);

  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-8">
      <div className="max-w-6xl mx-auto">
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
              <HelpCircle className="w-10 h-10 text-white" />
            </div>
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl mb-6 tracking-wider">
            FREQUENTLY ASKED <span className="text-[#628ca2]">QUESTIONS</span>
          </h1>
          <p className="text-xl text-white/60 max-w-3xl mx-auto leading-relaxed">
            Find answers to common questions about taxation, compliance, audit services, and professional engagement.
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <Input
              type="text"
              placeholder="Search for questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-14 pr-6 py-7 bg-white/5 border-[#628ca2]/20 text-white placeholder:text-white/40 focus:border-[#628ca2] text-lg"
            />
          </div>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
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
              All Topics
            </button>
            {faqCategories.map(category => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-8 py-3 rounded-full border transition-all duration-300 flex items-center gap-2 ${
                    selectedCategory === category.id
                      ? 'bg-[#628ca2] border-[#628ca2] text-white'
                      : 'bg-white/5 border-[#628ca2]/20 text-white/60 hover:border-[#628ca2]/60'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {category.title}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* FAQ Sections */}
        <div className="space-y-12">
          {filteredCategories
            .filter(cat => selectedCategory === null || cat.id === selectedCategory)
            .map((category, categoryIndex) => {
              const Icon = category.icon;
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                  className="bg-white/5 border border-[#628ca2]/20 rounded-2xl p-8 md:p-12"
                >
                  {/* Category Header */}
                  <div className="flex items-center gap-4 mb-8 pb-6 border-b border-[#628ca2]/20">
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${category.color}20` }}
                    >
                      <Icon className="w-6 h-6" style={{ color: category.color }} />
                    </div>
                    <h2 className="text-2xl md:text-3xl tracking-wider">{category.title}</h2>
                  </div>

                  {/* FAQs */}
                  <Accordion type="single" collapsible className="space-y-4">
                    {category.faqs.map((faq, faqIndex) => (
                      <AccordionItem
                        key={faqIndex}
                        value={`${category.id}-${faqIndex}`}
                        className="border border-[#628ca2]/10 rounded-xl bg-black/30 overflow-hidden"
                      >
                        <AccordionTrigger className="px-6 py-5 hover:no-underline hover:bg-[#628ca2]/5 transition-colors">
                          <span className="text-left text-lg text-white/90">
                            {faq.question}
                          </span>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-6 pt-2 text-white/70 leading-relaxed text-base">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </motion.div>
              );
            })}
        </div>

        {/* No Results */}
        {filteredCategories.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-2xl text-white/40 mb-4">No FAQs found matching your search.</p>
            <p className="text-white/60">Try different keywords or browse all categories.</p>
          </motion.div>
        )}

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20 text-center bg-gradient-to-br from-[#628ca2]/10 to-[#527a8a]/10 border border-[#628ca2]/20 rounded-2xl p-12"
        >
          <h3 className="text-3xl mb-4 tracking-wider">
            Still Have <span className="text-[#628ca2]">Questions?</span>
          </h3>
          <p className="text-white/60 mb-8 text-lg">
            Our team is here to help. Reach out for personalized assistance.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:dinkarsahni@gmail.com"
              className="px-8 py-4 bg-gradient-to-r from-[#628ca2] to-[#527a8a] hover:from-white hover:to-white hover:text-black rounded-xl transition-all duration-300 tracking-wider"
            >
              EMAIL US
            </a>
            <button className="px-8 py-4 border border-[#628ca2]/40 hover:bg-[#628ca2]/10 rounded-xl transition-all duration-300 tracking-wider">
              BOOK CONSULTATION
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
