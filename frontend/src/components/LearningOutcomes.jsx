import React from 'react'

export default function LearningOutcomes() {
  const outcomes = [
    {
      step: '01',
      title: 'Learn AI Basics',
      desc: 'Discover how computers "think" and make decisions. Kids will learn about machine learning, image recognition, and algorithms through interactive games and visual block coding.',
      gradient: 'from-brand-indigo to-indigo-650',
      shadowColor: 'shadow-brand-indigo/10',
      icon: (
        <svg className="w-8 h-8 text-brand-indigo" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
    },
    {
      step: '02',
      title: 'Build Simple Robots',
      desc: 'Understand the building blocks of robots! Children learn to combine mechanical parts, gears, and motors to bring their physical and virtual robotic models to life.',
      gradient: 'from-brand-purple to-purple-650',
      shadowColor: 'shadow-brand-purple/10',
      icon: (
        <svg className="w-8 h-8 text-brand-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
    {
      step: '03',
      title: 'Understand Sensors',
      desc: 'Make robots smart! Teach them to respond to their environment. We will cover ultrasonic range finders, light and sound sensors, and touch-sensitive feedback modules.',
      gradient: 'from-brand-cyan to-cyan-600',
      shadowColor: 'shadow-brand-cyan/10',
      icon: (
        <svg className="w-8 h-8 text-brand-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      step: '04',
      title: 'Create Projects',
      desc: 'Apply learning to real-world tasks. Students will design, program, and showcase their own capstone projects—such as automated smart home models or obstacle-avoiding cars.',
      gradient: 'from-brand-pink to-pink-650',
      shadowColor: 'shadow-brand-pink/10',
      icon: (
        <svg className="w-8 h-8 text-brand-pink" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
    },
    {
      step: '05',
      title: 'Improve Problem Solving',
      desc: 'Coding is critical thinking! Through debugging code and iterating mechanical designs, students develop resilience, logic, and analytical troubleshooting skills.',
      gradient: 'from-amber-500 to-amber-650',
      shadowColor: 'shadow-amber-500/10',
      icon: (
        <svg className="w-8 h-8 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
        </svg>
      ),
    },
  ]

  return (
    <section id="outcomes" className="py-20 sm:py-28 bg-gradient-to-b from-indigo-50/20 via-slate-50 to-indigo-50/10 relative scroll-mt-16">
      {/* Decorative Blobs */}
      <div className="absolute bottom-10 left-1/4 w-80 h-80 bg-brand-pink/5 rounded-full blur-3xl -z-10 animate-pulse"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 animate-fade-in-up">
          <span className="text-xs font-bold tracking-widest text-brand-indigo uppercase bg-brand-indigo/10 px-3 py-1 rounded-full">
            Curriculum Breakdown
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mt-4 mb-4">
            What Your Child Will Master
          </h2>
          <p className="text-slate-500 text-base sm:text-lg">
            A comprehensive, interactive curriculum designed to make complex engineering and software concepts simple, visual, and incredibly fun.
          </p>
        </div>

        {/* Outcomes Layout - Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {outcomes.map((outcome, index) => (
            <div
              key={outcome.step}
              className={`relative p-8 bg-white border border-slate-100 rounded-3xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-[1.01] hover:shadow-2xl ${outcome.shadowColor} flex flex-col animate-fade-in-up`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Header inside card: Icon & Step Number */}
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 bg-slate-50 rounded-2xl">
                  {outcome.icon}
                </div>
                <span className="font-display text-4xl font-extrabold text-slate-100 select-none">
                  {outcome.step}
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="font-display text-xl font-bold text-slate-800 tracking-tight mb-3">
                {outcome.title}
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed flex-grow">
                {outcome.desc}
              </p>

              {/* Accent Bottom Line */}
              <div className="absolute bottom-0 left-8 right-8 h-1 bg-gradient-to-r from-transparent via-slate-100 to-transparent"></div>
            </div>
          ))}
          
          {/* Fun callout box for the 6th slot in 3-col grid */}
          <div className="hidden lg:flex flex-col justify-center p-8 bg-gradient-to-tr from-brand-indigo via-brand-purple to-brand-pink rounded-3xl text-white shadow-xl shadow-brand-indigo/25 hover:shadow-brand-indigo/35 hover:-translate-y-2 hover:scale-[1.01] transition-all duration-300 animate-fade-in-up" style={{ animationDelay: '500ms' }}>
            <span className="text-3xl mb-4">🎉</span>
            <h3 className="font-display text-xl font-bold mb-2">Ready to Start?</h3>
            <p className="text-sm text-white/85 leading-relaxed mb-6">
              Give your child a head start in technology this summer. Seats are limited to 20 students per batch to ensure personalized mentoring!
            </p>
            <a
              href="#registration-form"
              className="cursor-pointer inline-flex items-center justify-center py-3.5 px-5 text-sm font-bold bg-white text-brand-indigo hover:text-brand-purple rounded-xl shadow-md hover:bg-slate-50 hover:scale-[1.03] active:scale-[0.98] transition-all duration-200"
            >
              Secure Your Spot
            </a>
          </div>

        </div>

      </div>
    </section>
  )
}
