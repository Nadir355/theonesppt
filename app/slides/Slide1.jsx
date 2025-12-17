'use client'

import { useState, useEffect } from 'react'

export default function Slide1() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="w-full h-screen bg-[#0a0a0a]" />;

  return (
    <div className="w-full min-h-screen md:h-screen bg-[#0a0a0a] flex items-center justify-center p-3 md:p-6 text-white overflow-x-hidden relative font-sans">
      
      <style>{`
        @keyframes pulse-glow {
          0% { box-shadow: 0 0 0 0px rgba(37, 99, 235, 0.7), 0 0 8px rgba(37, 99, 235, 0.4); }
          70% { box-shadow: 0 0 0 15px rgba(37, 99, 235, 0), 0 0 20px rgba(37, 99, 235, 0.1); }
          100% { box-shadow: 0 0 0 0px rgba(37, 99, 235, 0), 0 0 0px rgba(37, 99, 235, 0); }
        }
      `}</style>

      {/* Dynamic Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[100px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-600/10 blur-[100px] rounded-full"></div>
      </div>

      <div className="z-10 w-full max-w-5xl py-4 md:py-0">
        
        {/* Top Branding - Tightened mb-6 */}
        <div className="flex flex-col items-center mb-6 md:mb-8">
          <div className="flex items-center gap-3 md:gap-4 mb-3">
            <img 
              src="/logo.png" 
              alt="University Logo" 
              className="w-10 h-10 md:w-16 md:h-16 object-contain"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
            <div className="h-8 md:h-12 w-[1.5px] bg-white/20 rounded-full"></div>
            <h2 className="text-lg md:text-3xl font-black tracking-[0.2em] md:tracking-[0.3em] uppercase bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">
              MBBS Campus Dadu
            </h2>
          </div>
          
          <div className="text-center">
            <h1 className="text-2xl md:text-5xl lg:text-6xl font-black tracking-tighter mb-2 bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent leading-none">
              The Ones – <span className="text-blue-600">AI Career Coach</span>
            </h1>
            <div className="h-1 w-20 md:w-28 bg-blue-600 mx-auto rounded-full mb-3 shadow-[0_0_15px_rgba(37,99,235,0.6)]"></div>
            <p className="text-base md:text-xl text-gray-400 font-medium italic">"Your Intelligence, Our Guidance"</p>
          </div>
        </div>

        {/* Main Content Card - p-5 on mobile to keep it short */}
        <div className="bg-[#111] border border-white/10 backdrop-blur-2xl rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col md:flex-row">
          
          {/* Left: Info Panel */}
          <div className="p-5 md:p-8 md:w-1/3 border-b md:border-b-0 md:border-r border-white/5 flex flex-col justify-center bg-gradient-to-br from-white/[0.02] to-transparent text-center md:text-left">
            <div className="mb-4 md:mb-8">
              <p className="text-blue-500 uppercase text-[9px] tracking-widest mb-1 font-black">Project Phase</p>
              <p className="text-lg md:text-xl font-bold text-white leading-tight">Final Year Project</p>
              <p className="text-gray-500 text-[10px] md:text-xs">Session 2025</p>
            </div>
            <div>
              <p className="text-blue-500 uppercase text-[9px] tracking-widest mb-1 font-black">Supervised by</p>
              <p className="text-lg md:text-2xl font-bold text-white leading-tight text-blue-400">Mam Jaweria Panhwar</p>
            </div>
          </div>

          {/* Right: Team Panel */}
          <div className="p-5 md:p-8 md:w-2/3 bg-black/20">
            <p className="text-gray-500 uppercase text-[9px] tracking-[0.3em] mb-6 md:mb-8 font-black text-center md:text-left text-white/50">Development Team</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-4">
              {[
                { name: "Nadir Ali", title: "Project Leader", role: "Frontend Dev", id: "40", img: "/Nadir.jpg", color: "border-blue-500" },
                { name: "Salva Khushik", title: "Core Member", role: "Web Designer", id: "46", img: "/Salva.jpg", color: "border-blue-400" },
                { name: "Kaleemullaah", title: "Core Member", role: "Backend Dev", id: "28", img: "/kaleemullah.jpg", color: "border-blue-400" }
              ].map((member, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div 
                    className={`relative w-20 h-20 md:w-24 md:h-24 rounded-full mb-3 border-2 ${member.color} p-1`}
                    style={{ animation: 'pulse-glow 2.5s infinite ease-in-out' }}
                  >
                    <img 
                      src={member.img} 
                      alt={member.name} 
                      className="w-full h-full rounded-full object-cover"
                      onError={(e) => { e.currentTarget.src = `https://ui-avatars.com/api/?name=${member.name}&background=0044ff&color=fff`; }}
                    />
                  </div>
                  <p className="font-black text-[12px] text-white text-center mb-0.5 uppercase tracking-tight">{member.name}</p>
                  <p className="text-blue-500 text-[8px] font-black uppercase tracking-tighter leading-none mb-1">{member.title}</p>
                  <p className="text-gray-300 text-[9px] font-bold uppercase mb-1.5 bg-blue-500/10 px-2 rounded-full leading-none py-0.5">{member.role}</p>
                  <div className="bg-white/5 px-2 py-0.5 rounded border border-white/10">
                    <p className="text-gray-500 text-[8px] md:text-[9px] font-mono tracking-tighter">2K22/DIT/{member.id}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}