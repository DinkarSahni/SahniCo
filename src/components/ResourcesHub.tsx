import React from 'react';
import { motion } from 'motion/react';
import { 
  BookOpen, 
  Calculator, 
  FileText, 
  TrendingUp, 
  HelpCircle, 
  Briefcase, 
  Map, 
  BarChart3,
  Zap,
  Target,
  Award,
  Users
} from 'lucide-react';

interface ResourcesHubProps {
  onNavigate: (page: string) => void;
}

export default function ResourcesHub({ onNavigate }: ResourcesHubProps) {
  const featuredResources = [
    {
      id: 'knowledge',
      title: 'Knowledge Portal',
      description: 'Comprehensive articles and guides on taxation, compliance, and financial planning',
      icon: BookOpen,
      color: 'from-blue-500/20 to-cyan-500/20',
      borderColor: 'border-blue-500/30',
      stats: '50+ Articles'
    },
    {
      id: 'blog',
      title: 'Blog & Articles',
      description: 'Latest insights, tax updates, and professional commentary from our experts',
      icon: FileText,
      color: 'from-purple-500/20 to-pink-500/20',
      borderColor: 'border-purple-500/30',
      stats: '100+ Posts'
    },
    {
      id: 'calculators',
      title: 'Tax Calculators',
      description: '10+ professional calculators for income tax, GST, HRA, capital gains, and more',
      icon: Calculator,
      color: 'from-green-500/20 to-emerald-500/20',
      borderColor: 'border-green-500/30',
      stats: '10+ Tools'
    },
    {
      id: 'case-studies',
      title: 'Case Studies',
      description: 'Real success stories demonstrating our expertise in solving complex challenges',
      icon: Award,
      color: 'from-orange-500/20 to-red-500/20',
      borderColor: 'border-orange-500/30',
      stats: '6 Stories'
    }
  ];

  const additionalResources = [
    {
      id: 'quick-reference',
      title: 'Quick Reference',
      description: 'Tax rates, deadlines, and compliance information',
      icon: Zap
    },
    {
      id: 'comparison-tool',
      title: 'Tax Comparison',
      description: 'Compare multiple tax scenarios side-by-side',
      icon: BarChart3
    },
    {
      id: 'faq',
      title: 'FAQ',
      description: 'Answers to 27 common questions',
      icon: HelpCircle
    },
    {
      id: 'careers',
      title: 'Careers',
      description: 'Join our professional team',
      icon: Briefcase
    },
    {
      id: 'sitemap',
      title: 'Site Map',
      description: 'Complete website navigation',
      icon: Map
    }
  ];

  return (
    <div className="min-h-screen bg-black pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl mb-6">
            RESOURCE <span className="text-[#628ca2]">HUB</span>
          </h1>
          <div className="w-32 h-px bg-[#628ca2] mx-auto mb-8" />
          <p className="text-xl text-white/60 max-w-3xl mx-auto">
            Your comprehensive collection of professional resources, tools, and insights for taxation, compliance, and financial management
          </p>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
        >
          {[
            { label: 'Articles', value: '150+', icon: FileText },
            { label: 'Calculators', value: '10+', icon: Calculator },
            { label: 'Case Studies', value: '6', icon: Award },
            { label: 'Resources', value: '200+', icon: Target }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className="bg-white/5 backdrop-blur-xl border border-[#628ca2]/20 rounded-2xl p-6 text-center hover:border-[#628ca2]/40 transition-all duration-300"
            >
              <stat.icon className="w-8 h-8 text-[#628ca2] mx-auto mb-3" />
              <div className="text-3xl text-white mb-1">{stat.value}</div>
              <div className="text-sm text-white/60">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Featured Resources */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-20"
        >
          <h2 className="text-3xl mb-12 text-center">
            FEATURED <span className="text-[#628ca2]">RESOURCES</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {featuredResources.map((resource, index) => (
              <motion.button
                key={resource.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate(resource.id)}
                className={`bg-gradient-to-br ${resource.color} backdrop-blur-xl border ${resource.borderColor} rounded-3xl p-8 text-left hover:shadow-2xl hover:shadow-[#628ca2]/10 transition-all duration-500 group`}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className={`p-4 bg-white/10 rounded-2xl group-hover:bg-white/20 transition-all duration-300`}>
                    <resource.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-sm text-white/60 bg-white/10 px-4 py-2 rounded-full">
                    {resource.stats}
                  </div>
                </div>
                
                <h3 className="text-2xl mb-3 group-hover:text-[#628ca2] transition-colors duration-300">
                  {resource.title}
                </h3>
                
                <p className="text-white/60 mb-6">
                  {resource.description}
                </p>
                
                <div className="flex items-center text-[#628ca2] group-hover:translate-x-2 transition-transform duration-300">
                  <span className="text-sm tracking-wider">EXPLORE</span>
                  <motion.span
                    className="ml-2"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Additional Resources */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <h2 className="text-3xl mb-12 text-center">
            ADDITIONAL <span className="text-[#628ca2]">TOOLS</span>
          </h2>
          
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {additionalResources.map((resource, index) => (
              <motion.button
                key={resource.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.9 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate(resource.id)}
                className="bg-white/5 backdrop-blur-xl border border-[#628ca2]/20 rounded-2xl p-6 text-center hover:bg-white/10 hover:border-[#628ca2]/40 transition-all duration-300 group"
              >
                <div className="bg-[#628ca2]/20 p-4 rounded-2xl mx-auto mb-4 w-16 h-16 flex items-center justify-center group-hover:bg-[#628ca2]/30 transition-colors duration-300">
                  <resource.icon className="w-8 h-8 text-[#628ca2]" />
                </div>
                
                <h3 className="text-lg mb-2 group-hover:text-[#628ca2] transition-colors duration-300">
                  {resource.title}
                </h3>
                
                <p className="text-sm text-white/60">
                  {resource.description}
                </p>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-20 bg-gradient-to-r from-[#628ca2]/20 to-[#527a8a]/20 backdrop-blur-xl border border-[#628ca2]/30 rounded-3xl p-12 text-center"
        >
          <Users className="w-16 h-16 text-[#628ca2] mx-auto mb-6" />
          <h2 className="text-3xl mb-4">
            NEED EXPERT <span className="text-[#628ca2]">ASSISTANCE?</span>
          </h2>
          <p className="text-white/60 mb-8 max-w-2xl mx-auto">
            Our professional team is ready to help you with personalized consultation and expert guidance
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('contact')}
            className="bg-[#628ca2] hover:bg-[#527a8a] text-white px-10 py-4 rounded-full text-lg tracking-wider transition-all duration-300"
          >
            CONTACT US
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
