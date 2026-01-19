import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, ArrowRight, Search, Tag } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import ScrollToTop from './ScrollToTop';


interface BlogArticlesProps {
  onNavigate: (page: string) => void;
  onArticleClick?: (articleId: string) => void;
}

interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  tags: string[];
}

const articles: Article[] = [
  {
    id: '1',
    title: 'Understanding New Income Tax Regime 2024-25',
    excerpt: 'Comprehensive guide to the new tax regime, comparing old vs new tax slabs, and helping you choose the best option for maximum savings.',
    content: 'Full article content here...',
    category: 'Tax Planning',
    date: '2025-01-15',
    readTime: '8 min read',
    author: 'CA Dinkar Sahni',
    tags: ['Income Tax', 'Tax Planning', 'Finance']
  },
  {
    id: '2',
    title: 'GST Compliance Checklist for FY 2024-25',
    excerpt: 'Essential checklist for GST compliance including monthly returns, annual returns, reconciliation, and common mistakes to avoid.',
    content: 'Full article content here...',
    category: 'GST',
    date: '2025-01-10',
    readTime: '6 min read',
    author: 'CA Dinkar Sahni',
    tags: ['GST', 'Compliance', 'Business']
  },
  {
    id: '3',
    title: 'ROC Filing Deadlines and Penalties',
    excerpt: 'Complete guide to ROC compliance requirements, filing deadlines for various forms, and penalty structure for late filing.',
    content: 'Full article content here...',
    category: 'Compliance',
    date: '2025-01-05',
    readTime: '7 min read',
    author: 'CA Dinkar Sahni',
    tags: ['ROC', 'Compliance', 'Corporate']
  },
  {
    id: '4',
    title: 'Tax Saving Strategies for Salaried Employees',
    excerpt: 'Proven tax-saving strategies including Section 80C, 80D, HRA exemption, and other deductions available to salaried individuals.',
    content: 'Full article content here...',
    category: 'Tax Planning',
    date: '2024-12-28',
    readTime: '10 min read',
    author: 'CA Dinkar Sahni',
    tags: ['Income Tax', 'Savings', 'Salary']
  },
  {
    id: '5',
    title: 'TDS on Sale of Property: Complete Guide',
    excerpt: 'Everything you need to know about TDS provisions for property transactions, rates, exemptions, and compliance requirements.',
    content: 'Full article content here...',
    category: 'TDS',
    date: '2024-12-20',
    readTime: '9 min read',
    author: 'CA Dinkar Sahni',
    tags: ['TDS', 'Property', 'Real Estate']
  },
  {
    id: '6',
    title: 'Startup Registration and Tax Benefits in India',
    excerpt: 'Step-by-step guide to startup registration, DPIIT recognition, tax exemptions, and funding opportunities for Indian startups.',
    content: 'Full article content here...',
    category: 'Business',
    date: '2024-12-15',
    readTime: '12 min read',
    author: 'CA Dinkar Sahni',
    tags: ['Startup', 'Business', 'Tax Benefits']
  }
];

const categories = ['All', 'Tax Planning', 'GST', 'Compliance', 'TDS', 'Business'];

export default function BlogArticles({ onNavigate, onArticleClick }: BlogArticlesProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-black pt-32 pb-20">
      <ScrollToTop />
      
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-6">
            INSIGHTS & <span className="text-[#628ca2]">ARTICLES</span>
          </h1>
          <motion.div
            className="w-32 h-px bg-[#628ca2] mx-auto mb-8"
            initial={{ width: 0 }}
            animate={{ width: 128 }}
            transition={{ duration: 1, delay: 0.3 }}
          />
          <p className="text-xl text-white/60 font-light max-w-3xl mx-auto leading-relaxed">
            Expert insights on taxation, compliance, and financial planning from our professional team
          </p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <div className="flex flex-col md:flex-row gap-6 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5" />
              <Input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search articles, topics, or tags..."
                className="pl-12 bg-black border-white/20 py-6"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 border font-light tracking-wider transition-all ${
                  selectedCategory === category
                    ? 'border-[#628ca2] bg-[#628ca2]/20 text-[#628ca2]'
                    : 'border-white/20 hover:border-[#628ca2]/50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="border border-[#628ca2]/20 p-8 cursor-pointer group hover:border-[#628ca2]/60 transition-all duration-500"
              onClick={() => onArticleClick?.(article.id)}
            >
              <div className="mb-6">
                <span className="text-xs font-light tracking-widest text-[#628ca2] bg-[#628ca2]/10 px-3 py-1">
                  {article.category}
                </span>
              </div>

              <h3 className="text-xl font-light mb-4 group-hover:text-[#628ca2] transition-colors duration-300">
                {article.title}
              </h3>

              <p className="text-white/60 font-light leading-relaxed mb-6 line-clamp-3">
                {article.excerpt}
              </p>

              <div className="flex items-center gap-4 text-sm text-white/40 font-light mb-6">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {new Date(article.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {article.readTime}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {article.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="flex items-center gap-1 text-xs text-white/40 font-light">
                    <Tag className="w-3 h-3" />
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2 text-[#628ca2] font-light group-hover:translate-x-2 transition-transform duration-300">
                <span>Read More</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <div className="text-center py-20">
            <p className="text-white/40 font-light text-xl">No articles found matching your search.</p>
          </div>
        )}

        {/* Newsletter Subscription */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 border border-[#628ca2]/20 p-12 text-center"
        >
          <h3 className="text-3xl font-light tracking-wider mb-4">
            STAY <span className="text-[#628ca2]">INFORMED</span>
          </h3>
          <p className="text-white/60 font-light mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for regular updates on tax laws, compliance requirements, and financial insights
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <Input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 bg-black border-white/20"
            />
            <Button className="bg-[#628ca2] hover:bg-white hover:text-black px-8">
              SUBSCRIBE
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
