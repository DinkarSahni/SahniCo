import React from 'react';
import { motion } from 'motion/react';
import { Home, Search, Calculator, BookOpen, ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';

interface NotFoundPageProps {
  onNavigate: (page: string) => void;
}

export default function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  const quickLinks = [
    { icon: Home, label: 'Go Home', page: 'home', color: '#628ca2' },
    { icon: Calculator, label: 'Calculators', page: 'calculators', color: '#7a9fb2' },
    { icon: BookOpen, label: 'Knowledge Portal', page: 'knowledge', color: '#8ab2c5' },
    { icon: Search, label: 'Services', page: 'services', color: '#9ac5d8' },
  ];

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-8 pt-20 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-5">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#628ca2] rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [1, 2, 1],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* 404 Number */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <motion.h1 
            className="text-[180px] md:text-[280px] font-light leading-none tracking-tighter"
            style={{
              background: 'linear-gradient(135deg, #628ca2 0%, #ffffff 50%, #628ca2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            404
          </motion.h1>
        </motion.div>

        {/* Error Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-4xl md:text-5xl mb-6 tracking-wider">
            PAGE NOT <span className="text-[#628ca2]">FOUND</span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
            The page you're looking for seems to have gone missing. Don't worry - our tax experts are much better at finding deductions than we are at hiding pages!
          </p>
        </motion.div>

        {/* Decorative Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="w-32 h-px bg-gradient-to-r from-transparent via-[#628ca2] to-transparent mx-auto mb-16"
        />

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-12"
        >
          <p className="text-white/60 mb-8 tracking-wider text-sm">
            QUICK NAVIGATION
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {quickLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <motion.button
                  key={link.page}
                  onClick={() => onNavigate(link.page)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  whileHover={{ y: -10, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative bg-white/5 border border-[#628ca2]/20 rounded-xl p-8 hover:bg-[#628ca2]/10 hover:border-[#628ca2]/60 transition-all duration-500"
                >
                  <motion.div
                    className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `radial-gradient(circle at center, ${link.color}15 0%, transparent 70%)`,
                    }}
                  />
                  <Icon className="w-8 h-8 mx-auto mb-4 text-[#628ca2] group-hover:text-white transition-colors duration-300" />
                  <span className="text-sm tracking-widest text-white/80 group-hover:text-white transition-colors duration-300">
                    {link.label}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Primary CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <Button
            onClick={() => onNavigate('home')}
            className="group bg-gradient-to-r from-[#628ca2] to-[#527a8a] hover:from-white hover:to-white hover:text-black px-12 py-6 text-base tracking-[0.3em] border-2 border-[#628ca2]/30 shadow-xl shadow-[#628ca2]/20 relative overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-3">
              <ArrowLeft className="w-5 h-5 group-hover:animate-pulse" />
              BACK TO HOME
            </span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0"
              animate={{ x: ['-200%', '200%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            />
          </Button>
        </motion.div>

        {/* Help Text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-16 text-white/40 text-sm tracking-wider"
        >
          Need help? <button onClick={() => onNavigate('contact')} className="text-[#628ca2] hover:text-white transition-colors duration-300 underline">Contact us</button> or try using the search feature.
        </motion.p>
      </div>
    </div>
  );
}
