import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Receipt, Upload, Calendar, DollarSign, Tag, FileText, Download,
  TrendingUp, PieChart, Filter, Search, Plus, Trash2, Eye, Edit
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner@2.0.3';

interface Expense {
  id: string;
  date: string;
  category: string;
  subcategory: string;
  amount: number;
  description: string;
  receipt?: string;
  taxDeductible: boolean;
  section?: string;
}

export default function ExpenseManager() {
  const [expenses] = useState<Expense[]>([
    {
      id: '1',
      date: '2025-10-05',
      category: '80C',
      subcategory: 'Life Insurance Premium',
      amount: 25000,
      description: 'Annual life insurance premium payment',
      taxDeductible: true,
      section: '80C'
    },
    {
      id: '2',
      date: '2025-10-03',
      category: '80D',
      subcategory: 'Health Insurance',
      amount: 15000,
      description: 'Family health insurance premium',
      taxDeductible: true,
      section: '80D'
    },
    {
      id: '3',
      date: '2025-09-28',
      category: 'Business',
      subcategory: 'Office Supplies',
      amount: 5000,
      description: 'Monthly office stationery and supplies',
      taxDeductible: true
    },
    {
      id: '4',
      date: '2025-09-25',
      category: '80C',
      subcategory: 'PPF Contribution',
      amount: 50000,
      description: 'Public Provident Fund contribution',
      taxDeductible: true,
      section: '80C'
    },
    {
      id: '5',
      date: '2025-09-20',
      category: 'Personal',
      subcategory: 'Entertainment',
      amount: 3000,
      description: 'Movie and dining expenses',
      taxDeductible: false
    }
  ]);

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedMonth, setSelectedMonth] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', label: 'All Expenses', color: 'bg-[#628ca2]' },
    { id: '80C', label: 'Section 80C', color: 'bg-blue-500', limit: 150000 },
    { id: '80D', label: 'Section 80D', color: 'bg-green-500', limit: 25000 },
    { id: '80E', label: 'Section 80E', color: 'bg-purple-500', limit: null },
    { id: 'Business', label: 'Business Expenses', color: 'bg-yellow-500' },
    { id: 'Personal', label: 'Personal', color: 'bg-red-500' }
  ];

  const getCategoryColor = (category: string) => {
    const cat = categories.find(c => c.id === category);
    return cat ? cat.color : 'bg-[#628ca2]';
  };

  const filteredExpenses = expenses.filter(expense => {
    const matchesCategory = selectedCategory === 'all' || expense.category === selectedCategory;
    const matchesSearch = expense.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         expense.subcategory.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const totalExpenses = filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0);
  const taxDeductibleTotal = filteredExpenses.filter(e => e.taxDeductible).reduce((sum, exp) => sum + exp.amount, 0);

  const section80CTotal = expenses.filter(e => e.section === '80C').reduce((sum, exp) => sum + exp.amount, 0);
  const section80DTotal = expenses.filter(e => e.section === '80D').reduce((sum, exp) => sum + exp.amount, 0);

  const monthlyData = [
    { month: 'July', amount: 45000 },
    { month: 'August', amount: 38000 },
    { month: 'September', amount: 73000 },
    { month: 'October', amount: 40000 }
  ];

  const handleUploadReceipt = () => {
    toast.success('Receipt upload functionality coming soon!');
  };

  const handleAddExpense = () => {
    toast.success('Add expense form will open here');
  };

  const handleExportData = () => {
    toast.success('Exporting expenses to Excel...');
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center justify-between"
      >
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 border border-[#628ca2]/30 flex items-center justify-center">
            <Receipt className="w-8 h-8 text-[#628ca2]" />
          </div>
          <div>
            <h2 className="text-3xl font-light tracking-tight">
              EXPENSE <span className="text-[#628ca2]">MANAGER</span>
            </h2>
            <p className="text-white/60 font-light mt-1">
              Track expenses and maximize tax deductions
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <Button
            onClick={handleUploadReceipt}
            variant="outline"
            className="border-[#628ca2]/40 text-[#628ca2] hover:bg-[#628ca2] hover:text-white"
          >
            <Upload className="w-4 h-4 mr-2" />
            Upload Receipt
          </Button>
          <Button
            onClick={handleAddExpense}
            className="bg-[#628ca2] text-white hover:bg-white hover:text-black"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Expense
          </Button>
        </div>
      </motion.div>

      {/* Summary Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
      >
        <Card className="bg-black/50 border-[#628ca2]/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/70 text-sm font-light mb-1">Total Expenses</p>
                <p className="text-2xl font-light text-white">₹{totalExpenses.toLocaleString()}</p>
              </div>
              <DollarSign className="w-10 h-10 text-[#628ca2]/50" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-green-500/10 border-green-500/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/70 text-sm font-light mb-1">Tax Deductible</p>
                <p className="text-2xl font-light text-green-400">₹{taxDeductibleTotal.toLocaleString()}</p>
              </div>
              <TrendingUp className="w-10 h-10 text-green-400/50" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-blue-500/10 border-blue-500/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/70 text-sm font-light mb-1">Section 80C</p>
                <p className="text-2xl font-light text-blue-400">₹{section80CTotal.toLocaleString()}</p>
                <p className="text-xs text-white/50 mt-1">of ₹1,50,000 limit</p>
              </div>
              <div className="text-right">
                <div className="text-sm text-blue-400">{((section80CTotal / 150000) * 100).toFixed(0)}%</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-purple-500/10 border-purple-500/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/70 text-sm font-light mb-1">Section 80D</p>
                <p className="text-2xl font-light text-purple-400">₹{section80DTotal.toLocaleString()}</p>
                <p className="text-xs text-white/50 mt-1">of ₹25,000 limit</p>
              </div>
              <div className="text-right">
                <div className="text-sm text-purple-400">{((section80DTotal / 25000) * 100).toFixed(0)}%</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Monthly Trend Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Card className="bg-black/50 border-[#628ca2]/20">
          <CardHeader>
            <CardTitle className="text-xl font-light text-white flex items-center">
              <TrendingUp className="mr-3 w-6 h-6 text-[#628ca2]" />
              MONTHLY EXPENSE TREND
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {monthlyData.map((data, index) => (
                <div key={data.month} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-white/80 font-light">{data.month}</span>
                    <span className="text-[#628ca2] font-light">₹{data.amount.toLocaleString()}</span>
                  </div>
                  <div className="w-full h-3 bg-black border border-[#628ca2]/20">
                    <motion.div
                      className="h-full bg-[#628ca2]"
                      initial={{ width: 0 }}
                      animate={{ width: `${(data.amount / 80000) * 100}%` }}
                      transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Filters and Search */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="flex flex-col md:flex-row gap-4"
      >
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 text-white/40 w-5 h-5" />
          <Input
            placeholder="Search expenses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-black/50 border-[#628ca2]/30 text-white"
          />
        </div>
        <div className="flex gap-3">
          {categories.map((category) => (
            <Button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              variant={selectedCategory === category.id ? 'default' : 'outline'}
              className={`${
                selectedCategory === category.id
                  ? `${category.color} text-white`
                  : 'border-[#628ca2]/40 text-white/70 hover:bg-[#628ca2]/20'
              } transition-all duration-300`}
            >
              {category.label}
              {category.limit && selectedCategory === category.id && (
                <Badge className="ml-2 bg-white/20 text-white">
                  Limit: ₹{(category.limit / 1000).toFixed(0)}K
                </Badge>
              )}
            </Button>
          ))}
        </div>
        <Button
          onClick={handleExportData}
          variant="outline"
          className="border-[#628ca2]/40 text-[#628ca2] hover:bg-[#628ca2] hover:text-white"
        >
          <Download className="w-4 h-4 mr-2" />
          Export
        </Button>
      </motion.div>

      {/* Expenses List */}
      <div className="space-y-4">
        {filteredExpenses.length === 0 ? (
          <Card className="bg-black/50 border-[#628ca2]/20">
            <CardContent className="p-12 text-center">
              <Receipt className="w-16 h-16 text-white/20 mx-auto mb-4" />
              <p className="text-white/60 font-light">No expenses found</p>
            </CardContent>
          </Card>
        ) : (
          filteredExpenses.map((expense, index) => (
            <motion.div
              key={expense.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -3 }}
            >
              <Card className="bg-black/50 border-[#628ca2]/20 hover:border-[#628ca2]/40 transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3 flex-wrap gap-2">
                        <Badge className={`${getCategoryColor(expense.category)} text-white`}>
                          {expense.category}
                        </Badge>
                        {expense.taxDeductible && (
                          <Badge className="bg-green-500/10 text-green-400 border-green-500/20">
                            Tax Deductible
                          </Badge>
                        )}
                        <Badge variant="outline" className="border-[#628ca2]/20 text-white/50">
                          {new Date(expense.date).toLocaleDateString('en-IN')}
                        </Badge>
                      </div>
                      <h3 className="text-lg font-light text-white mb-2 group-hover:text-[#628ca2] transition-colors duration-300">
                        {expense.subcategory}
                      </h3>
                      <p className="text-white/70 font-light text-sm mb-3">
                        {expense.description}
                      </p>
                      <div className="text-2xl font-light text-[#628ca2]">
                        ₹{expense.amount.toLocaleString()}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {expense.receipt && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-[#628ca2] hover:bg-[#628ca2]/10"
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-[#628ca2] hover:bg-[#628ca2]/10"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-400 hover:bg-red-500/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))
        )}
      </div>

      {/* Help Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <Card className="bg-[#628ca2]/10 border-[#628ca2]/20">
          <CardContent className="p-8 text-center">
            <Receipt className="w-12 h-12 text-[#628ca2] mx-auto mb-4" />
            <h3 className="text-2xl font-light mb-3">Smart Expense Tracking</h3>
            <p className="text-white/70 font-light mb-6 max-w-2xl mx-auto">
              Upload receipts, categorize expenses automatically, and maximize your tax deductions. 
              Our AI-powered system helps identify all eligible tax-saving opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-[#628ca2] text-white hover:bg-white hover:text-black transition-all duration-500">
                <Upload className="w-4 h-4 mr-2" />
                Upload Multiple Receipts
              </Button>
              <Button 
                variant="outline" 
                className="border-[#628ca2]/40 text-[#628ca2] hover:bg-[#628ca2] hover:text-white"
              >
                <Download className="w-4 h-4 mr-2" />
                Download Tax Summary
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
