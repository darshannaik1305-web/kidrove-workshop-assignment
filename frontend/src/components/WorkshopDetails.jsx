import React from 'react'

export default function WorkshopDetails() {
  const details = [
    {
      id: 'age',
      label: 'Age Group',
      value: '8–14 Years',
      icon: (
        <svg className="w-6 h-6 text-brand-pink" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      bgLight: 'bg-brand-pink/10',
      borderGlow: 'hover:border-brand-pink/50 hover:shadow-brand-pink/5',
    },
    {
      id: 'duration',
      label: 'Duration',
      value: '4 Weeks',
      icon: (
        <svg className="w-6 h-6 text-brand-indigo" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      bgLight: 'bg-brand-indigo/10',
      borderGlow: 'hover:border-brand-indigo/50 hover:shadow-brand-indigo/5',
    },
    {
      id: 'mode',
      label: 'Learning Mode',
      value: 'Online (Live)',
      icon: (
        <svg className="w-6 h-6 text-brand-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      ),
      bgLight: 'bg-brand-cyan/10',
      borderGlow: 'hover:border-brand-cyan/50 hover:shadow-brand-cyan/5',
    },
    {
      id: 'fee',
      label: 'Workshop Fee',
      value: '₹2,999',
      icon: (
        <svg className="w-6 h-6 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 8h6m-5 0a3 3 0 110 6H9l3 3m-3-6h6m6 1a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      bgLight: 'bg-emerald-50 text-emerald-500',
      borderGlow: 'hover:border-emerald-400 hover:shadow-emerald-500/5',
    },
    {
      id: 'start-date',
      label: 'Start Date',
      value: '15 July 2026',
      icon: (
        <svg className="w-6 h-6 text-brand-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      bgLight: 'bg-brand-purple/10',
      borderGlow: 'hover:border-brand-purple/50 hover:shadow-brand-purple/5',
    },
    {
      id: 'live-classes',
      label: 'Live Classes',
      value: 'Live Interactive Classes',
      icon: (
        <svg className="w-6 h-6 text-brand-indigo" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      ),
      bgLight: 'bg-brand-indigo/10',
      borderGlow: 'hover:border-brand-indigo/50 hover:shadow-brand-indigo/5',
    },
    {
      id: 'certificate',
      label: 'Certification',
      value: 'Certificate of Completion',
      icon: (
        <svg className="w-6 h-6 text-brand-pink" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
      bgLight: 'bg-brand-pink/10',
      borderGlow: 'hover:border-brand-pink/50 hover:shadow-brand-pink/5',
    },
    {
      id: 'projects',
      label: 'Learning Style',
      value: 'Project-Based Learning',
      icon: (
        <svg className="w-6 h-6 text-brand-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      bgLight: 'bg-brand-purple/10',
      borderGlow: 'hover:border-brand-purple/50 hover:shadow-brand-purple/5',
    },
  ]

  return (
    <section id="details" className="py-20 sm:py-28 bg-white relative scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 animate-fade-in-up">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mb-4">
            Workshop Highlights
          </h2>
          <p className="text-slate-500 text-base sm:text-lg">
            Everything you need to know about the upcoming summer batch. Crafted to fit perfectly into your child's summer schedule.
          </p>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {details.map((detail, index) => (
            <div
              key={detail.id}
              className={`p-6 bg-slate-50/55 border border-slate-100/70 rounded-3xl transition-all duration-300 transform hover:-translate-y-1.5 hover:scale-[1.02] hover:shadow-2xl hover:shadow-slate-200/60 ${detail.borderGlow} flex flex-col items-center text-center animate-fade-in-up`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Icon Container */}
              <div className={`w-12 h-12 rounded-2xl ${detail.bgLight} flex items-center justify-center mb-5 shadow-sm`}>
                {detail.icon}
              </div>
              
              {/* Labels & Values */}
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                {detail.label}
              </span>
              <span className="text-base font-extrabold text-slate-800 tracking-tight leading-snug">
                {detail.value}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
