import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import WorkshopDetails from './components/WorkshopDetails'
import LearningOutcomes from './components/LearningOutcomes'
import FAQ from './components/FAQ'
import TrustSection from './components/TrustSection'
import RegistrationForm from './components/RegistrationForm'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50/20">
      {/* Navigation Header */}
      <Header />
      
      {/* Main content sections */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero />
        
        {/* Details Section */}
        <WorkshopDetails />
        
        {/* Learning Outcomes Section */}
        <LearningOutcomes />
        
        {/* FAQs Accordion Section */}
        <FAQ />

        {/* Trust & Stats Section */}
        <TrustSection />
        
        {/* Enrollment / Registration Form Section */}
        <RegistrationForm />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}
