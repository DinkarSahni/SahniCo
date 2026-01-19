import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bell, X, CheckCircle, AlertTriangle, Info, FileText, 
  Calendar, DollarSign, Clock, Check, Trash2 
} from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { ScrollArea } from './ui/scroll-area';

interface Notification {
  id: string;
  type: 'deadline' | 'document' | 'tax' | 'info' | 'warning';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  actionLabel?: string;
  actionUrl?: string;
}

interface NotificationCenterProps {
  onNavigate?: (page: string) => void;
}

export default function NotificationCenter({ onNavigate }: NotificationCenterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'deadline',
      title: 'GST Return Due Soon',
      message: 'GSTR-3B return filing due in 3 days (October 20, 2025)',
      timestamp: new Date('2025-10-08T10:30:00'),
      read: false,
      actionLabel: 'View Calendar',
      actionUrl: 'portal'
    },
    {
      id: '2',
      type: 'document',
      title: 'New Document Uploaded',
      message: 'Your ITR acknowledgment for AY 2024-25 is now available',
      timestamp: new Date('2025-10-07T15:45:00'),
      read: false,
      actionLabel: 'View Documents',
      actionUrl: 'portal'
    },
    {
      id: '3',
      type: 'tax',
      title: 'Tax Saving Opportunity',
      message: 'You can still claim ₹25,000 under Section 80D this year',
      timestamp: new Date('2025-10-06T09:00:00'),
      read: true,
      actionLabel: 'View Details',
      actionUrl: 'portal'
    },
    {
      id: '4',
      type: 'info',
      title: 'New Tax Update',
      message: 'Income Tax Department announces extended deadline for ITR filing',
      timestamp: new Date('2025-10-05T14:20:00'),
      read: true,
      actionLabel: 'Read More',
      actionUrl: 'knowledge'
    },
    {
      id: '5',
      type: 'warning',
      title: 'Advance Tax Payment Due',
      message: 'Third installment of advance tax is due on December 15, 2025',
      timestamp: new Date('2025-10-04T11:00:00'),
      read: true,
      actionLabel: 'Calculate Tax',
      actionUrl: 'calculators'
    }
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const getIcon = (type: string) => {
    switch (type) {
      case 'deadline':
        return <Calendar className="w-5 h-5" />;
      case 'document':
        return <FileText className="w-5 h-5" />;
      case 'tax':
        return <DollarSign className="w-5 h-5" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5" />;
      default:
        return <Info className="w-5 h-5" />;
    }
  };

  const getColor = (type: string) => {
    switch (type) {
      case 'deadline':
        return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20';
      case 'document':
        return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
      case 'tax':
        return 'text-green-400 bg-green-500/10 border-green-500/20';
      case 'warning':
        return 'text-red-400 bg-red-500/10 border-red-500/20';
      default:
        return 'text-[#628ca2] bg-[#628ca2]/10 border-[#628ca2]/20';
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const getTimeAgo = (date: Date) => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
    return date.toLocaleDateString('en-IN');
  };

  return (
    <div className="relative">
      {/* Bell Icon Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 hover:bg-[#628ca2]/10 rounded-lg transition-colors duration-300"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Bell className="w-6 h-6 text-[#628ca2]" />
        
        {/* Unread Badge */}
        {unreadCount > 0 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center"
          >
            <span className="text-xs text-white font-bold">
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          </motion.div>
        )}
        
        {/* Pulse Animation for Unread */}
        {unreadCount > 0 && (
          <motion.div
            className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full"
            animate={{ scale: [1, 1.2, 1], opacity: [0.7, 0, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
      </motion.button>

      {/* Notification Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />

            {/* Dropdown Panel */}
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute right-0 mt-2 w-96 bg-black border border-[#628ca2]/20 rounded-lg shadow-2xl z-50 overflow-hidden"
            >
              {/* Header */}
              <div className="p-4 border-b border-[#628ca2]/20 bg-[#628ca2]/5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-light text-white">Notifications</h3>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1 hover:bg-white/10 rounded transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                {notifications.length > 0 && (
                  <div className="flex items-center justify-between text-sm">
                    <Badge className="bg-[#628ca2] text-white">
                      {unreadCount} Unread
                    </Badge>
                    <div className="flex space-x-2">
                      {unreadCount > 0 && (
                        <Button
                          onClick={markAllAsRead}
                          variant="ghost"
                          size="sm"
                          className="text-[#628ca2] hover:bg-[#628ca2]/10 h-7 px-2 text-xs"
                        >
                          <Check className="w-3 h-3 mr-1" />
                          Mark all read
                        </Button>
                      )}
                      <Button
                        onClick={clearAll}
                        variant="ghost"
                        size="sm"
                        className="text-red-400 hover:bg-red-500/10 h-7 px-2 text-xs"
                      >
                        <Trash2 className="w-3 h-3 mr-1" />
                        Clear all
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              {/* Notifications List */}
              <ScrollArea className="max-h-[500px]">
                {notifications.length === 0 ? (
                  <div className="p-12 text-center">
                    <Bell className="w-12 h-12 text-white/20 mx-auto mb-3" />
                    <p className="text-white/60 font-light">No notifications</p>
                    <p className="text-white/40 text-sm mt-1">You're all caught up!</p>
                  </div>
                ) : (
                  <div className="divide-y divide-[#628ca2]/10">
                    {notifications.map((notification, index) => (
                      <motion.div
                        key={notification.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className={`p-4 hover:bg-[#628ca2]/5 transition-colors cursor-pointer ${
                          !notification.read ? 'bg-[#628ca2]/5' : ''
                        }`}
                        onClick={() => markAsRead(notification.id)}
                      >
                        <div className="flex items-start space-x-3">
                          {/* Icon */}
                          <div className={`p-2 rounded-lg border ${getColor(notification.type)}`}>
                            {getIcon(notification.type)}
                          </div>

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between mb-1">
                              <h4 className={`text-sm font-light ${
                                !notification.read ? 'text-white' : 'text-white/70'
                              }`}>
                                {notification.title}
                              </h4>
                              {!notification.read && (
                                <div className="w-2 h-2 bg-[#628ca2] rounded-full ml-2 flex-shrink-0" />
                              )}
                            </div>
                            
                            <p className="text-xs text-white/60 mb-2 line-clamp-2">
                              {notification.message}
                            </p>
                            
                            <div className="flex items-center justify-between">
                              <div className="flex items-center text-xs text-white/40">
                                <Clock className="w-3 h-3 mr-1" />
                                {getTimeAgo(notification.timestamp)}
                              </div>
                              
                              {notification.actionLabel && (
                                <Button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    if (onNavigate && notification.actionUrl) {
                                      onNavigate(notification.actionUrl);
                                      setIsOpen(false);
                                    }
                                  }}
                                  variant="ghost"
                                  size="sm"
                                  className="text-[#628ca2] hover:bg-[#628ca2]/10 h-6 px-2 text-xs"
                                >
                                  {notification.actionLabel}
                                </Button>
                              )}
                            </div>
                          </div>

                          {/* Delete Button */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteNotification(notification.id);
                            }}
                            className="p-1 hover:bg-red-500/10 rounded text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </ScrollArea>

              {/* Footer */}
              {notifications.length > 0 && (
                <div className="p-3 border-t border-[#628ca2]/20 bg-[#628ca2]/5 text-center">
                  <button
                    onClick={() => {
                      if (onNavigate) {
                        onNavigate('portal');
                        setIsOpen(false);
                      }
                    }}
                    className="text-sm text-[#628ca2] hover:underline font-light"
                  >
                    View All Notifications
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}