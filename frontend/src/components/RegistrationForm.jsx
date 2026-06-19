import React, { useState } from 'react'

export default function RegistrationForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  })

  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [submittedData, setSubmittedData] = useState(null)


  const validate = () => {
    const tempErrors = {}
    
    // Name validation
    if (!formData.name.trim()) {
      tempErrors.name = 'Full name is required'
    } else if (formData.name.trim().length < 3) {
      tempErrors.name = 'Name must be at least 3 characters long'
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!formData.email) {
      tempErrors.email = 'Email address is required'
    } else if (!emailPattern.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address'
    }

    // Phone validation
    const phonePattern = /^\d{10}$/
    if (!formData.phone) {
      tempErrors.phone = 'Phone number is required'
    } else if (!phonePattern.test(formData.phone)) {
      tempErrors.phone = 'Please enter a valid 10-digit phone number'
    }

    setErrors(tempErrors)
    return Object.keys(tempErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    
    // Clear error message once user types
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitError('')

    if (validate()) {
      setIsSubmitting(true)
      
      try {
        const apiUrl = import.meta.env.VITE_API_URL || 'https://kidrove-workshop-assignment-4ct8.onrender.com'
        const response = await fetch(`${apiUrl}/api/enquiry`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        })
        
        const data = await response.json()
        
        if (response.ok && data.success) {
          setSubmittedData({
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
          })
          setFormData({ name: '', email: '', phone: '' })
          setIsSuccess(true)
        } else {
          if (data.errors && Array.isArray(data.errors)) {
            const backendErrors = {}
            data.errors.forEach((err) => {
              if (err.field) {
                backendErrors[err.field] = err.message
              }
            })
            setErrors(backendErrors)
            setSubmitError(data.message || 'Validation failed. Please verify your details.')
          } else {
            setSubmitError(data.message || 'An error occurred during submission. Please try again.')
          }
        }
      } catch (error) {
        console.error('API Error:', error)
        setSubmitError('Unable to connect to the server. Please verify the server is running.')
      } finally {
        setIsSubmitting(false)
      }
    }
  }

  const handleReset = () => {
    setFormData({ name: '', email: '', phone: '' })
    setErrors({})
    setSubmitError('')
    setSubmittedData(null)
    setIsSuccess(false)
  }

  return (
    <section id="registration-form" className="py-16 sm:py-24 bg-gradient-to-b from-transparent via-indigo-50/30 to-indigo-50/60 relative scroll-mt-16">
      {/* Background Shapes */}
      <div className="absolute top-20 right-10 w-48 h-48 bg-brand-pink/5 rounded-full blur-2xl -z-10"></div>
      <div className="absolute bottom-20 left-10 w-48 h-48 bg-brand-indigo/5 rounded-full blur-2xl -z-10"></div>

      <div className="max-w-xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading */}
        <div className="text-center mb-10">
          <span className="text-xs font-bold tracking-widest text-brand-indigo uppercase bg-brand-indigo/10 px-3 py-1 rounded-full">
            Enroll Today
          </span>
          <h2 className="font-display font-bold text-3xl text-slate-900 tracking-tight mt-4 mb-3">
            Secure Your Child's Spot
          </h2>
          <p className="text-slate-500 text-sm sm:text-base">
            Fill in the details below to register for the AI & Robotics Summer Batch.
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-10 shadow-xl shadow-slate-100/80 relative overflow-hidden">
          
          {/* Top Glow Accent */}
          <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-brand-indigo via-brand-purple to-brand-pink"></div>
          
          {isSuccess ? (
            /* Success State */
            <div className="text-center py-8 animate-[fadeIn_0.5s_ease-out]">
              {/* Checkmark Animation Circle */}
              <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner animate-[bounce_1s_ease-in-out]">
                <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>

              <h3 className="font-display font-extrabold text-2xl text-slate-800 tracking-tight mb-3">
                Registration Successful!
              </h3>
              
              <p className="text-slate-500 text-sm sm:text-base mb-6 max-w-sm mx-auto leading-relaxed">
                Thank you, <strong className="text-slate-700">{(submittedData || formData).name}</strong>. Your seat has been reserved successfully. A confirmation email and course kit schedule have been sent to <strong className="text-slate-700">{(submittedData || formData).email}</strong>.
              </p>

              {/* Registration Summary */}
              <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl text-left text-sm text-slate-600 mb-8 space-y-2.5">
                <div className="flex justify-between">
                  <span className="font-medium text-slate-400">Workshop Name</span>
                  <span className="font-bold text-slate-800">AI & Robotics Summer Workshop</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-slate-400">Start Date</span>
                  <span className="font-bold text-slate-800">15 July 2026</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-slate-400">Fee Paid</span>
                  <span className="font-bold text-emerald-600">₹2,999 (UPI / Card at Batch Setup)</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-slate-400">Contact Number</span>
                  <span className="font-bold text-slate-800">+91 {(submittedData || formData).phone}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="cursor-pointer px-6 py-2.5 text-sm font-semibold border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl transition-all duration-200"
              >
                Register Another Student
              </button>
            </div>
          ) : (
            /* Active Form State */
            <form onSubmit={handleSubmit} className="space-y-6">

              {submitError && (
                <div className="p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-start gap-3 animate-[fadeIn_0.3s_ease-out]">
                  <svg className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <div className="flex-1 text-left">
                    <h4 className="text-sm font-bold text-rose-800">Submission Error</h4>
                    <p className="text-xs text-rose-600 mt-0.5 leading-relaxed">{submitError}</p>
                  </div>
                </div>
              )}
              
              {/* Full Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-bold text-slate-700 mb-2">
                  Parent or Student Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    className={`w-full px-4 py-3 border rounded-xl text-slate-800 bg-slate-50/50 hover:bg-white focus:bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-indigo/20 transition-all duration-200 ${
                      errors.name ? 'border-red-400 focus:border-red-500' : 'border-slate-200 focus:border-brand-indigo'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {errors.name}
                    </p>
                  )}
                </div>
              </div>

              {/* Email Address */}
              <div>
                <label htmlFor="email" className="block text-sm font-bold text-slate-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@email.com"
                    className={`w-full px-4 py-3 border rounded-xl text-slate-800 bg-slate-50/50 hover:bg-white focus:bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-indigo/20 transition-all duration-200 ${
                      errors.email ? 'border-red-400 focus:border-red-500' : 'border-slate-200 focus:border-brand-indigo'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Phone Number */}
              <div>
                <label htmlFor="phone" className="block text-sm font-bold text-slate-700 mb-2">
                  Phone Number
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-3.5 text-slate-400 text-sm font-semibold select-none">
                    +91
                  </span>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="9876543210"
                    maxLength={10}
                    className={`w-full pl-14 pr-4 py-3 border rounded-xl text-slate-800 bg-slate-50/50 hover:bg-white focus:bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-indigo/20 transition-all duration-200 ${
                      errors.phone ? 'border-red-400 focus:border-red-500' : 'border-slate-200 focus:border-brand-indigo'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              {/* Submission Button */}
              <div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="cursor-pointer w-full py-4 px-6 font-bold text-white bg-gradient-to-r from-brand-indigo via-brand-purple to-brand-pink rounded-xl shadow-md hover:shadow-lg transform active:scale-[0.99] transition-all duration-250 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Validating Spot...
                    </>
                  ) : (
                    'Confirm My Enrollment'
                  )}
                </button>
              </div>

              {/* Secure Notice */}
              <p className="text-[10.5px] text-center text-slate-400">
                🔒 Your personal details are completely secure and will only be used to contact you regarding batch details.
              </p>

            </form>
          )}

        </div>

      </div>
    </section>
  )
}
