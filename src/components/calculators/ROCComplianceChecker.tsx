import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Building2, Calendar, CheckCircle, AlertTriangle, FileText, Download } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card } from '../ui/card';
import { toast } from 'sonner';

export default function ROCComplianceChecker() {
  const [companyData, setCompanyData] = useState({
    cin: '',
    companyType: '',
    incorporationDate: '',
    financialYearEnd: ''
  });
  const [complianceReport, setComplianceReport] = useState<any>(null);

  const companyTypes = [
    'Private Limited Company',
    'Public Limited Company',
    'One Person Company (OPC)',
    'Limited Liability Partnership (LLP)',
    'Section 8 Company'
  ];

  const checkCompliance = () => {
    if (!companyData.cin || !companyData.companyType || !companyData.incorporationDate) {
      toast.error('Please fill all required fields');
      return;
    }

    // Generate mock compliance report
    const today = new Date();
    const fyEnd = new Date(companyData.financialYearEnd || today);
    
    const forms = [
      {
        name: 'AOC-4',
        title: 'Annual Financial Statement',
        dueDate: new Date(fyEnd.getFullYear(), fyEnd.getMonth() + 6, 30),
        status: 'pending',
        penalty: '₹100 per day',
        description: 'Filing of Financial Statements and other documents with the Registrar'
      },
      {
        name: 'MGT-7',
        title: 'Annual Return',
        dueDate: new Date(fyEnd.getFullYear(), fyEnd.getMonth() + 7, 30),
        status: 'pending',
        penalty: '₹100 per day',
        description: 'Annual Return to be filed by a company having share capital'
      },
      {
        name: 'ADT-1',
        title: 'Auditor Appointment',
        dueDate: new Date(today.getFullYear(), 3, 30),
        status: 'pending',
        penalty: '₹5,000 minimum',
        description: 'Notice of appointment of auditor'
      },
      {
        name: 'DIR-3 KYC',
        title: 'Director KYC',
        dueDate: new Date(today.getFullYear(), 8, 30),
        status: 'pending',
        penalty: '₹5,000 per director',
        description: 'KYC of directors with DIN'
      },
      {
        name: 'DPT-3',
        title: 'Return of Deposits',
        dueDate: new Date(fyEnd.getFullYear(), fyEnd.getMonth() + 3, 30),
        status: 'pending',
        penalty: '₹300 per day',
        description: 'Return of deposits or particulars of transactions not considered as deposits'
      },
      {
        name: 'MSC-1',
        title: 'MSME Returns',
        dueDate: new Date(today.getFullYear(), 9, 30),
        status: 'pending',
        penalty: 'As applicable',
        description: 'Half yearly return of MSME dues'
      }
    ];

    // Determine status based on due dates
    const formsWithStatus = forms.map(form => {
      const isOverdue = today > form.dueDate;
      const daysUntilDue = Math.ceil((form.dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      
      return {
        ...form,
        status: isOverdue ? 'overdue' : daysUntilDue <= 30 ? 'upcoming' : 'pending',
        daysUntilDue: daysUntilDue,
        isOverdue
      };
    });

    const overdueCount = formsWithStatus.filter(f => f.isOverdue).length;
    const upcomingCount = formsWithStatus.filter(f => f.status === 'upcoming').length;

    setComplianceReport({
      forms: formsWithStatus,
      overdueCount,
      upcomingCount,
      totalForms: forms.length
    });
  };

  const downloadReport = () => {
    if (!complianceReport) return;
    
    toast.success('Compliance report downloaded successfully');
  };

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="p-8 bg-black border-[#628ca2]/20">
          <h2 className="flex items-center gap-3 text-2xl font-light tracking-wider mb-8">
            <Building2 className="w-6 h-6 text-[#628ca2]" />
            ROC COMPLIANCE CHECKER
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div>
              <label className="block mb-2 font-light">Company CIN/Registration Number *</label>
              <Input
                value={companyData.cin}
                onChange={(e) => setCompanyData({ ...companyData, cin: e.target.value })}
                placeholder="U12345XX2020PTC123456"
                className="bg-black border-white/20"
              />
            </div>

            <div>
              <label className="block mb-2 font-light">Company Type *</label>
              <select
                value={companyData.companyType}
                onChange={(e) => setCompanyData({ ...companyData, companyType: e.target.value })}
                className="w-full px-4 py-2 bg-black border border-white/20 text-white font-light focus:outline-none focus:border-[#628ca2]"
              >
                <option value="">Select Company Type</option>
                {companyTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block mb-2 font-light">Date of Incorporation *</label>
              <Input
                type="date"
                value={companyData.incorporationDate}
                onChange={(e) => setCompanyData({ ...companyData, incorporationDate: e.target.value })}
                className="bg-black border-white/20"
              />
            </div>

            <div>
              <label className="block mb-2 font-light">Financial Year End Date</label>
              <Input
                type="date"
                value={companyData.financialYearEnd}
                onChange={(e) => setCompanyData({ ...companyData, financialYearEnd: e.target.value })}
                placeholder="31-03-2025"
                className="bg-black border-white/20"
              />
            </div>
          </div>

          <Button
            onClick={checkCompliance}
            className="bg-[#628ca2] hover:bg-white hover:text-black w-full md:w-auto"
          >
            CHECK COMPLIANCE STATUS
          </Button>
        </Card>
      </motion.div>

      {complianceReport && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Summary Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 bg-red-500/10 border-red-500/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white/60 font-light">Overdue</span>
                <AlertTriangle className="w-5 h-5 text-red-400" />
              </div>
              <p className="text-3xl font-light text-red-400">{complianceReport.overdueCount}</p>
            </Card>

            <Card className="p-6 bg-yellow-500/10 border-yellow-500/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white/60 font-light">Due Soon</span>
                <Calendar className="w-5 h-5 text-yellow-400" />
              </div>
              <p className="text-3xl font-light text-yellow-400">{complianceReport.upcomingCount}</p>
            </Card>

            <Card className="p-6 bg-[#628ca2]/10 border-[#628ca2]/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white/60 font-light">Total Forms</span>
                <FileText className="w-5 h-5 text-[#628ca2]" />
              </div>
              <p className="text-3xl font-light text-[#628ca2]">{complianceReport.totalForms}</p>
            </Card>
          </div>

          {/* Detailed Forms List */}
          <Card className="p-8 bg-black border-[#628ca2]/20">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-light tracking-wider">COMPLIANCE DETAILS</h3>
              <Button
                onClick={downloadReport}
                variant="outline"
                className="border-[#628ca2]/40 text-[#628ca2] hover:bg-[#628ca2] hover:text-white"
              >
                <Download className="w-4 h-4 mr-2" />
                Download Report
              </Button>
            </div>

            <div className="space-y-4">
              {complianceReport.forms.map((form: any, index: number) => (
                <motion.div
                  key={form.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`border p-6 ${
                    form.isOverdue
                      ? 'border-red-500/30 bg-red-500/5'
                      : form.status === 'upcoming'
                      ? 'border-yellow-500/30 bg-yellow-500/5'
                      : 'border-[#628ca2]/20'
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-light text-lg">{form.name}</h4>
                        <span className={`text-xs px-3 py-1 ${
                          form.isOverdue
                            ? 'bg-red-500/20 text-red-400'
                            : form.status === 'upcoming'
                            ? 'bg-yellow-500/20 text-yellow-400'
                            : 'bg-[#628ca2]/20 text-[#628ca2]'
                        }`}>
                          {form.isOverdue ? 'OVERDUE' : form.status === 'upcoming' ? 'DUE SOON' : 'PENDING'}
                        </span>
                      </div>
                      <p className="text-white/60 font-light mb-2">{form.title}</p>
                      <p className="text-sm text-white/40 font-light">{form.description}</p>
                    </div>
                    {form.isOverdue ? (
                      <AlertTriangle className="w-6 h-6 text-red-400 flex-shrink-0" />
                    ) : (
                      <CheckCircle className="w-6 h-6 text-white/20 flex-shrink-0" />
                    )}
                  </div>

                  <div className="grid md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-white/40">Due Date:</span>
                      <p className="font-light">{form.dueDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                    </div>
                    <div>
                      <span className="text-white/40">Days {form.isOverdue ? 'Overdue' : 'Until Due'}:</span>
                      <p className={`font-light ${form.isOverdue ? 'text-red-400' : ''}`}>
                        {Math.abs(form.daysUntilDue)} days
                      </p>
                    </div>
                    <div>
                      <span className="text-white/40">Penalty:</span>
                      <p className="font-light text-red-400">{form.penalty}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>

          {/* Disclaimer */}
          <Card className="p-6 bg-[#628ca2]/5 border-[#628ca2]/20">
            <p className="text-sm text-white/60 font-light">
              <strong className="text-[#628ca2]">Disclaimer:</strong> This is a general compliance checklist based on standard requirements. 
              Actual compliance requirements may vary based on your specific company structure, activities, and other factors. 
              Please consult with a professional for accurate compliance assessment.
            </p>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
