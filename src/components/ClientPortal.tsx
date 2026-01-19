import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, Download, Calendar, TrendingUp, DollarSign, 
  Eye, Bell, Settings, User, BarChart3, PieChart,
  ArrowUp, ArrowDown, Clock, CheckCircle, AlertCircle,
  CreditCard, Receipt, Briefcase, Home, File, Target,
  Activity, Wallet, TrendingDown, Award, Shield, Menu, X
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import ClientFileViewer from './ClientFileViewer';
import { getClientByPan } from './FileStorageService';
import TaxCalendar from './TaxCalendar';
import ExpenseManager from './ExpenseManager';
import LogoutConfirmation from './LogoutConfirmation';
import { LineChart, Line, BarChart, Bar, PieChart as RechartsPieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';

interface ClientPortalProps {
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

interface TaxRecord {
  year: string;
  type: string;
  amount: number;
  status: 'Filed' | 'Pending' | 'Under Review';
  dueDate: string;
  filedDate?: string;
}

interface Document {
  id: string;
  name: string;
  type: string;
  uploadDate: string;
  size: string;
  status: 'New' | 'Reviewed' | 'Completed';
}

export default function ClientPortal({ onNavigate, onLogout }: ClientPortalProps) {
  const [selectedYear, setSelectedYear] = useState('2023-24');
  const [clientId, setClientId] = useState('simran_001');
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleLogoutClick = () => {
    setShowLogoutConfirm(true);
  };

  const handleLogoutConfirm = () => {
    setShowLogoutConfirm(false);
    onLogout();
  };

  const clientInfo = {
    name: 'Simran',
    clientId: 'CL-2024-001',
    email: 'client@example.com',
    phone: '+91 98765 43210',
    businessType: 'Individual',
    gstNumber: '-',
    panNumber: 'LOHPS7022A'
  };

  useEffect(() => {
    const storedClient = getClientByPan(clientInfo.panNumber);
    if (storedClient) {
      setClientId(storedClient.id);
    }
  }, []);

  const taxRecords: TaxRecord[] = [
    {
      year: '2023-24',
      type: 'Income Tax',
      amount: 125000,
      status: 'Filed',
      dueDate: '2024-07-31',
      filedDate: '2024-07-15'
    },
    {
      year: '2023-24',
      type: 'GST (Q4)',
      amount: 45000,
      status: 'Filed',
      dueDate: '2024-04-20',
      filedDate: '2024-04-18'
    },
    {
      year: '2023-24',
      type: 'TDS Return',
      amount: 28000,
      status: 'Under Review',
      dueDate: '2024-05-31'
    }
  ];

  const documents: Document[] = [
    {
      id: '1',
      name: 'Form 16 - FY 2023-24',
      type: 'PDF',
      uploadDate: '2024-01-15',
      size: '2.4 MB',
      status: 'New'
    },
    {
      id: '2',
      name: 'Investment Proof 80C',
      type: 'PDF',
      uploadDate: '2024-01-12',
      size: '1.8 MB',
      status: 'Reviewed'
    },
    {
      id: '3',
      name: 'Property Tax Receipt',
      type: 'PDF',
      uploadDate: '2024-01-10',
      size: '856 KB',
      status: 'Completed'
    }
  ];

  const monthlyData = [
    { month: 'Jul', income: 85000, expenses: 52000, tax: 12000 },
    { month: 'Aug', income: 92000, expenses: 48000, tax: 15000 },
    { month: 'Sep', income: 78000, expenses: 51000, tax: 11000 },
    { month: 'Oct', income: 95000, expenses: 54000, tax: 16000 },
    { month: 'Nov', income: 88000, expenses: 49000, tax: 13000 },
    { month: 'Dec', income: 105000, expenses: 58000, tax: 18000 }
  ];

  const taxBreakdown = [
    { name: 'Income Tax', value: 125000, color: '#628ca2' },
    { name: 'GST', value: 45000, color: '#82a8bc' },
    { name: 'TDS', value: 28000, color: '#4a6d7e' },
    { name: 'Professional Tax', value: 2400, color: '#2a4d5e' }
  ];

  const stats = [
    {
      title: 'Total Tax Paid',
      value: '₹2,00,400',
      change: '+12.5%',
      icon: DollarSign,
      trend: 'up',
      color: '#628ca2'
    },
    {
      title: 'Returns Filed',
      value: '12',
      change: '+3',
      icon: FileText,
      trend: 'up',
      color: '#628ca2'
    },
    {
      title: 'Pending Tasks',
      value: '3',
      change: '-2',
      icon: Clock,
      trend: 'down',
      color: '#f59e0b'
    },
    {
      title: 'Tax Savings',
      value: '₹48,600',
      change: '+18.2%',
      icon: Target,
      trend: 'up',
      color: '#10b981'
    }
  ];

  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'calendar', label: 'Tax Calendar', icon: Calendar },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'expenses', label: 'Expenses', icon: Wallet },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="min-h-screen bg-black pt-20">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-xl border-b border-[#628ca2]/20">
        <div className="flex items-center justify-between px-4 py-4">
          <h1 className="text-lg tracking-[0.2em]">CLIENT PORTAL</h1>
          <button
            onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
            className="p-2 hover:bg-white/5 rounded transition-colors"
          >
            {isMobileSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <div className="flex min-h-screen">
        {/* Sidebar - Desktop & Mobile */}
        <AnimatePresence>
          {(isMobileSidebarOpen || window.innerWidth >= 1024) && (
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ duration: 0.3 }}
              className="fixed lg:sticky top-16 lg:top-20 left-0 bottom-0 w-72 bg-black/95 backdrop-blur-xl border-r border-[#628ca2]/20 z-40 overflow-y-auto custom-scrollbar"
            >
              {/* User Profile */}
              <div className="p-6 lg:p-8 border-b border-[#628ca2]/20">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 border-2 border-[#628ca2] flex items-center justify-center">
                    <User className="w-7 h-7 text-[#628ca2]" />
                  </div>
                  <div>
                    <h2 className="font-light tracking-wider">{clientInfo.name}</h2>
                    <p className="text-xs text-white/40">{clientInfo.clientId}</p>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <nav className="p-4 lg:p-6 space-y-2">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  return (
                    <motion.button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        setIsMobileSidebarOpen(false);
                      }}
                      className={`w-full flex items-center space-x-3 px-4 py-3 transition-all duration-300 ${
                        activeTab === item.id
                          ? 'bg-[#628ca2]/20 border-l-2 border-[#628ca2] text-[#628ca2]'
                          : 'hover:bg-white/5 text-white/60 hover:text-white'
                      }`}
                      whileHover={{ x: 5 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-light tracking-wider text-sm">{item.label}</span>
                    </motion.button>
                  );
                })}
              </nav>

              {/* Quick Actions */}
              <div className="p-6 border-t border-[#628ca2]/20 mt-auto">
                <Button
                  onClick={handleLogoutClick}
                  variant="outline"
                  className="w-full border-red-500/40 text-red-400 hover:bg-red-500 hover:text-white transition-all duration-300"
                >
                  Logout
                </Button>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main className="flex-1 overflow-x-hidden">
          <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
            {/* Dashboard Tab */}
            {activeTab === 'dashboard' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="mb-8">
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-light tracking-wider mb-2">
                    Welcome Back, {clientInfo.name}
                  </h1>
                  <p className="text-white/60 text-sm sm:text-base">Here's your financial overview</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
                  {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                      <motion.div
                        key={stat.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.02, y: -5 }}
                        className="border border-[#628ca2]/20 p-6 bg-white/5 backdrop-blur-sm"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-12 h-12 border border-[#628ca2]/40 flex items-center justify-center">
                            <Icon className="w-6 h-6" style={{ color: stat.color }} />
                          </div>
                          <Badge 
                            variant="outline" 
                            className={`${
                              stat.trend === 'up' ? 'text-green-400 border-green-400/40' : 'text-red-400 border-red-400/40'
                            }`}
                          >
                            {stat.change}
                          </Badge>
                        </div>
                        <div>
                          <p className="text-white/60 text-xs mb-1">{stat.title}</p>
                          <p className="text-2xl font-light">{stat.value}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Charts Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                  {/* Income vs Tax Chart */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="border border-[#628ca2]/20 p-4 sm:p-6 bg-white/5"
                  >
                    <h3 className="text-lg mb-6 font-light tracking-wider">Monthly Overview</h3>
                    <ResponsiveContainer width="100%" height={250}>
                      <AreaChart data={monthlyData}>
                        <defs>
                          <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#628ca2" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#628ca2" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="colorTax" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#628ca2" opacity={0.1} />
                        <XAxis dataKey="month" stroke="#fff" opacity={0.5} style={{ fontSize: '12px' }} />
                        <YAxis stroke="#fff" opacity={0.5} style={{ fontSize: '12px' }} />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: '#000', 
                            border: '1px solid #628ca2', 
                            borderRadius: '0',
                            fontSize: '12px'
                          }} 
                        />
                        <Area type="monotone" dataKey="income" stroke="#628ca2" fillOpacity={1} fill="url(#colorIncome)" />
                        <Area type="monotone" dataKey="tax" stroke="#f59e0b" fillOpacity={1} fill="url(#colorTax)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </motion.div>

                  {/* Tax Breakdown Pie */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="border border-[#628ca2]/20 p-4 sm:p-6 bg-white/5"
                  >
                    <h3 className="text-lg mb-6 font-light tracking-wider">Tax Distribution</h3>
                    <ResponsiveContainer width="100%" height={250}>
                      <RechartsPieChart>
                        <Pie
                          data={taxBreakdown}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={90}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {taxBreakdown.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: '#000', 
                            border: '1px solid #628ca2',
                            fontSize: '12px'
                          }} 
                        />
                      </RechartsPieChart>
                    </ResponsiveContainer>
                    <div className="grid grid-cols-2 gap-3 mt-4">
                      {taxBreakdown.map((item) => (
                        <div key={item.name} className="flex items-center space-x-2">
                          <div className="w-3 h-3" style={{ backgroundColor: item.color }} />
                          <span className="text-xs text-white/60">{item.name}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Recent Activity */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="border border-[#628ca2]/20 p-4 sm:p-6 bg-white/5"
                >
                  <h3 className="text-lg mb-6 font-light tracking-wider">Recent Tax Filings</h3>
                  <div className="space-y-4">
                    {taxRecords.slice(0, 3).map((record) => (
                      <div key={record.type} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-[#628ca2]/10 hover:border-[#628ca2]/30 transition-all">
                        <div className="flex items-center space-x-4 mb-3 sm:mb-0">
                          <div className="w-10 h-10 border border-[#628ca2]/40 flex items-center justify-center">
                            <Receipt className="w-5 h-5 text-[#628ca2]" />
                          </div>
                          <div>
                            <p className="font-light">{record.type}</p>
                            <p className="text-xs text-white/40">Due: {record.dueDate}</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between sm:justify-end space-x-4">
                          <p className="font-light">₹{record.amount.toLocaleString('en-IN')}</p>
                          <Badge
                            variant="outline"
                            className={`${
                              record.status === 'Filed'
                                ? 'text-green-400 border-green-400/40'
                                : record.status === 'Pending'
                                ? 'text-yellow-400 border-yellow-400/40'
                                : 'text-blue-400 border-blue-400/40'
                            }`}
                          >
                            {record.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            )}

            {/* Documents Tab */}
            {activeTab === 'documents' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="mb-8">
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-light tracking-wider mb-2">Documents</h1>
                  <p className="text-white/60 text-sm sm:text-base">Access all your tax documents</p>
                </div>
                <ClientFileViewer clientId={clientId} clientName={clientInfo.name} />
              </motion.div>
            )}

            {/* Calendar Tab */}
            {activeTab === 'calendar' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="mb-8">
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-light tracking-wider mb-2">Tax Calendar</h1>
                  <p className="text-white/60 text-sm sm:text-base">Important dates and deadlines</p>
                </div>
                <TaxCalendar />
              </motion.div>
            )}

            {/* Analytics Tab */}
            {activeTab === 'analytics' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="mb-8">
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-light tracking-wider mb-2">Analytics</h1>
                  <p className="text-white/60 text-sm sm:text-base">Detailed financial insights</p>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="border border-[#628ca2]/20 p-6 bg-white/5">
                    <h3 className="text-lg mb-6 font-light tracking-wider">6-Month Trend</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={monthlyData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#628ca2" opacity={0.1} />
                        <XAxis dataKey="month" stroke="#fff" opacity={0.5} />
                        <YAxis stroke="#fff" opacity={0.5} />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: '#000', 
                            border: '1px solid #628ca2'
                          }} 
                        />
                        <Legend />
                        <Line type="monotone" dataKey="income" stroke="#628ca2" strokeWidth={2} />
                        <Line type="monotone" dataKey="expenses" stroke="#f59e0b" strokeWidth={2} />
                        <Line type="monotone" dataKey="tax" stroke="#10b981" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="border border-[#628ca2]/20 p-6 bg-white/5">
                    <h3 className="text-lg mb-6 font-light tracking-wider">Expense Breakdown</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={monthlyData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#628ca2" opacity={0.1} />
                        <XAxis dataKey="month" stroke="#fff" opacity={0.5} />
                        <YAxis stroke="#fff" opacity={0.5} />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: '#000', 
                            border: '1px solid #628ca2'
                          }} 
                        />
                        <Bar dataKey="expenses" fill="#628ca2" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Expenses Tab */}
            {activeTab === 'expenses' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="mb-8">
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-light tracking-wider mb-2">Expense Manager</h1>
                  <p className="text-white/60 text-sm sm:text-base">Track and manage your expenses</p>
                </div>
                <ExpenseManager />
              </motion.div>
            )}

            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="mb-8">
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-light tracking-wider mb-2">Profile</h1>
                  <p className="text-white/60 text-sm sm:text-base">Your account information</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 border border-[#628ca2]/20 p-6 bg-white/5">
                    <h3 className="text-lg mb-6 font-light tracking-wider">Personal Information</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="text-xs text-white/60 mb-2 block">Full Name</label>
                        <p className="font-light">{clientInfo.name}</p>
                      </div>
                      <div>
                        <label className="text-xs text-white/60 mb-2 block">Client ID</label>
                        <p className="font-light">{clientInfo.clientId}</p>
                      </div>
                      <div>
                        <label className="text-xs text-white/60 mb-2 block">Email</label>
                        <p className="font-light">{clientInfo.email}</p>
                      </div>
                      <div>
                        <label className="text-xs text-white/60 mb-2 block">Phone</label>
                        <p className="font-light">{clientInfo.phone}</p>
                      </div>
                      <div>
                        <label className="text-xs text-white/60 mb-2 block">PAN Number</label>
                        <p className="font-light">{clientInfo.panNumber}</p>
                      </div>
                      <div>
                        <label className="text-xs text-white/60 mb-2 block">Business Type</label>
                        <p className="font-light">{clientInfo.businessType}</p>
                      </div>
                    </div>
                  </div>

                  <div className="border border-[#628ca2]/20 p-6 bg-white/5">
                    <h3 className="text-lg mb-6 font-light tracking-wider">Quick Stats</h3>
                    <div className="space-y-4">
                      <div>
                        <p className="text-xs text-white/60 mb-1">Account Created</p>
                        <p className="font-light">Jan 2024</p>
                      </div>
                      <div>
                        <p className="text-xs text-white/60 mb-1">Total Documents</p>
                        <p className="font-light">{documents.length}</p>
                      </div>
                      <div>
                        <p className="text-xs text-white/60 mb-1">Total Filings</p>
                        <p className="font-light">{taxRecords.length}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </main>
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <LogoutConfirmation
          onConfirm={handleLogoutConfirm}
          onCancel={() => setShowLogoutConfirm(false)}
          userType="client"
        />
      )}
    </div>
  );
}
