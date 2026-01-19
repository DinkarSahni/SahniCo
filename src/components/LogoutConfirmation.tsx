import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle, LogOut, X } from 'lucide-react';
import { Button } from './ui/button';

interface LogoutConfirmationProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  userType: 'client' | 'admin';
}

export default function LogoutConfirmation({ isOpen, onClose, onConfirm, userType }: LogoutConfirmationProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="relative w-full max-w-md mx-4"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Alert Box */}
          <div className="bg-black border-2 border-[#628ca2]/30 overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-[#628ca2] to-[#628ca2]/80 p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-white/20 border border-white/30 flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-light text-white tracking-wider">LOGOUT CONFIRMATION</h3>
                    <p className="text-sm text-white/80 font-light mt-1">
                      {userType === 'admin' ? 'Admin Portal' : 'Client Portal'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="text-white/60 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 space-y-6">
              <div className="space-y-4">
                <p className="text-white/90 font-light leading-relaxed">
                  Are you sure you want to logout from your {userType === 'admin' ? 'admin' : 'client'} portal?
                </p>
                
                <div className="bg-yellow-500/10 border border-yellow-500/30 p-4">
                  <div className="flex items-start space-x-3">
                    <AlertTriangle className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                    <div className="space-y-2 text-sm text-yellow-200/90 font-light">
                      <p className="font-medium">Important Notice:</p>
                      <ul className="space-y-1 pl-4">
                        <li>• Any unsaved changes will be lost</li>
                        <li>• Active sessions will be terminated</li>
                        <li>• You will need to login again to access the portal</li>
                        {userType === 'admin' && (
                          <li>• All administrative operations will be suspended</li>
                        )}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-[#628ca2]/10 border border-[#628ca2]/30 p-4">
                  <p className="text-sm text-white/70 font-light">
                    <span className="text-[#628ca2] font-medium">Security Tip:</span> Always logout when using shared computers or public networks to protect your sensitive information.
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <Button
                  onClick={onClose}
                  variant="outline"
                  className="flex-1 border-[#628ca2]/40 text-[#628ca2] bg-transparent hover:bg-[#628ca2]/10 hover:border-[#628ca2] transition-all duration-300 py-6 font-light tracking-wider"
                >
                  <X className="mr-2 w-4 h-4" />
                  CANCEL
                </Button>
                <Button
                  onClick={onConfirm}
                  className="flex-1 bg-red-500 text-white hover:bg-red-600 transition-all duration-300 py-6 font-light tracking-wider"
                >
                  <LogOut className="mr-2 w-4 h-4" />
                  CONFIRM LOGOUT
                </Button>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute -top-2 -right-2 w-20 h-20 border border-[#628ca2]/20 pointer-events-none" />
          <div className="absolute -bottom-2 -left-2 w-16 h-16 border border-[#628ca2]/20 pointer-events-none" />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
