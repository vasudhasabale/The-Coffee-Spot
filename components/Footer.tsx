import Link from 'next/link'
import { Coffee, MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-coffee-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Coffee className="h-8 w-8 text-cream-400" />
              <span className="text-2xl font-bold font-serif">The Coffee Spot</span>
            </div>
            <p className="text-cream-200 text-sm leading-relaxed">
              Where exceptional coffee meets cozy atmosphere. Join us for premium brews, 
              delicious pastries, and unforgettable moments.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-cream-300 hover:text-cream-100 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-cream-300 hover:text-cream-100 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-cream-300 hover:text-cream-100 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-cream-400">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-cream-200 hover:text-cream-100 transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/menu" className="text-cream-200 hover:text-cream-100 transition-colors text-sm">
                  Our Menu
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-cream-200 hover:text-cream-100 transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-cream-200 hover:text-cream-100 transition-colors text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-cream-400">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-cream-400 flex-shrink-0" />
                <span className="text-cream-200 text-sm">
                  123 Coffee Street<br />
                  Downtown District, City 12345
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-cream-400 flex-shrink-0" />
                <span className="text-cream-200 text-sm">(555) 123-COFFEE</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-cream-400 flex-shrink-0" />
                <span className="text-cream-200 text-sm">hello@thecoffeespot.com</span>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-cream-400">Hours</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <Clock className="h-4 w-4 text-cream-400 flex-shrink-0" />
                <div className="text-cream-200 text-sm">
                  <div>Mon - Fri: 6:00 AM - 8:00 PM</div>
                  <div>Saturday: 7:00 AM - 9:00 PM</div>
                  <div>Sunday: 7:00 AM - 7:00 PM</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-coffee-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-cream-300 text-sm">
              © 2024 The Coffee Spot. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-cream-300 hover:text-cream-100 text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-cream-300 hover:text-cream-100 text-sm transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}



