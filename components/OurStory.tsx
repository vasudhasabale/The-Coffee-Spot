import { Coffee, MapPin, Calendar, Users } from 'lucide-react'

export default function OurStory() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-coffee-900 font-serif mb-6">
                Our Story
              </h2>
              <div className="w-24 h-1 bg-coffee-600 mb-8"></div>
            </div>

            <div className="space-y-6">
              <p className="text-lg text-coffee-700 leading-relaxed">
                The Coffee Spot began as a simple dream in 2015. Our founder, Sarah, 
                returned from a life-changing trip to Ethiopia where she discovered 
                the incredible diversity and complexity of coffee culture.
              </p>
              
              <p className="text-coffee-700 leading-relaxed">
                Inspired by the farmers, roasters, and coffee enthusiasts she met, 
                Sarah envisioned a place where people could experience exceptional coffee 
                while building meaningful connections with their community.
              </p>
              
              <p className="text-coffee-700 leading-relaxed">
                What started as a small 500-square-foot shop has grown into a beloved 
                community hub, but our core mission remains the same: to serve 
                exceptional coffee with genuine hospitality.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-coffee-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Calendar className="h-6 w-6 text-coffee-600" />
                </div>
                <div className="font-semibold text-coffee-900">Founded 2015</div>
                <div className="text-sm text-coffee-600">9 years strong</div>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-coffee-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <MapPin className="h-6 w-6 text-coffee-600" />
                </div>
                <div className="font-semibold text-coffee-900">Downtown Location</div>
                <div className="text-sm text-coffee-600">Heart of the city</div>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-coffee-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Users className="h-6 w-6 text-coffee-600" />
                </div>
                <div className="font-semibold text-coffee-900">Community First</div>
                <div className="text-sm text-coffee-600">Always</div>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="bg-gradient-to-br from-coffee-100 to-cream-100 rounded-2xl p-8 shadow-2xl">
              <div className="aspect-square bg-white rounded-xl flex items-center justify-center mb-6 bg-cover bg-center bg-no-repeat"
              style={{backgroundImage:"url('/img_4.webp')"}}
              >

              
                <div className="text-center">
                  <Coffee className="h-20 w-20 text-coffee-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-coffee-800 mb-2">
                    From Dream to Reality
                  </h3>
                  <p className="text-coffee-600 text-sm max-w-xs">
                    Every cup we serve carries the passion and dedication that started our journey
                  </p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                  <span className="text-sm font-medium text-coffee-700">Coffee Beans Sourced</span>
                  <span className="text-sm font-bold text-coffee-600">12 Countries</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                  <span className="text-sm font-medium text-coffee-700">Cups Served Daily</span>
                  <span className="text-sm font-bold text-coffee-600">500+</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                  <span className="text-sm font-medium text-coffee-700">Customer Satisfaction</span>
                  <span className="text-sm font-bold text-coffee-600">99%</span>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-cream-300 rounded-full opacity-60"></div>
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-coffee-200 rounded-full opacity-40"></div>
          </div>
        </div>
      </div>
    </section>
  )
}



