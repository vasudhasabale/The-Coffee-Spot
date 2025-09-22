import { MapPin, Navigation, Clock, Phone } from 'lucide-react'

export default function LocationMap() {
  return (
    <section className="bg-white p-8 lg:p-12">
      <div className="h-full flex flex-col">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-coffee-900 font-serif mb-4">
            Visit Our Cafe
          </h2>
          <p className="text-coffee-700">
            Located in the heart of downtown, we're easy to find and always happy to welcome you.
          </p>
        </div>

        {/* Map Placeholder */}
        <div className="flex-1 bg-gradient-to-br from-coffee-100 to-cream-100 rounded-2xl mb-8 flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <MapPin className="h-16 w-16 text-coffee-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-coffee-800 mb-2">Interactive Map</h3>
            <p className="text-coffee-600 mb-4">
              Here you would see an interactive map showing our location
            </p>
            <button className="bg-coffee-600 text-white px-6 py-3 rounded-lg hover:bg-coffee-700 transition-colors duration-200 font-medium">
              Get Directions
            </button>
          </div>
        </div>

        {/* Location Details */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-cream-50 to-coffee-50 rounded-xl p-6">
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-coffee-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <MapPin className="h-5 w-5 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-coffee-900 mb-1">Address</h4>
                <p className="text-coffee-700">
                  123 Coffee Street<br />
                  Downtown District<br />
                  City, State 12345
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-cream-50 to-coffee-50 rounded-xl p-6">
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-coffee-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <Navigation className="h-5 w-5 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-coffee-900 mb-1">Getting Here</h4>
                <p className="text-coffee-700 text-sm">
                  • 2 blocks from Main Street Metro Station<br />
                  • Free parking available on-site<br />
                  • Wheelchair accessible entrance<br />
                  • Bike rack available
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-cream-50 to-coffee-50 rounded-xl p-6">
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-coffee-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <Clock className="h-5 w-5 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-coffee-900 mb-1">Today's Hours</h4>
                <p className="text-coffee-700">
                  Monday - Friday: 6:00 AM - 8:00 PM<br />
                  Saturday: 7:00 AM - 9:00 PM<br />
                  Sunday: 7:00 AM - 7:00 PM
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-cream-50 to-coffee-50 rounded-xl p-6">
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-coffee-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="h-5 w-5 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-coffee-900 mb-1">Call Ahead</h4>
                <p className="text-coffee-700">
                  (555) 123-COFFEE<br />
                  <span className="text-sm text-coffee-600">
                    Perfect for large orders or quick pickup
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Nearby Landmarks */}
        <div className="mt-8">
          <h4 className="font-semibold text-coffee-900 mb-4">Nearby Landmarks</h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-coffee-600 rounded-full"></div>
              <span className="text-coffee-700">City Hall (0.3 mi)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-coffee-600 rounded-full"></div>
              <span className="text-coffee-700">Central Park (0.5 mi)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-coffee-600 rounded-full"></div>
              <span className="text-coffee-700">Downtown Mall (0.2 mi)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-coffee-600 rounded-full"></div>
              <span className="text-coffee-700">Metro Station (0.3 mi)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}



