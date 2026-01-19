import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { Button } from './components/ui/button';
import { Toaster } from './components/ui/sonner';
import NotificationCenter from './components/NotificationCenter';
import NavigationWarning from './components/NavigationWarning';
import SEOHead from './components/SEOHead';
import HomePage from './components/HomePage';
import ServicesPage from './components/ServicesPage';
import TaxMateAI from './components/TaxMateAI';
import TaxMateChat from './components/TaxMateChat';
import KnowledgePortal from './components/KnowledgePortal';
import CalculatorsPage from './components/CalculatorsPage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import LoginPage from './components/LoginPage';
import ClientPortal from './components/ClientPortal';
import AdminPortal from './components/AdminPortal';
import PrivacyPolicy from './components/PrivacyPolicy';
import BlogArticles from './components/BlogArticles';
import TeamPage from './components/TeamPage';
import NewsletterSystem from './components/NewsletterSystem';
import NotFoundPage from './components/NotFoundPage';
import FAQPage from './components/FAQPage';
import SitemapPage from './components/SitemapPage';
import CareerPage from './components/CareerPage';
import CaseStudiesPage from './components/CaseStudiesPage';
import ComparisonTool from './components/ComparisonTool';
import QuickReferenceGuide from './components/QuickReferenceGuide';
import ResourcesHub from './components/ResourcesHub';

type Page = 'home' | 'services' | 'taxmate' | 'taxmate-chat' | 'knowledge' | 'calculators' | 'about' | 'contact' | 'login' | 'portal' | 'admin' | 'blog' | 'team' | 'newsletter' | '404' | 'faq' | 'sitemap' | 'careers' | 'case-studies' | 'comparison-tool' | 'quick-reference' | 'resources';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [userType, setUserType] = useState<'client' | 'admin' | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);
  const [showNavigationWarning, setShowNavigationWarning] = useState(false);

  const navigation = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'taxmate', label: 'TaxMate AI' },
    { id: 'resources', label: 'Resource Hub' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavigation = (page: Page, type?: 'client' | 'admin') => {
    // Check if user is trying to navigate away from portal pages without logging out
    if ((currentPage === 'portal' || currentPage === 'admin') && !type && page !== 'login') {
      setShowNavigationWarning(true);
      return;
    }

    if (type) {
      setUserType(type);
      setIsLoggedIn(true);
      // Navigate to appropriate portal based on user type
      if (type === 'admin') {
        setCurrentPage('admin');
      } else {
        setCurrentPage('portal');
      }
    } else {
      setCurrentPage(page);
    }
    setIsMenuOpen(false);
    // Smooth scroll to top for all page transitions
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserType(null);
    setCurrentPage('home');
    setShowNavigationWarning(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (isMenuOpen) {
        setIsMenuOpen(false);
      }
    };

    // Security Features
    // Disable right-click context menu
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      console.warn('⚠️ Right-click is disabled for security purposes.');
      return false;
    };

    // Disable common keyboard shortcuts for developer tools
    const handleKeyDown = (e: KeyboardEvent) => {
      // Disable F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U
      if (
        e.key === 'F12' ||
        (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) ||
        (e.ctrlKey && e.key === 'U')
      ) {
        e.preventDefault();
        console.warn('🔒 Developer tools are restricted for security purposes.');
        return false;
      }
    };

    // Add security warning in console
    console.log(
      '%c🔒 SECURITY NOTICE',
      'color: #ff0000; font-size: 24px; font-weight: bold;'
    );
    console.log(
      '%c⚠️ WARNING: Unauthorized access to code is prohibited!',
      'color: #ff6600; font-size: 16px; font-weight: bold;'
    );
    console.log(
      '%cThis website and its source code are protected by copyright law.\nAny attempt to copy, modify, or distribute this code without authorization is illegal.',
      'color: #ffcc00; font-size: 12px;'
    );
    console.log(
      '%c© 2026 Sahni & Co. All rights reserved.',
      'color: #628ca2; font-size: 14px; font-weight: bold;'
    );
    
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('click', handleClickOutside);
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigation} />;
      case 'services':
        return <ServicesPage />;
      case 'taxmate':
        return <TaxMateAI onNavigateToChat={() => handleNavigation('taxmate-chat')} />;
      case 'taxmate-chat':
        return <TaxMateChat onBack={() => handleNavigation('taxmate')} />;
      case 'knowledge':
        return <KnowledgePortal onNavigate={handleNavigation} />;
      case 'calculators':
        return <CalculatorsPage onNavigate={handleNavigation} />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'login':
        return <LoginPage onNavigate={handleNavigation} />;
      case 'portal':
        return <ClientPortal onNavigate={handleNavigation} onLogout={handleLogout} />;
      case 'admin':
        return <AdminPortal onNavigate={handleNavigation} onLogout={handleLogout} />;
      case 'blog':
        return <BlogArticles onNavigate={handleNavigation} />;
      case 'team':
        return <TeamPage />;
      case 'newsletter':
        return (
          <div className="min-h-screen bg-black pt-32 pb-20">
            <NewsletterSystem />
          </div>
        );
      case '404':
        return <NotFoundPage onNavigate={(page) => handleNavigation(page as Page)} />;
      case 'faq':
        return <FAQPage />;
      case 'sitemap':
        return <SitemapPage onNavigate={handleNavigation} />;
      case 'careers':
        return <CareerPage />;
      case 'case-studies':
        return <CaseStudiesPage />;
      case 'comparison-tool':
        return <ComparisonTool />;
      case 'quick-reference':
        return <QuickReferenceGuide />;
      case 'resources':
        return <ResourcesHub onNavigate={(page) => handleNavigation(page as Page)} />;
      default:
        return <HomePage onNavigate={handleNavigation} />;
    }
  };

  // Get SEO metadata based on current page
  const getSEOData = () => {
    const seoData: { [key: string]: { title: string; description: string; keywords?: string } } = {
      home: {
        title: 'Sahni & Co. - Professional Chartered Accountancy Services',
        description: 'Professional CA services including taxation, audit, GST compliance, financial advisory, and AI-powered digital solutions.',
        keywords: 'chartered accountant, CA services, tax filing, GST, audit, financial advisory'
      },
      services: {
        title: 'Our Services - Sahni & Co.',
        description: 'Comprehensive CA services including taxation, audit & assurance, compliance, and financial advisory.',
        keywords: 'CA services, taxation, audit, compliance, financial advisory'
      },
      taxmate: {
        title: 'TaxMate AI - AI-Powered Tax Assistant',
        description: 'Get instant answers to your tax queries with our advanced AI-powered chatbot.',
        keywords: 'AI tax assistant, tax chatbot, TaxMate AI, tax help'
      },
      calculators: {
        title: 'Tax & Financial Calculators - Sahni & Co.',
        description: 'Free online calculators for income tax, GST, EMI, SIP, and more financial planning tools.',
        keywords: 'tax calculator, income tax, GST calculator, EMI calculator, financial tools'
      },
      knowledge: {
        title: 'Knowledge Portal - Tax Articles & Resources',
        description: 'Expert articles, guides, and resources on taxation, compliance, and financial planning.',
        keywords: 'tax articles, financial guides, compliance resources, tax knowledge'
      },
      about: {
        title: 'About Us - Sahni & Co.',
        description: 'Learn about our professional team and commitment to excellence in chartered accountancy services.',
        keywords: 'CA firm, about us, professional team'
      },
      contact: {
        title: 'Contact Us - Sahni & Co.',
        description: 'Get in touch with our expert team for professional CA services and consultations.',
        keywords: 'contact CA, tax consultation, professional services'
      },
      blog: {
        title: 'Blog & Insights - Sahni & Co.',
        description: 'Latest tax updates, compliance news, and financial insights from our expert team.',
        keywords: 'tax blog, financial insights, compliance updates'
      },
      team: {
        title: 'Our Team - Sahni & Co.',
        description: 'Meet our professional team of chartered accountants and financial experts.',
        keywords: 'CA team, chartered accountants, professional experts'
      },
      newsletter: {
        title: 'Newsletter Subscription - Sahni & Co.',
        description: 'Subscribe to receive regular updates on tax laws, compliance deadlines, and financial insights.',
        keywords: 'tax newsletter, financial updates, compliance alerts'
      },
      faq: {
        title: 'FAQ - Frequently Asked Questions',
        description: 'Find answers to common questions about taxation, compliance, audit services, and CA engagement.',
        keywords: 'CA FAQ, tax questions, compliance questions, audit FAQ'
      },
      sitemap: {
        title: 'Sitemap - Sahni & Co.',
        description: 'Complete navigation guide to all pages, services, and resources on our website.',
        keywords: 'sitemap, site navigation, website structure'
      },
      careers: {
        title: 'Careers - Join Our Team',
        description: 'Explore career opportunities with Sahni & Co. Join our professional team of chartered accountants.',
        keywords: 'CA jobs, careers, chartered accountant jobs, accounting careers'
      },
      'case-studies': {
        title: 'Case Studies - Success Stories',
        description: 'Real success stories demonstrating our expertise in solving complex business challenges.',
        keywords: 'case studies, success stories, CA solutions, business advisory'
      },
      'comparison-tool': {
        title: 'Tax Comparison Tool',
        description: 'Compare multiple tax scenarios side-by-side to find the most tax-efficient option.',
        keywords: 'tax comparison, tax planning, tax optimization, scenario analysis'
      },
      'quick-reference': {
        title: 'Quick Reference Guide - Tax Rates & Deadlines',
        description: 'Essential tax rates, deadlines, and compliance information at your fingertips.',
        keywords: 'tax rates, tax deadlines, GST rates, compliance calendar'
      },
      resources: {
        title: 'Resources Hub - All Tools & Information',
        description: 'Access all tax calculators, articles, guides, case studies, and professional resources in one place.',
        keywords: 'tax resources, CA resources, calculators, articles, guides, tools'
      }
    };

    return seoData[currentPage] || seoData.home;
  };

  // Register Service Worker for PWA
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/service-worker.js')
          .then(registration => {
            console.log('✅ Service Worker registered:', registration);
          })
          .catch(error => {
            console.log('❌ Service Worker registration failed:', error);
          });
      });
    }
  }, []);



  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <SEOHead {...getSEOData()} />
      <Toaster position="top-right" theme="dark" />
      
      {/* Cursor Follower */}
      <motion.div
        className="fixed top-0 left-0 w-6 h-6 bg-[#628ca2]/20 rounded-full pointer-events-none z-50 mix-blend-difference"
        animate={{
          x: mousePosition.x - 12,
          y: mousePosition.y - 12,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 28,
        }}
      />

      {/* Dynamic Background Grid */}
      <div className="fixed inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(98, 140, 162, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(98, 140, 162, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px',
        }} />
      </div>

      {/* Header */}
      <motion.header 
        className="fixed top-0 left-0 right-0 z-40 bg-black/95 backdrop-blur-xl border-b border-[#628ca2]/10"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo - Leftmost */}
            <motion.div
              className="cursor-pointer flex-shrink-0"
              onClick={() => handleNavigation('home')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.h1 
                className="text-xl sm:text-2xl font-light tracking-[0.3em]"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                SAHNI & CO.
              </motion.h1>
            </motion.div>

            {/* Desktop Navigation & Actions - Rightmost */}
            <div className="hidden lg:flex items-center space-x-8">
            <nav className="flex items-center space-x-8">
              {navigation.map((item, index) => (
                <motion.button
                  key={item.id}
                  onClick={() => handleNavigation(item.id as Page)}
                  className={`relative py-3 text-sm font-light tracking-widest transition-all duration-500 ${
                    currentPage === item.id ? 'text-[#628ca2]' : 'text-white hover:text-[#628ca2]'
                  }`}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  whileHover={{ y: -2 }}
                >
                  {item.label}
                  {currentPage === item.id && (
                    <motion.div
                      className="absolute -bottom-1 left-0 right-0 h-px bg-[#628ca2]"
                      layoutId="activeIndicator"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <motion.div
                    className="absolute inset-0 bg-[#628ca2]/5 -z-10"
                    initial={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.button>
              ))}
            </nav>

            {/* Notification Center */}
            {isLoggedIn && <NotificationCenter onNavigate={handleNavigation} />}
            
            {/* Login/Logout */}
            <motion.div 
              className="flex items-center space-x-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {isLoggedIn ? (
                <div className="flex items-center space-x-4">
                  <span className="text-white/60 text-sm">
                    Welcome, {userType === 'admin' ? 'Admin' : 'Client'}
                  </span>
                  <Button
                    onClick={handleLogout}
                    variant="outline"
                    className="border-red-500/40 text-red-400 bg-transparent hover:bg-red-500 hover:text-white transition-all duration-500 px-6 py-2 font-light tracking-wider"
                  >
                    LOGOUT
                  </Button>
                </div>
              ) : (
                <Button
                  onClick={() => handleNavigation('login')}
                  variant="outline"
                  className="border-[#628ca2]/40 text-[#628ca2] bg-transparent hover:bg-[#628ca2] hover:text-white hover:border-[#628ca2] transition-all duration-500 px-8 py-2 font-light tracking-wider"
                >
                  <motion.span
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    LOGIN
                  </motion.span>
                </Button>
              )}
            </motion.div>
            </div>

            {/* Mobile Menu Button - Rightmost */}
            <div className="lg:hidden flex items-center space-x-2">
              {isLoggedIn && <NotificationCenter onNavigate={handleNavigation} />}
              <motion.button
                className="p-3"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsMenuOpen(!isMenuOpen);
                }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  animate={{ rotate: isMenuOpen ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </motion.div>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-[#628ca2]/10 bg-black/98 backdrop-blur-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-8 py-8 space-y-6">
                {navigation.map((item, index) => {
                  if (item.id === 'resources') {
                    return (
                      <div key={item.id}>
                        <motion.button
                          onClick={() => setShowResourcesDropdown(!showResourcesDropdown)}
                          className={`flex items-center justify-between w-full text-left py-4 text-lg font-light tracking-wider transition-all duration-300 ${
                            ['resources', 'knowledge', 'calculators', 'blog', 'case-studies', 'comparison-tool', 'quick-reference', 'faq', 'sitemap', 'careers'].includes(currentPage)
                              ? 'text-[#628ca2]'
                              : 'text-white hover:text-[#628ca2]'
                          }`}
                          initial={{ opacity: 0, x: -30 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          {item.label}
                          <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${showResourcesDropdown ? 'rotate-180' : ''}`} />
                        </motion.button>
                        
                        <AnimatePresence>
                          {showResourcesDropdown && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="ml-6 mt-2 space-y-2"
                            >
                              {[
                                { id: 'resources', label: 'Resources Hub' },
                                { id: 'knowledge', label: 'Knowledge Portal' },
                                { id: 'blog', label: 'Blog & Articles' },
                                { id: 'calculators', label: 'Calculators' },
                                { id: 'case-studies', label: 'Case Studies' },
                                { id: 'comparison-tool', label: 'Tax Comparison' },
                                { id: 'quick-reference', label: 'Quick Reference' },
                                { id: 'faq', label: 'FAQ' },
                                { id: 'careers', label: 'Careers' },
                                { id: 'sitemap', label: 'Site Map' },
                              ].map((subItem) => (
                                <button
                                  key={subItem.id}
                                  onClick={() => {
                                    handleNavigation(subItem.id as Page);
                                    setShowResourcesDropdown(false);
                                  }}
                                  className={`block w-full text-left py-2 text-base font-light tracking-wider transition-all duration-300 ${
                                    currentPage === subItem.id
                                      ? 'text-[#628ca2]'
                                      : 'text-white/70 hover:text-white'
                                  }`}
                                >
                                  {subItem.label}
                                </button>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }
                  
                  return (
                    <motion.button
                      key={item.id}
                      onClick={() => handleNavigation(item.id as Page)}
                      className={`block w-full text-left py-4 text-lg font-light tracking-wider transition-all duration-300 ${
                        currentPage === item.id ? 'text-[#628ca2]' : 'text-white hover:text-[#628ca2]'
                      }`}
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ x: 10 }}
                    >
                      {item.label}
                    </motion.button>
                  );
                })}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navigation.length * 0.1 }}
                >
                  {isLoggedIn ? (
                    <div className="mt-6 space-y-4">
                      <div className="text-center text-white/60 text-sm">
                        Welcome, {userType === 'admin' ? 'Admin' : 'Client'}
                      </div>
                      <Button
                        onClick={handleLogout}
                        variant="outline"
                        className="w-full border-red-500/40 text-red-400 bg-transparent hover:bg-red-500 hover:text-white transition-all duration-500 py-4 font-light tracking-wider"
                      >
                        LOGOUT
                      </Button>
                    </div>
                  ) : (
                    <Button
                      onClick={() => handleNavigation('login')}
                      variant="outline"
                      className="w-full border-[#628ca2]/40 text-[#628ca2] bg-transparent hover:bg-[#628ca2] hover:text-white transition-all duration-500 py-4 mt-6 font-light tracking-wider"
                    >
                      LOGIN
                    </Button>
                  )}
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Main Content */}
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Privacy Policy Modal */}
      {showPrivacyPolicy && (
        <PrivacyPolicy onClose={() => setShowPrivacyPolicy(false)} />
      )}

      {/* Navigation Warning Modal */}
      <NavigationWarning
        isOpen={showNavigationWarning}
        onClose={() => setShowNavigationWarning(false)}
        onLogout={handleLogout}
        userType={userType || 'client'}
      />



      {/* Footer */}
      <footer className="relative border-t border-[#628ca2]/10 bg-black/95 backdrop-blur-xl overflow-hidden">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #628ca2 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }} />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 relative z-10">
          {/* Footer Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Company Info - Left Side */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl sm:text-3xl font-light tracking-[0.3em] mb-6">SAHNI & CO.</h3>
              <p className="text-white/60 text-sm sm:text-base leading-relaxed font-light mb-6">
                Professional chartered accountancy services with modern technology solutions.
              </p>

              {/* Newsletter */}
              <div className="mb-6">
                <h4 className="text-sm mb-3 font-light tracking-widest text-[#628ca2]">NEWSLETTER</h4>
                <Button
                  onClick={() => handleNavigation('newsletter')}
                  variant="outline"
                  className="w-full border border-[#628ca2]/40 text-[#628ca2] bg-transparent hover:bg-[#628ca2] hover:text-white transition-all duration-300 py-2.5 text-sm"
                >
                  Subscribe
                </Button>
              </div>

              {/* Social Media */}
              <div>
                <h4 className="text-sm mb-4 font-light tracking-widest text-[#628ca2]">FOLLOW US</h4>
                <div className="flex space-x-3">
                  <motion.a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 border border-[#628ca2]/40 flex items-center justify-center hover:bg-[#628ca2] hover:border-[#628ca2] transition-all duration-300 group relative overflow-hidden"
                    whileHover={{ scale: 1.15, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-[#628ca2]"
                      initial={{ y: '100%' }}
                      whileHover={{ y: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                    <svg className="w-5 h-5 relative z-10" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                  </motion.a>
                  <motion.a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 border border-[#628ca2]/40 flex items-center justify-center hover:bg-[#628ca2] hover:border-[#628ca2] transition-all duration-300 group relative overflow-hidden"
                    whileHover={{ scale: 1.15, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-[#628ca2]"
                      initial={{ y: '100%' }}
                      whileHover={{ y: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                    <svg className="w-5 h-5 relative z-10" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
                    </svg>
                  </motion.a>
                  <motion.a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 border border-[#628ca2]/40 flex items-center justify-center hover:bg-[#628ca2] hover:border-[#628ca2] transition-all duration-300 group relative overflow-hidden"
                    whileHover={{ scale: 1.15, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-[#628ca2]"
                      initial={{ y: '100%' }}
                      whileHover={{ y: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                    <svg className="w-5 h-5 relative z-10" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </motion.a>
                </div>
              </div>
            </motion.div>
            
            {/* Right Side - Services, Resources, More */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-12">
              {/* Services */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <h4 className="text-base sm:text-lg mb-6 font-light tracking-widest">SERVICES</h4>
                <ul className="space-y-3 text-white/60 text-sm sm:text-base font-light">
                  {['Taxation Services', 'Audit & Assurance', 'Financial Advisory', 'Compliance Services'].map((service) => (
                    <motion.li 
                      key={service}
                      className="hover:text-[#628ca2] transition-colors cursor-pointer"
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      {service}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
              
              {/* Resources Column 1 */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <h4 className="text-base sm:text-lg mb-6 font-light tracking-widest">RESOURCES</h4>
                <ul className="space-y-3 text-white/60 text-sm sm:text-base font-light">
                  {[
                    { name: 'Knowledge Portal', page: 'knowledge' },
                    { name: 'Tax Calculators', page: 'calculators' },
                    { name: 'TaxMate AI', page: 'taxmate' },
                    { name: 'Blog & Insights', page: 'blog' },
                    { name: 'Case Studies', page: 'case-studies' },
                    { name: 'Comparison Tool', page: 'comparison-tool' }
                  ].map((resource) => (
                    <motion.li 
                      key={resource.name}
                      className="hover:text-[#628ca2] transition-colors cursor-pointer"
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                      onClick={() => handleNavigation(resource.page as Page)}
                    >
                      {resource.name}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* Resources Column 2 */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <h4 className="text-base sm:text-lg mb-6 font-light tracking-widest">MORE</h4>
                <ul className="space-y-3 text-white/60 text-sm sm:text-base font-light">
                  {[
                    { name: 'Our Team', page: 'team' },
                    { name: 'Quick Reference', page: 'quick-reference' },
                    { name: 'Client Portal', page: 'login' },
                    { name: 'FAQ', page: 'faq' },
                    { name: 'Careers', page: 'careers' },
                    { name: 'Sitemap', page: 'sitemap' }
                  ].map((resource) => (
                    <motion.li 
                      key={resource.name}
                      className="hover:text-[#628ca2] transition-colors cursor-pointer"
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                      onClick={() => handleNavigation(resource.page as Page)}
                    >
                      {resource.name}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
          
          {/* Footer Bottom */}
          <motion.div 
            className="mt-16 pt-8 border-t border-[#628ca2]/10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0 text-center md:text-left">
              <div className="space-y-2">
                <p className="text-white/40 font-light tracking-widest text-sm">
                  &copy; 2026 SAHNI & CO. ALL RIGHTS RESERVED.
                </p>
                <p className="text-white/30 text-xs font-light">
                  Professional Chartered Accountancy Services
                </p>
              </div>
              
              <div className="flex flex-wrap justify-center md:justify-end gap-6 text-white/40 text-sm">
                <motion.button
                  onClick={() => setShowPrivacyPolicy(true)}
                  className="hover:text-[#628ca2] transition-all duration-300 relative group"
                  whileHover={{ y: -2 }}
                >
                  Privacy Policy
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#628ca2] group-hover:w-full transition-all duration-300" />
                </motion.button>
                <motion.button
                  onClick={() => handleNavigation('contact')}
                  className="hover:text-[#628ca2] transition-all duration-300 relative group"
                  whileHover={{ y: -2 }}
                >
                  Terms of Service
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#628ca2] group-hover:w-full transition-all duration-300" />
                </motion.button>
                <motion.button
                  onClick={() => handleNavigation('blog')}
                  className="hover:text-[#628ca2] transition-all duration-300 relative group"
                  whileHover={{ y: -2 }}
                >
                  Blog
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#628ca2] group-hover:w-full transition-all duration-300" />
                </motion.button>
                <motion.button
                  onClick={() => handleNavigation('team')}
                  className="hover:text-[#628ca2] transition-all duration-300 relative group"
                  whileHover={{ y: -2 }}
                >
                  Our Team
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#628ca2] group-hover:w-full transition-all duration-300" />
                </motion.button>
                <motion.button
                  onClick={() => handleNavigation('sitemap')}
                  className="hover:text-[#628ca2] transition-all duration-300 relative group"
                  whileHover={{ y: -2 }}
                >
                  Sitemap
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#628ca2] group-hover:w-full transition-all duration-300" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}