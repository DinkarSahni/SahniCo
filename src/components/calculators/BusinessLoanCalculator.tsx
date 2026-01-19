import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Building2, Info, Download, Calculator } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Alert, AlertDescription } from '../ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { toast } from 'sonner@2.0.3';

type LoanType = 'term-loan' | 'working-capital' | 'equipment' | 'expansion';

export default function BusinessLoanCalculator() {
  const [loanType, setLoanType] = useState<LoanType>('term-loan');
  const [loanAmount, setLoanAmount] = useState<string>('5000000');
  const [interestRate, setInterestRate] = useState<string>('12');
  const [loanTenure, setLoanTenure] = useState<string>('5');
  const [processingFee, setProcessingFee] = useState<string>('1');
  const [annualRevenue, setAnnualRevenue] = useState<string>('10000000');
  
  const [result, setResult] = useState<{
    monthlyEMI: number;
    totalInterest: number;
    totalAmount: number;
    processingFeeAmount: number;
    eligibility: {
      eligible: boolean;
      maxLoanAmount: number;
      dscr: number;
    };
    taxBenefit: number;
  } | null>(null);

  const calculateLoan = () => {
    const principal = parseFloat(loanAmount) || 0;
    const rate = parseFloat(interestRate) || 0;
    const years = parseFloat(loanTenure) || 0;
    const processingPercent = parseFloat(processingFee) || 0;
    const revenue = parseFloat(annualRevenue) || 0;

    if (principal === 0 || rate === 0 || years === 0) {
      toast.error('Please fill in all required fields');
      return;
    }

    // EMI Calculation
    const monthlyRate = rate / 12 / 100;
    const months = years * 12;
    const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1);
    
    const totalAmount = emi * months;
    const totalInterest = totalAmount - principal;
    const processingFeeAmount = principal * (processingPercent / 100);

    // Eligibility Check
    // Generally, EMI should not exceed 50% of monthly revenue
    // DSCR (Debt Service Coverage Ratio) should be > 1.25
    const monthlyRevenue = revenue / 12;
    const annualDebtService = emi * 12;
    const dscr = (revenue * 0.3) / annualDebtService; // Assuming 30% operating margin
    const eligible = dscr >= 1.25;
    const maxLoanAmount = eligible ? principal : (revenue * 0.3) / (monthlyRate * 12 * (Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1)));

    // Tax Benefit (Interest is tax deductible)
    // Assuming 30% tax rate for businesses
    const taxBenefit = totalInterest * 0.30;

    setResult({
      monthlyEMI: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      totalAmount: Math.round(totalAmount),
      processingFeeAmount: Math.round(processingFeeAmount),
      eligibility: {
        eligible,
        maxLoanAmount: Math.round(maxLoanAmount),
        dscr: parseFloat(dscr.toFixed(2))
      },
      taxBenefit: Math.round(taxBenefit)
    });

    toast.success('Loan calculation completed!');
  };

  const handleDownload = () => {
    if (!result) return;

    const reportContent = `
BUSINESS LOAN CALCULATION REPORT
Generated: ${new Date().toLocaleDateString('en-IN')}

LOAN DETAILS:
- Loan Type: ${loanType.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
- Loan Amount: ₹${parseFloat(loanAmount).toLocaleString('en-IN')}
- Interest Rate: ${interestRate}% p.a.
- Loan Tenure: ${loanTenure} years
- Processing Fee: ${processingFee}%

BUSINESS PROFILE:
- Annual Revenue: ₹${parseFloat(annualRevenue).toLocaleString('en-IN')}

EMI DETAILS:
- Monthly EMI: ₹${result.monthlyEMI.toLocaleString('en-IN')}
- Principal Amount: ₹${parseFloat(loanAmount).toLocaleString('en-IN')}
- Total Interest: ₹${result.totalInterest.toLocaleString('en-IN')}
- Total Payable: ₹${result.totalAmount.toLocaleString('en-IN')}
- Processing Fee: ₹${result.processingFeeAmount.toLocaleString('en-IN')}

ELIGIBILITY ANALYSIS:
- Status: ${result.eligibility.eligible ? 'ELIGIBLE ✓' : 'REVIEW REQUIRED'}
- DSCR (Debt Service Coverage Ratio): ${result.eligibility.dscr}
- Recommended: DSCR should be > 1.25
${!result.eligibility.eligible ? `- Suggested Loan Amount: ₹${result.eligibility.maxLoanAmount.toLocaleString('en-IN')}` : ''}

TAX BENEFITS:
- Interest Tax Deduction: ₹${result.taxBenefit.toLocaleString('en-IN')}
- Effective Interest Cost: ₹${(result.totalInterest - result.taxBenefit).toLocaleString('en-IN')}

RECOMMENDATIONS:
${result.eligibility.eligible ? `
✓ Your business appears eligible for this loan
✓ DSCR is healthy (${result.eligibility.dscr})
✓ Maintain good cash flow management
✓ Ensure timely EMI payments for good credit score
` : `
⚠ Current loan amount may strain cash flow
⚠ Consider reducing loan amount to ₹${result.eligibility.maxLoanAmount.toLocaleString('en-IN')}
⚠ Or extend tenure to reduce EMI burden
⚠ Review business revenue projections
`}

PAYMENT SCHEDULE SUMMARY:
- Total Number of EMIs: ${parseFloat(loanTenure) * 12}
- Annual Debt Service: ₹${(result.monthlyEMI * 12).toLocaleString('en-IN')}
- Total Cost of Loan: ₹${(result.totalAmount + result.processingFeeAmount).toLocaleString('en-IN')}

---
SAHNI & CO. - CHARTERED ACCOUNTANTS
Professional Business Loan Advisory

Note: This is an indicative calculation. Actual loan terms may vary by lender.
Eligibility is subject to credit score, business vintage, and other factors.
Consult with our team for personalized business loan advice.
    `.trim();

    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Business_Loan_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    toast.success('Report downloaded successfully!');
  };

  const reset = () => {
    setLoanType('term-loan');
    setLoanAmount('5000000');
    setInterestRate('12');
    setLoanTenure('5');
    setProcessingFee('1');
    setAnnualRevenue('10000000');
    setResult(null);
  };

  const getLoanTypeInfo = (type: LoanType) => {
    const info = {
      'term-loan': { rate: '10-14%', tenure: '5-7 years', purpose: 'Business expansion, equipment' },
      'working-capital': { rate: '12-15%', tenure: '1-3 years', purpose: 'Day-to-day operations' },
      'equipment': { rate: '11-13%', tenure: '3-5 years', purpose: 'Machinery purchase' },
      'expansion': { rate: '10-14%', tenure: '5-10 years', purpose: 'New location, scaling' }
    };
    return info[type];
  };

  const loanInfo = getLoanTypeInfo(loanType);

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center space-x-4"
      >
        <div className="w-16 h-16 border border-[#628ca2]/30 flex items-center justify-center">
          <Building2 className="w-8 h-8 text-[#628ca2]" />
        </div>
        <div>
          <h2 className="text-3xl font-light tracking-tight">
            BUSINESS LOAN <span className="text-[#628ca2]">CALCULATOR</span>
          </h2>
          <p className="text-white/60 font-light mt-1">
            Calculate business loan EMI and eligibility
          </p>
        </div>
      </motion.div>

      {/* Info Alert */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <Alert className="bg-[#628ca2]/10 border-[#628ca2]/20">
          <Info className="w-4 h-4 text-[#628ca2]" />
          <AlertDescription className="text-white/70 font-light">
            Business loans help fund growth, expansion, and working capital needs. 
            Interest paid on business loans is tax-deductible. Eligibility depends on DSCR, credit score, and business vintage.
          </AlertDescription>
        </Alert>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="bg-black/50 border-[#628ca2]/20">
            <CardHeader>
              <CardTitle className="text-xl font-light text-white flex items-center">
                <Calculator className="mr-3 w-6 h-6 text-[#628ca2]" />
                LOAN DETAILS
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Loan Type */}
              <div className="space-y-2">
                <Label className="text-white/80 font-light">Loan Type *</Label>
                <Select value={loanType} onValueChange={(value) => setLoanType(value as LoanType)}>
                  <SelectTrigger className="bg-black/50 border-[#628ca2]/30 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-black border-[#628ca2]/30">
                    <SelectItem value="term-loan">Term Loan</SelectItem>
                    <SelectItem value="working-capital">Working Capital Loan</SelectItem>
                    <SelectItem value="equipment">Equipment Financing</SelectItem>
                    <SelectItem value="expansion">Business Expansion Loan</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex items-center space-x-4 text-xs text-white/50 mt-2">
                  <div>Rate: {loanInfo.rate}</div>
                  <div>Tenure: {loanInfo.tenure}</div>
                </div>
              </div>

              {/* Loan Amount */}
              <div className="space-y-2">
                <Label htmlFor="loanAmount" className="text-white/80 font-light">
                  Loan Amount Required *
                </Label>
                <Input
                  id="loanAmount"
                  type="number"
                  placeholder="Enter loan amount"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(e.target.value)}
                  className="bg-black/50 border-[#628ca2]/30 text-white"
                />
                <p className="text-xs text-white/50">Typical range: ₹50,000 - ₹50,00,00,000</p>
              </div>

              {/* Interest Rate */}
              <div className="space-y-2">
                <Label htmlFor="interestRate" className="text-white/80 font-light">
                  Interest Rate (% p.a.) *
                </Label>
                <Input
                  id="interestRate"
                  type="number"
                  step="0.1"
                  placeholder="Enter interest rate"
                  value={interestRate}
                  onChange={(e) => setInterestRate(e.target.value)}
                  className="bg-black/50 border-[#628ca2]/30 text-white"
                />
                <p className="text-xs text-white/50">Varies by credit score and business profile</p>
              </div>

              {/* Loan Tenure */}
              <div className="space-y-2">
                <Label htmlFor="loanTenure" className="text-white/80 font-light">
                  Loan Tenure (Years) *
                </Label>
                <Input
                  id="loanTenure"
                  type="number"
                  placeholder="Enter tenure in years"
                  value={loanTenure}
                  onChange={(e) => setLoanTenure(e.target.value)}
                  className="bg-black/50 border-[#628ca2]/30 text-white"
                />
                <p className="text-xs text-white/50">1-10 years depending on loan type</p>
              </div>

              {/* Processing Fee */}
              <div className="space-y-2">
                <Label htmlFor="processingFee" className="text-white/80 font-light">
                  Processing Fee (%)
                </Label>
                <Input
                  id="processingFee"
                  type="number"
                  step="0.1"
                  placeholder="Processing fee percentage"
                  value={processingFee}
                  onChange={(e) => setProcessingFee(e.target.value)}
                  className="bg-black/50 border-[#628ca2]/30 text-white"
                />
                <p className="text-xs text-white/50">Usually 0.5% - 2% of loan amount</p>
              </div>

              {/* Annual Revenue */}
              <div className="space-y-2">
                <Label htmlFor="annualRevenue" className="text-white/80 font-light">
                  Annual Business Revenue *
                </Label>
                <Input
                  id="annualRevenue"
                  type="number"
                  placeholder="Enter annual revenue"
                  value={annualRevenue}
                  onChange={(e) => setAnnualRevenue(e.target.value)}
                  className="bg-black/50 border-[#628ca2]/30 text-white"
                />
                <p className="text-xs text-white/50">Used for eligibility assessment</p>
              </div>

              {/* Buttons */}
              <div className="flex space-x-3 pt-4">
                <Button
                  onClick={calculateLoan}
                  className="flex-1 bg-[#628ca2] text-white hover:bg-white hover:text-black transition-all duration-500"
                >
                  CALCULATE EMI
                </Button>
                <Button
                  onClick={reset}
                  variant="outline"
                  className="border-[#628ca2]/40 text-[#628ca2] hover:bg-[#628ca2] hover:text-white"
                >
                  RESET
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Results Section */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {result ? (
            <div className="space-y-6">
              {/* Eligibility Status */}
              <Card className={`${
                result.eligibility.eligible
                  ? 'bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/20'
                  : 'bg-gradient-to-br from-yellow-500/10 to-yellow-500/5 border-yellow-500/20'
              }`}>
                <CardContent className="p-8">
                  <Badge className={`${
                    result.eligibility.eligible
                      ? 'bg-green-500/20 text-green-400 border-green-500/30'
                      : 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
                  } text-lg px-4 py-2 mb-4`}>
                    {result.eligibility.eligible ? 'ELIGIBLE ✓' : 'REVIEW NEEDED'}
                  </Badge>
                  <div className="space-y-2">
                    <div className="text-sm text-white/60">DSCR (Debt Service Coverage Ratio)</div>
                    <div className="text-3xl font-light text-white">
                      {result.eligibility.dscr}
                    </div>
                    <p className="text-white/60 text-sm font-light">
                      {result.eligibility.eligible 
                        ? 'Healthy debt servicing capacity'
                        : `Consider loan amount up to ₹${result.eligibility.maxLoanAmount.toLocaleString('en-IN')}`
                      }
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Monthly EMI */}
              <Card className="bg-gradient-to-br from-[#628ca2]/10 to-[#628ca2]/5 border-[#628ca2]/20">
                <CardContent className="p-8">
                  <h3 className="text-sm text-white/60 font-light mb-2">Monthly EMI</h3>
                  <div className="text-5xl font-light text-[#628ca2] mb-2">
                    ₹{result.monthlyEMI.toLocaleString('en-IN')}
                  </div>
                  <p className="text-white/60 text-sm font-light">
                    For {loanTenure} years @ {interestRate}% p.a.
                  </p>
                </CardContent>
              </Card>

              {/* Total Interest */}
              <Card className="bg-gradient-to-br from-red-500/10 to-red-500/5 border-red-500/20">
                <CardContent className="p-8">
                  <h3 className="text-sm text-white/60 font-light mb-2">Total Interest</h3>
                  <div className="text-4xl font-light text-red-400 mb-2">
                    ₹{result.totalInterest.toLocaleString('en-IN')}
                  </div>
                  <div className="mt-4 p-3 bg-green-500/10 rounded">
                    <div className="text-xs text-white/60 mb-1">Tax Benefit (30%)</div>
                    <div className="text-sm text-green-400 font-light">
                      -₹{result.taxBenefit.toLocaleString('en-IN')}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Summary */}
              <Card className="bg-black/50 border-[#628ca2]/20">
                <CardHeader>
                  <CardTitle className="text-lg font-light text-white flex items-center">
                    <Info className="mr-3 w-5 h-5 text-[#628ca2]" />
                    LOAN SUMMARY
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-[#628ca2]/5 rounded">
                    <span className="text-white/70 font-light text-sm">Principal Amount</span>
                    <span className="text-white font-light">
                      ₹{parseFloat(loanAmount).toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-[#628ca2]/5 rounded">
                    <span className="text-white/70 font-light text-sm">Processing Fee</span>
                    <span className="text-white font-light">
                      ₹{result.processingFeeAmount.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-[#628ca2]/5 rounded">
                    <span className="text-white/70 font-light text-sm">Total Payable</span>
                    <span className="text-white font-light">
                      ₹{result.totalAmount.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <Button
                    onClick={handleDownload}
                    variant="outline"
                    className="w-full border-[#628ca2]/40 text-[#628ca2] hover:bg-[#628ca2] hover:text-white mt-4"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    DOWNLOAD REPORT
                  </Button>
                </CardContent>
              </Card>
            </div>
          ) : (
            <Card className="bg-black/50 border-[#628ca2]/20 h-full flex items-center justify-center">
              <CardContent className="text-center py-16">
                <Building2 className="w-16 h-16 text-white/20 mx-auto mb-4" />
                <p className="text-white/60 font-light mb-2">Enter loan details</p>
                <p className="text-white/40 text-sm">Fill in the form to calculate business loan EMI</p>
              </CardContent>
            </Card>
          )}
        </motion.div>
      </div>

      {/* Important Notes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <Card className="bg-[#628ca2]/10 border-[#628ca2]/20">
          <CardContent className="p-6">
            <h3 className="text-lg font-light mb-4 text-white">Business Loan Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-white/70 font-light">
              <div>
                <strong className="text-white">Eligibility Criteria:</strong>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>Business vintage: 2+ years</li>
                  <li>Good credit score (700+)</li>
                  <li>DSCR ratio &gt; 1.25</li>
                  <li>Positive cash flow</li>
                </ul>
              </div>
              <div>
                <strong className="text-white">Tax Benefits:</strong>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>Interest is fully tax-deductible</li>
                  <li>Reduces effective interest cost</li>
                  <li>Processing fees deductible</li>
                  <li>Consult CA for optimal structuring</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}