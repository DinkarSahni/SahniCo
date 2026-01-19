import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PieChart, Info, Download, Calculator, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Alert, AlertDescription } from '../ui/alert';
import { Slider } from '../ui/slider';
import { toast } from 'sonner@2.0.3';

export default function RetirementCalculator() {
  const [currentAge, setCurrentAge] = useState<number>(30);
  const [retirementAge, setRetirementAge] = useState<number>(60);
  const [currentSavings, setCurrentSavings] = useState<string>('500000');
  const [monthlySavings, setMonthlySavings] = useState<string>('15000');
  const [expectedReturn, setExpectedReturn] = useState<number>(10);
  const [expectedInflation, setExpectedInflation] = useState<number>(6);
  const [monthlyExpenseAfterRetirement, setMonthlyExpenseAfterRetirement] = useState<string>('50000');
  const [lifeExpectancy, setLifeExpectancy] = useState<number>(80);
  
  const [result, setResult] = useState<{
    yearsToRetirement: number;
    totalSavingsAtRetirement: number;
    currentContribution: number;
    growthFromInvestments: number;
    inflationAdjustedExpense: number;
    requiredCorpus: number;
    surplus: number;
    monthlySavingsRequired: number;
    yearsAfterRetirement: number;
  } | null>(null);

  const calculateRetirement = () => {
    const age = currentAge;
    const retAge = retirementAge;
    const currentSav = parseFloat(currentSavings) || 0;
    const monthly = parseFloat(monthlySavings) || 0;
    const returnRate = expectedReturn / 100;
    const inflationRate = expectedInflation / 100;
    const monthlyExp = parseFloat(monthlyExpenseAfterRetirement) || 0;
    const lifeExp = lifeExpectancy;

    if (age >= retAge) {
      toast.error('Retirement age must be greater than current age');
      return;
    }

    const yearsToRetirement = retAge - age;
    const yearsAfterRetirement = lifeExp - retAge;

    // Calculate total savings at retirement using FV formula
    const monthlyRate = returnRate / 12;
    const months = yearsToRetirement * 12;

    // Future value of current savings
    const fvCurrentSavings = currentSav * Math.pow(1 + returnRate, yearsToRetirement);

    // Future value of monthly SIP
    const fvMonthlySavings = monthly * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));

    const totalSavingsAtRetirement = fvCurrentSavings + fvMonthlySavings;
    const currentContribution = currentSav + (monthly * 12 * yearsToRetirement);
    const growthFromInvestments = totalSavingsAtRetirement - currentContribution;

    // Calculate inflation-adjusted monthly expense
    const inflationAdjustedExpense = monthlyExp * Math.pow(1 + inflationRate, yearsToRetirement);

    // Calculate required corpus using annuity formula
    // Assuming post-retirement return = return rate - inflation rate
    const postRetirementReturn = returnRate - inflationRate;
    const monthlyPostRetirementRate = postRetirementReturn / 12;
    const postRetirementMonths = yearsAfterRetirement * 12;

    // Present value of annuity for monthly expenses
    let requiredCorpus;
    if (monthlyPostRetirementRate > 0) {
      requiredCorpus = inflationAdjustedExpense * ((1 - Math.pow(1 + monthlyPostRetirementRate, -postRetirementMonths)) / monthlyPostRetirementRate);
    } else {
      requiredCorpus = inflationAdjustedExpense * postRetirementMonths;
    }

    const surplus = totalSavingsAtRetirement - requiredCorpus;

    // Calculate monthly savings required if there's a shortfall
    let monthlySavingsRequired = monthly;
    if (surplus < 0) {
      // Calculate required monthly savings to reach the corpus
      const requiredGrowth = requiredCorpus - fvCurrentSavings;
      if (requiredGrowth > 0 && months > 0) {
        monthlySavingsRequired = (requiredGrowth * monthlyRate) / (((Math.pow(1 + monthlyRate, months) - 1)) * (1 + monthlyRate));
      }
    }

    setResult({
      yearsToRetirement,
      totalSavingsAtRetirement: Math.round(totalSavingsAtRetirement),
      currentContribution: Math.round(currentContribution),
      growthFromInvestments: Math.round(growthFromInvestments),
      inflationAdjustedExpense: Math.round(inflationAdjustedExpense),
      requiredCorpus: Math.round(requiredCorpus),
      surplus: Math.round(surplus),
      monthlySavingsRequired: Math.round(monthlySavingsRequired),
      yearsAfterRetirement
    });

    toast.success('Retirement plan calculated!');
  };

  const handleDownload = () => {
    if (!result) return;

    const reportContent = `
RETIREMENT PLANNING REPORT
Generated: ${new Date().toLocaleDateString('en-IN')}

CURRENT SITUATION:
- Current Age: ${currentAge} years
- Retirement Age: ${retirementAge} years
- Years to Retirement: ${result.yearsToRetirement} years
- Life Expectancy: ${lifeExpectancy} years
- Years After Retirement: ${result.yearsAfterRetirement} years

SAVINGS PLAN:
- Current Savings: ₹${parseFloat(currentSavings).toLocaleString('en-IN')}
- Monthly Savings: ₹${parseFloat(monthlySavings).toLocaleString('en-IN')}
- Expected Return: ${expectedReturn}% p.a.
- Expected Inflation: ${expectedInflation}% p.a.

RETIREMENT NEEDS:
- Current Monthly Expense: ₹${parseFloat(monthlyExpenseAfterRetirement).toLocaleString('en-IN')}
- Inflation-Adjusted Expense: ₹${result.inflationAdjustedExpense.toLocaleString('en-IN')}
- Required Retirement Corpus: ₹${result.requiredCorpus.toLocaleString('en-IN')}

PROJECTED SAVINGS:
- Total Contributions: ₹${result.currentContribution.toLocaleString('en-IN')}
- Investment Growth: ₹${result.growthFromInvestments.toLocaleString('en-IN')}
- Total at Retirement: ₹${result.totalSavingsAtRetirement.toLocaleString('en-IN')}

ANALYSIS:
- Surplus/Shortfall: ₹${result.surplus.toLocaleString('en-IN')}
${result.surplus < 0 ? `- Required Monthly Savings: ₹${result.monthlySavingsRequired.toLocaleString('en-IN')}` : '- You are on track for a comfortable retirement!'}

RECOMMENDATIONS:
${result.surplus < 0 ? `
- Increase monthly savings to ₹${result.monthlySavingsRequired.toLocaleString('en-IN')}
- Consider working an additional year or two
- Optimize investment portfolio for better returns
- Review and reduce planned expenses
` : `
- Continue current savings plan
- Review plan annually
- Consider diversification
- Plan for healthcare costs
`}

---
SAHNI & CO. - CHARTERED ACCOUNTANTS
Professional Retirement Planning

Note: This is an illustrative calculation based on assumptions. Actual outcomes may vary.
Consult a financial advisor for personalized retirement planning.
    `.trim();

    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Retirement_Plan_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    toast.success('Report downloaded successfully!');
  };

  const reset = () => {
    setCurrentAge(30);
    setRetirementAge(60);
    setCurrentSavings('500000');
    setMonthlySavings('15000');
    setExpectedReturn(10);
    setExpectedInflation(6);
    setMonthlyExpenseAfterRetirement('50000');
    setLifeExpectancy(80);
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
          <PieChart className="w-8 h-8 text-[#628ca2]" />
        </div>
        <div>
          <h2 className="text-3xl font-light tracking-tight">
            RETIREMENT <span className="text-[#628ca2]">CALCULATOR</span>
          </h2>
          <p className="text-white/60 font-light mt-1">
            Plan your retirement corpus and savings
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
            Retirement planning requires careful consideration of current savings, monthly contributions, expected returns, 
            inflation, and life expectancy. Start early to benefit from compounding.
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
                PLANNING DETAILS
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Age Details */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-white/80 font-light">Current Age</Label>
                  <div className="text-2xl text-[#628ca2] font-light">{currentAge}</div>
                  <Slider
                    value={[currentAge]}
                    onValueChange={(value) => setCurrentAge(value[0])}
                    min={18}
                    max={65}
                    step={1}
                    className="w-full"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-white/80 font-light">Retirement Age</Label>
                  <div className="text-2xl text-[#628ca2] font-light">{retirementAge}</div>
                  <Slider
                    value={[retirementAge]}
                    onValueChange={(value) => setRetirementAge(value[0])}
                    min={40}
                    max={75}
                    step={1}
                    className="w-full"
                  />
                </div>
              </div>

              {/* Life Expectancy */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-white/80 font-light">Life Expectancy</Label>
                  <span className="text-[#628ca2] font-light">{lifeExpectancy} years</span>
                </div>
                <Slider
                  value={[lifeExpectancy]}
                  onValueChange={(value) => setLifeExpectancy(value[0])}
                  min={65}
                  max={100}
                  step={1}
                  className="w-full"
                />
              </div>

              {/* Current Savings */}
              <div className="space-y-2">
                <Label htmlFor="currentSavings" className="text-white/80 font-light">
                  Current Retirement Savings
                </Label>
                <Input
                  id="currentSavings"
                  type="number"
                  placeholder="Enter current savings"
                  value={currentSavings}
                  onChange={(e) => setCurrentSavings(e.target.value)}
                  className="bg-black/50 border-[#628ca2]/30 text-white"
                />
              </div>

              {/* Monthly Savings */}
              <div className="space-y-2">
                <Label htmlFor="monthlySavings" className="text-white/80 font-light">
                  Monthly Savings
                </Label>
                <Input
                  id="monthlySavings"
                  type="number"
                  placeholder="Enter monthly contribution"
                  value={monthlySavings}
                  onChange={(e) => setMonthlySavings(e.target.value)}
                  className="bg-black/50 border-[#628ca2]/30 text-white"
                />
              </div>

              {/* Expected Return */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-white/80 font-light">Expected Return Rate</Label>
                  <span className="text-[#628ca2] font-light">{expectedReturn}% p.a.</span>
                </div>
                <Slider
                  value={[expectedReturn]}
                  onValueChange={(value) => setExpectedReturn(value[0])}
                  min={5}
                  max={20}
                  step={0.5}
                  className="w-full"
                />
              </div>

              {/* Expected Inflation */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-white/80 font-light">Expected Inflation</Label>
                  <span className="text-[#628ca2] font-light">{expectedInflation}% p.a.</span>
                </div>
                <Slider
                  value={[expectedInflation]}
                  onValueChange={(value) => setExpectedInflation(value[0])}
                  min={3}
                  max={12}
                  step={0.5}
                  className="w-full"
                />
              </div>

              {/* Monthly Expense */}
              <div className="space-y-2">
                <Label htmlFor="monthlyExpense" className="text-white/80 font-light">
                  Monthly Expense After Retirement
                </Label>
                <Input
                  id="monthlyExpense"
                  type="number"
                  placeholder="Expected monthly expense"
                  value={monthlyExpenseAfterRetirement}
                  onChange={(e) => setMonthlyExpenseAfterRetirement(e.target.value)}
                  className="bg-black/50 border-[#628ca2]/30 text-white"
                />
                <p className="text-xs text-white/50">In today's value</p>
              </div>

              {/* Buttons */}
              <div className="flex space-x-3 pt-4">
                <Button
                  onClick={calculateRetirement}
                  className="flex-1 bg-[#628ca2] text-white hover:bg-white hover:text-black transition-all duration-500"
                >
                  CALCULATE PLAN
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
              {/* Status Card */}
              <Card className={`${
                result.surplus >= 0
                  ? 'bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/20'
                  : 'bg-gradient-to-br from-red-500/10 to-red-500/5 border-red-500/20'
              }`}>
                <CardContent className="p-8">
                  <Badge className={`${
                    result.surplus >= 0
                      ? 'bg-green-500/20 text-green-400 border-green-500/30'
                      : 'bg-red-500/20 text-red-400 border-red-500/30'
                  } text-lg px-4 py-2 mb-4`}>
                    {result.surplus >= 0 ? 'ON TRACK' : 'ACTION NEEDED'}
                  </Badge>
                  <div className="text-3xl font-light mb-2">
                    <span className={result.surplus >= 0 ? 'text-green-400' : 'text-red-400'}>
                      {result.surplus >= 0 ? 'Surplus: ' : 'Shortfall: '}
                      ₹{Math.abs(result.surplus).toLocaleString('en-IN')}
                    </span>
                  </div>
                  <p className="text-white/60 text-sm font-light">
                    {result.surplus >= 0 
                      ? 'You are on track for retirement!' 
                      : `Increase monthly savings to ₹${result.monthlySavingsRequired.toLocaleString('en-IN')}`
                    }
                  </p>
                </CardContent>
              </Card>

              {/* Total Savings */}
              <Card className="bg-gradient-to-br from-[#628ca2]/10 to-[#628ca2]/5 border-[#628ca2]/20">
                <CardContent className="p-8">
                  <h3 className="text-sm text-white/60 font-light mb-2">Total at Retirement</h3>
                  <div className="text-4xl font-light text-[#628ca2] mb-2">
                    ₹{result.totalSavingsAtRetirement.toLocaleString('en-IN')}
                  </div>
                  <p className="text-white/60 text-sm font-light">
                    After {result.yearsToRetirement} years
                  </p>
                </CardContent>
              </Card>

              {/* Required Corpus */}
              <Card className="bg-black/50 border-[#628ca2]/20">
                <CardContent className="p-8">
                  <h3 className="text-sm text-white/60 font-light mb-2">Required Corpus</h3>
                  <div className="text-4xl font-light text-white mb-2">
                    ₹{result.requiredCorpus.toLocaleString('en-IN')}
                  </div>
                  <p className="text-white/60 text-sm font-light">
                    For {result.yearsAfterRetirement} years after retirement
                  </p>
                </CardContent>
              </Card>

              {/* Breakdown */}
              <Card className="bg-black/50 border-[#628ca2]/20">
                <CardHeader>
                  <CardTitle className="text-lg font-light text-white flex items-center">
                    <TrendingUp className="mr-3 w-5 h-5 text-[#628ca2]" />
                    BREAKDOWN
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-[#628ca2]/5 rounded">
                    <span className="text-white/70 font-light text-sm">Your Contributions</span>
                    <span className="text-white font-light">
                      ₹{result.currentContribution.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-[#628ca2]/5 rounded">
                    <span className="text-white/70 font-light text-sm">Investment Growth</span>
                    <span className="text-green-400 font-light">
                      ₹{result.growthFromInvestments.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-[#628ca2]/5 rounded">
                    <span className="text-white/70 font-light text-sm">Inflation-Adjusted Expense</span>
                    <span className="text-white font-light">
                      ₹{result.inflationAdjustedExpense.toLocaleString('en-IN')}/mo
                    </span>
                  </div>

                  <Button
                    onClick={handleDownload}
                    variant="outline"
                    className="w-full border-[#628ca2]/40 text-[#628ca2] hover:bg-[#628ca2] hover:text-white mt-4"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    DOWNLOAD PLAN
                  </Button>
                </CardContent>
              </Card>
            </div>
          ) : (
            <Card className="bg-black/50 border-[#628ca2]/20 h-full flex items-center justify-center">
              <CardContent className="text-center py-16">
                <PieChart className="w-16 h-16 text-white/20 mx-auto mb-4" />
                <p className="text-white/60 font-light mb-2">Enter your details</p>
                <p className="text-white/40 text-sm">Fill in the form to plan your retirement</p>
              </CardContent>
            </Card>
          )}
        </motion.div>
      </div>

      {/* Tips */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <Card className="bg-[#628ca2]/10 border-[#628ca2]/20">
          <CardContent className="p-6">
            <h3 className="text-lg font-light mb-4 text-white">Retirement Planning Tips</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-white/70 font-light">
              <div>
                <strong className="text-white">Start Early:</strong>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>Benefit from compounding</li>
                  <li>Lower monthly burden</li>
                  <li>More time to adjust</li>
                  <li>Better risk management</li>
                </ul>
              </div>
              <div>
                <strong className="text-white">Key Considerations:</strong>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>Healthcare costs rising</li>
                  <li>Inflation erodes value</li>
                  <li>Diversify investments</li>
                  <li>Review annually</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}