import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, CheckCircle, TrendingUp, FileText, Calendar } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Checkbox } from './ui/checkbox';
import { toast } from 'sonner';
import { sendEmail } from './EmailService';

export default function NewsletterSystem() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [preferences, setPreferences] = useState({
    taxUpdates: true,
    compliance: true,
    financialTips: false,
    marketInsights: false,
    legalUpdates: false
  });
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = [
    { id: 'taxUpdates', label: 'Tax Updates & Changes', icon: FileText, description: 'Latest income tax, GST, and TDS updates' },
    { id: 'compliance', label: 'Compliance Deadlines', icon: Calendar, description: 'Important filing dates and reminders' },
    { id: 'financialTips', label: 'Financial Planning Tips', icon: TrendingUp, description: 'Investment and savings strategies' },
    { id: 'marketInsights', label: 'Market Insights', icon: TrendingUp, description: 'Economic trends and analysis' },
    { id: 'legalUpdates', label: 'Legal & Regulatory News', icon: FileText, description: 'Corporate law and regulatory changes' }
  ];

  const handleSubscribe = async () => {
    if (!email || !name) {
      toast.error('Please enter your name and email');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    const selectedPreferences = Object.entries(preferences)
      .filter(([_, selected]) => selected)
      .map(([key]) => categories.find(c => c.id === key)?.label)
      .join(', ');

    if (!selectedPreferences) {
      toast.error('Please select at least one newsletter category');
      return;
    }

    setIsSubmitting(true);

    const emailSubject = 'Newsletter Subscription - Sahni & Co.';
    const emailBody = `
      New Newsletter Subscription:
      
      Name: ${name}
      Email: ${email}
      
      Subscribed Categories:
      ${selectedPreferences}
      
      Thank you for subscribing to our newsletter!
    `;

    const success = await sendEmail(emailSubject, emailBody, email);

    if (success) {
      setIsSubscribed(true);
      toast.success('Successfully subscribed to our newsletter!');
      
      // Send welcome email
      setTimeout(() => {
        toast.info('Check your email for a welcome message');
      }, 1000);
    } else {
      toast.error('Failed to subscribe. Please try again.');
    }

    setIsSubmitting(false);
  };

  if (isSubscribed) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-16"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
        >
          <CheckCircle className="w-24 h-24 text-[#628ca2] mx-auto mb-6" />
        </motion.div>
        <h3 className="text-3xl font-light tracking-wider mb-4">
          SUBSCRIPTION <span className="text-[#628ca2]">CONFIRMED</span>
        </h3>
        <p className="text-white/60 font-light mb-8 max-w-md mx-auto">
          Thank you for subscribing! You'll receive our newsletter based on your selected preferences.
        </p>
        <Button
          onClick={() => {
            setIsSubscribed(false);
            setEmail('');
            setName('');
          }}
          variant="outline"
          className="border-[#628ca2]/40 text-[#628ca2] hover:bg-[#628ca2] hover:text-white"
        >
          Subscribe Another Email
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="p-8 lg:p-12 bg-black border-[#628ca2]/20">
          <div className="text-center mb-10">
            <div className="w-20 h-20 bg-[#628ca2]/20 mx-auto mb-6 flex items-center justify-center">
              <Mail className="w-10 h-10 text-[#628ca2]" />
            </div>
            <h2 className="text-3xl font-light tracking-wider mb-4">
              SUBSCRIBE TO OUR <span className="text-[#628ca2]">NEWSLETTER</span>
            </h2>
            <p className="text-white/60 font-light max-w-2xl mx-auto">
              Stay informed with the latest tax updates, compliance deadlines, and financial insights delivered to your inbox
            </p>
          </div>

          {/* Personal Information */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div>
              <label className="block mb-2 font-light">Full Name *</label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="bg-black border-white/20"
              />
            </div>
            <div>
              <label className="block mb-2 font-light">Email Address *</label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.email@example.com"
                className="bg-black border-white/20"
              />
            </div>
          </div>

          {/* Newsletter Preferences */}
          <div className="mb-8">
            <h3 className="text-lg font-light tracking-wider mb-6">SELECT YOUR INTERESTS</h3>
            <div className="space-y-4">
              {categories.map((category) => (
                <motion.div
                  key={category.id}
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-4 p-4 border border-white/10 hover:border-[#628ca2]/30 transition-all cursor-pointer"
                  onClick={() => setPreferences(prev => ({
                    ...prev,
                    [category.id]: !prev[category.id as keyof typeof prev]
                  }))}
                >
                  <Checkbox
                    checked={preferences[category.id as keyof typeof preferences]}
                    onCheckedChange={(checked) => setPreferences(prev => ({
                      ...prev,
                      [category.id]: checked as boolean
                    }))}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <category.icon className="w-5 h-5 text-[#628ca2]" />
                      <h4 className="font-light">{category.label}</h4>
                    </div>
                    <p className="text-sm text-white/60 font-light">{category.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Frequency Information */}
          <div className="mb-8 p-6 bg-[#628ca2]/5 border border-[#628ca2]/20">
            <h4 className="flex items-center gap-2 mb-3 font-light">
              <Calendar className="w-5 h-5 text-[#628ca2]" />
              Newsletter Frequency
            </h4>
            <ul className="space-y-2 text-sm text-white/70 font-light">
              <li>• Weekly Digest: Every Monday with the week's important updates</li>
              <li>• Monthly Report: Comprehensive analysis on the first of each month</li>
              <li>• Breaking Updates: Immediate alerts for critical regulatory changes</li>
              <li>• Special Editions: Quarterly deep-dives on specific topics</li>
            </ul>
          </div>

          {/* Privacy Notice */}
          <div className="mb-8 p-4 bg-white/5 border border-white/10">
            <p className="text-xs text-white/60 font-light">
              <strong className="text-[#628ca2]">Privacy Notice:</strong> Your email will only be used to send our newsletter and important updates. 
              We never share your information with third parties. You can unsubscribe at any time from any email.
            </p>
          </div>

          {/* Submit Button */}
          <Button
            onClick={handleSubscribe}
            disabled={isSubmitting}
            className="w-full bg-[#628ca2] hover:bg-white hover:text-black py-6 text-lg"
          >
            {isSubmitting ? 'SUBSCRIBING...' : 'SUBSCRIBE NOW'}
          </Button>
        </Card>
      </motion.div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        {[
          { label: 'Subscribers', value: '5,000+', icon: Mail },
          { label: 'Open Rate', value: '68%', icon: TrendingUp },
          { label: 'Monthly Issues', value: '4-6', icon: FileText }
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * index }}
          >
            <Card className="p-6 bg-black border-[#628ca2]/20 text-center">
              <stat.icon className="w-8 h-8 text-[#628ca2] mx-auto mb-3" />
              <p className="text-3xl font-light text-[#628ca2] mb-1">{stat.value}</p>
              <p className="text-sm text-white/60 font-light">{stat.label}</p>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
