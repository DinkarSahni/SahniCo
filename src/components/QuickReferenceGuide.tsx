import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Download, Calendar, DollarSign, FileText, TrendingUp, Shield, BookOpen, Printer } from 'lucide-react';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { toast } from 'sonner@2.0.3';

export default function QuickReferenceGuide() {
  const [activeTab, setActiveTab] = useState('deadlines');

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    toast.success('Quick Reference Guide downloaded! (Demo)');
  };

  // Tax Deadlines
  const deadlines = [
    { date: 'April 30', task: 'Advance Tax - 1st Installment (15% of tax)', category: 'Income Tax' },
    { date: 'April 30', task: 'GST Annual Return (GSTR-9) for Previous Year', category: 'GST' },
    { date: 'May 15', task: 'PF Return for April', category: 'Compliance' },
    { date: 'June 15', task: 'Advance Tax - 2nd Installment (45% of tax)', category: 'Income Tax' },
    { date: 'June 30', task: 'TDS Return - Q4 of Previous Year', category: 'TDS' },
    { date: 'July 31', task: 'Income Tax Return Filing (Non-Audit)', category: 'Income Tax' },
    { date: 'July 31', task: 'TDS Return - Q1', category: 'TDS' },
    { date: 'September 15', task: 'Advance Tax - 3rd Installment (75% of tax)', category: 'Income Tax' },
    { date: 'September 30', task: 'Tax Audit Report Filing', category: 'Audit' },
    { date: 'October 31', task: 'Income Tax Return Filing (Audit Cases)', category: 'Income Tax' },
    { date: 'October 31', task: 'TDS Return - Q2', category: 'TDS' },
    { date: 'December 31', task: 'GST Annual Return (GSTR-9C) Reconciliation', category: 'GST' },
    { date: 'March 15', task: 'Advance Tax - 4th Installment (100% of tax)', category: 'Income Tax' },
    { date: 'March 31', task: 'Financial Year End', category: 'Important' },
  ];

  // Income Tax Slabs
  const taxSlabs = {
    old: [
      { income: 'Up to ₹2.5 lakhs', rate: 'Nil', cess: '-' },
      { income: '₹2.5 - ₹5 lakhs', rate: '5%', cess: '4% cess on tax' },
      { income: '₹5 - ₹10 lakhs', rate: '20%', cess: '4% cess on tax' },
      { income: 'Above ₹10 lakhs', rate: '30%', cess: '4% cess on tax' },
    ],
    new: [
      { income: 'Up to ₹3 lakhs', rate: 'Nil', cess: '-' },
      { income: '₹3 - ₹6 lakhs', rate: '5%', cess: '4% cess on tax' },
      { income: '₹6 - ₹9 lakhs', rate: '10%', cess: '4% cess on tax' },
      { income: '₹9 - ₹12 lakhs', rate: '15%', cess: '4% cess on tax' },
      { income: '₹12 - ₹15 lakhs', rate: '20%', cess: '4% cess on tax' },
      { income: 'Above ₹15 lakhs', rate: '30%', cess: '4% cess on tax' },
    ]
  };

  // GST Rates
  const gstRates = [
    { category: 'Essential Items', rate: '0%', examples: 'Fresh vegetables, milk, eggs, bread' },
    { category: 'Basic Necessities', rate: '5%', examples: 'Sugar, tea, coffee, edible oil, coal' },
    { category: 'Standard Items', rate: '12%', examples: 'Computers, processed food, mobiles' },
    { category: 'Standard Items', rate: '18%', examples: 'Most goods & services, FMCG items' },
    { category: 'Luxury & Sin Goods', rate: '28%', examples: 'Cars, cigarettes, aerated drinks, AC' },
  ];

  // Key Deductions
  const deductions = [
    { section: '80C', limit: '₹1.5 lakhs', details: 'PPF, ELSS, LIC, EPF, Home loan principal, Tuition fees' },
    { section: '80CCD(1B)', limit: '₹50,000', details: 'Additional NPS contribution (over 80C)' },
    { section: '80D', limit: '₹25,000/₹50,000', details: 'Health insurance premium (₹50k for senior citizens)' },
    { section: '80E', limit: 'No limit', details: 'Education loan interest' },
    { section: '80G', limit: 'Varies', details: 'Donations to charitable institutions' },
    { section: '80TTA', limit: '₹10,000', details: 'Interest on savings account' },
    { section: '80TTB', limit: '₹50,000', details: 'Interest on deposits (senior citizens)' },
    { section: '24(b)', limit: '₹2 lakhs', details: 'Home loan interest (self-occupied property)' },
  ];

  // ROC Compliance
  const rocCompliance = [
    { form: 'AOC-4', due: 'Within 30 days of AGM', purpose: 'Filing of Financial Statements' },
    { form: 'MGT-7', due: 'Within 60 days of AGM', purpose: 'Annual Return' },
    { form: 'DIR-3 KYC', due: 'September 30', purpose: 'Director KYC (Annual)' },
    { form: 'ADT-1', due: 'Within 15 days', purpose: 'Appointment of Auditor' },
    { form: 'PAS-3', due: 'Within 30 days', purpose: 'Allotment of Shares' },
    { form: 'INC-22', due: 'Within 30 days', purpose: 'Change in Registered Office' },
    { form: 'DIR-12', due: 'Within 30 days', purpose: 'Appointment/Resignation of Director' },
  ];

  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block mb-6"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-[#628ca2] to-[#527a8a] rounded-2xl flex items-center justify-center mx-auto">
              <BookOpen className="w-10 h-10 text-white" />
            </div>
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl mb-6 tracking-wider">
            QUICK <span className="text-[#628ca2]">REFERENCE</span>
          </h1>
          <p className="text-xl text-white/60 max-w-3xl mx-auto leading-relaxed mb-8">
            Essential tax rates, deadlines, and compliance information at your fingertips.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              onClick={handleDownload}
              className="bg-gradient-to-r from-[#628ca2] to-[#527a8a] hover:from-white hover:to-white hover:text-black"
            >
              <Download className="w-5 h-5 mr-2" />
              Download PDF
            </Button>
            <Button
              onClick={handlePrint}
              variant="outline"
              className="border-[#628ca2]/40 text-[#628ca2] hover:bg-[#628ca2]/10"
            >
              <Printer className="w-5 h-5 mr-2" />
              Print Guide
            </Button>
          </div>
        </motion.div>

        {/* Content Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 bg-white/5 border border-[#628ca2]/20 p-1 mb-8">
              <TabsTrigger value="deadlines" className="data-[state=active]:bg-[#628ca2]">
                <Calendar className="w-4 h-4 mr-2" />
                Deadlines
              </TabsTrigger>
              <TabsTrigger value="tax-slabs" className="data-[state=active]:bg-[#628ca2]">
                <DollarSign className="w-4 h-4 mr-2" />
                Tax Slabs
              </TabsTrigger>
              <TabsTrigger value="gst" className="data-[state=active]:bg-[#628ca2]">
                <TrendingUp className="w-4 h-4 mr-2" />
                GST Rates
              </TabsTrigger>
              <TabsTrigger value="deductions" className="data-[state=active]:bg-[#628ca2]">
                <FileText className="w-4 h-4 mr-2" />
                Deductions
              </TabsTrigger>
              <TabsTrigger value="roc" className="data-[state=active]:bg-[#628ca2]">
                <Shield className="w-4 h-4 mr-2" />
                ROC Forms
              </TabsTrigger>
            </TabsList>

            {/* Tax Deadlines */}
            <TabsContent value="deadlines" className="mt-0">
              <div className="bg-white/5 border border-[#628ca2]/20 rounded-2xl p-8">
                <h2 className="text-3xl mb-8 flex items-center gap-3">
                  <Calendar className="w-8 h-8 text-[#628ca2]" />
                  Important Tax Deadlines
                </h2>
                <div className="space-y-3">
                  {deadlines.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex flex-col md:flex-row md:items-center gap-4 p-4 bg-black/30 rounded-xl hover:bg-[#628ca2]/10 transition-colors"
                    >
                      <div className="md:w-32 text-[#628ca2] shrink-0">{item.date}</div>
                      <div className="flex-1">
                        <div className="text-white">{item.task}</div>
                        <div className="text-sm text-white/40 mt-1">
                          <span className="px-2 py-1 bg-[#628ca2]/20 rounded text-[#628ca2]">{item.category}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Tax Slabs */}
            <TabsContent value="tax-slabs" className="mt-0">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Old Regime */}
                <div className="bg-white/5 border border-[#628ca2]/20 rounded-2xl p-8">
                  <h2 className="text-2xl mb-6 flex items-center gap-3">
                    <DollarSign className="w-6 h-6 text-[#628ca2]" />
                    Old Tax Regime
                  </h2>
                  <div className="space-y-3">
                    {taxSlabs.old.map((slab, index) => (
                      <div key={index} className="p-4 bg-black/30 rounded-xl">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-white">{slab.income}</span>
                          <span className="text-[#628ca2] text-xl">{slab.rate}</span>
                        </div>
                        <div className="text-sm text-white/40">{slab.cess}</div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 p-4 bg-[#628ca2]/10 rounded-xl text-sm text-white/70">
                    ✓ Allows deductions under 80C, 80D, etc.
                  </div>
                </div>

                {/* New Regime */}
                <div className="bg-white/5 border border-[#628ca2]/20 rounded-2xl p-8">
                  <h2 className="text-2xl mb-6 flex items-center gap-3">
                    <TrendingUp className="w-6 h-6 text-[#628ca2]" />
                    New Tax Regime
                  </h2>
                  <div className="space-y-3">
                    {taxSlabs.new.map((slab, index) => (
                      <div key={index} className="p-4 bg-black/30 rounded-xl">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-white">{slab.income}</span>
                          <span className="text-[#628ca2] text-xl">{slab.rate}</span>
                        </div>
                        <div className="text-sm text-white/40">{slab.cess}</div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 p-4 bg-[#628ca2]/10 rounded-xl text-sm text-white/70">
                    ✓ Lower rates, no deductions (except std. deduction)
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* GST Rates */}
            <TabsContent value="gst" className="mt-0">
              <div className="bg-white/5 border border-[#628ca2]/20 rounded-2xl p-8">
                <h2 className="text-3xl mb-8 flex items-center gap-3">
                  <TrendingUp className="w-8 h-8 text-[#628ca2]" />
                  GST Rate Structure
                </h2>
                <div className="space-y-4">
                  {gstRates.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-6 bg-black/30 rounded-xl"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-white/80">{item.category}</span>
                        <span className="text-3xl text-[#628ca2]">{item.rate}</span>
                      </div>
                      <p className="text-sm text-white/60">{item.examples}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Deductions */}
            <TabsContent value="deductions" className="mt-0">
              <div className="bg-white/5 border border-[#628ca2]/20 rounded-2xl p-8">
                <h2 className="text-3xl mb-8 flex items-center gap-3">
                  <FileText className="w-8 h-8 text-[#628ca2]" />
                  Key Income Tax Deductions
                </h2>
                <div className="space-y-4">
                  {deductions.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="p-6 bg-black/30 rounded-xl hover:bg-[#628ca2]/10 transition-colors"
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between mb-3 gap-2">
                        <span className="text-xl text-[#628ca2]">Section {item.section}</span>
                        <span className="text-white/80 px-4 py-1 bg-[#628ca2]/20 rounded-full text-sm">
                          Limit: {item.limit}
                        </span>
                      </div>
                      <p className="text-white/70">{item.details}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* ROC Compliance */}
            <TabsContent value="roc" className="mt-0">
              <div className="bg-white/5 border border-[#628ca2]/20 rounded-2xl p-8">
                <h2 className="text-3xl mb-8 flex items-center gap-3">
                  <Shield className="w-8 h-8 text-[#628ca2]" />
                  Important ROC Forms
                </h2>
                <div className="space-y-3">
                  {rocCompliance.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="p-5 bg-black/30 rounded-xl hover:bg-[#628ca2]/10 transition-colors"
                    >
                      <div className="flex flex-col md:flex-row md:items-center gap-4">
                        <div className="md:w-28 text-[#628ca2] shrink-0">{item.form}</div>
                        <div className="flex-1">
                          <div className="text-white mb-1">{item.purpose}</div>
                          <div className="text-sm text-white/40">Due: {item.due}</div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-12 text-center bg-[#628ca2]/10 border border-[#628ca2]/30 rounded-xl p-6"
        >
          <p className="text-white/70">
            📌 This guide is updated for FY 2024-25 / AY 2025-26. For specific queries or detailed planning,
            {' '}<a href="mailto:dinkarsahni@gmail.com" className="text-[#628ca2] hover:underline">contact our experts</a>.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
