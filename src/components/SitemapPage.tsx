import React from 'react';
import { motion } from 'motion/react';
import { 
  Home, FileText, Calculator, BookOpen, Users, Mail, 
  Lock, Briefcase, TrendingUp, Shield, Globe, Calendar,
  MessageSquare, Settings, HelpCircle, Newspaper, Award
} from 'lucide-react';

interface SitemapPageProps {
  onNavigate: (page: string) => void;
}

export default function SitemapPage({ onNavigate }: SitemapPageProps) {
  const sitemapSections = [
    {
      title: 'Main Pages',
      icon: Home,
      color: '#628ca2',
      links: [
        { label: 'Home', page: 'home', icon: Home },
        { label: 'About Us', page: 'about', icon: Users },
        { label: 'Our Services', page: 'services', icon: Briefcase },
        { label: 'Our Team', page: 'team', icon: Award },
        { label: 'Contact Us', page: 'contact', icon: Mail },
      ]
    },
    {
      title: 'Services',
      icon: Briefcase,
      color: '#7a9fb2',
      links: [
        { label: 'Taxation Services', page: 'services', icon: FileText },
        { label: 'Audit & Assurance', page: 'services', icon: Shield },
        { label: 'Financial Advisory', page: 'services', icon: TrendingUp },
        { label: 'ROC Compliance', page: 'services', icon: FileText },
        { label: 'GST Services', page: 'services', icon: Globe },
      ]
    },
    {
      title: 'Tools & Calculators',
      icon: Calculator,
      color: '#8ab2c5',
      links: [
        { label: 'All Calculators', page: 'calculators', icon: Calculator },
        { label: 'Income Tax Calculator', page: 'calculators', icon: Calculator },
        { label: 'GST Calculator', page: 'calculators', icon: Calculator },
        { label: 'EMI Calculator', page: 'calculators', icon: Calculator },
        { label: 'SIP Calculator', page: 'calculators', icon: Calculator },
        { label: 'HRA Calculator', page: 'calculators', icon: Calculator },
        { label: 'ROC Compliance Checker', page: 'calculators', icon: Shield },
        { label: 'GST Rate Finder', page: 'calculators', icon: Globe },
      ]
    },
    {
      title: 'Knowledge Center',
      icon: BookOpen,
      color: '#9ac5d8',
      links: [
        { label: 'Knowledge Portal', page: 'knowledge', icon: BookOpen },
        { label: 'Blog & Articles', page: 'blog', icon: Newspaper },
        { label: 'Tax Updates', page: 'knowledge', icon: TrendingUp },
        { label: 'FAQ', page: 'faq', icon: HelpCircle },
        { label: 'Case Studies', page: 'case-studies', icon: FileText },
      ]
    },
    {
      title: 'AI & Digital Services',
      icon: MessageSquare,
      color: '#628ca2',
      links: [
        { label: 'TaxMate AI Assistant', page: 'taxmate', icon: MessageSquare },
        { label: 'Tax Calendar', page: 'knowledge', icon: Calendar },
        { label: 'Quick Reference Guide', page: 'quick-reference', icon: BookOpen },
      ]
    },
    {
      title: 'Client Portal',
      icon: Lock,
      color: '#7a9fb2',
      links: [
        { label: 'Client Login', page: 'login', icon: Lock },
        { label: 'Admin Login', page: 'login', icon: Settings },
        { label: 'Client Dashboard', page: 'portal', icon: TrendingUp },
        { label: 'Document Management', page: 'portal', icon: FileText },
      ]
    },
    {
      title: 'Resources',
      icon: Globe,
      color: '#8ab2c5',
      links: [
        { label: 'Newsletter', page: 'newsletter', icon: Mail },
        { label: 'Book Appointment', page: 'home', icon: Calendar },
        { label: 'Career Opportunities', page: 'careers', icon: Briefcase },
        { label: 'Privacy Policy', page: 'home', icon: Shield },
      ]
    },
  ];

  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block mb-6"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-[#628ca2] to-[#527a8a] rounded-2xl flex items-center justify-center mx-auto">
              <Globe className="w-10 h-10 text-white" />
            </div>
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl mb-6 tracking-wider">
            SITE <span className="text-[#628ca2]">MAP</span>
          </h1>
          <p className="text-xl text-white/60 max-w-3xl mx-auto leading-relaxed">
            Complete navigation guide to all pages, services, and resources on our website.
          </p>
        </motion.div>

        {/* Sitemap Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {sitemapSections.map((section, sectionIndex) => {
            const SectionIcon = section.icon;
            return (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: sectionIndex * 0.1 }}
                className="bg-white/5 border border-[#628ca2]/20 rounded-2xl p-8 hover:bg-white/[0.07] transition-all duration-300"
              >
                {/* Section Header */}
                <div className="flex items-center gap-4 mb-8 pb-6 border-b border-[#628ca2]/20">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${section.color}20` }}
                  >
                    <SectionIcon className="w-6 h-6" style={{ color: section.color }} />
                  </div>
                  <h2 className="text-2xl tracking-wider">{section.title}</h2>
                </div>

                {/* Links */}
                <div className="space-y-3">
                  {section.links.map((link, linkIndex) => {
                    const LinkIcon = link.icon;
                    return (
                      <motion.button
                        key={linkIndex}
                        onClick={() => onNavigate(link.page)}
                        whileHover={{ x: 10 }}
                        className="w-full flex items-center gap-4 py-3 px-4 rounded-lg hover:bg-[#628ca2]/10 transition-all duration-300 group text-left"
                      >
                        <LinkIcon className="w-4 h-4 text-[#628ca2] group-hover:text-white transition-colors" />
                        <span className="text-white/70 group-hover:text-white transition-colors">
                          {link.label}
                        </span>
                        <motion.span
                          className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity"
                          animate={{ x: [0, 5, 0] }}
                          transition={{ duration: 1, repeat: Infinity }}
                        >
                          →
                        </motion.span>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { number: '30+', label: 'Total Pages' },
            { number: '10+', label: 'Calculators' },
            { number: '50+', label: 'Resources' },
            { number: '100%', label: 'Accessible' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-gradient-to-br from-[#628ca2]/10 to-[#527a8a]/10 border border-[#628ca2]/20 rounded-xl p-6 text-center"
            >
              <div className="text-4xl mb-2 text-[#628ca2]">{stat.number}</div>
              <div className="text-white/60 text-sm tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* SEO Information */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-16 bg-gradient-to-br from-[#628ca2]/10 to-[#527a8a]/10 border border-[#628ca2]/20 rounded-2xl p-8"
        >
          <h3 className="text-2xl mb-4 tracking-wider flex items-center gap-3">
            <Globe className="w-6 h-6 text-[#628ca2]" />
            SEO Optimized Structure
          </h3>
          <p className="text-white/70 leading-relaxed mb-6">
            All pages are optimized for search engines with proper meta tags, structured data, 
            mobile responsiveness, and accessibility features. Our sitemap helps both users and 
            search engines navigate our comprehensive CA services platform efficiently.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="flex items-center gap-2 text-white/60">
              <div className="w-2 h-2 bg-[#628ca2] rounded-full" />
              Mobile Responsive
            </div>
            <div className="flex items-center gap-2 text-white/60">
              <div className="w-2 h-2 bg-[#628ca2] rounded-full" />
              Fast Loading
            </div>
            <div className="flex items-center gap-2 text-white/60">
              <div className="w-2 h-2 bg-[#628ca2] rounded-full" />
              Accessibility Compliant
            </div>
          </div>
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-12 text-center"
        >
          <p className="text-white/60 mb-6">
            Can't find what you're looking for?
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="px-8 py-4 bg-gradient-to-r from-[#628ca2] to-[#527a8a] hover:from-white hover:to-white hover:text-black rounded-xl transition-all duration-300 tracking-wider"
          >
            CONTACT US FOR HELP
          </button>
        </motion.div>
      </div>
    </div>
  );
}
