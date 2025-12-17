'use client'

import { useState, useEffect } from 'react'

export default function Slide7() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="w-full h-screen bg-[#0a0a0a]" />;

  const techStack = [
    { label: "Frontend", tech: "React + shadcn/ui", icon: "⚛️", color: "from-blue-500/20" },
    { label: "Backend", tech: "Next.js (JavaScript)", icon: "⚡", color: "from-indigo-500/20" },
    { label: "Database", tech: "Neon DB + Prisma", icon: "🗄️", color: "from-blue-600/20" },
    { label: "AI Engine", tech: "Gemini AI", icon: "🧠", color: "from-purple-500/20" }
  ];

  return (
    <div className="w-full min-h-screen md:h-screen bg-[#0a0a0a] flex items-center justify-center p-4 md:p-8 text-white overflow-x-hidden relative font-sans">
      
      {/* Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[60%] md:w-[40%] h-[40%] bg-blue-600/10 blur-[100px] md:blur-[130px] rounded-full"></div>
        <div className="absolute bottom-0 right-1/4 w-[60%] md:w-[40%] h-[40%] bg-indigo-600/10 blur-[100px] md:blur-[130px] rounded-full"></div>
      </div>

      <div className="z-10 w-full max-w-6xl py-10 md:py-0">
        
        {/* Header Section */}
        <div className="mb-10 md:mb-16 text-center">
          <p className="text-blue-500 text-[10px] md:text-[11px] font-black tracking-[0.4em] uppercase mb-2 opacity-80">
            05 — Technical Infrastructure
          </p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter italic">
            System <span className="text-blue-600 not-italic">Architecture</span>
          </h2>
          <div className="h-1 w-20 md:w-32 bg-blue-600 mx-auto mt-4 rounded-full shadow-[0_0_20px_rgba(37,99,235,0.4)]"></div>
        </div>

        {/* Workflow Flow Container */}
        <div className="relative flex flex-col md:flex-row items-center justify-center lg:justify-between gap-8 md:gap-4 lg:gap-8">
          
          {/* User Entry Point */}
          <div className="flex flex-col items-center group shrink-0">
            <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-3 shadow-2xl group-hover:border-blue-500/50 transition-all duration-500">
              <svg width="32" height="32" className="md:w-10 md:h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <p className="font-black text-[10px] md:text-xs uppercase tracking-[0.2em] text-gray-500">User Client</p>
          </div>

          {/* Desktop Flow Arrow */}
          <div className="hidden md:block text-blue-500/20 lg:text-blue-500/40">
            <svg width="40" height="24" viewBox="0 0 40 24" fill="none" className="lg:scale-125">
              <path d="M0 12H38M38 12L28 2M38 12L28 22" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>

          {/* Mobile Flow Arrow */}
          <div className="md:hidden text-blue-500/40 animate-pulse">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M12 5v14M19 12l-7 7-7-7"/>
            </svg>
          </div>

          {/* Tech Cards Grid - Responsive Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 w-full flex-grow lg:max-w-4xl">
            {techStack.map((item, i) => (
              <div key={i} className={`relative bg-gradient-to-br ${item.color} to-transparent border border-white/10 p-5 lg:p-7 rounded-2xl backdrop-blur-md group hover:border-blue-500/50 transition-all duration-300 flex flex-col items-center md:items-start text-center md:text-left`}>
                <div className="text-3xl lg:text-4xl mb-4 transform group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <p className="text-[9px] lg:text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1.5 opacity-80">
                  {item.label}
                </p>
                <h4 className="text-sm lg:text-base font-bold text-white group-hover:text-blue-200 transition-colors leading-tight">
                  {item.tech}
                </h4>
              </div>
            ))}
          </div>

        </div>

        {/* Technical Footer Note */}
        <div className="mt-12 lg:mt-20 p-5 md:p-6 bg-white/[0.02] border border-white/5 rounded-2xl flex items-start md:items-center gap-4 max-w-4xl mx-auto">
          <div className="w-2 h-2 mt-1.5 md:mt-0 rounded-full bg-blue-500 animate-pulse shrink-0"></div>
          <p className="text-[12px] md:text-sm text-gray-400 italic leading-relaxed">
            <span className="text-white font-bold not-italic">Full-Stack Implementation:</span> Built with <span className="text-blue-400">Next.js</span> for routing, <span className="text-blue-400">Neon</span> for serverless SQL storage, and <span className="text-blue-400">Gemini AI</span> for predictive career modeling.
          </p>
        </div>

      </div>
    </div>
  )
}