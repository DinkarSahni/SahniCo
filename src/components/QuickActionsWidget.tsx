import React from 'react';
import { motion } from 'motion/react';
import { 
  FileText, Calculator, Calendar, DollarSign, Upload, 
  MessageSquare, HelpCircle, Download, TrendingUp, Receipt
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface QuickActionsWidgetProps {
  onNavigate?: (page: string) => void;
}

export default function QuickActionsWidget({ onNavigate }: QuickActionsWidgetProps) {
  const quickActions = [
    {
      id: 'upload-document',
      icon: Upload,
      label: 'Upload Document',
      description: 'Upload new document',
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20',
      action: () => console.log('Upload document')
    },
    {
      id: 'calculate-tax',
      icon: Calculator,
      label: 'Calculate Tax',
      description: 'Use tax calculator',
      color: 'text-[#628ca2]',
      bgColor: 'bg-[#628ca2]/10',
      borderColor: 'border-[#628ca2]/20',
      action: () => onNavigate?.('calculators')
    },
    {
      id: 'view-calendar',
      icon: Calendar,
      label: 'Tax Calendar',
      description: 'View deadlines',
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-500/10',
      borderColor: 'border-yellow-500/20',
      action: () => console.log('View calendar')
    },
    {
      id: 'track-expenses',
      icon: Receipt,
      label: 'Track Expenses',
      description: 'Manage expenses',
      color: 'text-green-400',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-500/20',
      action: () => console.log('Track expenses')
    },
    {
      id: 'download-reports',
      icon: Download,
      label: 'Download Reports',
      description: 'Get tax reports',
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/20',
      action: () => console.log('Download reports')
    },
    {
      id: 'contact-ca',
      icon: MessageSquare,
      label: 'Contact CA',
      description: 'Get professional help',
      color: 'text-pink-400',
      bgColor: 'bg-pink-500/10',
      borderColor: 'border-pink-500/20',
      action: () => onNavigate?.('contact')
    }
  ];

  return (
    <Card className="bg-black/50 border-[#628ca2]/20">
      <CardHeader>
        <CardTitle className="text-xl font-light text-white flex items-center">
          <TrendingUp className="mr-3 w-6 h-6 text-[#628ca2]" />
          QUICK ACTIONS
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {quickActions.map((action, index) => (
            <motion.button
              key={action.id}
              onClick={action.action}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className={`p-4 ${action.bgColor} ${action.borderColor} border rounded-lg transition-all duration-300 hover:shadow-lg group`}
            >
              <div className="flex flex-col items-center text-center space-y-2">
                <div className={`w-12 h-12 ${action.bgColor} rounded-lg flex items-center justify-center ${action.color} group-hover:scale-110 transition-transform duration-300`}>
                  <action.icon className="w-6 h-6" />
                </div>
                <div>
                  <div className={`font-light text-sm ${action.color}`}>
                    {action.label}
                  </div>
                  <div className="text-xs text-white/50 mt-1">
                    {action.description}
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}