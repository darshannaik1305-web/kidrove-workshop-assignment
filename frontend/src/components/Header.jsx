import React from 'react'

export default function Header() {
  const scrollToForm = () => {
    const element = document.getElementById('registration-form')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Logo and Brand */}
        <div className="flex items-center gap-2 sm:gap-3 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-indigo via-brand-purple to-brand-pink flex items-center justify-center text-white shadow-md shadow-brand-indigo/20 transform group-hover:rotate-12 transition-transform duration-300">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <div>
            <span className="font-display font-bold text-lg sm:text-xl tracking-tight text-brand-dark">
              Kidrove
            </span>
            <span className="ml-1.5 px-2 py-0.5 text-[10px] font-semibold bg-brand-pink/10 text-brand-pink rounded-full uppercase tracking-wider">
              Summer '26
            </span>
          </div>
        </div>

        {/* Navigation Links - Hidden on mobile, visible on desktop */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#details" className="font-medium text-slate-600 hover:text-brand-indigo transition-colors duration-200">
            Details
          </a>
          <a href="#outcomes" className="font-medium text-slate-600 hover:text-brand-indigo transition-colors duration-200">
            Outcomes
          </a>
          <a href="#faq" className="font-medium text-slate-600 hover:text-brand-indigo transition-colors duration-200">
            FAQs
          </a>
        </nav>

        {/* Action Button */}
        <div>
          <button
            onClick={scrollToForm}
            className="cursor-pointer relative inline-flex items-center justify-center px-4 py-2 sm:px-5 sm:py-2.5 text-sm font-semibold rounded-xl text-white bg-gradient-to-r from-brand-indigo to-brand-purple hover:from-brand-purple hover:to-brand-indigo shadow-md shadow-brand-indigo/10 hover:shadow-lg hover:shadow-brand-indigo/20 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
          >
            Enroll Now
          </button>
        </div>
      </div>
    </header>
  )
}
