import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Zap, Brain, Cpu, Lightbulb } from 'lucide-react';
import { Button } from './ui/button';

interface TaxMateAIProps {
  onNavigateToChat: () => void;
}

export default function TaxMateAI({ onNavigateToChat }: TaxMateAIProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const quickQuestions = [
    'Calculate income tax for ₹8L salary',
    'GST registration requirements',
    'Section 80C deduction options',
    'TDS rates for professional payments',
    'Home loan tax benefits',
    'ELSS vs PPF comparison'
  ];

  const capabilities = [
    {
      title: "NEURAL TAX COMPUTATION",
      description: "Advanced AI algorithms for complex tax calculations with real-time optimization and scenario analysis.",
      icon: Brain
    },
    {
      title: "REGULATORY INTELLIGENCE", 
      description: "Continuous monitoring and analysis of tax law changes with predictive compliance recommendations.",
      icon: Cpu
    },
    {
      title: "STRATEGIC OPTIMIZATION",
      description: "Machine learning-powered financial planning with personalized tax-saving strategies and risk assessment.",
      icon: Lightbulb
    }
  ];

  return (
    <div className="min-h-screen bg-black pt-20 relative overflow-hidden">
      {/* Dynamic Neural Network Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#628ca2]/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [1, 2.5, 1],
              opacity: [0.2, 0.8, 0.2],
              x: [0, Math.random() * 200 - 100],
              y: [0, Math.random() * 200 - 100],
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative px-4 sm:px-6 lg:px-8">
        {/* Advanced Neural Network Animation */}
        <div className="absolute inset-0 opacity-10">
          {/* Neural Network Nodes */}
          {[...Array(25)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3 bg-[#628ca2] rounded-full"
              style={{
                left: `${10 + (i % 5) * 20}%`,
                top: `${15 + Math.floor(i / 5) * 17}%`,
              }}
              animate={{
                scale: [1, 1.8, 1],
                opacity: [0.3, 1, 0.3],
                boxShadow: [
                  "0 0 0px #628ca2",
                  "0 0 20px #628ca2",
                  "0 0 0px #628ca2"
                ]
              }}
              transition={{
                duration: 3 + (i % 3),
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
          
          {/* Advanced Connection Lines */}
          <svg className="absolute inset-0 w-full h-full">
            {[...Array(30)].map((_, i) => (
              <motion.line
                key={i}
                x1={`${10 + (i % 5) * 20}%`}
                y1={`${15 + Math.floor(i / 5) * 17}%`}
                x2={`${10 + ((i + 1) % 5) * 20}%`}
                y2={`${15 + Math.floor((i + 1) / 5) * 17}%`}
                stroke="#628ca2"
                strokeWidth="1"
                opacity="0.4"
                animate={{
                  opacity: [0.1, 0.8, 0.1],
                  strokeWidth: [0.5, 2, 0.5],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  delay: i * 0.3,
                }}
              />
            ))}
          </svg>
        </div>
        
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <motion.h1 
              className="text-5xl sm:text-7xl md:text-9xl lg:text-[12rem] font-light leading-[0.8] mb-8 sm:mb-12 tracking-tight"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.5 }}
            >
              TAX<span className="text-[#628ca2]">MATE</span>
              <br />
              <motion.span 
                className="text-[#628ca2]"
                animate={{
                  textShadow: [
                    "0 0 0px #628ca2",
                    "0 0 30px #628ca2",
                    "0 0 0px #628ca2"
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                AI
              </motion.span>
            </motion.h1>
            
            <motion.div
              className="w-24 sm:w-32 h-px bg-[#628ca2] mx-auto mb-8 sm:mb-12"
              initial={{ width: 0 }}
              animate={{ width: 128 }}
              transition={{ duration: 1, delay: 1.2 }}
            />
            
            <motion.p 
              className="text-xl sm:text-2xl md:text-3xl font-light mb-4 sm:mb-6 max-w-4xl mx-auto leading-relaxed px-4"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              NEURAL FINANCIAL INTELLIGENCE
            </motion.p>

            <motion.p 
              className="text-base sm:text-lg font-light text-white/70 mb-12 sm:mb-16 max-w-3xl mx-auto leading-relaxed px-4"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              Advanced artificial intelligence with deep learning capabilities for complex tax analysis, 
              regulatory compliance, and strategic financial optimization with human-like reasoning.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  onClick={onNavigateToChat}
                  className="bg-[#628ca2] text-white px-12 sm:px-20 py-5 sm:py-7 text-base sm:text-xl font-light tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-700 group relative overflow-hidden"
                >
                  <motion.div
                    className="absolute inset-0 bg-white"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.5 }}
                  />
                  <span className="relative z-10 flex items-center">
                    INITIALIZE NEURAL NETWORK
                    <Zap className="ml-3 sm:ml-4 w-5 h-5 sm:w-6 sm:h-6 group-hover:rotate-12 transition-transform duration-300" />
                  </span>
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* AI Capabilities Section */}
      <section className="py-20 sm:py-32 border-t border-[#628ca2]/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16 sm:mb-24"
          >
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-light tracking-tight mb-6 sm:mb-8 leading-tight">
              NEURAL <span className="text-[#628ca2]">ARCHITECTURE</span>
            </h2>
            <motion.div
              className="w-24 sm:w-32 h-px bg-[#628ca2] mx-auto mb-6 sm:mb-8"
              initial={{ width: 0 }}
              whileInView={{ width: 128 }}
              transition={{ duration: 1, delay: 0.5 }}
              viewport={{ once: true }}
            />
            <p className="text-lg sm:text-xl font-light text-white/60 max-w-3xl mx-auto leading-relaxed px-4">
              Cutting-edge AI architecture with deep learning models trained on vast financial datasets
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            {capabilities.map((capability, index) => {
              const IconComponent = capability.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 80 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -15, scale: 1.02 }}
                  className="text-center group cursor-pointer px-4"
                >
                  <motion.div 
                    className="w-24 h-24 sm:w-32 sm:h-32 border border-[#628ca2]/30 mx-auto mb-8 sm:mb-12 flex items-center justify-center group-hover:border-[#628ca2] transition-all duration-700 relative overflow-hidden"
                    whileHover={{ rotate: 5 }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-[#628ca2]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    />
                    <IconComponent className="w-12 h-12 sm:w-16 sm:h-16 text-[#628ca2] relative z-10" />
                  </motion.div>
                  
                  <h3 className="text-xl sm:text-2xl font-light tracking-wide mb-6 sm:mb-8 group-hover:text-[#628ca2] transition-colors duration-500">
                    {capability.title}
                  </h3>
                  
                  <p className="text-white/70 leading-relaxed font-light text-base sm:text-lg">
                    {capability.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Questions */}
      <section className="py-20 sm:py-32 border-t border-[#628ca2]/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-20"
          >
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-light tracking-tight mb-6 sm:mb-8">
              NEURAL <span className="text-[#628ca2]">QUERIES</span>
            </h2>
            <motion.div
              className="w-20 sm:w-24 h-px bg-[#628ca2] mx-auto"
              initial={{ width: 0 }}
              whileInView={{ width: 96 }}
              transition={{ duration: 1, delay: 0.5 }}
              viewport={{ once: true }}
            />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {quickQuestions.map((question, index) => (
              <motion.button
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, y: -5 }}
                onClick={onNavigateToChat}
                className="p-8 sm:p-10 border border-[#628ca2]/20 hover:border-[#628ca2]/60 transition-all duration-500 text-left group relative overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 bg-[#628ca2]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />
                <div className="relative z-10">
                  <div className="w-8 h-8 border border-[#628ca2]/40 mb-6 flex items-center justify-center group-hover:border-[#628ca2] transition-colors duration-500">
                    <Brain className="w-4 h-4 text-[#628ca2]" />
                  </div>
                  <p className="text-base sm:text-lg font-light tracking-wide group-hover:text-[#628ca2] transition-colors duration-500 mb-4">
                    {question}
                  </p>
                  <motion.div
                    className="inline-flex items-center text-[#628ca2] opacity-0 group-hover:opacity-100 transition-all duration-300"
                    initial={{ x: -10 }}
                    whileHover={{ x: 0 }}
                  >
                    <span className="text-sm font-light tracking-wider mr-2">PROCESS QUERY</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>


    </div>
  );
}
