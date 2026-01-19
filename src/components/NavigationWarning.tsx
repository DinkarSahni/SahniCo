import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle, Lock, X, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';

interface NavigationWarningProps {
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
  userType: 'client' | 'admin';
}

export default function NavigationWarning({ isOpen, onClose, onLogout, userType }: NavigationWarningProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="relative w-full max-w-lg mx-4"
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Alert Box with Professional Design */}
          <div className="bg-black border-2 border-[#628ca2]/40 overflow-hidden relative">
            {/* Decorative corner elements */}
            <div className="absolute top-0 left-0 w-16 h-16 border-l-2 border-t-2 border-[#628ca2]/30" />
            <div className="absolute bottom-0 right-0 w-16 h-16 border-r-2 border-b-2 border-[#628ca2]/30" />

            {/* Header with Gradient Accent */}
            <div className="relative bg-gradient-to-r from-[#628ca2]/20 via-[#628ca2]/10 to-transparent p-6 border-b border-[#628ca2]/30">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-yellow-500/10 border-2 border-yellow-500/40 flex items-center justify-center">
                    <Lock className="w-7 h-7 text-yellow-400" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-light text-white tracking-wider mb-1">NAVIGATION RESTRICTED</h3>
                    <p className="text-sm text-white/60 font-light tracking-wide">
                      {userType === 'admin' ? 'Admin Portal Session Active' : 'Client Portal Session Active'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="text-white/50 hover:text-white transition-colors duration-300 p-2"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Content Area */}
            <div className="p-8 space-y-6">
              {/* Main Warning Message */}
              <div className="bg-yellow-500/5 border border-yellow-500/20 p-6">
                <div className="flex items-start space-x-4">
                  <AlertTriangle className="w-6 h-6 text-yellow-400 mt-1 flex-shrink-0" />
                  <div className="space-y-3">
                    <p className="text-white/90 font-light leading-relaxed text-lg">
                      You are currently logged into your {userType === 'admin' ? 'admin' : 'client'} portal session.
                    </p>
                    <p className="text-white/70 font-light leading-relaxed">
                      To navigate to other sections of the website, please logout from your current portal session first.
                    </p>
                  </div>
                </div>
              </div>

              {/* Security Information */}
              <div className="bg-[#628ca2]/5 border border-[#628ca2]/20 p-5">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 border border-[#628ca2]/40 flex items-center justify-center flex-shrink-0">
                      <Lock className="w-4 h-4 text-[#628ca2]" />
                    </div>
                    <div>
                      <p className="text-[#628ca2] font-medium tracking-wide">SECURITY MEASURE</p>
                      <p className="text-sm text-white/60 font-light mt-1">
                        This restriction ensures your session data remains secure and prevents unauthorized access.
                      </p>
                    </div>
                  </div>
                  
                  <div className="pl-11 space-y-2 text-sm text-white/50 font-light">
                    <p>• Active sessions are isolated for security</p>
                    <p>• Unsaved changes will be preserved</p>
                    <p>• You can return to the portal after logout</p>
                  </div>
                </div>
              </div>

              {/* Action Instructions */}
              <div className="bg-black/40 border border-white/5 p-5">
                <p className="text-white/70 font-light text-center leading-relaxed">
                  To continue, please use the <span className="text-red-400 font-medium">LOGOUT</span> button in the header, 
                  then navigate to your desired section.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  onClick={onClose}
                  variant="outline"
                  className="flex-1 border-[#628ca2]/40 text-[#628ca2] bg-transparent hover:bg-[#628ca2]/10 hover:border-[#628ca2] transition-all duration-300 py-6 font-light tracking-wider"
                >
                  <ArrowRight className="mr-2 w-5 h-5 rotate-180" />
                  STAY IN PORTAL
                </Button>
                <Button
                  onClick={onLogout}
                  className="flex-1 bg-red-500/90 text-white hover:bg-red-600 transition-all duration-300 py-6 font-light tracking-wider border-2 border-red-500"
                >
                  <Lock className="mr-2 w-5 h-5" />
                  LOGOUT NOW
                </Button>
              </div>

              {/* Footer Note */}
              <div className="text-center pt-4 border-t border-white/5">
                <p className="text-xs text-white/40 font-light">
                  © 2026 Sahni & Co. | Secure Portal Access Management
                </p>
              </div>
            </div>

            {/* Animated Border Effect */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#628ca2]/50 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#628ca2]/50 to-transparent" />
            </motion.div>
          </div>

          {/* Floating Decorative Elements */}
          <motion.div
            className="absolute -top-3 -right-3 w-24 h-24 border border-[#628ca2]/10 pointer-events-none"
            animate={{
              rotate: [0, 90, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -bottom-3 -left-3 w-20 h-20 border border-yellow-400/10 pointer-events-none"
            animate={{
              rotate: [0, -90, 0],
              scale: [1, 1.15, 1],
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
