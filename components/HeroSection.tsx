import Link from 'next/link'
import { Coffee, ArrowRight, Star } from 'lucide-react'

export default function HeroSection() {
  return (
    <section 
      className="relative py-20 lg:py-32 overflow-hidden "
      style={{
        backgroundImage: "url('/img_5.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Minimal overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-coffee-50/20 to-cream-50/20"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-white">
                <Star className="h-5 w-5" />
                <span className="text-sm font-medium">Premium Coffee Experience</span>
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-white font-serif leading-tight">
                Welcome to{' '}
                <span className="text-white">The Coffee Spot</span>
              </h1>
              <p className="text-lg text-white/90 leading-relaxed">
                Where exceptional coffee meets cozy atmosphere. We source the finest beans 
                from around the world and craft each cup with passion and precision. 
                Join us for an unforgettable coffee experience.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/menu"
                className="bg-coffee-600 text-white px-8 py-4 rounded-lg hover:bg-coffee-700 transition-all duration-200 font-semibold flex items-center justify-center space-x-2 group"
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/about"
                className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-coffee-800 transition-all duration-200 font-semibold"
              >
                Our Story
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/30">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">1000+</div>
                <div className="text-sm text-white/90">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">50+</div>
                <div className="text-sm text-white/90">Coffee Varieties</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">5★</div>
                <div className="text-sm text-white/90">Average Rating</div>
              </div>
            </div>
          </div>

          {/* Coffee Showcase Card */}
          <div className="relative">
            <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-8">
              <div className="aspect-square bg-gradient-to-br from-coffee-100 to-cream-100 rounded-xl flex items-center justify-center relative overflow-hidden">
                {/* Coffee image as decorative background */}
                <div 
                  className="absolute inset-0 opacity-100"
                  style={{
                    backgroundImage: 'url(/home_img.jpg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                ></div>
                <div className="relative z-10 text-center">
                  <Coffee className="h-24 w-24 text-coffee-600 mx-auto mb-4" />
                  <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full inline-block">
                    <span className="text-sm font-medium text-coffee-800">Fresh Daily</span>
                  </div>
                </div>
              </div>
              <div className="mt-6 text-center">
                <h3 className="text-xl font-semibold text-coffee-800 mb-2">
                  Fresh Daily Brews
                </h3>
                <p className="text-coffee-600 text-sm">
                  Handcrafted with love, served with a smile
                </p>
                <div className="flex items-center justify-center space-x-2 mt-3">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs text-coffee-600">4.9/5 Rating</span>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-cream-300 rounded-full opacity-60"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-coffee-200 rounded-full opacity-40"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
