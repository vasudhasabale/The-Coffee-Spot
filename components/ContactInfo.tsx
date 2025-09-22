import { Clock, Wifi, Car, Accessibility } from 'lucide-react'

export default function ContactInfo() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="w-12 h-12 bg-coffee-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Clock className="h-6 w-6 text-coffee-600" />
            </div>
            <h3 className="font-semibold text-coffee-900 mb-2">Extended Hours</h3>
            <p className="text-sm text-coffee-600">
              Open early for your morning coffee fix and late for evening study sessions
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-coffee-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Wifi className="h-6 w-6 text-coffee-600" />
            </div>
            <h3 className="font-semibold text-coffee-900 mb-2">Free WiFi</h3>
            <p className="text-sm text-coffee-600">
              High-speed internet available for work, study, or staying connected
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-coffee-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Car className="h-6 w-6 text-coffee-600" />
            </div>
            <h3 className="font-semibold text-coffee-900 mb-2">Free Parking</h3>
            <p className="text-sm text-coffee-600">
              Convenient parking available right outside our cafe
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-coffee-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Accessibility className="h-6 w-6 text-coffee-600" />
            </div>
            <h3 className="font-semibold text-coffee-900 mb-2">Accessible</h3>
            <p className="text-sm text-coffee-600">
              Wheelchair accessible with friendly, inclusive service for all
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
