'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Coffee, Menu, X, Phone, MapPin } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Menu', href: '/menu' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ]

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Coffee className="h-8 w-8 text-coffee-600" />
            <span className="text-2xl font-bold text-coffee-800 font-serif">
              The Coffee Spot
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-coffee-700 hover:text-coffee-900 font-medium transition-colors duration-200"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Contact Info & CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-coffee-600">
              <Phone className="h-4 w-4" />
              <span className="text-sm">(555) 123-COFFEE</span>
            </div>
            <div className="flex items-center space-x-2 text-coffee-600">
              <MapPin className="h-4 w-4" />
              <span className="text-sm">Downtown</span>
            </div>
            <Link
              href="/contact"
              className="bg-coffee-600 text-white px-4 py-2 rounded-lg hover:bg-coffee-700 transition-colors duration-200 font-medium"
            >
              Order Now
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-md text-coffee-700 hover:text-coffee-900 hover:bg-coffee-50"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-coffee-200">
            <nav className="flex flex-col space-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-coffee-700 hover:text-coffee-900 font-medium py-2 transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-coffee-200">
                <div className="flex items-center space-x-2 text-coffee-600 mb-2">
                  <Phone className="h-4 w-4" />
                  <span className="text-sm">(555) 123-COFFEE</span>
                </div>
                <div className="flex items-center space-x-2 text-coffee-600 mb-4">
                  <MapPin className="h-4 w-4" />
                  <span className="text-sm">Downtown Location</span>
                </div>
                <Link
                  href="/contact"
                  className="bg-coffee-600 text-white px-4 py-2 rounded-lg hover:bg-coffee-700 transition-colors duration-200 font-medium inline-block"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Order Now
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}



