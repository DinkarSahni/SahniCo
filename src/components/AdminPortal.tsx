import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, Upload, FileText, BarChart3, Settings, Search, 
  Filter, Download, Eye, Plus, X, Calendar, TrendingUp,
  DollarSign, ChevronDown, Edit, Trash2, Send, Bell,
  Menu, Home, Shield, Activity, User as UserIcon
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import AdminFileUpload from './AdminFileUpload';
import AdminFileViewer from './AdminFileViewer';
import LogoutConfirmation from './LogoutConfirmation';

interface AdminPortalProps {
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  businessType: string;
  status: 'Active' | 'Inactive' | 'Pending';
  lastLogin: string;
  totalTaxesFiled: number;
  documentsCount: number;
  revenue: number;
}

interface Document {
  id: string;
  clientId: string;
  clientName: string;
  fileName: string;
  type: string;
  uploadDate: string;
  size: string;
  status: 'Sent' | 'Pending' | 'Reviewed';
}

export default function AdminPortal({ onNavigate, onLogout }: AdminPortalProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showClientModal, setShowClientModal] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [clientToDelete, setClientToDelete] = useState<string | null>(null);
  const [clientList, setClientList] = useState<Client[]>([]);
  const [newClient, setNewClient] = useState({
    name: '',
    email: '',
    phone: '',
    businessType: '',
    gstNumber: '',
    panNumber: '',
    address: ''
  });

  const handleLogoutClick = () => {
    setShowLogoutConfirm(true);
  };

  const handleLogoutConfirm = () => {
    setShowLogoutConfirm(false);
    onLogout();
  };

  React.useEffect(() => {
    setClientList([
      {
        id: '1',
        name: 'Rajesh Kumar Enterprises',
        email: 'rajesh@rke.com',
        phone: '+91 98765 43210',
        businessType: 'Manufacturing',
        status: 'Active',
        lastLogin: '2024-01-15',
        totalTaxesFiled: 12,
        documentsCount: 45,
        revenue: 2500000
      },
      {
        id: '2',
        name: 'Priya Tech Solutions',
        email: 'contact@priyatech.com',
        phone: '+91 87654 32109',
        businessType: 'IT Services',
        status: 'Active',
        lastLogin: '2024-01-14',
        totalTaxesFiled: 8,
        documentsCount: 32,
        revenue: 1800000
      },
      {
        id: '3',
        name: 'Simran',
        email: 'client@example.com',
        phone: '+91 98765 43210',
        businessType: 'Individual',
        status: 'Active',
        lastLogin: '2024-01-13',
        totalTaxesFiled: 5,
        documentsCount: 15,
        revenue: 850000
      }
    ]);
  }, []);

  const documents: Document[] = [
    {
      id: '1',
      clientId: '1',
      clientName: 'Rajesh Kumar Enterprises',
      fileName: 'ITR_Form_2023-24.pdf',
      type: 'PDF',
      uploadDate: '2024-01-15',
      size: '2.4 MB',
      status: 'Sent'
    },
    {
      id: '2',
      clientId: '2',
      clientName: 'Priya Tech Solutions',
      fileName: 'GST_Returns_Q4.pdf',
      type: 'PDF',
      uploadDate: '2024-01-14',
      size: '1.8 MB',
      status: 'Pending'
    }
  ];

  const stats = [
    {
      title: 'Total Clients',
      value: clientList.length.toString(),
      change: '+2 this month',
      icon: Users,
      color: '#628ca2'
    },
    {
      title: 'Active Cases',
      value: '18',
      change: '+5 pending',
      icon: FileText,
      color: '#628ca2'
    },
    {
      title: 'Total Revenue',
      value: '₹51.5L',
      change: '+12.5% vs last month',
      icon: DollarSign,
      color: '#10b981'
    },
    {
      title: 'Documents',
      value: documents.length.toString(),
      change: '+8 uploaded',
      icon: Upload,
      color: '#628ca2'
    }
  ];

  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'clients', label: 'Clients', icon: Users },
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const filteredClients = clientList.filter(client =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddClient = () => {
    const newClientData: Client = {
      id: (clientList.length + 1).toString(),
      name: newClient.name,
      email: newClient.email,
      phone: newClient.phone,
      businessType: newClient.businessType,
      status: 'Active',
      lastLogin: new Date().toISOString().split('T')[0],
      totalTaxesFiled: 0,
      documentsCount: 0,
      revenue: 0
    };
    setClientList([...clientList, newClientData]);
    setShowClientModal(false);
    setNewClient({
      name: '',
      email: '',
      phone: '',
      businessType: '',
      gstNumber: '',
      panNumber: '',
      address: ''
    });
  };

  const handleDeleteClient = (clientId: string) => {
    setClientToDelete(clientId);
    setShowDeleteConfirm(true);
  };

  const confirmDeleteClient = () => {
    if (clientToDelete) {
      setClientList(clientList.filter(client => client.id !== clientToDelete));
      setClientToDelete(null);
      setShowDeleteConfirm(false);
      setSelectedClient(null);
    }
  };

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="min-h-screen bg-black pt-20">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-xl border-b border-[#628ca2]/20">
        <div className="flex items-center justify-between px-4 py-4">
          <h1 className="text-lg tracking-[0.2em]">ADMIN PORTAL</h1>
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
              {/* Admin Profile */}
              <div className="p-6 lg:p-8 border-b border-[#628ca2]/20">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 border-2 border-[#628ca2] flex items-center justify-center">
                    <Shield className="w-7 h-7 text-[#628ca2]" />
                  </div>
                  <div>
                    <h2 className="font-light tracking-wider">CA Dinkar Sahni</h2>
                    <p className="text-xs text-white/40">Administrator</p>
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
              <div className="p-6 border-t border-[#628ca2]/20 space-y-3">
                <Button
                  onClick={() => setShowClientModal(true)}
                  className="w-full bg-[#628ca2] hover:bg-[#628ca2]/80 text-white"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Client
                </Button>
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
                    Admin Dashboard
                  </h1>
                  <p className="text-white/60 text-sm sm:text-base">Welcome back, manage your practice</p>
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
                        </div>
                        <div>
                          <p className="text-white/60 text-xs mb-1">{stat.title}</p>
                          <p className="text-2xl font-light mb-1">{stat.value}</p>
                          <p className="text-xs text-white/40">{stat.change}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Recent Activity */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="border border-[#628ca2]/20 p-6 bg-white/5"
                  >
                    <h3 className="text-lg mb-6 font-light tracking-wider">Recent Clients</h3>
                    <div className="space-y-4">
                      {clientList.slice(0, 3).map((client) => (
                        <div key={client.id} className="flex items-center justify-between p-4 border border-[#628ca2]/10 hover:border-[#628ca2]/30 transition-all">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 border border-[#628ca2]/40 flex items-center justify-center">
                              <UserIcon className="w-5 h-5 text-[#628ca2]" />
                            </div>
                            <div>
                              <p className="font-light text-sm">{client.name}</p>
                              <p className="text-xs text-white/40">{client.businessType}</p>
                            </div>
                          </div>
                          <Badge variant="outline" className="text-green-400 border-green-400/40">
                            {client.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="border border-[#628ca2]/20 p-6 bg-white/5"
                  >
                    <h3 className="text-lg mb-6 font-light tracking-wider">Recent Documents</h3>
                    <div className="space-y-4">
                      {documents.slice(0, 3).map((doc) => (
                        <div key={doc.id} className="flex items-center justify-between p-4 border border-[#628ca2]/10 hover:border-[#628ca2]/30 transition-all">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 border border-[#628ca2]/40 flex items-center justify-center">
                              <FileText className="w-5 h-5 text-[#628ca2]" />
                            </div>
                            <div>
                              <p className="font-light text-sm truncate max-w-[200px]">{doc.fileName}</p>
                              <p className="text-xs text-white/40">{doc.clientName}</p>
                            </div>
                          </div>
                          <Badge 
                            variant="outline" 
                            className={
                              doc.status === 'Sent' 
                                ? 'text-green-400 border-green-400/40'
                                : 'text-yellow-400 border-yellow-400/40'
                            }
                          >
                            {doc.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            )}

            {/* Clients Tab */}
            {activeTab === 'clients' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-light tracking-wider mb-2">Clients</h1>
                    <p className="text-white/60 text-sm sm:text-base">Manage your client portfolio</p>
                  </div>
                  <Button
                    onClick={() => setShowClientModal(true)}
                    className="bg-[#628ca2] hover:bg-[#628ca2]/80 text-white w-full sm:w-auto"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add New Client
                  </Button>
                </div>

                {/* Search */}
                <div className="mb-6">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40" />
                    <Input
                      type="text"
                      placeholder="Search clients..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-12 bg-white/5 border-[#628ca2]/30 focus:border-[#628ca2] text-white"
                    />
                  </div>
                </div>

                {/* Clients Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {filteredClients.map((client) => (
                    <motion.div
                      key={client.id}
                      whileHover={{ scale: 1.02, y: -5 }}
                      className="border border-[#628ca2]/20 p-6 bg-white/5 relative group"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 border border-[#628ca2]/40 flex items-center justify-center">
                          <UserIcon className="w-6 h-6 text-[#628ca2]" />
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge 
                            variant="outline" 
                            className={
                              client.status === 'Active'
                                ? 'text-green-400 border-green-400/40'
                                : client.status === 'Pending'
                                ? 'text-yellow-400 border-yellow-400/40'
                                : 'text-red-400 border-red-400/40'
                            }
                          >
                            {client.status}
                          </Badge>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteClient(client.id);
                            }}
                            className="opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-red-500/20 rounded"
                            title="Delete Client"
                          >
                            <Trash2 className="w-4 h-4 text-red-400" />
                          </button>
                        </div>
                      </div>
                      <h3 className="font-light mb-2">{client.name}</h3>
                      <p className="text-xs text-white/60 mb-4">{client.businessType}</p>
                      <div className="space-y-2 text-xs text-white/40">
                        <p>📧 {client.email}</p>
                        <p>📞 {client.phone}</p>
                        <p>📄 {client.documentsCount} documents</p>
                      </div>
                      <div className="mt-4 pt-4 border-t border-[#628ca2]/10 flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex-1 text-xs border-[#628ca2]/40 hover:bg-[#628ca2]/20"
                          onClick={() => setSelectedClient(client)}
                        >
                          <Eye className="w-3 h-3 mr-1" />
                          View
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex-1 text-xs border-[#628ca2]/40 hover:bg-[#628ca2]/20"
                        >
                          <Edit className="w-3 h-3 mr-1" />
                          Edit
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Documents Tab */}
            {activeTab === 'documents' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-light tracking-wider mb-2">Documents</h1>
                    <p className="text-white/60 text-sm sm:text-base">Manage client documents</p>
                  </div>
                  <Button
                    onClick={() => setShowUploadModal(true)}
                    className="bg-[#628ca2] hover:bg-[#628ca2]/80 text-white w-full sm:w-auto"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Document
                  </Button>
                </div>

                <AdminFileViewer />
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
                  <p className="text-white/60 text-sm sm:text-base">Practice performance metrics</p>
                </div>

                <div className="border border-[#628ca2]/20 p-6 sm:p-8 bg-white/5 text-center">
                  <Activity className="w-16 h-16 mx-auto mb-4 text-[#628ca2]" />
                  <h3 className="text-xl font-light mb-2">Analytics Dashboard</h3>
                  <p className="text-white/60">Detailed analytics and insights coming soon</p>
                </div>
              </motion.div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="mb-8">
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-light tracking-wider mb-2">Settings</h1>
                  <p className="text-white/60 text-sm sm:text-base">Configure your portal</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="border border-[#628ca2]/20 p-6 bg-white/5">
                    <h3 className="text-lg mb-6 font-light tracking-wider">Account Settings</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="text-xs text-white/60 mb-2 block">Admin Name</label>
                        <Input className="bg-white/5 border-[#628ca2]/30" defaultValue="CA Dinkar Sahni" />
                      </div>
                      <div>
                        <label className="text-xs text-white/60 mb-2 block">Email</label>
                        <Input className="bg-white/5 border-[#628ca2]/30" defaultValue="dinkarsahni@gmail.com" />
                      </div>
                    </div>
                  </div>

                  <div className="border border-[#628ca2]/20 p-6 bg-white/5">
                    <h3 className="text-lg mb-6 font-light tracking-wider">Notifications</h3>
                    <div className="space-y-4">
                      <label className="flex items-center justify-between">
                        <span className="text-sm">Email notifications</span>
                        <input type="checkbox" className="w-4 h-4" defaultChecked />
                      </label>
                      <label className="flex items-center justify-between">
                        <span className="text-sm">Client updates</span>
                        <input type="checkbox" className="w-4 h-4" defaultChecked />
                      </label>
                      <label className="flex items-center justify-between">
                        <span className="text-sm">Document uploads</span>
                        <input type="checkbox" className="w-4 h-4" defaultChecked />
                      </label>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </main>
      </div>

      {/* Add Client Modal */}
      <AnimatePresence>
        {showClientModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-xl z-50 flex items-center justify-center p-4"
            onClick={() => setShowClientModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-black border border-[#628ca2]/30 p-6 sm:p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto custom-scrollbar"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl sm:text-2xl font-light tracking-wider">Add New Client</h2>
                <button onClick={() => setShowClientModal(false)} className="p-2 hover:bg-white/5">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="text-xs text-white/60 mb-2 block">Full Name *</label>
                  <Input
                    value={newClient.name}
                    onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
                    className="bg-white/5 border-[#628ca2]/30"
                    placeholder="Enter client name"
                  />
                </div>
                <div>
                  <label className="text-xs text-white/60 mb-2 block">Email *</label>
                  <Input
                    type="email"
                    value={newClient.email}
                    onChange={(e) => setNewClient({ ...newClient, email: e.target.value })}
                    className="bg-white/5 border-[#628ca2]/30"
                    placeholder="email@example.com"
                  />
                </div>
                <div>
                  <label className="text-xs text-white/60 mb-2 block">Phone *</label>
                  <Input
                    value={newClient.phone}
                    onChange={(e) => setNewClient({ ...newClient, phone: e.target.value })}
                    className="bg-white/5 border-[#628ca2]/30"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
                <div>
                  <label className="text-xs text-white/60 mb-2 block">Business Type *</label>
                  <Input
                    value={newClient.businessType}
                    onChange={(e) => setNewClient({ ...newClient, businessType: e.target.value })}
                    className="bg-white/5 border-[#628ca2]/30"
                    placeholder="e.g., Individual, Partnership"
                  />
                </div>
                <div>
                  <label className="text-xs text-white/60 mb-2 block">PAN Number *</label>
                  <Input
                    value={newClient.panNumber}
                    onChange={(e) => setNewClient({ ...newClient, panNumber: e.target.value })}
                    className="bg-white/5 border-[#628ca2]/30"
                    placeholder="XXXXX0000X"
                  />
                </div>
                <div>
                  <label className="text-xs text-white/60 mb-2 block">GST Number</label>
                  <Input
                    value={newClient.gstNumber}
                    onChange={(e) => setNewClient({ ...newClient, gstNumber: e.target.value })}
                    className="bg-white/5 border-[#628ca2]/30"
                    placeholder="Optional"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  onClick={handleAddClient}
                  className="flex-1 bg-[#628ca2] hover:bg-[#628ca2]/80 text-white"
                >
                  Add Client
                </Button>
                <Button
                  onClick={() => setShowClientModal(false)}
                  variant="outline"
                  className="flex-1 border-white/20 hover:bg-white/5"
                >
                  Cancel
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Upload Modal */}
      <AnimatePresence>
        {showUploadModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-xl z-50 flex items-center justify-center p-4"
            onClick={() => setShowUploadModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-black border border-[#628ca2]/30 p-6 sm:p-8 w-full max-w-2xl"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl sm:text-2xl font-light tracking-wider">Upload Document</h2>
                <button onClick={() => setShowUploadModal(false)} className="p-2 hover:bg-white/5">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <AdminFileUpload onClose={() => setShowUploadModal(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {showDeleteConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-xl z-50 flex items-center justify-center p-4"
            onClick={() => setShowDeleteConfirm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-black border-2 border-red-500/40 p-8 w-full max-w-md"
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 border-2 border-red-500 flex items-center justify-center mx-auto mb-4">
                  <Trash2 className="w-8 h-8 text-red-500" />
                </div>
                <h2 className="text-2xl font-light tracking-wider mb-2">Delete Client</h2>
                <p className="text-white/60 text-sm">
                  Are you sure you want to delete this client? This action cannot be undone.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  onClick={confirmDeleteClient}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white"
                >
                  Delete
                </Button>
                <Button
                  onClick={() => setShowDeleteConfirm(false)}
                  variant="outline"
                  className="flex-1 border-white/20 hover:bg-white/5"
                >
                  Cancel
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <LogoutConfirmation
          onConfirm={handleLogoutConfirm}
          onCancel={() => setShowLogoutConfirm(false)}
          userType="admin"
        />
      )}
    </div>
  );
}
