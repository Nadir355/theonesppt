'use client'

import { useState, useEffect } from 'react'

export default function Slide5() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="w-full h-screen bg-[#0a0a0a]" />;

  const objectives = [
    {
      goal: "AI Mock Interviews",
      desc: "Automate interview sessions using advanced AI to simulate real-world pressure and questions.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
      )
    },
    {
      goal: "Instant CV/Resume",
      desc: "Provide seamless, automated generation of professional resumes tailored to specific job roles.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
      )
    },
    {
      goal: "Market Insights",
      desc: "Offer real-time data on job trends, salary expectations, and emerging industry demands.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
      )
    },
    {
      goal: "Career Readiness",
      desc: "Bridge the gap between education and employment by building user confidence and skill sets.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
      )
    }
  ];

  return (
    <div className="w-full h-screen bg-[#0a0a0a] flex items-center justify-center p-6 text-white overflow-hidden relative font-sans">
      
      {/* Restored Pulse Glow Animation */}
      <style>{`
        @keyframes pulse-glow-small {
          0% { box-shadow: 0 0 0 0px rgba(37, 99, 235, 0.6); }
          70% { box-shadow: 0 0 0 12px rgba(37, 99, 235, 0); }
          100% { box-shadow: 0 0 0 0px rgba(37, 99, 235, 0); }
        }
      `}</style>

      {/* Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/5 blur-[120px] rounded-full"></div>
      </div>

      <div className="z-10 w-full max-w-5xl">
        
        {/* Header Section */}
        <div className="mb-10 text-center">
          <p className="text-blue-500 text-[11px] font-black tracking-[0.4em] uppercase mb-2 opacity-80">
            03 — Project Goals
          </p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter">
            Core <span className="text-blue-600 italic font-serif">Objectives</span>
          </h2>
          <div className="h-1 w-20 bg-blue-600 mx-auto mt-4 rounded-full shadow-[0_0_15px_rgba(37,99,235,0.5)]"></div>
        </div>

        {/* Objectives Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {objectives.map((obj, i) => (
            <div key={i} className="flex items-start gap-5 p-6 bg-white/[0.03] border border-white/10 rounded-2xl hover:bg-white/[0.06] hover:border-blue-500/30 transition-all duration-300 group">
              <div 
                className="shrink-0 w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg"
                style={{ animation: 'pulse-glow-small 2.5s infinite ease-in-out' }}
              >
                {obj.icon}
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">
                  {obj.goal}
                </h4>
                <p className="text-[14px] text-gray-400 leading-relaxed">
                  {obj.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <p className="mt-10 text-center text-gray-500 text-xs font-medium tracking-widest uppercase opacity-40">
          Built for Future Career Excellence
        </p>

      </div>
    </div>
  )
}