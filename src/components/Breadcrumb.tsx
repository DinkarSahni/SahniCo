import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbProps {
  items: Array<{
    label: string;
    page?: string;
  }>;
  onNavigate: (page: string) => void;
}

export default function Breadcrumb({ items, onNavigate }: BreadcrumbProps) {
  return (
    <nav className="flex items-center gap-2 text-sm mb-8" aria-label="Breadcrumb">
      <motion.button
        onClick={() => onNavigate('home')}
        className="flex items-center gap-2 text-white/60 hover:text-[#628ca2] transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Home className="w-4 h-4" />
        <span>Home</span>
      </motion.button>

      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        
        return (
          <React.Fragment key={index}>
            <ChevronRight className="w-4 h-4 text-white/30" />
            
            {isLast || !item.page ? (
              <span className="text-[#628ca2]">{item.label}</span>
            ) : (
              <motion.button
                onClick={() => item.page && onNavigate(item.page)}
                className="text-white/60 hover:text-[#628ca2] transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.label}
              </motion.button>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
