import React, { useState } from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Info, Download, Calculator } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Alert, AlertDescription } from '../ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { toast } from 'sonner@2.0.3';

type AssetType = 'property' | 'equity' | 'mutual-fund' | 'gold' | 'other';
type GainType = 'short-term' | 'long-term';

export default function CapitalGainsCalculator() {
  const [assetType, setAssetType] = useState<AssetType>('property');
  const [purchaseValue, setPurchaseValue] = useState<string>('');
  const [saleValue, setSaleValue] = useState<string>('');
  const [purchaseDate, setPurchaseDate] = useState<string>('');
  const [saleDate, setSaleDate] = useState<string>('');
  const [indexation, setIndexation] = useState<boolean>(true);
  const [purchaseExpenses, setPurchaseExpenses] = useState<string>('');
  const [saleExpenses, setSaleExpenses] = useState<string>('');

  const [result, setResult] = useState<{
    gainType: GainType;
    capitalGain: number;
    indexedCost: number;
    taxRate: number;
    taxAmount: number;
    holdingPeriod: number;
  } | null>(null);

  const getHoldingPeriod = (purchase: string, sale: string): number => {
    const purchaseTime = new Date(purchase).getTime();
    const saleTime = new Date(sale).getTime();
    const diffTime = Math.abs(saleTime - purchaseTime);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.floor(diffDays / 30); // months
  };

  const isLongTerm = (asset: AssetType, months: number): boolean => {
    switch (asset) {
      case 'property':
      case 'gold':
      case 'other':
        return months >= 24;
      case 'equity':
      case 'mutual-fund':
        return months >= 12;
      default:
        return false;
    }
  };

  const getTaxRate = (asset: AssetType, gainType: GainType): number => {
    if (gainType === 'short-term') {
      switch (asset) {
        case 'equity':
        case 'mutual-fund':
          return 15; // STCG on equity
        default:
          return 30; // Added to income and taxed at slab rates (assuming 30% for calculation)
      }
    } else {
      // Long term
      switch (asset) {
        case 'property':
        case 'gold':
        case 'other':
          return indexation ? 20 : 20; // LTCG with indexation
        case 'equity':
        case 'mutual-fund':
          return 10; // LTCG on equity > 1 lakh
        default:
          return 20;
      }
    }
  };

  // Simplified indexation (should use actual CII values in production)
  const getIndexedCost = (purchaseCost: number, purchaseYear: number, saleYear: number): number => {
    // Mock CII values (Cost Inflation Index)
    const mockCII: { [key: number]: number } = {
      2015: 254,
      2016: 264,
      2017: 272,
      2018: 280,
      2019: 289,
      2020: 301,
      2021: 317,
      2022: 331,
      2023: 348,
      2024: 363,
      2025: 380
    };

    const purchaseCII = mockCII[purchaseYear] || 300;
    const saleCII = mockCII[saleYear] || 380;

    return purchaseCost * (saleCII / purchaseCII);
  };

  const calculateGains = () => {
    const purchase = parseFloat(purchaseValue) || 0;
    const sale = parseFloat(saleValue) || 0;
    const purchaseExp = parseFloat(purchaseExpenses) || 0;
    const saleExp = parseFloat(saleExpenses) || 0;

    if (purchase === 0 || sale === 0 || !purchaseDate || !saleDate) {
      toast.error('Please fill in all required fields');
      return;
    }

    const holdingPeriod = getHoldingPeriod(purchaseDate, saleDate);
    const gainType = isLongTerm(assetType, holdingPeriod) ? 'long-term' : 'short-term';

    const totalPurchaseCost = purchase + purchaseExp;
    let adjustedCost = totalPurchaseCost;

    // Apply indexation for long-term gains on property, gold, etc.
    if (gainType === 'long-term' && indexation && (assetType === 'property' || assetType === 'gold' || assetType === 'other')) {
      const purchaseYear = new Date(purchaseDate).getFullYear();
      const saleYear = new Date(saleDate).getFullYear();
      adjustedCost = getIndexedCost(totalPurchaseCost, purchaseYear, saleYear);
    }

    const netSaleValue = sale - saleExp;
    const capitalGain = netSaleValue - adjustedCost;
    const taxRate = getTaxRate(assetType, gainType);
    const taxAmount = (capitalGain > 0 ? capitalGain : 0) * (taxRate / 100);

    setResult({
      gainType,
      capitalGain: Math.round(capitalGain),
      indexedCost: Math.round(adjustedCost),
      taxRate,
      taxAmount: Math.round(taxAmount),
      holdingPeriod
    });

    toast.success('Capital gains calculated successfully!');
  };

  const handleDownload = () => {
    if (!result) return;

    const reportContent = `
CAPITAL GAINS TAX CALCULATION REPORT
Generated: ${new Date().toLocaleDateString('en-IN')}

ASSET DETAILS:
- Asset Type: ${assetType.toUpperCase().replace('-', ' ')}
- Purchase Date: ${new Date(purchaseDate).toLocaleDateString('en-IN')}
- Sale Date: ${new Date(saleDate).toLocaleDateString('en-IN')}
- Holding Period: ${result.holdingPeriod} months

FINANCIAL DETAILS:
- Purchase Value: ₹${parseFloat(purchaseValue).toLocaleString('en-IN')}
- Purchase Expenses: ₹${(parseFloat(purchaseExpenses) || 0).toLocaleString('en-IN')}
- Sale Value: ₹${parseFloat(saleValue).toLocaleString('en-IN')}
- Sale Expenses: ₹${(parseFloat(saleExpenses) || 0).toLocaleString('en-IN')}

CALCULATION:
- Total Acquisition Cost: ₹${(parseFloat(purchaseValue) + (parseFloat(purchaseExpenses) || 0)).toLocaleString('en-IN')}
${result.gainType === 'long-term' && indexation ? `- Indexed Cost of Acquisition: ₹${result.indexedCost.toLocaleString('en-IN')}` : ''}
- Net Sale Consideration: ₹${(parseFloat(saleValue) - (parseFloat(saleExpenses) || 0)).toLocaleString('en-IN')}

RESULT:
- Gain Type: ${result.gainType.toUpperCase().replace('-', ' ')}
- Capital Gain: ₹${result.capitalGain.toLocaleString('en-IN')}
- Tax Rate: ${result.taxRate}%
- Tax Payable: ₹${result.taxAmount.toLocaleString('en-IN')}

---
SAHNI & CO. - CHARTERED ACCOUNTANTS
Professional Tax Computation Report

Note: This is an indicative calculation. Actual tax may vary based on specific circumstances,
exemptions claimed, and applicable tax laws. Please consult a tax professional for accurate advice.
    `.trim();

    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Capital_Gains_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    toast.success('Report downloaded successfully!');
  };

  const reset = () => {
    setAssetType('property');
    setPurchaseValue('');
    setSaleValue('');
    setPurchaseDate('');
    setSaleDate('');
    setIndexation(true);
    setPurchaseExpenses('');
    setSaleExpenses('');
    setResult(null);
  };

  const getAssetInfo = (asset: AssetType) => {
    const info = {
      property: { holding: '24 months', ltcg: '20%', stcg: '30%' },
      equity: { holding: '12 months', ltcg: '10%', stcg: '15%' },
      'mutual-fund': { holding: '12 months', ltcg: '10%', stcg: '15%' },
      gold: { holding: '24 months', ltcg: '20%', stcg: '30%' },
      other: { holding: '24 months', ltcg: '20%', stcg: '30%' }
    };
    return info[asset];
  };

  const assetInfo = getAssetInfo(assetType);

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
          <TrendingUp className="w-8 h-8 text-[#628ca2]" />
        </div>
        <div>
          <h2 className="text-3xl font-light tracking-tight">
            CAPITAL GAINS <span className="text-[#628ca2]">CALCULATOR</span>
          </h2>
          <p className="text-white/60 font-light mt-1">
            Calculate tax on sale of capital assets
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
            Capital gains are categorized as short-term or long-term based on holding period. 
            The tax rate varies by asset type and holding duration. This calculator provides an estimate.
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
                ASSET DETAILS
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Asset Type */}
              <div className="space-y-2">
                <Label className="text-white/80 font-light">Asset Type *</Label>
                <Select value={assetType} onValueChange={(value) => setAssetType(value as AssetType)}>
                  <SelectTrigger className="bg-black/50 border-[#628ca2]/30 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-black border-[#628ca2]/30">
                    <SelectItem value="property">Property/Real Estate</SelectItem>
                    <SelectItem value="equity">Equity Shares (Listed)</SelectItem>
                    <SelectItem value="mutual-fund">Equity Mutual Funds</SelectItem>
                    <SelectItem value="gold">Gold/Jewellery</SelectItem>
                    <SelectItem value="other">Other Assets</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex items-center space-x-4 text-xs text-white/50 mt-2">
                  <div>Long-term: {assetInfo.holding}+</div>
                  <div>LTCG: {assetInfo.ltcg}</div>
                  <div>STCG: {assetInfo.stcg}</div>
                </div>
              </div>

              {/* Purchase Value */}
              <div className="space-y-2">
                <Label htmlFor="purchaseValue" className="text-white/80 font-light">
                  Purchase Value *
                </Label>
                <Input
                  id="purchaseValue"
                  type="number"
                  placeholder="Enter purchase/acquisition value"
                  value={purchaseValue}
                  onChange={(e) => setPurchaseValue(e.target.value)}
                  className="bg-black/50 border-[#628ca2]/30 text-white"
                />
              </div>

              {/* Purchase Date */}
              <div className="space-y-2">
                <Label htmlFor="purchaseDate" className="text-white/80 font-light">
                  Purchase Date *
                </Label>
                <Input
                  id="purchaseDate"
                  type="date"
                  value={purchaseDate}
                  onChange={(e) => setPurchaseDate(e.target.value)}
                  className="bg-black/50 border-[#628ca2]/30 text-white"
                />
              </div>

              {/* Purchase Expenses */}
              <div className="space-y-2">
                <Label htmlFor="purchaseExpenses" className="text-white/80 font-light">
                  Purchase Expenses (Optional)
                </Label>
                <Input
                  id="purchaseExpenses"
                  type="number"
                  placeholder="Brokerage, registration, etc."
                  value={purchaseExpenses}
                  onChange={(e) => setPurchaseExpenses(e.target.value)}
                  className="bg-black/50 border-[#628ca2]/30 text-white"
                />
              </div>

              {/* Sale Value */}
              <div className="space-y-2">
                <Label htmlFor="saleValue" className="text-white/80 font-light">
                  Sale Value *
                </Label>
                <Input
                  id="saleValue"
                  type="number"
                  placeholder="Enter sale consideration"
                  value={saleValue}
                  onChange={(e) => setSaleValue(e.target.value)}
                  className="bg-black/50 border-[#628ca2]/30 text-white"
                />
              </div>

              {/* Sale Date */}
              <div className="space-y-2">
                <Label htmlFor="saleDate" className="text-white/80 font-light">
                  Sale Date *
                </Label>
                <Input
                  id="saleDate"
                  type="date"
                  value={saleDate}
                  onChange={(e) => setSaleDate(e.target.value)}
                  className="bg-black/50 border-[#628ca2]/30 text-white"
                />
              </div>

              {/* Sale Expenses */}
              <div className="space-y-2">
                <Label htmlFor="saleExpenses" className="text-white/80 font-light">
                  Sale Expenses (Optional)
                </Label>
                <Input
                  id="saleExpenses"
                  type="number"
                  placeholder="Brokerage, fees, etc."
                  value={saleExpenses}
                  onChange={(e) => setSaleExpenses(e.target.value)}
                  className="bg-black/50 border-[#628ca2]/30 text-white"
                />
              </div>

              {/* Indexation Toggle (for applicable assets) */}
              {(assetType === 'property' || assetType === 'gold' || assetType === 'other') && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-4 bg-[#628ca2]/5 rounded-lg border border-[#628ca2]/20">
                    <div>
                      <Label className="text-white/80 font-light">Apply Indexation Benefit</Label>
                      <p className="text-xs text-white/50 mt-1">For long-term gains only</p>
                    </div>
                    <button
                      onClick={() => setIndexation(!indexation)}
                      className={`w-12 h-6 rounded-full transition-all duration-300 ${
                        indexation ? 'bg-[#628ca2]' : 'bg-white/20'
                      }`}
                    >
                      <motion.div
                        className="w-5 h-5 bg-white rounded-full"
                        animate={{ x: indexation ? 24 : 2 }}
                        transition={{ duration: 0.2 }}
                      />
                    </button>
                  </div>
                </div>
              )}

              {/* Buttons */}
              <div className="flex space-x-3 pt-4">
                <Button
                  onClick={calculateGains}
                  className="flex-1 bg-[#628ca2] text-white hover:bg-white hover:text-black transition-all duration-500"
                >
                  CALCULATE TAX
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
              {/* Gain Type Badge */}
              <Card className={`${
                result.gainType === 'long-term' 
                  ? 'bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/20' 
                  : 'bg-gradient-to-br from-yellow-500/10 to-yellow-500/5 border-yellow-500/20'
              }`}>
                <CardContent className="p-6">
                  <div className="text-center">
                    <Badge className={`${
                      result.gainType === 'long-term'
                        ? 'bg-green-500/20 text-green-400 border-green-500/30'
                        : 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
                    } text-lg px-4 py-2`}>
                      {result.gainType === 'long-term' ? 'LONG-TERM' : 'SHORT-TERM'} CAPITAL GAIN
                    </Badge>
                    <p className="text-white/60 text-sm mt-3 font-light">
                      Holding Period: {result.holdingPeriod} months
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Capital Gain Amount */}
              <Card className="bg-black/50 border-[#628ca2]/20">
                <CardContent className="p-8">
                  <h3 className="text-sm text-white/60 font-light mb-2">Capital Gain</h3>
                  <div className={`text-4xl font-light mb-2 ${
                    result.capitalGain >= 0 ? 'text-[#628ca2]' : 'text-red-400'
                  }`}>
                    ₹{Math.abs(result.capitalGain).toLocaleString('en-IN')}
                  </div>
                  {result.capitalGain < 0 && (
                    <p className="text-red-400 text-sm font-light">
                      Capital Loss (can be carried forward)
                    </p>
                  )}
                </CardContent>
              </Card>

              {/* Tax Amount */}
              {result.capitalGain > 0 && (
                <Card className="bg-gradient-to-br from-red-500/10 to-red-500/5 border-red-500/20">
                  <CardContent className="p-8">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-sm text-white/60 font-light">Tax Payable</h3>
                        <Badge className="bg-red-500/20 text-red-400 border-red-500/30 mt-2">
                          @ {result.taxRate}%
                        </Badge>
                      </div>
                    </div>
                    <div className="text-4xl font-light text-red-400">
                      ₹{result.taxAmount.toLocaleString('en-IN')}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Calculation Details */}
              <Card className="bg-black/50 border-[#628ca2]/20">
                <CardHeader>
                  <CardTitle className="text-lg font-light text-white flex items-center">
                    <Info className="mr-3 w-5 h-5 text-[#628ca2]" />
                    CALCULATION DETAILS
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-[#628ca2]/5 rounded">
                    <span className="text-white/70 font-light text-sm">Sale Value</span>
                    <span className="text-white font-light">
                      ₹{parseFloat(saleValue).toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-[#628ca2]/5 rounded">
                    <span className="text-white/70 font-light text-sm">
                      {result.gainType === 'long-term' && indexation ? 'Indexed' : ''} Acquisition Cost
                    </span>
                    <span className="text-white font-light">
                      ₹{result.indexedCost.toLocaleString('en-IN')}
                    </span>
                  </div>
                  {(parseFloat(saleExpenses) || 0) > 0 && (
                    <div className="flex items-center justify-between p-3 bg-[#628ca2]/5 rounded">
                      <span className="text-white/70 font-light text-sm">Sale Expenses</span>
                      <span className="text-white font-light">
                        ₹{parseFloat(saleExpenses).toLocaleString('en-IN')}
                      </span>
                    </div>
                  )}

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
                <TrendingUp className="w-16 h-16 text-white/20 mx-auto mb-4" />
                <p className="text-white/60 font-light mb-2">Enter asset details</p>
                <p className="text-white/40 text-sm">Fill in the form to calculate capital gains tax</p>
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
                <strong className="text-white">Exemptions Available:</strong>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>Section 54: Property reinvestment</li>
                  <li>Section 54F: Other assets to property</li>
                  <li>Section 54EC: Specified bonds</li>
                  <li>LTCG up to ₹1 lakh on equity</li>
                </ul>
              </div>
              <div>
                <strong className="text-white">Notes:</strong>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>Indexation uses Cost Inflation Index</li>
                  <li>Losses can offset gains</li>
                  <li>STCG added to income (except equity)</li>
                  <li>Professional advice recommended</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}