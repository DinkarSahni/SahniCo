import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, AlertCircle, CheckCircle, Bell, Filter, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface TaxDeadline {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  category: 'ITR' | 'GST' | 'TDS' | 'ROC' | 'Audit' | 'Other';
  priority: 'high' | 'medium' | 'low';
  status: 'upcoming' | 'due-soon' | 'overdue' | 'completed';
  applicableTo: string[];
  frequency: 'one-time' | 'monthly' | 'quarterly' | 'annually';
}

export default function TaxCalendar() {
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const deadlines: TaxDeadline[] = [
    {
      id: '1',
      title: 'GST Return Filing (GSTR-1)',
      description: 'File GSTR-1 for outward supplies of previous month',
      dueDate: '2025-10-11',
      category: 'GST',
      priority: 'high',
      status: 'due-soon',
      applicableTo: ['GST Registered', 'All Businesses'],
      frequency: 'monthly'
    },
    {
      id: '2',
      title: 'GST Return Filing (GSTR-3B)',
      description: 'File GSTR-3B summary return for previous month',
      dueDate: '2025-10-20',
      category: 'GST',
      priority: 'high',
      status: 'upcoming',
      applicableTo: ['GST Registered', 'All Businesses'],
      frequency: 'monthly'
    },
    {
      id: '3',
      title: 'TDS Return Filing (Q2 FY 2024-25)',
      description: 'File quarterly TDS return for July-September 2024',
      dueDate: '2025-10-31',
      category: 'TDS',
      priority: 'high',
      status: 'upcoming',
      applicableTo: ['Employers', 'Businesses with TDS'],
      frequency: 'quarterly'
    },
    {
      id: '4',
      title: 'Advance Tax Payment (Q3)',
      description: 'Third installment of advance tax payment for FY 2024-25',
      dueDate: '2025-12-15',
      category: 'ITR',
      priority: 'medium',
      status: 'upcoming',
      applicableTo: ['All Taxpayers', 'Self-employed'],
      frequency: 'quarterly'
    },
    {
      id: '5',
      title: 'Income Tax Return Filing (Individuals)',
      description: 'Last date for filing ITR for AY 2024-25 (without penalty)',
      dueDate: '2025-12-31',
      category: 'ITR',
      priority: 'high',
      status: 'upcoming',
      applicableTo: ['Individual Taxpayers', 'HUF'],
      frequency: 'annually'
    },
    {
      id: '6',
      title: 'Annual ROC Filing (AOC-4)',
      description: 'File annual financial statements with Registrar of Companies',
      dueDate: '2025-10-30',
      category: 'ROC',
      priority: 'high',
      status: 'upcoming',
      applicableTo: ['Private Limited Companies', 'Public Companies'],
      frequency: 'annually'
    },
    {
      id: '7',
      title: 'Tax Audit Report Filing',
      description: 'Submit tax audit report for FY 2023-24',
      dueDate: '2025-10-31',
      category: 'Audit',
      priority: 'high',
      status: 'upcoming',
      applicableTo: ['Businesses requiring audit', 'Professionals'],
      frequency: 'annually'
    },
    {
      id: '8',
      title: 'GST Annual Return (GSTR-9)',
      description: 'File annual GST return for FY 2023-24',
      dueDate: '2025-12-31',
      category: 'GST',
      priority: 'medium',
      status: 'upcoming',
      applicableTo: ['GST Registered with turnover > 2 Cr'],
      frequency: 'annually'
    }
  ];

  const categories = [
    { id: 'all', label: 'All', color: 'bg-[#628ca2]' },
    { id: 'ITR', label: 'Income Tax', color: 'bg-blue-500' },
    { id: 'GST', label: 'GST', color: 'bg-purple-500' },
    { id: 'TDS', label: 'TDS', color: 'bg-green-500' },
    { id: 'ROC', label: 'ROC', color: 'bg-yellow-500' },
    { id: 'Audit', label: 'Audit', color: 'bg-red-500' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'overdue':
        return 'bg-red-500/10 text-red-400 border-red-500/20';
      case 'due-soon':
        return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      case 'upcoming':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'completed':
        return 'bg-green-500/10 text-green-400 border-green-500/20';
      default:
        return 'bg-[#628ca2]/10 text-[#628ca2] border-[#628ca2]/20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'overdue':
        return <AlertCircle className="w-4 h-4" />;
      case 'due-soon':
        return <Clock className="w-4 h-4" />;
      case 'upcoming':
        return <Calendar className="w-4 h-4" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      default:
        return <Calendar className="w-4 h-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    const cat = categories.find(c => c.id === category);
    return cat ? cat.color : 'bg-[#628ca2]';
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'text-red-400';
      case 'medium':
        return 'text-yellow-400';
      case 'low':
        return 'text-green-400';
      default:
        return 'text-white';
    }
  };

  const filteredDeadlines = selectedCategory === 'all' 
    ? deadlines 
    : deadlines.filter(d => d.category === selectedCategory);

  const sortedDeadlines = [...filteredDeadlines].sort((a, b) => 
    new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
  );

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    const formatted = date.toLocaleDateString('en-IN', { 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric' 
    });

    if (diffDays < 0) {
      return `${formatted} (${Math.abs(diffDays)} days overdue)`;
    } else if (diffDays === 0) {
      return `${formatted} (Today)`;
    } else if (diffDays === 1) {
      return `${formatted} (Tomorrow)`;
    } else if (diffDays <= 7) {
      return `${formatted} (${diffDays} days left)`;
    }
    
    return formatted;
  };

  const getUpcomingCount = () => deadlines.filter(d => d.status === 'upcoming' || d.status === 'due-soon').length;
  const getOverdueCount = () => deadlines.filter(d => d.status === 'overdue').length;
  const getCompletedCount = () => deadlines.filter(d => d.status === 'completed').length;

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
            <Calendar className="w-8 h-8 text-[#628ca2]" />
          </div>
          <div>
            <h2 className="text-3xl font-light tracking-tight">
              COMPLIANCE <span className="text-[#628ca2]">CALENDAR</span>
            </h2>
            <p className="text-white/60 font-light mt-1">
              Track important tax deadlines and filing dates
            </p>
          </div>
        </div>
        <Button
          variant="outline"
          className="border-[#628ca2]/40 text-[#628ca2] hover:bg-[#628ca2] hover:text-white"
        >
          <Bell className="w-4 h-4 mr-2" />
          Enable Reminders
        </Button>
      </motion.div>

      {/* Statistics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <Card className="bg-blue-500/10 border-blue-500/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/70 text-sm font-light mb-1">Upcoming</p>
                <p className="text-3xl font-light text-blue-400">{getUpcomingCount()}</p>
              </div>
              <Calendar className="w-10 h-10 text-blue-400/50" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-red-500/10 border-red-500/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/70 text-sm font-light mb-1">Overdue</p>
                <p className="text-3xl font-light text-red-400">{getOverdueCount()}</p>
              </div>
              <AlertCircle className="w-10 h-10 text-red-400/50" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-green-500/10 border-green-500/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/70 text-sm font-light mb-1">Completed</p>
                <p className="text-3xl font-light text-green-400">{getCompletedCount()}</p>
              </div>
              <CheckCircle className="w-10 h-10 text-green-400/50" />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Category Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="flex items-center space-x-3 mb-4">
          <Filter className="w-5 h-5 text-[#628ca2]" />
          <span className="text-white/80 font-light">Filter by Category:</span>
        </div>
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <Button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              variant={selectedCategory === category.id ? 'default' : 'outline'}
              className={`${
                selectedCategory === category.id
                  ? `${category.color} text-white`
                  : 'border-[#628ca2]/40 text-white/70 hover:bg-[#628ca2]/20 hover:text-white'
              } transition-all duration-300`}
            >
              {category.label}
            </Button>
          ))}
        </div>
      </motion.div>

      {/* Deadlines List */}
      <div className="space-y-4">
        {sortedDeadlines.length === 0 ? (
          <Card className="bg-black/50 border-[#628ca2]/20">
            <CardContent className="p-12 text-center">
              <Calendar className="w-16 h-16 text-white/20 mx-auto mb-4" />
              <p className="text-white/60 font-light">No deadlines found for this category</p>
            </CardContent>
          </Card>
        ) : (
          sortedDeadlines.map((deadline, index) => (
            <motion.div
              key={deadline.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -3 }}
            >
              <Card className="bg-black/50 border-[#628ca2]/20 hover:border-[#628ca2]/40 transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3 flex-wrap gap-2">
                        <Badge className={`${getCategoryColor(deadline.category)} text-white`}>
                          {deadline.category}
                        </Badge>
                        <Badge className={getStatusColor(deadline.status)}>
                          <span className="flex items-center space-x-1">
                            {getStatusIcon(deadline.status)}
                            <span className="ml-1">{deadline.status.replace('-', ' ').toUpperCase()}</span>
                          </span>
                        </Badge>
                        <Badge variant="outline" className={`border-[#628ca2]/30 ${getPriorityColor(deadline.priority)}`}>
                          {deadline.priority.toUpperCase()} PRIORITY
                        </Badge>
                        <Badge variant="outline" className="border-[#628ca2]/20 text-white/50">
                          {deadline.frequency}
                        </Badge>
                      </div>
                      <h3 className="text-xl font-light text-white mb-2 group-hover:text-[#628ca2] transition-colors duration-300">
                        {deadline.title}
                      </h3>
                      <p className="text-white/70 font-light mb-3">
                        {deadline.description}
                      </p>
                      <div className="flex items-center space-x-4 text-sm text-white/50">
                        <div className="flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {formatDate(deadline.dueDate)}
                        </div>
                        <div className="flex items-center">
                          <span className="mr-1">•</span>
                          Applicable to: {deadline.applicableTo.join(', ')}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-[#628ca2]/10">
                    <Button
                      variant="ghost"
                      className="text-[#628ca2] hover:bg-[#628ca2]/10 group-hover:translate-x-1 transition-all duration-300"
                    >
                      View Details
                    </Button>
                    <Button
                      variant="outline"
                      className="border-[#628ca2]/40 text-[#628ca2] hover:bg-[#628ca2] hover:text-white"
                    >
                      <Bell className="w-4 h-4 mr-2" />
                      Set Reminder
                    </Button>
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
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <Card className="bg-[#628ca2]/10 border-[#628ca2]/20">
          <CardContent className="p-8 text-center">
            <Calendar className="w-12 h-12 text-[#628ca2] mx-auto mb-4" />
            <h3 className="text-2xl font-light mb-3">Never Miss a Deadline</h3>
            <p className="text-white/70 font-light mb-6 max-w-2xl mx-auto">
              We monitor all your compliance deadlines and send timely reminders. Our team ensures 
              you're always prepared with the necessary documents and information.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-[#628ca2] text-white hover:bg-white hover:text-black transition-all duration-500">
                <Bell className="w-4 h-4 mr-2" />
                Enable All Reminders
              </Button>
              <Button 
                variant="outline" 
                className="border-[#628ca2]/40 text-[#628ca2] hover:bg-[#628ca2] hover:text-white"
              >
                Download Calendar
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Disclaimer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-center text-sm text-white/40 font-light italic"
      >
        <p>
          Deadlines are based on current regulations and may be subject to changes or extensions. 
          Please consult with our team for personalized compliance planning.
        </p>
      </motion.div>
    </div>
  );
}
