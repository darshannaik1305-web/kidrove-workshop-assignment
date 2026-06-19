import React from 'react'

export default function TrustSection() {
  const stats = [
    {
      id: 'students',
      number: '500+',
      label: 'Students Enrolled',
      desc: 'Active young minds building tech skills',
      icon: (
        <svg className="w-7 h-7 text-brand-indigo" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      bgLight: 'bg-brand-indigo/10',
      borderGlow: 'hover:border-brand-indigo/30',
    },
    {
      id: 'satisfaction',
      number: '95%',
      label: 'Parent Satisfaction',
      desc: 'Highly rated by parents for child growth',
      icon: (
        <svg className="w-7 h-7 text-brand-pink" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      bgLight: 'bg-brand-pink/10',
      borderGlow: 'hover:border-brand-pink/30',
    },
    {
      id: 'mentorship',
      number: 'Live',
      label: 'Live Mentorship',
      desc: 'Interactive guidance from industry experts',
      icon: (
        <svg className="w-7 h-7 text-brand-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      ),
      bgLight: 'bg-brand-cyan/10',
      borderGlow: 'hover:border-brand-cyan/30',
    },
    {
      id: 'certificate',
      number: 'Verified',
      label: 'Completion Certificate',
      desc: 'Earn a certificate to showcase achievements',
      icon: (
        <svg className="w-7 h-7 text-brand-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
      bgLight: 'bg-brand-purple/10',
      borderGlow: 'hover:border-brand-purple/30',
    },
  ]

  return (
    <section className="py-16 sm:py-20 bg-slate-550/10 bg-slate-50/50 relative scroll-mt-16 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 animate-fade-in-up">
          <span className="text-xs font-bold tracking-widest text-brand-indigo uppercase bg-brand-indigo/10 px-3 py-1 rounded-full">
            Why Parents Trust Us
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mt-4 mb-4">
            Proven Quality & Real Impact
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            We deliver top-tier live training and project-based coursework to build authentic logic, problem-solving skills, and tech capabilities.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.id}
              className={`bg-white border border-slate-100 rounded-3xl p-6 transition-all duration-350 transform hover:-translate-y-1.5 hover:scale-[1.01] hover:shadow-2xl hover:shadow-indigo-100/40 flex flex-col ${stat.borderGlow} animate-fade-in-up`}
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-12 h-12 rounded-2xl ${stat.bgLight} flex items-center justify-center`}>
                  {stat.icon}
                </div>
                <div>
                  <span className="block text-3xl font-black text-slate-800 tracking-tight">{stat.number}</span>
                </div>
              </div>
              <h4 className="text-base font-extrabold text-slate-700 tracking-tight mb-1.5">{stat.label}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-medium">{stat.desc}</p>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  )
}
