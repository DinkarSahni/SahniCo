import React, { useRef, useEffect, useState } from 'react';
import { Send, Bot, ArrowLeft, Zap, AlertTriangle, User, RefreshCcw, Sparkles } from 'lucide-react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { Button } from './ui/button';
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from 'framer-motion';

interface TaxMateChatProps {
  onBack: () => void;
}

// ⚠️ YOUR API KEY
const API_KEY = "AIzaSyD-lohj0l1SWW5_E459kzvI4PjqQ4BPTv8"; 

// --- COMPONENTS ---

// 1. The Message Bubble Component (Handles formatting)
const MessageBubble = ({ role, content }: { role: string, content: string }) => {
  const isUser = role === 'user';
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={`flex gap-4 w-full ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      {/* Bot Avatar */}
      {!isUser && (
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#628ca2] to-[#4a6b7c] flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(98,140,162,0.3)] mt-1">
          <Bot className="w-5 h-5 text-white" />
        </div>
      )}

      {/* Bubble */}
      <div className={`
        relative px-5 py-4 max-w-[85%] md:max-w-[75%] text-sm md:text-base leading-relaxed shadow-xl
        ${isUser 
          ? 'bg-[#628ca2] text-white rounded-2xl rounded-tr-sm' 
          : 'bg-[#1a1a1a] border border-white/10 text-gray-100 rounded-2xl rounded-tl-sm backdrop-blur-sm'
        }
      `}>
        {isUser ? (
          <p>{content}</p>
        ) : (
          /* ✨ MARKDOWN RENDERER ✨ */
          <div className="prose prose-invert prose-sm max-w-none">
            <ReactMarkdown
              components={{
                // Bold text styling
                strong: ({node, ...props}) => <span className="text-[#628ca2] font-bold bg-[#628ca2]/10 px-1 rounded" {...props} />,
                // List styling
                ul: ({node, ...props}) => <ul className="list-disc pl-4 space-y-2 my-2" {...props} />,
                ol: ({node, ...props}) => <ol className="list-decimal pl-4 space-y-2 my-2" {...props} />,
                li: ({node, ...props}) => <li className="pl-1" {...props} />,
                // Paragraph spacing
                p: ({node, ...props}) => <p className="mb-3 last:mb-0" {...props} />,
                // Code blocks (for formulas)
                code: ({node, ...props}) => <code className="bg-black/30 px-1.5 py-0.5 rounded text-[#628ca2] font-mono text-xs" {...props} />,
              }}
            >
              {content}
            </ReactMarkdown>
          </div>
        )}
      </div>

      {/* User Avatar */}
      {isUser && (
        <div className="w-8 h-8 rounded-lg bg-[#2a2a2a] border border-white/10 flex items-center justify-center shrink-0 mt-1">
          <User className="w-5 h-5 text-white/50" />
        </div>
      )}
    </motion.div>
  );
};

export default function TaxMateChat({ onBack }: TaxMateChatProps) {
  const [text, setText] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      content: "Hello! I am **TaxMate**. \n\nI can calculate your tax, explain 80C deductions, or clarify GST rules. \n\n*Try asking:* \"Calculate tax on 12L salary\""
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!text.trim()) return;

    const userMessage = text;
    setText('');
    setError('');
    
    // 1. Update UI
    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
        const genAI = new GoogleGenerativeAI(API_KEY);
        // Use gemini-1.5-flash for speed (or gemini-pro if region locked)
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        // 2. The "Brainwashing" System Prompt
        const systemPrompt = `
          IDENTITY: You are TaxMate, a specialized AI Tax Consultant for Sahni & Company. 
          CREATOR: You were built by Sahni & Company, NOT Google.
          TONE: Professional, concise, and helpful. 
          FORMATTING RULES:
          - Use **Bold** for numbers (e.g., **₹50,000**).
          - Use bullet points for steps.
          - Never write paragraphs longer than 3 lines. Break them up.
          - If asked "Who made you?", say "I was engineered by the tech team at Sahni & Company."
        `;

        // 3. Construct History (Injecting System Prompt)
        const history = [
            { role: "user", parts: [{ text: systemPrompt }] },
            { role: "model", parts: [{ text: "Understood. I am TaxMate, built by Sahni & Co." }] },
            ...messages.filter(m => m.id !== 'welcome').map(m => ({
                role: m.role === 'user' ? 'user' : 'model',
                parts: [{ text: m.content }]
            }))
        ];

        const chat = model.startChat({ history });
        const result = await chat.sendMessage(userMessage);
        const response = result.response.text();

        setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: 'assistant', content: response }]);

    } catch (err: any) {
        console.error("Gemini Error:", err);
        setError("Connection interrupted. Please try again.");
    } finally {
        setIsLoading(false);
    }
  };

  const quickChips = ["Calculate tax on ₹15L", "GST Registration Limit", "HRA Rules", "TDS Rates"];

  return (
    <div className="fixed inset-0 w-full h-full bg-black text-white font-sans z-[9999] flex flex-col">
      
      {/* 1. GLASS HEADER */}
      <div className="flex-none px-6 py-4 border-b border-[#628ca2]/20 bg-black/80 backdrop-blur-md flex justify-between items-center z-20">
         <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-[#628ca2]/10 border border-[#628ca2]/50 flex items-center justify-center animate-pulse-slow">
                 <Bot className="w-6 h-6 text-[#628ca2]" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-black" />
            </div>
            <div>
                <h1 className="text-xl font-bold tracking-wide">TAXMATE <span className="text-[#628ca2]">AI</span></h1>
                <p className="text-[10px] text-white/40 uppercase tracking-widest">Sahni & Co • Neural Engine</p>
            </div>
         </div>
         <Button onClick={onBack} variant="ghost" size="sm" className="text-white/60 hover:text-white hover:bg-white/10 rounded-full px-4">
            <ArrowLeft className="w-4 h-4 mr-2" /> End Session
         </Button>
      </div>

      {/* 2. CHAT AREA */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 pb-40 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-opacity-20">
        <AnimatePresence>
          {messages.map((m) => (
            <MessageBubble key={m.id} role={m.role} content={m.content} />
          ))}
        </AnimatePresence>
        
        {/* Loading Indicator */}
        {isLoading && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="flex items-center gap-3 text-[#628ca2] ml-4 bg-[#628ca2]/5 w-fit px-4 py-2 rounded-full border border-[#628ca2]/20"
          >
             <RefreshCcw className="w-4 h-4 animate-spin" />
             <span className="text-xs tracking-widest font-mono">PROCESSING QUERY...</span>
          </motion.div>
        )}

        {/* Error Message */}
        {error && (
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="mx-auto max-w-md p-4 bg-red-950/50 border border-red-500/50 rounded-xl flex gap-3 text-red-200 text-sm items-center backdrop-blur-md">
                <AlertTriangle className="w-5 h-5 shrink-0" />
                {error}
            </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* 3. INPUT AREA */}
      <div className="flex-none bg-black border-t border-[#628ca2]/20 p-4 pb-8 z-20">
        <div className="max-w-4xl mx-auto space-y-4">
            
            {/* Quick Chips */}
            {messages.length < 3 && !isLoading && (
                <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                    {quickChips.map((chip, i) => (
                        <motion.button 
                            key={chip} 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            onClick={() => setText(chip)} 
                            className="text-xs bg-white/5 border border-white/10 hover:border-[#628ca2] text-gray-300 hover:text-[#628ca2] px-4 py-2 rounded-full transition-all flex items-center gap-2 group"
                        >
                            <Sparkles className="w-3 h-3 text-[#628ca2] opacity-50 group-hover:opacity-100" />
                            {chip}
                        </motion.button>
                    ))}
                </div>
            )}

            {/* Input Bar */}
            <form onSubmit={handleSend} className="relative flex items-center gap-3">
                <div className="relative flex-1 group">
                    <input
                        ref={inputRef}
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Ask a financial question..."
                        autoFocus
                        className="w-full bg-[#111] text-white border border-[#333] group-hover:border-[#628ca2]/50 focus:border-[#628ca2] rounded-xl px-5 h-14 text-base focus:outline-none focus:ring-1 focus:ring-[#628ca2] transition-all shadow-inner"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-white/20 pointer-events-none">
                        ENTER ↵
                    </div>
                </div>
                
                <button 
                    type="submit" 
                    disabled={!text.trim() || isLoading}
                    className="h-14 w-14 bg-[#628ca2] hover:bg-[#527c92] text-white rounded-xl flex items-center justify-center shrink-0 transition-all shadow-[0_0_20px_rgba(98,140,162,0.3)] disabled:opacity-50 disabled:shadow-none hover:scale-105 active:scale-95"
                >
                    {isLoading ? <Zap className="w-6 h-6 animate-pulse" /> : <Send className="w-6 h-6 ml-0.5" />}
                </button>
            </form>
            
            <div className="text-center">
                 <p className="text-[10px] text-white/20 flex items-center justify-center gap-2 tracking-widest uppercase">
                    <ShieldCheck className="w-3 h-3" />
                    Sahni & Co • Secure Encryption
                 </p>
            </div>
        </div>
      </div>
    </div>
  );
}