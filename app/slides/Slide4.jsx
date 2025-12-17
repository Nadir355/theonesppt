'use client'

import { useState, useEffect } from 'react'

export default function Slide4() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="w-full h-screen bg-[#0a0a0a]" />;

  const researchPoints = [
    {
      tag: "Limitation",
      title: "Human Availability",
      desc: "Traditional guidance is restricted by human availability and lacks personalization.",
      color: "bg-red-500/20 text-red-400"
    },
    {
      tag: "Opportunity",
      title: "AI Capabilities",
      desc: "AI effectively provides recommendations, skill assessments, and simulated interviews.",
      color: "bg-blue-500/20 text-blue-400"
    },
    {
      tag: "Gap",
      title: "Static Advice",
      desc: "Current platforms focus on static advice and lack real-time adaptability to market shifts.",
      color: "bg-amber-500/20 text-amber-400"
    },
    {
      tag: "Evidence",
      title: "User Engagement",
      desc: "Research shows AI chatbots help users identify skill gaps through virtual interaction.",
      color: "bg-emerald-500/20 text-emerald-400"
    }
  ];

  return (
    <div className="w-full min-h-screen md:h-screen bg-[#0a0a0a] flex items-center justify-center p-4 md:p-6 text-white overflow-x-hidden relative font-sans">
      
      {/* Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-5%] right-[-5%] w-[45%] h-[45%] bg-blue-600/10 blur-[130px] rounded-full"></div>
        <div className="absolute bottom-[-5%] left-[-5%] w-[45%] h-[45%] bg-indigo-600/10 blur-[130px] rounded-full"></div>
      </div>

      <div className="z-10 w-full max-w-5xl py-8 md:py-0">
        
        {/* Slightly Tighter Header Section */}
        <div className="mb-6 md:mb-8 text-left">
          <p className="text-blue-500 text-[10px] md:text-[11px] font-black tracking-[0.4em] uppercase mb-1.5 opacity-80">
            02 — Literature Review
          </p>
          <h2 className="text-3xl md:text-[2.75rem] font-black tracking-tighter leading-none bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Insights from <span className="text-blue-600 italic font-serif">Research</span>
          </h2>
          <div className="h-1 w-16 md:w-20 bg-blue-600 mt-3 rounded-full shadow-[0_0_12px_rgba(37,99,235,0.5)]"></div>
        </div>

        {/* Research Grid - Responsive columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 mb-6">
          {researchPoints.map((point, i) => (
            <div key={i} className="group bg-white/[0.04] border border-white/10 p-4 md:p-5 rounded-2xl hover:bg-white/[0.08] hover:border-blue-500/30 transition-all duration-300">
              <div className="flex items-center gap-3 mb-2 md:mb-3">
                <span className={`text-[8px] md:text-[9px] font-black uppercase px-2 py-0.5 rounded ${point.color}`}>
                  {point.tag}
                </span>
                <div className="h-[1px] flex-grow bg-white/10 group-hover:bg-blue-500/40 transition-colors"></div>
              </div>
              <h4 className="text-base md:text-lg font-bold mb-1 text-white">{point.title}</h4>
              <p className="text-[12px] md:text-[14px] text-gray-400 leading-relaxed italic">
                {point.desc}
              </p>
            </div>
          ))}
        </div>

        {/* The Conclusion Card - Responsive Padding & Icons */}
        <div className="bg-gradient-to-r from-blue-600/20 to-indigo-600/10 border border-blue-500/40 backdrop-blur-2xl p-5 md:p-6 rounded-2xl md:rounded-3xl relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-5">
            <div className="shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-blue-600 flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.4)]">
              <svg 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="white" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                className="w-6 h-6 md:w-7 md:h-7"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] text-blue-400 mb-1">Unified Solution</h3>
              <p className="text-[14px] md:text-lg text-gray-200 leading-snug">
                <span className="text-white font-bold italic">The Ones</span> integrates career guidance into <span className="text-blue-400 underline decoration-blue-500/50 underline-offset-4 font-semibold">one unified platform.</span>
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}