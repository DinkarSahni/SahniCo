import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Newspaper, ExternalLink, Calendar, Bell, Filter, RefreshCw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: string;
  description: string;
  url: string;
  isNew: boolean;
}

export default function TaxNewsUpdates() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  // Mock data - In production, this would be fetched from Income Tax Portal API or RSS feed
  const [newsItems] = useState<NewsItem[]>([
    {
      id: '1',
      title: 'CBDT extends due date for filing Income Tax Returns for AY 2024-25',
      date: '2025-10-05',
      category: 'ITR Filing',
      description: 'The Central Board of Direct Taxes has extended the deadline for filing income tax returns for Assessment Year 2024-25 from July 31 to August 31, 2025.',
      url: 'https://www.incometax.gov.in/iec/foportal/',
      isNew: true
    },
    {
      id: '2',
      title: 'New TDS rates effective from October 1, 2025',
      date: '2025-10-01',
      category: 'TDS',
      description: 'Updated TDS rates for various payments have been notified. Employers and businesses need to implement these changes immediately.',
      url: 'https://www.incometax.gov.in/iec/foportal/',
      isNew: true
    },
    {
      id: '3',
      title: 'Revised Form 26AS now available with enhanced features',
      date: '2025-09-28',
      category: 'Forms',
      description: 'The new Form 26AS includes additional information such as TCS details, advance tax payments, and refund status.',
      url: 'https://www.incometax.gov.in/iec/foportal/',
      isNew: false
    },
    {
      id: '4',
      title: 'Circular on claiming HRA exemption for AY 2024-25',
      date: '2025-09-25',
      category: 'Circulars',
      description: 'CBDT has issued clarifications on claiming House Rent Allowance exemption under the new tax regime.',
      url: 'https://www.incometax.gov.in/iec/foportal/',
      isNew: false
    },
    {
      id: '5',
      title: 'E-verification of ITR through Aadhaar OTP made mandatory',
      date: '2025-09-20',
      category: 'ITR Filing',
      description: 'Starting from October 1, 2025, all ITR e-verification must be done through Aadhaar OTP or other specified methods within 30 days of filing.',
      url: 'https://www.incometax.gov.in/iec/foportal/',
      isNew: false
    },
    {
      id: '6',
      title: 'Advance Tax due dates and calculation guidelines for FY 2024-25',
      date: '2025-09-15',
      category: 'Advance Tax',
      description: 'Complete guide on advance tax payment deadlines and calculation methodology for the current financial year.',
      url: 'https://www.incometax.gov.in/iec/foportal/',
      isNew: false
    },
    {
      id: '7',
      title: 'New digital signature requirements for ROC filings',
      date: '2025-09-10',
      category: 'ROC',
      description: 'Ministry of Corporate Affairs has introduced new DSC requirements for all company filings effective immediately.',
      url: 'https://www.incometax.gov.in/iec/foportal/',
      isNew: false
    },
    {
      id: '8',
      title: 'GST Annual Return filing deadline approaching',
      date: '2025-09-05',
      category: 'GST',
      description: 'Reminder: GSTR-9 and GSTR-9C for FY 2023-24 must be filed by December 31, 2025. Late filing will attract penalties.',
      url: 'https://www.gst.gov.in',
      isNew: false
    }
  ]);

  const categories = [
    { id: 'all', label: 'All Updates', count: newsItems.length },
    { id: 'ITR Filing', label: 'ITR Filing', count: newsItems.filter(n => n.category === 'ITR Filing').length },
    { id: 'TDS', label: 'TDS', count: newsItems.filter(n => n.category === 'TDS').length },
    { id: 'Forms', label: 'Forms', count: newsItems.filter(n => n.category === 'Forms').length },
    { id: 'Circulars', label: 'Circulars', count: newsItems.filter(n => n.category === 'Circulars').length },
    { id: 'GST', label: 'GST', count: newsItems.filter(n => n.category === 'GST').length },
    { id: 'Advance Tax', label: 'Advance Tax', count: newsItems.filter(n => n.category === 'Advance Tax').length },
    { id: 'ROC', label: 'ROC', count: newsItems.filter(n => n.category === 'ROC').length }
  ];

  const filteredNews = selectedCategory === 'all' 
    ? newsItems 
    : newsItems.filter(item => item.category === selectedCategory);

  const handleRefresh = () => {
    setIsRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setIsRefreshing(false);
      setLastUpdated(new Date());
    }, 1500);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    
    return date.toLocaleDateString('en-IN', { 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric' 
    });
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'ITR Filing': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      'TDS': 'bg-purple-500/10 text-purple-400 border-purple-500/20',
      'Forms': 'bg-green-500/10 text-green-400 border-green-500/20',
      'Circulars': 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
      'GST': 'bg-red-500/10 text-red-400 border-red-500/20',
      'Advance Tax': 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
      'ROC': 'bg-pink-500/10 text-pink-400 border-pink-500/20'
    };
    return colors[category] || 'bg-[#628ca2]/10 text-[#628ca2] border-[#628ca2]/20';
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
            <Newspaper className="w-8 h-8 text-[#628ca2]" />
          </div>
          <div>
            <h2 className="text-3xl font-light tracking-tight">
              LATEST <span className="text-[#628ca2]">TAX UPDATES</span>
            </h2>
            <p className="text-white/60 font-light mt-1">
              Official updates from Income Tax & GST Portals
            </p>
          </div>
        </div>
        <Button
          onClick={handleRefresh}
          variant="outline"
          className="border-[#628ca2]/40 text-[#628ca2] hover:bg-[#628ca2] hover:text-white"
          disabled={isRefreshing}
        >
          <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </motion.div>

      {/* Last Updated Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="flex items-center justify-between p-4 bg-[#628ca2]/5 border border-[#628ca2]/10"
      >
        <div className="flex items-center space-x-2 text-sm text-white/70">
          <Bell className="w-4 h-4 text-[#628ca2]" />
          <span>Last updated: {lastUpdated.toLocaleTimeString('en-IN')}</span>
        </div>
        <div className="flex items-center space-x-2">
          <Badge className="bg-[#628ca2] text-white">
            {newsItems.filter(n => n.isNew).length} New
          </Badge>
          <Badge variant="outline" className="border-[#628ca2]/40 text-white/70">
            {newsItems.length} Total Updates
          </Badge>
        </div>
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
                  ? 'bg-[#628ca2] text-white'
                  : 'border-[#628ca2]/40 text-white/70 hover:bg-[#628ca2]/20 hover:text-white'
              } transition-all duration-300`}
            >
              {category.label}
              <Badge 
                className={`ml-2 ${
                  selectedCategory === category.id
                    ? 'bg-white/20 text-white'
                    : 'bg-[#628ca2]/10 text-[#628ca2]'
                }`}
              >
                {category.count}
              </Badge>
            </Button>
          ))}
        </div>
      </motion.div>

      {/* News Items */}
      <div className="space-y-4">
        {filteredNews.length === 0 ? (
          <Card className="bg-black/50 border-[#628ca2]/20">
            <CardContent className="p-12 text-center">
              <Newspaper className="w-16 h-16 text-white/20 mx-auto mb-4" />
              <p className="text-white/60 font-light">No updates found for this category</p>
            </CardContent>
          </Card>
        ) : (
          filteredNews.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -3 }}
            >
              <Card className="bg-black/50 border-[#628ca2]/20 hover:border-[#628ca2]/40 transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        <Badge className={getCategoryColor(item.category)}>
                          {item.category}
                        </Badge>
                        {item.isNew && (
                          <Badge className="bg-red-500 text-white animate-pulse">
                            NEW
                          </Badge>
                        )}
                        <div className="flex items-center text-sm text-white/50">
                          <Calendar className="w-3 h-3 mr-1" />
                          {formatDate(item.date)}
                        </div>
                      </div>
                      <h3 className="text-xl font-light text-white mb-3 group-hover:text-[#628ca2] transition-colors duration-300">
                        {item.title}
                      </h3>
                      <p className="text-white/70 font-light leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-[#628ca2]/10">
                    <Button
                      onClick={() => window.open(item.url, '_blank')}
                      variant="ghost"
                      className="text-[#628ca2] hover:bg-[#628ca2]/10 group-hover:translate-x-1 transition-all duration-300"
                    >
                      Read Full Update
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))
        )}
      </div>

      {/* Subscribe Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <Card className="bg-[#628ca2]/10 border-[#628ca2]/20">
          <CardContent className="p-8 text-center">
            <Bell className="w-12 h-12 text-[#628ca2] mx-auto mb-4" />
            <h3 className="text-2xl font-light mb-3">Stay Updated</h3>
            <p className="text-white/70 font-light mb-6 max-w-2xl mx-auto">
              Want to receive these updates directly? Our team monitors all regulatory changes 
              and ensures our clients are always informed about important deadlines and compliance requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-[#628ca2] text-white hover:bg-white hover:text-black transition-all duration-500">
                <Bell className="w-4 h-4 mr-2" />
                Enable Notifications
              </Button>
              <Button 
                variant="outline" 
                className="border-[#628ca2]/40 text-[#628ca2] hover:bg-[#628ca2] hover:text-white"
              >
                Subscribe to Newsletter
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
          Updates are sourced from official government portals. For detailed clarifications 
          and personalized advice on how these changes affect you, please consult with our team.
        </p>
      </motion.div>
    </div>
  );
}
