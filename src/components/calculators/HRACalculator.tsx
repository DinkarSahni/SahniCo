import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Home, DollarSign, Info, Download, TrendingDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Alert, AlertDescription } from '../ui/alert';
import { toast } from 'sonner@2.0.3';

export default function HRACalculator() {
  const [basicSalary, setBasicSalary] = useState<string>('');
  const [da, setDa] = useState<string>('');
  const [hraReceived, setHraReceived] = useState<string>('');
  const [rentPaid, setRentPaid] = useState<string>('');
  const [cityType, setCityType] = useState<'metro' | 'non-metro'>('metro');
  
  const [result, setResult] = useState<{
    exemptAmount: number;
    taxableAmount: number;
    breakdown: {
      actualHRA: number;
      fiftyPercentRule: number;
      rentMinusTenPercent: number;
    };
  } | null>(null);

  const calculateHRA = () => {
    const basic = parseFloat(basicSalary) || 0;
    const daAmount = parseFloat(da) || 0;
    const hra = parseFloat(hraReceived) || 0;
    const rent = parseFloat(rentPaid) || 0;

    if (basic === 0 || hra === 0 || rent === 0) {
      toast.error('Please fill in all required fields');
      return;
    }

    const basicPlusDA = basic + daAmount;
    const tenPercentOfBasic = basicPlusDA * 0.10;
    const rentMinusTenPercent = rent - tenPercentOfBasic;

    // Three conditions for HRA exemption
    const actualHRA = hra;
    const fiftyOrFortyPercent = cityType === 'metro' ? basicPlusDA * 0.50 : basicPlusDA * 0.40;
    const rentMinusTenPercentRule = rentMinusTenPercent > 0 ? rentMinusTenPercent : 0;

    // Minimum of the three is exempt
    const exemptAmount = Math.min(actualHRA, fiftyOrFortyPercent, rentMinusTenPercentRule);
    const taxableAmount = hra - exemptAmount;

    setResult({
      exemptAmount: Math.max(0, exemptAmount),
      taxableAmount: Math.max(0, taxableAmount),
      breakdown: {
        actualHRA,
        fiftyPercentRule: fiftyOrFortyPercent,
        rentMinusTenPercent: rentMinusTenPercentRule
      }
    });

    toast.success('HRA calculation completed!');
  };

  const handleDownload = () => {
    if (!result) return;
    
    const reportContent = `
HRA EXEMPTION CALCULATION REPORT
Generated: ${new Date().toLocaleDateString('en-IN')}

INPUT DETAILS:
- Basic Salary: ₹${parseFloat(basicSalary).toLocaleString('en-IN')}
- Dearness Allowance: ₹${parseFloat(da || '0').toLocaleString('en-IN')}
- HRA Received: ₹${parseFloat(hraReceived).toLocaleString('en-IN')}
- Rent Paid: ₹${parseFloat(rentPaid).toLocaleString('en-IN')}
- City Type: ${cityType === 'metro' ? 'Metro City' : 'Non-Metro City'}

CALCULATION BREAKDOWN:
1. Actual HRA Received: ₹${result.breakdown.actualHRA.toLocaleString('en-IN')}
2. ${cityType === 'metro' ? '50%' : '40%'} of (Basic + DA): ₹${result.breakdown.fiftyPercentRule.toLocaleString('en-IN')}
3. Rent Paid - 10% of (Basic + DA): ₹${result.breakdown.rentMinusTenPercent.toLocaleString('en-IN')}

RESULT:
HRA Exempt Amount: ₹${result.exemptAmount.toLocaleString('en-IN')}
Taxable HRA Amount: ₹${result.taxableAmount.toLocaleString('en-IN')}

Note: The exempt amount is the minimum of the three values calculated above.

---
SAHNI & CO. - CHARTERED ACCOUNTANTS
Professional Tax Computation Report
    `.trim();

    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `HRA_Calculation_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    toast.success('Report downloaded successfully!');
  };

  const reset = () => {
    setBasicSalary('');
    setDa('');
    setHraReceived('');
    setRentPaid('');
    setCityType('metro');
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
          <Home className="w-8 h-8 text-[#628ca2]" />
        </div>
        <div>
          <h2 className="text-3xl font-light tracking-tight">
            HRA <span className="text-[#628ca2]">CALCULATOR</span>
          </h2>
          <p className="text-white/60 font-light mt-1">
            Calculate your House Rent Allowance exemption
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
            HRA exemption is calculated as the minimum of: (1) Actual HRA received, 
            (2) 50% of salary for metro cities (40% for non-metro), or 
            (3) Rent paid minus 10% of salary. All amounts should be annual figures.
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
                <DollarSign className="mr-3 w-6 h-6 text-[#628ca2]" />
                INPUT DETAILS
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Basic Salary */}
              <div className="space-y-2">
                <Label htmlFor="basicSalary" className="text-white/80 font-light">
                  Basic Salary (Annual) *
                </Label>
                <Input
                  id="basicSalary"
                  type="number"
                  placeholder="Enter annual basic salary"
                  value={basicSalary}
                  onChange={(e) => setBasicSalary(e.target.value)}
                  className="bg-black/50 border-[#628ca2]/30 text-white"
                />
              </div>

              {/* Dearness Allowance */}
              <div className="space-y-2">
                <Label htmlFor="da" className="text-white/80 font-light">
                  Dearness Allowance (Annual)
                </Label>
                <Input
                  id="da"
                  type="number"
                  placeholder="Enter annual DA (if applicable)"
                  value={da}
                  onChange={(e) => setDa(e.target.value)}
                  className="bg-black/50 border-[#628ca2]/30 text-white"
                />
                <p className="text-xs text-white/50">Optional: Include if DA forms part of retirement benefits</p>
              </div>

              {/* HRA Received */}
              <div className="space-y-2">
                <Label htmlFor="hraReceived" className="text-white/80 font-light">
                  HRA Received (Annual) *
                </Label>
                <Input
                  id="hraReceived"
                  type="number"
                  placeholder="Enter annual HRA received"
                  value={hraReceived}
                  onChange={(e) => setHraReceived(e.target.value)}
                  className="bg-black/50 border-[#628ca2]/30 text-white"
                />
              </div>

              {/* Rent Paid */}
              <div className="space-y-2">
                <Label htmlFor="rentPaid" className="text-white/80 font-light">
                  Rent Paid (Annual) *
                </Label>
                <Input
                  id="rentPaid"
                  type="number"
                  placeholder="Enter annual rent paid"
                  value={rentPaid}
                  onChange={(e) => setRentPaid(e.target.value)}
                  className="bg-black/50 border-[#628ca2]/30 text-white"
                />
              </div>

              {/* City Type */}
              <div className="space-y-2">
                <Label className="text-white/80 font-light">City Type *</Label>
                <div className="flex space-x-4">
                  <button
                    onClick={() => setCityType('metro')}
                    className={`flex-1 p-4 border rounded-lg transition-all duration-300 ${
                      cityType === 'metro'
                        ? 'bg-[#628ca2] border-[#628ca2] text-white'
                        : 'bg-black/50 border-[#628ca2]/30 text-white/70 hover:border-[#628ca2]/50'
                    }`}
                  >
                    <div className="text-center">
                      <div className="font-light">Metro City</div>
                      <div className="text-xs mt-1 opacity-70">50% exemption</div>
                    </div>
                  </button>
                  <button
                    onClick={() => setCityType('non-metro')}
                    className={`flex-1 p-4 border rounded-lg transition-all duration-300 ${
                      cityType === 'non-metro'
                        ? 'bg-[#628ca2] border-[#628ca2] text-white'
                        : 'bg-black/50 border-[#628ca2]/30 text-white/70 hover:border-[#628ca2]/50'
                    }`}
                  >
                    <div className="text-center">
                      <div className="font-light">Non-Metro</div>
                      <div className="text-xs mt-1 opacity-70">40% exemption</div>
                    </div>
                  </button>
                </div>
                <p className="text-xs text-white/50">
                  Metro cities: Delhi, Mumbai, Kolkata, Chennai
                </p>
              </div>

              {/* Buttons */}
              <div className="flex space-x-3 pt-4">
                <Button
                  onClick={calculateHRA}
                  className="flex-1 bg-[#628ca2] text-white hover:bg-white hover:text-black transition-all duration-500"
                >
                  CALCULATE HRA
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
              {/* Exempt Amount Card */}
              <Card className="bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/20">
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                        <TrendingDown className="w-6 h-6 text-green-400" />
                      </div>
                      <div>
                        <h3 className="text-sm text-white/60 font-light">HRA Exempt Amount</h3>
                        <Badge className="bg-green-500/20 text-green-400 border-green-500/30 mt-1">
                          Tax-Free
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="text-4xl font-light text-green-400 mb-2">
                    ₹{result.exemptAmount.toLocaleString('en-IN')}
                  </div>
                  <p className="text-white/60 text-sm font-light">
                    This amount is exempt from income tax
                  </p>
                </CardContent>
              </Card>

              {/* Taxable Amount Card */}
              <Card className="bg-gradient-to-br from-red-500/10 to-red-500/5 border-red-500/20">
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center">
                        <DollarSign className="w-6 h-6 text-red-400" />
                      </div>
                      <div>
                        <h3 className="text-sm text-white/60 font-light">Taxable HRA Amount</h3>
                        <Badge className="bg-red-500/20 text-red-400 border-red-500/30 mt-1">
                          Taxable
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="text-4xl font-light text-red-400 mb-2">
                    ₹{result.taxableAmount.toLocaleString('en-IN')}
                  </div>
                  <p className="text-white/60 text-sm font-light">
                    This amount will be added to your taxable income
                  </p>
                </CardContent>
              </Card>

              {/* Calculation Breakdown */}
              <Card className="bg-black/50 border-[#628ca2]/20">
                <CardHeader>
                  <CardTitle className="text-lg font-light text-white flex items-center">
                    <Info className="mr-3 w-5 h-5 text-[#628ca2]" />
                    CALCULATION BREAKDOWN
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-[#628ca2]/5 rounded">
                      <span className="text-white/70 font-light text-sm">1. Actual HRA Received</span>
                      <span className="text-white font-light">
                        ₹{result.breakdown.actualHRA.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-[#628ca2]/5 rounded">
                      <span className="text-white/70 font-light text-sm">
                        2. {cityType === 'metro' ? '50%' : '40%'} of (Basic + DA)
                      </span>
                      <span className="text-white font-light">
                        ₹{result.breakdown.fiftyPercentRule.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-[#628ca2]/5 rounded">
                      <span className="text-white/70 font-light text-sm">
                        3. Rent Paid - 10% of (Basic + DA)
                      </span>
                      <span className="text-white font-light">
                        ₹{result.breakdown.rentMinusTenPercent.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>

                  <Alert className="bg-[#628ca2]/10 border-[#628ca2]/20">
                    <Info className="w-4 h-4 text-[#628ca2]" />
                    <AlertDescription className="text-white/70 font-light text-sm">
                      The exempt amount is the <strong>minimum</strong> of these three values: 
                      ₹{Math.min(
                        result.breakdown.actualHRA,
                        result.breakdown.fiftyPercentRule,
                        result.breakdown.rentMinusTenPercent
                      ).toLocaleString('en-IN')}
                    </AlertDescription>
                  </Alert>

                  <Button
                    onClick={handleDownload}
                    variant="outline"
                    className="w-full border-[#628ca2]/40 text-[#628ca2] hover:bg-[#628ca2] hover:text-white"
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
                <Home className="w-16 h-16 text-white/20 mx-auto mb-4" />
                <p className="text-white/60 font-light mb-2">Enter your details</p>
                <p className="text-white/40 text-sm">Fill in the form and click Calculate to see your HRA exemption</p>
              </CardContent>
            </Card>
          )}
        </motion.div>
      </div>

      {/* Metro Cities Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <Card className="bg-[#628ca2]/10 border-[#628ca2]/20">
          <CardContent className="p-6">
            <h3 className="text-lg font-light mb-4 text-white">Important Notes</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-white/70 font-light">
              <div>
                <strong className="text-white">Metro Cities:</strong>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>Delhi</li>
                  <li>Mumbai</li>
                  <li>Kolkata</li>
                  <li>Chennai</li>
                </ul>
              </div>
              <div>
                <strong className="text-white">Conditions for HRA Exemption:</strong>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>Must be a salaried employee</li>
                  <li>Must actually pay rent</li>
                  <li>Must not own a house in the city of employment</li>
                  <li>Need rent receipts as proof</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}