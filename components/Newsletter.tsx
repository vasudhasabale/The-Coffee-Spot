'use client'

import { useState } from 'react'
import { Mail, Check } from 'lucide-react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setEmail('')
      // Here you would typically send the email to your backend
      setTimeout(() => setIsSubscribed(false), 3000)
    }
  }

  return (
    <section className="py-20 bg-gradient-to-r from-coffee-600 to-coffee-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white font-serif mb-4">
              Stay in the Loop
            </h2>
            <p className="text-lg text-cream-200 max-w-2xl mx-auto">
              Get the latest updates on new menu items, special promotions, and coffee tips 
              delivered straight to your inbox. Join our coffee community today!
            </p>
          </div>

          {!isSubscribed ? (
            <form onSubmit={handleSubmit} className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-coffee-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full pl-10 pr-4 py-3 rounded-lg border-0 text-coffee-900 placeholder-coffee-400 focus:ring-2 focus:ring-cream-300 focus:outline-none"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="bg-cream-400 text-coffee-800 px-8 py-3 rounded-lg hover:bg-cream-300 transition-colors duration-200 font-semibold whitespace-nowrap"
                >
                  Subscribe
                </button>
              </div>
            </form>
          ) : (
            <div className="max-w-md mx-auto">
              <div className="bg-cream-100 text-coffee-800 px-6 py-4 rounded-lg flex items-center justify-center space-x-2">
                <Check className="h-5 w-5 text-green-600" />
                <span className="font-medium">Thank you for subscribing!</span>
              </div>
            </div>
          )}

          <div className="flex flex-wrap justify-center gap-8 text-cream-200 text-sm">
            <div className="flex items-center space-x-2">
              <Check className="h-4 w-4" />
              <span>Weekly menu updates</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="h-4 w-4" />
              <span>Exclusive offers</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="h-4 w-4" />
              <span>Coffee brewing tips</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}



