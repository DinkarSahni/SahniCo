import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Calendar, Clock, User, Share2, Bookmark, Download } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

interface ArticleDetailProps {
  articleId: string;
  onBack: () => void;
}

// Article database with full content
const articleDatabase: Record<string, {
  title: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  content: {
    introduction: string;
    sections: Array<{
      heading: string;
      content: string;
      points?: string[];
    }>;
    conclusion: string;
  };
  tags: string[];
}> = {
  '1': {
    title: 'Understanding New Tax Regime vs Old Tax Regime for AY 2024-25',
    category: 'Income Tax',
    author: 'CA Dinkar Sahni',
    date: 'January 15, 2024',
    readTime: '8 min read',
    tags: ['Tax Planning', 'New Tax Regime', 'Deductions'],
    content: {
      introduction: 'The choice between the Old and New Tax Regime has become a critical decision for taxpayers in India. With the Budget 2023 changes making the New Tax Regime the default option, understanding both regimes is crucial for optimal tax planning.',
      sections: [
        {
          heading: 'New Tax Regime - Key Features',
          content: 'The New Tax Regime introduced in Budget 2020 and made default in Budget 2023 offers lower tax rates but with reduced deductions and exemptions.',
          points: [
            'Standard Deduction of ₹50,000 available (introduced in Budget 2023)',
            'Rebate under Section 87A increased to ₹25,000 for income up to ₹7 lakh',
            'Simplified tax slabs with 6 brackets',
            'No requirement to maintain investment proofs',
            'Suitable for individuals with minimal deductions'
          ]
        },
        {
          heading: 'New Tax Regime Slabs (AY 2024-25)',
          content: 'The tax slabs under the new regime are structured as follows:',
          points: [
            '₹0 to ₹3 lakh: Nil',
            '₹3 lakh to ₹7 lakh: 5%',
            '₹7 lakh to ₹10 lakh: 10%',
            '₹10 lakh to ₹12 lakh: 15%',
            '₹12 lakh to ₹15 lakh: 20%',
            'Above ₹15 lakh: 30%'
          ]
        },
        {
          heading: 'Old Tax Regime - Comprehensive Analysis',
          content: 'The Old Tax Regime allows for numerous deductions and exemptions, making it beneficial for taxpayers with significant tax-saving investments.',
          points: [
            'Section 80C: Deduction up to ₹1.5 lakh for PPF, ELSS, LIC, etc.',
            'Section 80D: Health insurance premium up to ₹25,000 (₹50,000 for senior citizens)',
            'HRA Exemption: Based on rent paid, salary, and city of residence',
            'Section 80E: Deduction on education loan interest with no upper limit',
            'Section 80G: Donations to charitable institutions',
            'Leave Travel Allowance (LTA): Exemption for domestic travel',
            'Standard Deduction: ₹50,000 for salaried individuals'
          ]
        },
        {
          heading: 'Comparative Analysis',
          content: 'The decision between regimes depends on your total deductions and tax-saving investments. Generally:',
          points: [
            'New Regime is beneficial if your total deductions are below ₹2.5-3 lakh',
            'Old Regime is advantageous with deductions exceeding ₹3 lakh',
            'Individuals with home loans should carefully compare both options',
            'Senior citizens with health insurance should evaluate Section 80D benefits',
            'Salaried individuals receiving HRA should factor in this exemption'
          ]
        },
        {
          heading: 'Strategic Tax Planning Tips',
          content: 'To make the most of your tax planning:',
          points: [
            'Calculate tax liability under both regimes annually',
            'Review your deductions before the financial year-end',
            'Optimize Section 80C investments across different instruments',
            'Consider NPS contribution under Section 80CCD(1B) for additional ₹50,000 deduction',
            'Maintain proper documentation for all claimed deductions',
            'Consult a tax professional for personalized advice',
            'Remember: You can switch between regimes annually (with certain restrictions for business income)'
          ]
        },
        {
          heading: 'Common Misconceptions',
          content: 'Let us clarify some common myths about the tax regimes:',
          points: [
            'Myth: New regime is always beneficial - Reality: It depends on your deductions',
            'Myth: Once chosen, cannot switch - Reality: Salaried individuals can switch annually',
            'Myth: No deductions in new regime - Reality: Standard deduction of ₹50,000 is available',
            'Myth: Old regime is being phased out - Reality: Both regimes will co-exist'
          ]
        }
      ],
      conclusion: 'The choice between Old and New Tax Regime is highly individualized and depends on your financial situation, investment patterns, and tax-saving behaviors. While the New Regime offers simplicity and lower rates, the Old Regime can result in significant tax savings for those with substantial deductions. We recommend using our Income Tax Calculator to compare both scenarios and consulting with a tax professional for personalized advice.'
    }
  },
  '2': {
    title: 'GST Compliance Calendar 2024: Important Dates and Deadlines',
    category: 'GST',
    author: 'CA Dinkar Sahni',
    date: 'January 12, 2024',
    readTime: '6 min read',
    tags: ['GST', 'Compliance', 'Deadlines'],
    content: {
      introduction: 'Goods and Services Tax (GST) compliance requires timely filing of multiple returns throughout the year. Missing deadlines can result in penalties, interest, and potential scrutiny. This comprehensive calendar will help you stay compliant.',
      sections: [
        {
          heading: 'Monthly GST Returns - GSTR-3B',
          content: 'GSTR-3B is a summary return that must be filed monthly by all regular taxpayers.',
          points: [
            'Due Date: 20th of every month (for monthly filers)',
            'Due Date: 22nd/24th of the month following quarter (for quarterly filers)',
            'Late Fee: ₹50 per day (₹20 for nil returns) - Maximum ₹10,000',
            'Interest: 18% per annum on unpaid tax',
            'Contains: Summary of outward supplies, ITC claimed, and tax payable'
          ]
        },
        {
          heading: 'GSTR-1 - Details of Outward Supplies',
          content: 'GSTR-1 contains details of all outward supplies made during the period.',
          points: [
            'Monthly Filers: 11th of the following month',
            'Quarterly Filers: 13th of the month following quarter',
            'Invoice Furnishing Facility (IFF): Available for quarterly filers',
            'Amendment Period: Until November 30th of the next financial year',
            'Includes: B2B invoices, B2C invoices, credit/debit notes, exports'
          ]
        },
        {
          heading: 'GSTR-2B - Auto-generated ITC Statement',
          content: 'GSTR-2B is an auto-populated statement showing available Input Tax Credit.',
          points: [
            'Generated: 14th of every month',
            'Non-filing document: View-only statement',
            'Purpose: Helps in claiming accurate ITC in GSTR-3B',
            'Contains: ITC on inward supplies, import of goods, ISD credit',
            'Reconciliation: Must be done before filing GSTR-3B'
          ]
        },
        {
          heading: 'Annual Returns and Audit',
          content: 'Annual compliance requirements for GST registered taxpayers.',
          points: [
            'GSTR-9 (Annual Return): Due by December 31st',
            'GSTR-9C (Reconciliation Statement): Due by December 31st',
            'Applicable: Turnover exceeding ₹5 crores requires GSTR-9C',
            'Audit: Must be conducted by CA or CMA',
            'Late Fee: ₹200 per day (₹100 CGST + ₹100 SGST) for GSTR-9'
          ]
        },
        {
          heading: 'E-Way Bill Compliance',
          content: 'E-Way Bill requirements for movement of goods.',
          points: [
            'Threshold: ₹50,000 for inter-state and intra-state movement',
            'Generation: Before commencement of movement',
            'Validity: Based on distance - 1 day for first 200km, then 1 day per additional 200km',
            'Update: Part-B to be updated by transporter',
            'Penalty: 100% of tax amount or ₹10,000, whichever is higher'
          ]
        },
        {
          heading: 'Compliance Calendar Tips',
          content: 'Best practices for GST compliance management:',
          points: [
            'Set reminders 5 days before each deadline',
            'Reconcile ITC with GSTR-2B before filing GSTR-3B',
            'Maintain proper documentation and backups',
            'File nil returns on time to avoid late fees',
            'Use GST portal reconciliation tools',
            'Keep track of amendment deadlines',
            'Monitor e-way bill validity for goods in transit'
          ]
        }
      ],
      conclusion: 'GST compliance is an ongoing process requiring systematic tracking of multiple deadlines. Using automated reminders, maintaining organized records, and regular reconciliation are key to staying compliant. Consider engaging professional assistance for businesses with complex transactions or multi-state operations.'
    }
  }
  // Add more articles as needed
};

export default function ArticleDetail({ articleId, onBack }: ArticleDetailProps) {
  const article = articleDatabase[articleId];

  // Scroll to top when component loads
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  if (!article) {
    return (
      <div className="min-h-screen bg-black pt-20 px-8">
        <div className="max-w-4xl mx-auto py-16 text-center">
          <h2 className="text-2xl text-white mb-4">Article not found</h2>
          <Button onClick={onBack} variant="outline" className="border-[#628ca2]/40 text-[#628ca2]">
            <ArrowLeft className="mr-2 w-4 h-4" />
            Back to Knowledge Portal
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black pt-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#628ca2]/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}</div>

      <div className="max-w-4xl mx-auto px-8 py-12 relative z-10">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Button
            onClick={onBack}
            variant="outline"
            className="border-[#628ca2]/40 text-[#628ca2] hover:bg-[#628ca2] hover:text-white mb-8"
          >
            <ArrowLeft className="mr-2 w-4 h-4" />
            BACK TO KNOWLEDGE PORTAL
          </Button>
        </motion.div>

        {/* Article Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <Badge className="bg-[#628ca2]/20 text-[#628ca2] border-[#628ca2]/30 border mb-6">
            {article.category}
          </Badge>
          
          <h1 className="text-4xl md:text-5xl font-light tracking-tight mb-6 leading-tight">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-white/60 text-sm mb-8">
            <div className="flex items-center">
              <User className="w-4 h-4 mr-2" />
              {article.author}
            </div>
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-2" />
              {article.date}
            </div>
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-2" />
              {article.readTime}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {article.tags.map((tag, index) => (
              <Badge
                key={index}
                variant="outline"
                className="border-[#628ca2]/30 text-white/60"
              >
                {tag}
              </Badge>
            ))}
          </div>

          <div className="flex gap-4">
            <Button
              variant="outline"
              className="border-[#628ca2]/40 text-[#628ca2] hover:bg-[#628ca2] hover:text-white"
            >
              <Bookmark className="mr-2 w-4 h-4" />
              SAVE
            </Button>
            <Button
              variant="outline"
              className="border-[#628ca2]/40 text-[#628ca2] hover:bg-[#628ca2] hover:text-white"
            >
              <Share2 className="mr-2 w-4 h-4" />
              SHARE
            </Button>
            <Button
              className="bg-[#628ca2] text-white hover:bg-white hover:text-black"
            >
              <Download className="mr-2 w-4 h-4" />
              DOWNLOAD PDF
            </Button>
          </div>
        </motion.div>

        {/* Article Content */}
        <Card className="bg-black/50 border-[#628ca2]/20 mb-12">
          <CardContent className="p-8 md:p-12">
            {/* Introduction */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-12"
            >
              <p className="text-lg text-white/80 font-light leading-relaxed">
                {article.content.introduction}
              </p>
            </motion.div>

            {/* Sections */}
            {article.content.sections.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="mb-10"
              >
                <h2 className="text-2xl font-light text-[#628ca2] mb-4 tracking-wide">
                  {section.heading}
                </h2>
                <p className="text-white/70 font-light leading-relaxed mb-4">
                  {section.content}
                </p>
                {section.points && (
                  <ul className="space-y-3 ml-6">
                    {section.points.map((point, pointIndex) => (
                      <li
                        key={pointIndex}
                        className="text-white/70 font-light leading-relaxed flex items-start"
                      >
                        <span className="text-[#628ca2] mr-3 mt-2 flex-shrink-0">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ))}

            {/* Conclusion */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-12 pt-8 border-t border-[#628ca2]/20"
            >
              <h2 className="text-2xl font-light text-[#628ca2] mb-4 tracking-wide">
                Conclusion
              </h2>
              <p className="text-white/80 font-light leading-relaxed text-lg">
                {article.content.conclusion}
              </p>
            </motion.div>

            {/* Professional Notice */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="mt-12 bg-[#628ca2]/10 border border-[#628ca2]/30 p-6"
            >
              <p className="text-sm text-white/70 font-light leading-relaxed">
                <span className="text-[#628ca2] font-medium">Disclaimer:</span> This article is for informational purposes only and should not be considered as professional tax or legal advice. Tax laws are subject to change, and individual circumstances vary. For personalized guidance on your specific situation, please consult with our professional team.
              </p>
            </motion.div>
          </CardContent>
        </Card>

        {/* Author Bio */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          <Card className="bg-black/50 border-[#628ca2]/20">
            <CardContent className="p-8">
              <h3 className="text-xl font-light text-[#628ca2] mb-4">About the Author</h3>
              <p className="text-white/70 font-light leading-relaxed">
                <span className="font-medium text-white">{article.author}</span> is a practicing Chartered Accountant with extensive experience in taxation, audit, and financial advisory services. With a deep understanding of Indian tax laws and regulations, CA Dinkar Sahni provides professional guidance to individuals and businesses for tax planning and compliance.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
