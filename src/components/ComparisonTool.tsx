import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, X, Calculator, TrendingUp, TrendingDown, Download } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner@2.0.3';

interface Scenario {
  id: string;
  name: string;
  income: number;
  deductions: number;
  investments: number;
  taxRegime: 'old' | 'new';
}

export default function ComparisonTool() {
  const [scenarios, setScenarios] = useState<Scenario[]>([
    {
      id: '1',
      name: 'Scenario 1',
      income: 800000,
      deductions: 150000,
      investments: 50000,
      taxRegime: 'old'
    },
    {
      id: '2',
      name: 'Scenario 2',
      income: 800000,
      deductions: 0,
      investments: 0,
      taxRegime: 'new'
    }
  ]);

  const calculateTax = (scenario: Scenario) => {
    let taxableIncome = scenario.income;
    let tax = 0;

    if (scenario.taxRegime === 'old') {
      // Old regime with deductions
      taxableIncome -= scenario.deductions + scenario.investments;
      
      if (taxableIncome <= 250000) tax = 0;
      else if (taxableIncome <= 500000) tax = (taxableIncome - 250000) * 0.05;
      else if (taxableIncome <= 1000000) tax = 12500 + (taxableIncome - 500000) * 0.20;
      else tax = 112500 + (taxableIncome - 1000000) * 0.30;
    } else {
      // New regime without deductions
      taxableIncome -= 50000; // Standard deduction
      
      if (taxableIncome <= 300000) tax = 0;
      else if (taxableIncome <= 600000) tax = (taxableIncome - 300000) * 0.05;
      else if (taxableIncome <= 900000) tax = 15000 + (taxableIncome - 600000) * 0.10;
      else if (taxableIncome <= 1200000) tax = 45000 + (taxableIncome - 900000) * 0.15;
      else if (taxableIncome <= 1500000) tax = 90000 + (taxableIncome - 1200000) * 0.20;
      else tax = 150000 + (taxableIncome - 1500000) * 0.30;
    }

    // Add 4% cess
    tax = tax * 1.04;

    return {
      taxableIncome,
      tax: Math.round(tax),
      effectiveRate: ((tax / scenario.income) * 100).toFixed(2),
      postTaxIncome: scenario.income - Math.round(tax)
    };
  };

  const addScenario = () => {
    if (scenarios.length >= 4) {
      toast.error('Maximum 4 scenarios allowed');
      return;
    }

    const newScenario: Scenario = {
      id: Date.now().toString(),
      name: `Scenario ${scenarios.length + 1}`,
      income: 800000,
      deductions: 0,
      investments: 0,
      taxRegime: 'new'
    };

    setScenarios([...scenarios, newScenario]);
  };

  const removeScenario = (id: string) => {
    if (scenarios.length <= 1) {
      toast.error('At least one scenario is required');
      return;
    }
    setScenarios(scenarios.filter(s => s.id !== id));
  };

  const updateScenario = (id: string, field: keyof Scenario, value: any) => {
    setScenarios(scenarios.map(s => 
      s.id === id ? { ...s, [field]: value } : s
    ));
  };

  const results = scenarios.map(scenario => ({
    scenario,
    ...calculateTax(scenario)
  }));

  const bestScenario = results.reduce((best, current) => 
    current.tax < best.tax ? current : best
  );

  const exportComparison = () => {
    toast.success('Comparison exported! (Demo)');
  };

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
              <Calculator className="w-10 h-10 text-white" />
            </div>
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl mb-6 tracking-wider">
            TAX <span className="text-[#628ca2]">COMPARISON</span>
          </h1>
          <p className="text-xl text-white/60 max-w-3xl mx-auto leading-relaxed">
            Compare multiple tax scenarios side-by-side to find the most tax-efficient option.
          </p>
        </motion.div>

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <Button
            onClick={addScenario}
            disabled={scenarios.length >= 4}
            className="bg-gradient-to-r from-[#628ca2] to-[#527a8a] hover:from-white hover:to-white hover:text-black"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add Scenario
          </Button>
          <Button
            onClick={exportComparison}
            variant="outline"
            className="border-[#628ca2]/40 text-[#628ca2] hover:bg-[#628ca2]/10"
          >
            <Download className="w-5 h-5 mr-2" />
            Export Comparison
          </Button>
        </div>

        {/* Scenarios Grid */}
        <div className={`grid grid-cols-1 ${scenarios.length === 1 ? 'lg:grid-cols-1 max-w-2xl mx-auto' : scenarios.length === 2 ? 'lg:grid-cols-2' : scenarios.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2 xl:grid-cols-4'} gap-6 mb-12`}>
          {scenarios.map((scenario, index) => {
            const result = results[index];
            const isBest = scenario.id === bestScenario.scenario.id;

            return (
              <motion.div
                key={scenario.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`bg-white/5 border rounded-2xl p-6 relative ${
                  isBest ? 'border-[#628ca2] shadow-lg shadow-[#628ca2]/20' : 'border-[#628ca2]/20'
                }`}
              >
                {/* Best Badge */}
                {isBest && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#628ca2] px-4 py-1 rounded-full text-sm">
                    ⭐ Best Option
                  </div>
                )}

                {/* Remove Button */}
                {scenarios.length > 1 && (
                  <button
                    onClick={() => removeScenario(scenario.id)}
                    className="absolute top-4 right-4 text-white/40 hover:text-red-400 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}

                {/* Scenario Name */}
                <Input
                  value={scenario.name}
                  onChange={(e) => updateScenario(scenario.id, 'name', e.target.value)}
                  className="bg-black border-[#628ca2]/20 mb-6 text-center text-lg"
                />

                {/* Inputs */}
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-white/60 text-sm mb-2">Annual Income</label>
                    <Input
                      type="number"
                      value={scenario.income}
                      onChange={(e) => updateScenario(scenario.id, 'income', Number(e.target.value))}
                      className="bg-black border-[#628ca2]/20"
                    />
                  </div>

                  <div>
                    <label className="block text-white/60 text-sm mb-2">Tax Regime</label>
                    <Select
                      value={scenario.taxRegime}
                      onValueChange={(value: 'old' | 'new') => updateScenario(scenario.id, 'taxRegime', value)}
                    >
                      <SelectTrigger className="bg-black border-[#628ca2]/20">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="old">Old Regime</SelectItem>
                        <SelectItem value="new">New Regime</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {scenario.taxRegime === 'old' && (
                    <>
                      <div>
                        <label className="block text-white/60 text-sm mb-2">Deductions (80C, etc.)</label>
                        <Input
                          type="number"
                          value={scenario.deductions}
                          onChange={(e) => updateScenario(scenario.id, 'deductions', Number(e.target.value))}
                          className="bg-black border-[#628ca2]/20"
                        />
                      </div>

                      <div>
                        <label className="block text-white/60 text-sm mb-2">Other Investments</label>
                        <Input
                          type="number"
                          value={scenario.investments}
                          onChange={(e) => updateScenario(scenario.id, 'investments', Number(e.target.value))}
                          className="bg-black border-[#628ca2]/20"
                        />
                      </div>
                    </>
                  )}
                </div>

                {/* Results */}
                <div className="border-t border-[#628ca2]/20 pt-6 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-white/60">Taxable Income:</span>
                    <span className="text-white">₹{result.taxableIncome.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-white/80">Tax Liability:</span>
                    <span className="text-[#628ca2]">₹{result.tax.toLocaleString()}</span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-white/60">Effective Rate:</span>
                    <span className="text-white">{result.effectiveRate}%</span>
                  </div>

                  <div className="flex justify-between items-center pt-3 border-t border-[#628ca2]/10">
                    <span className="text-white/80">Post-Tax Income:</span>
                    <span className="text-white">₹{result.postTaxIncome.toLocaleString()}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Comparison Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-gradient-to-br from-[#628ca2]/10 to-[#527a8a]/10 border border-[#628ca2]/20 rounded-2xl p-8"
        >
          <h2 className="text-2xl md:text-3xl mb-8 tracking-wider text-center">
            Comparison <span className="text-[#628ca2]">Summary</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Lowest Tax */}
            <div className="bg-black/30 rounded-xl p-6 text-center">
              <TrendingDown className="w-8 h-8 text-green-400 mx-auto mb-3" />
              <p className="text-white/60 mb-2">Lowest Tax</p>
              <p className="text-2xl text-[#628ca2] mb-1">₹{bestScenario.tax.toLocaleString()}</p>
              <p className="text-sm text-white/40">{bestScenario.scenario.name}</p>
            </div>

            {/* Highest Tax */}
            <div className="bg-black/30 rounded-xl p-6 text-center">
              <TrendingUp className="w-8 h-8 text-red-400 mx-auto mb-3" />
              <p className="text-white/60 mb-2">Highest Tax</p>
              <p className="text-2xl text-red-400 mb-1">
                ₹{Math.max(...results.map(r => r.tax)).toLocaleString()}
              </p>
              <p className="text-sm text-white/40">
                {results.find(r => r.tax === Math.max(...results.map(r => r.tax)))?.scenario.name}
              </p>
            </div>

            {/* Potential Savings */}
            <div className="bg-black/30 rounded-xl p-6 text-center">
              <Calculator className="w-8 h-8 text-[#628ca2] mx-auto mb-3" />
              <p className="text-white/60 mb-2">Potential Savings</p>
              <p className="text-2xl text-[#628ca2] mb-1">
                ₹{(Math.max(...results.map(r => r.tax)) - bestScenario.tax).toLocaleString()}
              </p>
              <p className="text-sm text-white/40">By choosing best option</p>
            </div>
          </div>

          {/* Recommendation */}
          <div className="mt-8 p-6 bg-[#628ca2]/20 rounded-xl border border-[#628ca2]/30">
            <h3 className="text-xl mb-3 flex items-center gap-2">
              <span>💡</span>
              <span>Recommendation</span>
            </h3>
            <p className="text-white/80 leading-relaxed">
              Based on your comparison, <span className="text-[#628ca2]">{bestScenario.scenario.name}</span> ({bestScenario.scenario.taxRegime === 'old' ? 'Old Regime' : 'New Regime'}) 
              offers the lowest tax liability of ₹{bestScenario.tax.toLocaleString()} with an effective rate of {bestScenario.effectiveRate}%. 
              This scenario would save you ₹{(Math.max(...results.map(r => r.tax)) - bestScenario.tax).toLocaleString()} compared to the highest tax scenario.
            </p>
          </div>
        </motion.div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-8 text-center text-white/40 text-sm"
        >
          <p>
            ⚠️ This is an indicative comparison. Actual tax liability may vary based on specific circumstances. 
            Consult with our experts for personalized tax planning.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
