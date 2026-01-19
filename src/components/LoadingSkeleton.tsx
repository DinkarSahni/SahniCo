import React from 'react';
import { motion } from 'motion/react';
import { Skeleton } from './ui/skeleton';

// Generic card skeleton
export function CardSkeleton() {
  return (
    <div className="bg-white/5 border border-[#628ca2]/20 rounded-xl p-6">
      <Skeleton className="h-6 w-3/4 mb-4 bg-white/10" />
      <Skeleton className="h-4 w-full mb-2 bg-white/10" />
      <Skeleton className="h-4 w-5/6 mb-4 bg-white/10" />
      <Skeleton className="h-10 w-1/3 bg-white/10" />
    </div>
  );
}

// Dashboard skeleton
export function DashboardSkeleton() {
  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <Skeleton className="h-12 w-64 mb-4 bg-white/10" />
          <Skeleton className="h-6 w-96 bg-white/10" />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white/5 border border-[#628ca2]/20 rounded-xl p-6">
              <Skeleton className="h-8 w-16 mb-2 bg-white/10" />
              <Skeleton className="h-4 w-32 bg-white/10" />
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="bg-white/5 border border-[#628ca2]/20 rounded-xl p-8">
              <Skeleton className="h-6 w-48 mb-6 bg-white/10" />
              <Skeleton className="h-64 w-full bg-white/10" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Table skeleton
export function TableSkeleton() {
  return (
    <div className="bg-white/5 border border-[#628ca2]/20 rounded-xl p-6">
      <Skeleton className="h-6 w-48 mb-6 bg-white/10" />
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex justify-between items-center pb-4 border-b border-[#628ca2]/10">
            <div className="space-y-2">
              <Skeleton className="h-4 w-32 bg-white/10" />
              <Skeleton className="h-3 w-48 bg-white/10" />
            </div>
            <Skeleton className="h-8 w-24 bg-white/10" />
          </div>
        ))}
      </div>
    </div>
  );
}

// Calculator skeleton
export function CalculatorSkeleton() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white/5 border border-[#628ca2]/20 rounded-2xl p-8 md:p-12">
        <Skeleton className="h-8 w-64 mb-8 bg-white/10" />
        
        <div className="space-y-6 mb-8">
          {[...Array(4)].map((_, i) => (
            <div key={i}>
              <Skeleton className="h-4 w-32 mb-2 bg-white/10" />
              <Skeleton className="h-12 w-full bg-white/10" />
            </div>
          ))}
        </div>

        <Skeleton className="h-12 w-full bg-white/10" />
      </div>

      <div className="mt-8 bg-white/5 border border-[#628ca2]/20 rounded-2xl p-8">
        <Skeleton className="h-6 w-40 mb-6 bg-white/10" />
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex justify-between items-center">
              <Skeleton className="h-4 w-32 bg-white/10" />
              <Skeleton className="h-6 w-24 bg-white/10" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Article skeleton
export function ArticleSkeleton() {
  return (
    <div className="max-w-4xl mx-auto">
      <Skeleton className="h-12 w-3/4 mb-4 bg-white/10" />
      <Skeleton className="h-4 w-48 mb-8 bg-white/10" />
      <Skeleton className="h-64 w-full mb-8 bg-white/10" />
      
      <div className="space-y-4">
        <Skeleton className="h-4 w-full bg-white/10" />
        <Skeleton className="h-4 w-full bg-white/10" />
        <Skeleton className="h-4 w-5/6 bg-white/10" />
        <Skeleton className="h-4 w-full bg-white/10" />
        <Skeleton className="h-4 w-4/5 bg-white/10" />
      </div>
    </div>
  );
}

// Portal skeleton with shimmer effect
export function PortalSkeleton() {
  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-8">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Section */}
        <motion.div
          className="mb-12"
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Skeleton className="h-16 w-96 mb-4 bg-white/10" />
          <Skeleton className="h-6 w-64 bg-white/10" />
        </motion.div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="bg-white/5 border border-[#628ca2]/20 rounded-xl p-6"
              animate={{
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.2,
              }}
            >
              <Skeleton className="h-10 w-20 mb-3 bg-white/10" />
              <Skeleton className="h-5 w-32 mb-2 bg-white/10" />
              <Skeleton className="h-4 w-24 bg-white/10" />
            </motion.div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              className="bg-white/5 border border-[#628ca2]/20 rounded-xl p-8"
              animate={{
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.15,
              }}
            >
              <Skeleton className="h-6 w-48 mb-6 bg-white/10" />
              <div className="space-y-3">
                <Skeleton className="h-4 w-full bg-white/10" />
                <Skeleton className="h-4 w-5/6 bg-white/10" />
                <Skeleton className="h-4 w-4/5 bg-white/10" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Grid skeleton for services/articles
export function GridSkeleton({ columns = 3, items = 6 }: { columns?: number; items?: number }) {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-${columns} gap-8`}>
      {[...Array(items)].map((_, i) => (
        <motion.div
          key={i}
          className="bg-white/5 border border-[#628ca2]/20 rounded-xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
        >
          <Skeleton className="h-48 w-full mb-4 bg-white/10" />
          <Skeleton className="h-6 w-3/4 mb-3 bg-white/10" />
          <Skeleton className="h-4 w-full mb-2 bg-white/10" />
          <Skeleton className="h-4 w-5/6 mb-4 bg-white/10" />
          <Skeleton className="h-10 w-32 bg-white/10" />
        </motion.div>
      ))}
    </div>
  );
}

// Form skeleton
export function FormSkeleton() {
  return (
    <div className="bg-white/5 border border-[#628ca2]/20 rounded-2xl p-8">
      <Skeleton className="h-8 w-64 mb-8 bg-white/10" />
      
      <div className="space-y-6">
        {[...Array(5)].map((_, i) => (
          <div key={i}>
            <Skeleton className="h-4 w-32 mb-2 bg-white/10" />
            <Skeleton className="h-12 w-full bg-white/10" />
          </div>
        ))}
      </div>

      <div className="flex gap-4 mt-8">
        <Skeleton className="h-12 w-32 bg-white/10" />
        <Skeleton className="h-12 w-32 bg-white/10" />
      </div>
    </div>
  );
}

// Pulsing loader for inline content
export function PulsingLoader({ text = "Loading..." }: { text?: string }) {
  return (
    <div className="flex items-center justify-center gap-3 py-12">
      <motion.div
        className="flex gap-2"
        animate={{
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="w-3 h-3 bg-[#628ca2] rounded-full"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </motion.div>
      <span className="text-white/60 tracking-wider">{text}</span>
    </div>
  );
}
