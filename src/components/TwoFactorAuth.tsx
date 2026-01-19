import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Shield, Mail, Smartphone, Key, X, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { toast } from 'sonner';

interface TwoFactorAuthProps {
  isOpen: boolean;
  onClose: () => void;
  onVerified: () => void;
  email: string;
}

export default function TwoFactorAuth({ isOpen, onClose, onVerified, email }: TwoFactorAuthProps) {
  const [method, setMethod] = useState<'email' | 'sms' | null>(null);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [generatedOTP, setGeneratedOTP] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [countdown, setCountdown] = useState(30);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (method && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0) {
      setCanResend(true);
    }
  }, [countdown, method]);

  const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
  };

  const sendOTP = (resend = false) => {
    const newOTP = generateOTP();
    setGeneratedOTP(newOTP);
    
    // In production, this would send actual OTP via email/SMS
    console.log(`OTP for ${method}: ${newOTP}`);
    
    if (resend) {
      toast.success(`New OTP sent to your ${method === 'email' ? 'email' : 'phone'}`);
      setCountdown(30);
      setCanResend(false);
    } else {
      toast.success(`OTP sent to your ${method === 'email' ? 'email' : 'phone'}`);
    }
    
    // For demo purposes, show OTP in console
    setTimeout(() => {
      toast.info(`Demo OTP: ${newOTP} (check console)`, { duration: 5000 });
    }, 500);
  };

  const handleMethodSelect = (selectedMethod: 'email' | 'sms') => {
    setMethod(selectedMethod);
    setCountdown(30);
    setCanResend(false);
    sendOTP();
  };

  const handleOTPChange = (index: number, value: string) => {
    if (value.length > 1) return;
    if (!/^\d*$/.test(value)) return;

    const newOTP = [...otp];
    newOTP[index] = value;
    setOtp(newOTP);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleVerify = () => {
    const enteredOTP = otp.join('');
    
    if (enteredOTP.length !== 6) {
      toast.error('Please enter complete OTP');
      return;
    }

    setIsVerifying(true);

    setTimeout(() => {
      if (enteredOTP === generatedOTP) {
        toast.success('Verification successful!');
        onVerified();
        onClose();
      } else {
        toast.error('Invalid OTP. Please try again.');
        setOtp(['', '', '', '', '', '']);
      }
      setIsVerifying(false);
    }, 1000);
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6);
    if (!/^\d+$/.test(pastedData)) return;

    const newOTP = pastedData.split('');
    while (newOTP.length < 6) newOTP.push('');
    setOtp(newOTP);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-black border border-[#628ca2]/30 max-w-lg w-full p-8"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#628ca2]/20 flex items-center justify-center">
              <Shield className="w-6 h-6 text-[#628ca2]" />
            </div>
            <div>
              <h2 className="text-2xl font-light tracking-wider">TWO-FACTOR AUTHENTICATION</h2>
              <p className="text-sm text-white/60 font-light">Enhanced security for your account</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/5 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {!method ? (
          /* Method Selection */
          <div className="space-y-4">
            <p className="text-white/60 font-light mb-6">
              Choose a verification method to receive your one-time password:
            </p>

            <Card
              onClick={() => handleMethodSelect('email')}
              className="p-6 bg-black border-[#628ca2]/20 cursor-pointer hover:border-[#628ca2] hover:bg-[#628ca2]/5 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#628ca2]/20 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-[#628ca2]" />
                </div>
                <div className="flex-1">
                  <h3 className="font-light mb-1">Email Verification</h3>
                  <p className="text-sm text-white/60 font-light">{email}</p>
                </div>
              </div>
            </Card>

            <Card
              onClick={() => handleMethodSelect('sms')}
              className="p-6 bg-black border-[#628ca2]/20 cursor-pointer hover:border-[#628ca2] hover:bg-[#628ca2]/5 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#628ca2]/20 flex items-center justify-center">
                  <Smartphone className="w-6 h-6 text-[#628ca2]" />
                </div>
                <div className="flex-1">
                  <h3 className="font-light mb-1">SMS Verification</h3>
                  <p className="text-sm text-white/60 font-light">+91 XXXXX XX{email.slice(-3)}</p>
                </div>
              </div>
            </Card>
          </div>
        ) : (
          /* OTP Input */
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#628ca2]/20 mx-auto mb-4 flex items-center justify-center">
                {method === 'email' ? (
                  <Mail className="w-8 h-8 text-[#628ca2]" />
                ) : (
                  <Smartphone className="w-8 h-8 text-[#628ca2]" />
                )}
              </div>
              <p className="text-white/60 font-light mb-6">
                We've sent a 6-digit code to your {method === 'email' ? 'email' : 'phone'}
              </p>
            </div>

            {/* OTP Input Fields */}
            <div className="flex gap-3 justify-center" onPaste={handlePaste}>
              {otp.map((digit, index) => (
                <input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOTPChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className="w-12 h-14 text-center text-2xl bg-black border border-white/20 focus:border-[#628ca2] focus:outline-none transition-colors font-light"
                />
              ))}
            </div>

            {/* Countdown/Resend */}
            <div className="text-center">
              {canResend ? (
                <button
                  onClick={() => sendOTP(true)}
                  className="text-[#628ca2] font-light hover:underline"
                >
                  Resend OTP
                </button>
              ) : (
                <p className="text-sm text-white/40 font-light">
                  Resend OTP in {countdown}s
                </p>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <Button
                onClick={() => {
                  setMethod(null);
                  setOtp(['', '', '', '', '', '']);
                }}
                variant="outline"
                className="flex-1 border-white/30 hover:bg-white hover:text-black"
              >
                Change Method
              </Button>
              <Button
                onClick={handleVerify}
                disabled={otp.some(d => !d) || isVerifying}
                className="flex-1 bg-[#628ca2] hover:bg-white hover:text-black"
              >
                {isVerifying ? 'Verifying...' : 'Verify'}
              </Button>
            </div>

            {/* Security Info */}
            <Card className="p-4 bg-[#628ca2]/5 border-[#628ca2]/20">
              <div className="flex gap-3">
                <Key className="w-5 h-5 text-[#628ca2] flex-shrink-0" />
                <p className="text-sm text-white/70 font-light">
                  This OTP is valid for 5 minutes and can only be used once. Never share your OTP with anyone.
                </p>
              </div>
            </Card>
          </div>
        )}
      </motion.div>
    </div>
  );
}
