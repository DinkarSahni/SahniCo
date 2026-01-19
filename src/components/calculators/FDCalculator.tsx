import React, { useState } from 'react';
import { motion } from 'motion/react';
import { DollarSign, Info, Download, Calculator } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Alert, AlertDescription } from '../ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { toast } from 'sonner@2.0.3';

type CompoundingFrequency = 'monthly' | 'quarterly' | 'half-yearly' | 'yearly';

export default function FDCalculator() {
  const [principal, setPrincipal] = useState<string>('100000');
  const [interestRate, setInterestRate] = useState<string>('7');
  const [tenure, setTenure] = useState<string>('5');
  const [tenureUnit, setTenureUnit] = useState<'years' | 'months'>('years');
  const [frequency, setFrequency] = useState<CompoundingFrequency>('quarterly');
  
  const [result, setResult] = useState<{
    maturityAmount: number;
    principalAmount: number;
    interestEarned: number;
    monthlyBreakdown: Array<{
      month: number;
      principal: number;
      interest: number;
      total: number;
    }>;
  } | null>(null);

  const getCompoundingFactor = (freq: CompoundingFrequency): number => {
    switch (freq) {
      case 'monthly': return 12;
      case 'quarterly': return 4;
      case 'half-yearly': return 2;
      case 'yearly': return 1;
      default: return 4;
    }
  };

  const calculateFD = () => {
    const p = parseFloat(principal) || 0;
    const r = parseFloat(interestRate) || 0;
    const t = parseFloat(tenure) || 0;

    if (p === 0 || r === 0 || t === 0) {
      toast.error('Please fill in all fields');
      return;
    }

    const tenureInYears = tenureUnit === 'months' ? t / 12 : t;
    const n = getCompoundingFactor(frequency);

    // Compound Interest Formula: A = P(1 + r/n)^(nt)
    const maturityAmount = p * Math.pow(1 + (r / 100) / n, n * tenureInYears);
    const interestEarned = maturityAmount - p;

    // Calculate monthly breakdown
    const totalMonths = Math.round(tenureInYears * 12);
    const monthlyBreakdown = [];
    
    for (let month = 1; month <= Math.min(totalMonths, 60); month++) {
      const monthsInYears = month / 12;
      const monthAmount = p * Math.pow(1 + (r / 100) / n, n * monthsInYears);
      const monthInterest = monthAmount - p;
      
      monthlyBreakdown.push({
        month,
        principal: Math.round(p),
        interest: Math.round(monthInterest),
        total: Math.round(monthAmount)
      });
    }

    setResult({
      maturityAmount: Math.round(maturityAmount),
      principalAmount: Math.round(p),
      interestEarned: Math.round(interestEarned),
      monthlyBreakdown
    });

    toast.success('FD calculation completed!');
  };

  const handleDownload = () => {
    if (!result) return;

    const reportContent = `
FIXED DEPOSIT CALCULATION REPORT
Generated: ${new Date().toLocaleDateString('en-IN')}

DEPOSIT DETAILS:
- Principal Amount: ₹${result.principalAmount.toLocaleString('en-IN')}
- Interest Rate: ${interestRate}% p.a.
- Tenure: ${tenure} ${tenureUnit}
- Compounding Frequency: ${frequency.charAt(0).toUpperCase() + frequency.slice(1)}

MATURITY DETAILS:
- Principal Amount: ₹${result.principalAmount.toLocaleString('en-IN')}
- Interest Earned: ₹${result.interestEarned.toLocaleString('en-IN')}
- Maturity Amount: ₹${result.maturityAmount.toLocaleString('en-IN')}

MONTHLY BREAKDOWN (First ${Math.min(result.monthlyBreakdown.length, 12)} months):
${result.monthlyBreakdown.slice(0, 12).map(data => `
Month ${data.month}:
  Principal: ₹${data.principal.toLocaleString('en-IN')}
  Interest Earned: ₹${data.interest.toLocaleString('en-IN')}
  Total Value: ₹${data.total.toLocaleString('en-IN')}
`).join('\n')}

---
SAHNI & CO. - CHARTERED ACCOUNTANTS
Professional Financial Planning

Note: This is an illustrative calculation. Actual returns may vary based on bank/institution terms.
Interest is compounded ${frequency}. TDS may apply on interest earned.
    `.trim();

    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `FD_Calculation_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    toast.success('Report downloaded successfully!');
  };

  const reset = () => {
    setPrincipal('100000');
    setInterestRate('7');
    setTenure('5');
    setTenureUnit('years');
    setFrequency('quarterly');
    setResult(null);
  };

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
          <DollarSign className="w-8 h-8 text-[#628ca2]" />
        </div>
        <div>
          <h2 className="text-3xl font-light tracking-tight">
            FIXED DEPOSIT <span className="text-[#628ca2]">CALCULATOR</span>
          </h2>
          <p className="text-white/60 font-light mt-1">
            Calculate FD maturity amount and interest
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
            Fixed Deposits are safe investment instruments offering guaranteed returns. 
            Interest is compounded at regular intervals. TDS may be deducted if interest exceeds ₹40,000 (₹50,000 for senior citizens).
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
                DEPOSIT DETAILS
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Principal Amount */}
              <div className="space-y-2">
                <Label htmlFor="principal" className="text-white/80 font-light">
                  Principal Amount *
                </Label>
                <Input
                  id="principal"
                  type="number"
                  placeholder="Enter deposit amount"
                  value={principal}
                  onChange={(e) => setPrincipal(e.target.value)}
                  className="bg-black/50 border-[#628ca2]/30 text-white"
                />
                <p className="text-xs text-white/50">Minimum: ₹1,000 | Maximum: No limit</p>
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
                  placeholder="Enter annual interest rate"
                  value={interestRate}
                  onChange={(e) => setInterestRate(e.target.value)}
                  className="bg-black/50 border-[#628ca2]/30 text-white"
                />
                <p className="text-xs text-white/50">Current rates: 5% - 8% (varies by bank)</p>
              </div>

              {/* Tenure */}
              <div className="space-y-2">
                <Label htmlFor="tenure" className="text-white/80 font-light">
                  Tenure *
                </Label>
                <div className="flex space-x-2">
                  <Input
                    id="tenure"
                    type="number"
                    placeholder="Enter tenure"
                    value={tenure}
                    onChange={(e) => setTenure(e.target.value)}
                    className="bg-black/50 border-[#628ca2]/30 text-white flex-1"
                  />
                  <Select value={tenureUnit} onValueChange={(value) => setTenureUnit(value as 'years' | 'months')}>
                    <SelectTrigger className="bg-black/50 border-[#628ca2]/30 text-white w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-black border-[#628ca2]/30">
                      <SelectItem value="years">Years</SelectItem>
                      <SelectItem value="months">Months</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <p className="text-xs text-white/50">Minimum: 7 days | Maximum: 10 years</p>
              </div>

              {/* Compounding Frequency */}
              <div className="space-y-2">
                <Label className="text-white/80 font-light">Compounding Frequency *</Label>
                <Select value={frequency} onValueChange={(value) => setFrequency(value as CompoundingFrequency)}>
                  <SelectTrigger className="bg-black/50 border-[#628ca2]/30 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-black border-[#628ca2]/30">
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="quarterly">Quarterly</SelectItem>
                    <SelectItem value="half-yearly">Half-Yearly</SelectItem>
                    <SelectItem value="yearly">Yearly</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-white/50">Higher frequency = Higher returns</p>
              </div>

              {/* Buttons */}
              <div className="flex space-x-3 pt-4">
                <Button
                  onClick={calculateFD}
                  className="flex-1 bg-[#628ca2] text-white hover:bg-white hover:text-black transition-all duration-500"
                >
                  CALCULATE MATURITY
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
              {/* Maturity Amount */}
              <Card className="bg-gradient-to-br from-[#628ca2]/10 to-[#628ca2]/5 border-[#628ca2]/20">
                <CardContent className="p-8">
                  <h3 className="text-sm text-white/60 font-light mb-2">Maturity Amount</h3>
                  <div className="text-5xl font-light text-[#628ca2] mb-4">
                    ₹{result.maturityAmount.toLocaleString('en-IN')}
                  </div>
                  <p className="text-white/60 text-sm font-light">
                    On maturity after {tenure} {tenureUnit}
                  </p>
                </CardContent>
              </Card>

              {/* Principal Amount */}
              <Card className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 border-blue-500/20">
                <CardContent className="p-8">
                  <h3 className="text-sm text-white/60 font-light mb-2">Principal Amount</h3>
                  <div className="text-4xl font-light text-blue-400 mb-2">
                    ₹{result.principalAmount.toLocaleString('en-IN')}
                  </div>
                  <p className="text-white/60 text-sm font-light">
                    Initial deposit amount
                  </p>
                </CardContent>
              </Card>

              {/* Interest Earned */}
              <Card className="bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/20">
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-sm text-white/60 font-light">Interest Earned</h3>
                      <Badge className="bg-green-500/20 text-green-400 border-green-500/30 mt-2">
                        @ {interestRate}% p.a.
                      </Badge>
                    </div>
                  </div>
                  <div className="text-4xl font-light text-green-400 mb-2">
                    ₹{result.interestEarned.toLocaleString('en-IN')}
                  </div>
                  <p className="text-white/60 text-sm font-light">
                    Compounded {frequency}
                  </p>
                </CardContent>
              </Card>

              {/* Breakdown */}
              <Card className="bg-black/50 border-[#628ca2]/20">
                <CardHeader>
                  <CardTitle className="text-lg font-light text-white flex items-center">
                    <Info className="mr-3 w-5 h-5 text-[#628ca2]" />
                    BREAKDOWN
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-[#628ca2]/5 rounded">
                    <span className="text-white/70 font-light text-sm">Principal</span>
                    <span className="text-white font-light">
                      {((result.principalAmount / result.maturityAmount) * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-[#628ca2]/5 rounded">
                    <span className="text-white/70 font-light text-sm">Interest</span>
                    <span className="text-white font-light">
                      {((result.interestEarned / result.maturityAmount) * 100).toFixed(1)}%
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
                <DollarSign className="w-16 h-16 text-white/20 mx-auto mb-4" />
                <p className="text-white/60 font-light mb-2">Enter deposit details</p>
                <p className="text-white/40 text-sm">Fill in the form to calculate FD maturity</p>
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
            <h3 className="text-lg font-light mb-4 text-white">Important Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-white/70 font-light">
              <div>
                <strong className="text-white">Key Features:</strong>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>Guaranteed returns</li>
                  <li>Safe & secure investment</li>
                  <li>Flexible tenure options</li>
                  <li>Senior citizen benefits (extra 0.5%)</li>
                </ul>
              </div>
              <div>
                <strong className="text-white">Tax Implications:</strong>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>TDS: 10% if interest &gt; ₹40,000</li>
                  <li>Senior citizens: ₹50,000 limit</li>
                  <li>Interest taxable as per slab</li>
                  <li>5-year FD eligible for 80C deduction</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}