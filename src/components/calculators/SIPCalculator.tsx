import React, { useState } from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Info, Download, Calculator, PiggyBank } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Alert, AlertDescription } from '../ui/alert';
import { Slider } from '../ui/slider';
import { toast } from 'sonner@2.0.3';

export default function SIPCalculator() {
  const [monthlyInvestment, setMonthlyInvestment] = useState<string>('5000');
  const [expectedReturn, setExpectedReturn] = useState<number>(12);
  const [timePeriod, setTimePeriod] = useState<number>(10);
  
  const [result, setResult] = useState<{
    totalInvestment: number;
    estimatedReturns: number;
    totalValue: number;
    yearWiseData: Array<{
      year: number;
      investment: number;
      returns: number;
      total: number;
    }>;
  } | null>(null);

  const calculateSIP = () => {
    const monthly = parseFloat(monthlyInvestment) || 0;
    const rate = expectedReturn / 100;
    const years = timePeriod;

    if (monthly === 0) {
      toast.error('Please enter monthly investment amount');
      return;
    }

    const totalInvestment = monthly * 12 * years;
    
    // SIP Future Value Formula: P × ((1 + r)^n - 1) / r) × (1 + r)
    const monthlyRate = rate / 12;
    const totalMonths = years * 12;
    
    const futureValue = monthly * (((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate) * (1 + monthlyRate));
    const estimatedReturns = futureValue - totalInvestment;

    // Calculate year-wise data
    const yearWiseData = [];
    for (let year = 1; year <= years; year++) {
      const months = year * 12;
      const yearInvestment = monthly * months;
      const yearFutureValue = monthly * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
      const yearReturns = yearFutureValue - yearInvestment;
      
      yearWiseData.push({
        year,
        investment: Math.round(yearInvestment),
        returns: Math.round(yearReturns),
        total: Math.round(yearFutureValue)
      });
    }

    setResult({
      totalInvestment: Math.round(totalInvestment),
      estimatedReturns: Math.round(estimatedReturns),
      totalValue: Math.round(futureValue),
      yearWiseData
    });

    toast.success('SIP calculation completed!');
  };

  const handleDownload = () => {
    if (!result) return;

    const reportContent = `
SIP INVESTMENT CALCULATION REPORT
Generated: ${new Date().toLocaleDateString('en-IN')}

INVESTMENT DETAILS:
- Monthly Investment: ₹${parseFloat(monthlyInvestment).toLocaleString('en-IN')}
- Expected Return Rate: ${expectedReturn}% p.a.
- Investment Period: ${timePeriod} years

RESULT SUMMARY:
- Total Investment: ₹${result.totalInvestment.toLocaleString('en-IN')}
- Estimated Returns: ₹${result.estimatedReturns.toLocaleString('en-IN')}
- Maturity Value: ₹${result.totalValue.toLocaleString('en-IN')}

YEAR-WISE BREAKDOWN:
${result.yearWiseData.map(data => `
Year ${data.year}:
  Investment: ₹${data.investment.toLocaleString('en-IN')}
  Returns: ₹${data.returns.toLocaleString('en-IN')}
  Total Value: ₹${data.total.toLocaleString('en-IN')}
`).join('\n')}

---
SAHNI & CO. - CHARTERED ACCOUNTANTS
Professional Investment Planning

Note: This is an illustrative calculation. Actual returns may vary based on market conditions.
Past performance is not indicative of future results.
    `.trim();

    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SIP_Calculation_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    toast.success('Report downloaded successfully!');
  };

  const reset = () => {
    setMonthlyInvestment('5000');
    setExpectedReturn(12);
    setTimePeriod(10);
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
          <PiggyBank className="w-8 h-8 text-[#628ca2]" />
        </div>
        <div>
          <h2 className="text-3xl font-light tracking-tight">
            SIP <span className="text-[#628ca2]">CALCULATOR</span>
          </h2>
          <p className="text-white/60 font-light mt-1">
            Calculate Systematic Investment Plan returns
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
            SIP (Systematic Investment Plan) allows you to invest a fixed amount regularly in mutual funds.
            This calculator helps you estimate returns based on your monthly investment and expected rate of return.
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
                INVESTMENT DETAILS
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              {/* Monthly Investment */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="monthlyInvestment" className="text-white/80 font-light">
                    Monthly Investment Amount
                  </Label>
                  <span className="text-[#628ca2] font-light text-lg">
                    ₹{parseFloat(monthlyInvestment || '0').toLocaleString('en-IN')}
                  </span>
                </div>
                <Input
                  id="monthlyInvestment"
                  type="number"
                  placeholder="Enter monthly SIP amount"
                  value={monthlyInvestment}
                  onChange={(e) => setMonthlyInvestment(e.target.value)}
                  className="bg-black/50 border-[#628ca2]/30 text-white"
                />
                <div className="flex items-center justify-between text-xs text-white/50">
                  <span>Min: ₹500</span>
                  <span>Suggested: ₹5,000 - ₹25,000</span>
                </div>
              </div>

              {/* Expected Return Rate */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-white/80 font-light">
                    Expected Return Rate (p.a.)
                  </Label>
                  <span className="text-[#628ca2] font-light text-lg">
                    {expectedReturn}%
                  </span>
                </div>
                <Slider
                  value={[expectedReturn]}
                  onValueChange={(value) => setExpectedReturn(value[0])}
                  min={1}
                  max={30}
                  step={0.5}
                  className="w-full"
                />
                <div className="flex items-center justify-between text-xs text-white/50">
                  <span>1%</span>
                  <span>Conservative: 8-10% | Moderate: 10-12% | Aggressive: 12-15%</span>
                  <span>30%</span>
                </div>
              </div>

              {/* Time Period */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-white/80 font-light">
                    Investment Period (Years)
                  </Label>
                  <span className="text-[#628ca2] font-light text-lg">
                    {timePeriod} years
                  </span>
                </div>
                <Slider
                  value={[timePeriod]}
                  onValueChange={(value) => setTimePeriod(value[0])}
                  min={1}
                  max={40}
                  step={1}
                  className="w-full"
                />
                <div className="flex items-center justify-between text-xs text-white/50">
                  <span>1 year</span>
                  <span>Long-term recommended: 10+ years</span>
                  <span>40 years</span>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex space-x-3 pt-4">
                <Button
                  onClick={calculateSIP}
                  className="flex-1 bg-[#628ca2] text-white hover:bg-white hover:text-black transition-all duration-500"
                >
                  CALCULATE RETURNS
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
              {/* Total Investment */}
              <Card className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 border-blue-500/20">
                <CardContent className="p-8">
                  <h3 className="text-sm text-white/60 font-light mb-2">Total Investment</h3>
                  <div className="text-4xl font-light text-blue-400 mb-2">
                    ₹{result.totalInvestment.toLocaleString('en-IN')}
                  </div>
                  <p className="text-white/60 text-sm font-light">
                    ₹{parseFloat(monthlyInvestment).toLocaleString('en-IN')} × {timePeriod * 12} months
                  </p>
                </CardContent>
              </Card>

              {/* Estimated Returns */}
              <Card className="bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/20">
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-sm text-white/60 font-light">Estimated Returns</h3>
                      <Badge className="bg-green-500/20 text-green-400 border-green-500/30 mt-2">
                        @ {expectedReturn}% p.a.
                      </Badge>
                    </div>
                  </div>
                  <div className="text-4xl font-light text-green-400 mb-2">
                    ₹{result.estimatedReturns.toLocaleString('en-IN')}
                  </div>
                  <p className="text-white/60 text-sm font-light">
                    Wealth generated through compounding
                  </p>
                </CardContent>
              </Card>

              {/* Maturity Value */}
              <Card className="bg-gradient-to-br from-[#628ca2]/10 to-[#628ca2]/5 border-[#628ca2]/20">
                <CardContent className="p-8">
                  <h3 className="text-sm text-white/60 font-light mb-2">Maturity Value</h3>
                  <div className="text-5xl font-light text-[#628ca2] mb-4">
                    ₹{result.totalValue.toLocaleString('en-IN')}
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-6">
                    <div className="p-3 bg-blue-500/10 rounded">
                      <div className="text-xs text-white/60 mb-1">Investment</div>
                      <div className="text-sm text-blue-400 font-light">
                        {((result.totalInvestment / result.totalValue) * 100).toFixed(1)}%
                      </div>
                    </div>
                    <div className="p-3 bg-green-500/10 rounded">
                      <div className="text-xs text-white/60 mb-1">Returns</div>
                      <div className="text-sm text-green-400 font-light">
                        {((result.estimatedReturns / result.totalValue) * 100).toFixed(1)}%
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Download Button */}
              <Button
                onClick={handleDownload}
                variant="outline"
                className="w-full border-[#628ca2]/40 text-[#628ca2] hover:bg-[#628ca2] hover:text-white"
              >
                <Download className="w-4 h-4 mr-2" />
                DOWNLOAD DETAILED REPORT
              </Button>
            </div>
          ) : (
            <Card className="bg-black/50 border-[#628ca2]/20 h-full flex items-center justify-center">
              <CardContent className="text-center py-16">
                <TrendingUp className="w-16 h-16 text-white/20 mx-auto mb-4" />
                <p className="text-white/60 font-light mb-2">Enter investment details</p>
                <p className="text-white/40 text-sm">Adjust the parameters to calculate SIP returns</p>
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
            <h3 className="text-lg font-light mb-4 text-white">Benefits of SIP</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-white/70 font-light">
              <div>
                <strong className="text-white">Power of Compounding:</strong>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>Earn returns on returns</li>
                  <li>Long-term wealth creation</li>
                  <li>Time in market matters</li>
                  <li>Disciplined investing</li>
                </ul>
              </div>
              <div>
                <strong className="text-white">Key Advantages:</strong>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>Rupee cost averaging</li>
                  <li>Start with small amounts</li>
                  <li>Flexible & convenient</li>
                  <li>Professional management</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}