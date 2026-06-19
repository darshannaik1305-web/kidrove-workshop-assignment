import React from 'react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-900 text-slate-400 py-12 sm:py-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Footer Top */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="md:col-span-5 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-indigo via-brand-purple to-brand-pink flex items-center justify-center text-white shadow-md">
                <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <span className="font-display font-bold text-white text-lg tracking-tight">
                Kidrove
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm mx-auto md:mx-0">
              Empowering the next generation of engineers, creators, and computational thinkers. We make AI and robotics accessible, visual, and incredibly fun for kids.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4 text-center md:text-left">
            <h4 className="text-white font-display font-bold text-sm uppercase tracking-wider mb-5">
              Workshop Links
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li>
                <a href="#details" className="hover:text-brand-cyan hover:translate-x-1 transform transition-all duration-200 inline-block">
                  Batch Information & Fees
                </a>
              </li>
              <li>
                <a href="#outcomes" className="hover:text-brand-cyan hover:translate-x-1 transform transition-all duration-200 inline-block">
                  Curriculum & Learning Outcomes
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-brand-cyan hover:translate-x-1 transform transition-all duration-200 inline-block">
                  Frequently Asked Questions
                </a>
              </li>
              <li>
                <a href="#registration-form" className="hover:text-brand-pink hover:translate-x-1 transform transition-all duration-200 inline-block font-bold">
                  Secure Your Spot Now
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="md:col-span-3 text-center md:text-left">
            <h4 className="text-white font-display font-bold text-sm uppercase tracking-wider mb-5">
              Connect
            </h4>
            <p className="text-sm mb-5 leading-relaxed">
              Questions? Email us at:<br />
              <a href="mailto:support@kidrove.com" className="text-white hover:text-brand-cyan transition-all duration-200 font-medium underline decoration-brand-cyan/30 underline-offset-4 decoration-2">
                support@kidrove.com
              </a>
            </p>
            
            {/* Social Icons */}
            <div className="flex items-center justify-center md:justify-start gap-4">
              <a 
                href="#" 
                className="w-9 h-9 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-brand-pink transition-all duration-250 hover:-translate-y-0.5 active:translate-y-0" 
                aria-label="YouTube"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.52 3.5 12 3.5 12 3.5s-7.52 0-9.388.553a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.868.553 9.388.553 9.388.553s7.52 0 9.388-.553a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
              <a 
                href="#" 
                className="w-9 h-9 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-brand-indigo transition-all duration-250 hover:-translate-y-0.5 active:translate-y-0" 
                aria-label="GitHub"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.577.688.479C19.138 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" clipRule="evenodd"/>
                </svg>
              </a>
              <a 
                href="#" 
                className="w-9 h-9 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-brand-cyan transition-all duration-250 hover:-translate-y-0.5 active:translate-y-0" 
                aria-label="Twitter"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>&copy; {currentYear} Kidrove Education. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  )
}
