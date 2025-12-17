'use client'

import { useState, useEffect } from 'react'

export default function Slide8() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="w-full h-screen bg-[#0a0a0a]" />;

  const workflow = [
    { step: "Data Collection", desc: "Automated market gathering", icon: "🌐" },
    { step: "AI Analysis", desc: "Gemini AI trend processing", icon: "🧠" },
    { step: "Report Gen", desc: "Weekly insights compilation", icon: "📄" },
    { step: "User Delivery", desc: "Personalized dashboard updates", icon: "🚀" }
  ];

  return (
    <div className="w-full min-h-screen md:h-screen bg-[#0a0a0a] flex items-center justify-center p-4 md:p-8 text-white overflow-x-hidden relative font-sans">
      
      {/* Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-5%] right-[-5%] w-[50%] h-[50%] bg-blue-600/10 blur-[100px] rounded-full"></div>
        <div className="absolute bottom-[-5%] left-[-5%] w-[50%] h-[50%] bg-indigo-600/10 blur-[100px] rounded-full"></div>
      </div>

      <div className="z-10 w-full max-w-5xl py-10 md:py-0">
        
        {/* Header Section */}
        <div className="mb-10 md:mb-12 text-center md:text-left">
          <p className="text-blue-500 text-[10px] md:text-[11px] font-black tracking-[0.4em] uppercase mb-1.5 opacity-80">
            06 — Automated Workflow
          </p>
          <h2 className="text-3xl md:text-[2.75rem] font-black tracking-tighter leading-none">
            The <span className="text-blue-600 italic font-serif">Inggest</span> System
          </h2>
          <div className="h-1 w-20 bg-blue-600 mx-auto md:mx-0 mt-3 rounded-full shadow-[0_0_10px_rgba(37,99,235,0.8)]"></div>
        </div>

        {/* Workflow Pipeline */}
        <div className="flex flex-col md:flex-row items-center md:items-stretch justify-between gap-2 md:gap-3 mb-10">
          {workflow.map((item, i) => (
            <div key={i} className="contents md:flex md:flex-1">
              {/* The Card */}
              <div className="w-full group relative bg-white/[0.03] border border-white/10 p-4 rounded-2xl hover:bg-white/[0.06] hover:border-blue-500/40 transition-all duration-300 flex md:flex-col items-center md:items-start gap-4 md:gap-0">
                <div className="text-2xl md:mb-3 opacity-90 group-hover:scale-110 transition-transform shrink-0">
                  {item.icon}
                </div>
                <div className="text-left">
                  <h4 className="text-[12px] md:text-[13px] font-black text-blue-400 uppercase tracking-wider mb-1">
                    {item.step}
                  </h4>
                  <p className="text-[11px] md:text-[12px] text-gray-400 leading-snug">
                    {item.desc}
                  </p>
                </div>
                
                {/* Desktop Arrow Connector */}
                {i < workflow.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-2.5 -translate-y-1/2 z-20 text-blue-500/40">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4"><path d="M9 18l6-6-6-6"/></svg>
                  </div>
                )}
              </div>

              {/* Mobile "More Visible" Arrow */}
              {i < workflow.length - 1 && (
                <div className="md:hidden flex justify-center py-1">
                  <svg 
                    width="24" 
                    height="24" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="3.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    className="text-blue-500 animate-pulse drop-shadow-[0_0_5px_rgba(59,130,246,0.5)]"
                  >
                    <path d="M12 5v14M19 12l-7 7-7-7"/>
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        

        {/* Benefits Section */}
        <div className="bg-gradient-to-br from-blue-600/10 to-transparent border border-blue-500/20 backdrop-blur-xl p-5 md:p-6 rounded-3xl relative overflow-hidden">
          <div className="flex flex-col lg:flex-row items-center gap-6 relative z-10">
            <div className="shrink-0 text-center lg:text-left">
              <span className="text-blue-500 text-[9px] font-black uppercase tracking-[0.3em]">Operational Value</span>
              <h3 className="text-xl md:text-2xl font-bold mt-1 uppercase tracking-tighter">System Benefits</h3>
            </div>
            
            <div className="hidden lg:block h-10 w-[1px] bg-white/10 mx-2"></div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 flex-grow">
              <div className="flex items-start gap-3 p-2 rounded-xl bg-white/5 md:bg-transparent">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0"></div>
                <p className="text-[11px] md:text-[12px] text-gray-400 leading-tight">
                  <span className="text-white font-bold block mb-0.5">Stay Updated</span> Latest industry trends & market shifts.
                </p>
              </div>
              <div className="flex items-start gap-3 p-2 rounded-xl bg-white/5 md:bg-transparent">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0"></div>
                <p className="text-[11px] md:text-[12px] text-gray-400 leading-tight">
                  <span className="text-white font-bold block mb-0.5">Career Tips</span> Personalized AI-driven suggestions.
                </p>
              </div>
              <div className="flex items-start gap-3 p-2 rounded-xl bg-white/5 md:bg-transparent">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0"></div>
                <p className="text-[11px] md:text-[12px] text-gray-400 leading-tight">
                  <span className="text-white font-bold block mb-0.5">Skill Demands</span> Understand high-value requirements.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}