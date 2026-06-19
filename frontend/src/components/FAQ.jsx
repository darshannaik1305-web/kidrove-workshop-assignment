import React, { useState } from 'react'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0) // Default first one open for visual appeal

  const faqs = [
    {
      question: 'Do kids need prior coding or robotics experience to join?',
      answer: 'Not at all! This workshop is designed specifically for complete beginners. We start from absolute scratch using visual, block-based programming languages, making it easy and intuitive for children aged 8–14 to understand coding and robotics logic.',
    },
    {
      question: 'What hardware or software is required for the workshop?',
      answer: 'All you need is a computer (Mac, Windows, or Chromebook) with a webcam, a stable internet connection, and a web browser. Since we use advanced virtual robotics simulators, there is no requirement to purchase physical hardware kits or sensors.',
    },
    {
      question: 'Will children receive a certificate of completion?',
      answer: 'Yes! Upon completing the 4-week workshop and submitting their capstone robot project, every child will be awarded an official certificate of accomplishment from Kidrove, highlighting their new skills in AI, robotics, and problem solving.',
    },
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="py-16 sm:py-24 bg-white relative scroll-mt-16">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-10 w-64 h-64 bg-brand-cyan/5 rounded-full blur-3xl -z-10 animate-pulse"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-xs font-bold tracking-widest text-brand-pink uppercase bg-brand-pink/10 px-3 py-1 rounded-full">
            Got Questions?
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mt-4 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500 text-base">
            Everything you need to know about the summer workshop, batch timings, and tools.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4 max-w-3xl mx-auto">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={index}
                className={`border rounded-2xl overflow-hidden transition-all duration-300 animate-fade-in-up ${
                  isOpen 
                    ? 'bg-white shadow-xl shadow-indigo-100/30 border-brand-indigo border-l-4 border-l-brand-indigo' 
                    : 'bg-white hover:bg-slate-50/40 border-slate-150/70 border-l-4 border-l-transparent'
                }`}
                style={{ animationDelay: `${index * 80}ms` }}
              >
                {/* Trigger Button */}
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  className="cursor-pointer w-full text-left px-5 sm:px-6 py-4.5 sm:py-5.5 flex items-center justify-between gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className={`font-display font-bold text-base sm:text-lg transition-colors duration-200 ${
                    isOpen ? 'text-brand-indigo' : 'text-slate-800 hover:text-brand-indigo'
                  }`}>
                    {faq.question}
                  </span>
                  
                  {/* Plus/Minus Indicator */}
                  <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isOpen ? 'bg-brand-indigo text-white rotate-45' : 'bg-slate-100 text-slate-500'
                  }`}>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                  </span>
                </button>

                {/* Collapsible Content using grid rows for perfect transition */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100 border-t border-slate-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 sm:px-6 py-4.5 text-sm sm:text-base text-slate-500 leading-relaxed bg-slate-50/30">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
