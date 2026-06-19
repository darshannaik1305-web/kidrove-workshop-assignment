import React, { useState, useEffect } from 'react'

export default function Hero() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const targetDate = new Date('2026-07-15T00:00:00')
    const updateCountdown = () => {
      const difference = targetDate.getTime() - new Date().getTime()
      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        return
      }
      
      const days = Math.floor(difference / (1000 * 60 * 60 * 24))
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24)
      const minutes = Math.floor((difference / 1000 / 60) % 60)
      const seconds = Math.floor((difference / 1000) % 60)
      
      setTimeLeft({ days, hours, minutes, seconds })
    }
    
    updateCountdown()
    const timer = setInterval(updateCountdown, 1000)
    return () => clearInterval(timer)
  }, [])

  const scrollToForm = () => {
    const element = document.getElementById('registration-form')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const scrollToOutcomes = () => {
    const element = document.getElementById('outcomes')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/50 via-white to-transparent pt-12 pb-20 sm:pt-16 sm:pb-28 lg:pt-20">
      {/* Decorative Blobs */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-brand-purple/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-brand-cyan/10 rounded-full blur-3xl -z-10 animate-pulse" style={{ animationDelay: '2s' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start mb-6 animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-indigo/10 text-brand-indigo border border-brand-indigo/20 text-xs sm:text-sm font-semibold tracking-wide uppercase">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-indigo opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-indigo"></span>
                </span>
                🚀 Fun & Interactive Summer Program
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-100 text-rose-700 border border-rose-200 text-xs sm:text-sm font-bold tracking-wide uppercase animate-pulse">
                🔥 Limited Seats Available
              </div>
            </div>
            
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-slate-900 leading-tight mb-6 animate-fade-in-up delay-100">
              AI & Robotics <br className="hidden sm:inline" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-indigo via-brand-purple to-brand-pink">
                Summer Workshop
              </span>
            </h1>
            
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 mb-8 sm:mb-10 leading-relaxed animate-fade-in-up delay-200">
              Ignite your child's curiosity this summer! An exciting 4-week interactive online journey where kids build smart models, learn AI concepts, program sensors, and unlock the future—no prior experience needed.
            </p>

            {/* Countdown-style Info Card */}
            <div className="bg-white/90 backdrop-blur-md border border-slate-100 p-5 rounded-3xl shadow-xl shadow-slate-100/50 max-w-xl mx-auto lg:mx-0 mb-8 flex flex-col sm:flex-row gap-5 items-center justify-between animate-fade-in-up delay-200">
              <div className="flex gap-3 text-center">
                <div className="bg-brand-indigo/10 p-3 rounded-2xl min-w-[65px] border border-brand-indigo/5">
                  <span className="block text-2xl font-black text-brand-indigo">{timeLeft.days}</span>
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Days</span>
                </div>
                <div className="bg-brand-purple/10 p-3 rounded-2xl min-w-[65px] border border-brand-purple/5">
                  <span className="block text-2xl font-black text-brand-purple">{timeLeft.hours}</span>
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Hours</span>
                </div>
                <div className="bg-brand-pink/10 p-3 rounded-2xl min-w-[65px] border border-brand-pink/5">
                  <span className="block text-2xl font-black text-brand-pink">{timeLeft.minutes}</span>
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Mins</span>
                </div>
              </div>
              <div className="h-px sm:h-12 w-full sm:w-px bg-slate-200/80"></div>
              <div className="text-left flex-1 w-full">
                <div className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest mb-1.5">Workshop Timeline</div>
                <div className="text-slate-800 text-sm font-extrabold flex flex-wrap gap-y-1.5 gap-x-4">
                  <span className="flex items-center gap-1.5">📅 Start Date: <strong className="text-slate-900">15 July 2026</strong></span>
                  <span className="flex items-center gap-1.5">⏱️ Duration: <strong className="text-slate-900">4 Weeks</strong></span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 animate-fade-in-up delay-300">
              <button
                onClick={scrollToForm}
                className="cursor-pointer w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-brand-indigo via-brand-purple to-brand-pink hover:opacity-100 hover:scale-[1.03] text-white font-bold rounded-2xl shadow-lg shadow-brand-indigo/25 hover:shadow-xl hover:shadow-brand-indigo/40 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] transition-all duration-200 text-center"
              >
                Enroll Now • ₹2,999
              </button>
              <button
                onClick={scrollToOutcomes}
                className="cursor-pointer w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 hover:scale-[1.03] text-slate-700 hover:text-slate-900 font-semibold rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] transition-all duration-200 text-center"
              >
                Explore Curriculum
              </button>
            </div>

            {/* Quick Metrics */}
            <div className="mt-8 sm:mt-12 flex flex-wrap justify-center lg:justify-start items-center gap-6 sm:gap-10 text-slate-500 text-sm animate-fade-in-up delay-300">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span className="font-medium">Live Mentorship</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span className="font-medium">Practical Capstone Projects</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span className="font-medium">Certificate Included</span>
              </div>
            </div>
          </div>

          {/* Interactive SVG Graphic */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative w-72 h-72 sm:w-96 sm:h-96">
              
              {/* Spinning background circles */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-brand-indigo/10 animate-[spin_60s_linear_infinite]"></div>
              <div className="absolute inset-6 rounded-full border border-dashed border-brand-pink/20 animate-[spin_30s_linear_infinite_reverse]"></div>
              
              {/* Floating SVG Robot */}
              <svg 
                className="w-full h-full animate-float"
                viewBox="0 0 400 400" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Shadow */}
                <ellipse cx="200" cy="350" rx="70" ry="12" fill="rgba(15, 23, 42, 0.08)" />

                {/* Left Arm */}
                <path d="M90 200 C80 180, 50 200, 70 230 C80 245, 95 240, 95 220" fill="#a855f7" />
                <rect x="70" y="210" width="10" height="40" rx="5" transform="rotate(-30 70 210)" fill="#6366f1" />
                
                {/* Right Arm */}
                <path d="M310 200 C320 180, 350 200, 330 230 C320 245, 305 240, 305 220" fill="#a855f7" />
                <rect x="320" y="210" width="10" height="40" rx="5" transform="rotate(30 320 210)" fill="#6366f1" />

                {/* Left Antenna */}
                <line x1="170" y1="130" x2="140" y2="90" stroke="#a855f7" strokeWidth="6" strokeLinecap="round" />
                <circle cx="140" cy="90" r="12" fill="#ec4899" className="animate-pulse" />

                {/* Right Antenna */}
                <line x1="230" y1="130" x2="260" y2="90" stroke="#a855f7" strokeWidth="6" strokeLinecap="round" />
                <circle cx="260" cy="90" r="12" fill="#06b6d4" className="animate-pulse" />

                {/* Body */}
                <rect x="120" y="190" width="160" height="120" rx="30" fill="url(#bodyGrad)" className="glow-indigo" />
                
                {/* Screen on chest */}
                <rect x="145" y="210" width="110" height="60" rx="15" fill="#0f172a" />
                
                {/* Screen graphs/visuals */}
                <path d="M155 245 Q170 225, 185 245 T215 245 T245 235" stroke="#06b6d4" strokeWidth="4" strokeLinecap="round" fill="none" />
                <circle cx="230" cy="225" r="4" fill="#ec4899" className="animate-ping" />

                {/* Head connection neck */}
                <rect x="180" y="175" width="40" height="20" rx="5" fill="#cbd5e1" />

                {/* Head */}
                <rect x="130" y="110" width="140" height="85" rx="28" fill="url(#headGrad)" />

                {/* Eyes screen */}
                <rect x="148" y="125" width="104" height="45" rx="15" fill="#0f172a" />
                
                {/* Animated glowing eyes */}
                <circle cx="178" cy="148" r="10" fill="#22c55e" className="animate-pulse" />
                <ellipse cx="178" cy="148" rx="4" ry="7" fill="#ffffff" />
                
                <circle cx="222" cy="148" r="10" fill="#22c55e" className="animate-pulse" />
                <ellipse cx="222" cy="148" rx="4" ry="7" fill="#ffffff" />

                {/* Cheek Blush */}
                <circle cx="160" cy="165" r="5" fill="#ec4899" opacity="0.6" />
                <circle cx="240" cy="165" r="5" fill="#ec4899" opacity="0.6" />

                {/* Audio speaker slits */}
                <line x1="190" y1="180" x2="210" y2="180" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />

                {/* Gradients definitions */}
                <defs>
                  <linearGradient id="bodyGrad" x1="120" y1="190" x2="280" y2="310" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#6366f1" />
                    <stop offset="0.5" stopColor="#a855f7" />
                    <stop offset="1" stopColor="#ec4899" />
                  </linearGradient>
                  <linearGradient id="headGrad" x1="130" y1="110" x2="270" y2="195" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#4f46e5" />
                    <stop offset="1" stopColor="#a855f7" />
                  </linearGradient>
                </defs>
              </svg>
              
              {/* Cute floating badge */}
              <div className="absolute -top-4 -right-4 bg-white/95 backdrop-blur-sm border border-slate-100 p-3 rounded-2xl shadow-lg flex items-center gap-2 transform rotate-6 animate-bounce" style={{ animationDuration: '3s' }}>
                <span className="text-xl">🤖</span>
                <div className="text-left">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-brand-pink">Coding & Tech</p>
                  <p className="text-xs font-bold text-slate-800">Learn by Doing</p>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  )
}
