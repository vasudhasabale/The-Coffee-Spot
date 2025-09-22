import { Clock, Calendar, Coffee } from 'lucide-react'

export default function BusinessHours() {
  const hours = [
    { day: 'Monday', hours: '6:00 AM - 8:00 PM', status: 'open' },
    { day: 'Tuesday', hours: '6:00 AM - 8:00 PM', status: 'open' },
    { day: 'Wednesday', hours: '6:00 AM - 8:00 PM', status: 'open' },
    { day: 'Thursday', hours: '6:00 AM - 8:00 PM', status: 'open' },
    { day: 'Friday', hours: '6:00 AM - 8:00 PM', status: 'open' },
    { day: 'Saturday', hours: '7:00 AM - 9:00 PM', status: 'open' },
    { day: 'Sunday', hours: '7:00 AM - 7:00 PM', status: 'open' }
  ]

  const specialHours = [
    {
      date: 'New Year\'s Day',
      hours: '8:00 AM - 4:00 PM',
      note: 'Limited hours'
    },
    {
      date: 'Independence Day',
      hours: '7:00 AM - 6:00 PM',
      note: 'Early closure'
    },
    {
      date: 'Christmas Day',
      hours: 'Closed',
      note: 'We\'ll be back the next day!'
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-cream-50 to-coffee-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-coffee-900 font-serif mb-4">
            Business Hours
          </h2>
          <p className="text-lg text-coffee-700 max-w-3xl mx-auto">
            We're open most days to serve you the perfect cup of coffee. 
            Check our hours below and plan your visit.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Regular Hours */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-12 h-12 bg-coffee-600 rounded-lg flex items-center justify-center">
                <Clock className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-coffee-900">Regular Hours</h3>
            </div>

            <div className="space-y-4">
              {hours.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-gradient-to-r from-cream-50 to-coffee-50 rounded-lg"
                >
                  <span className="font-medium text-coffee-900">{item.day}</span>
                  <div className="flex items-center space-x-3">
                    <span className="text-coffee-700">{item.hours}</span>
                    <div className={`w-3 h-3 rounded-full ${item.status === 'open' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-coffee-100 rounded-lg">
              <div className="flex items-center space-x-2 text-coffee-700">
                <Coffee className="h-5 w-5" />
                <span className="font-medium">Peak Hours:</span>
                <span className="text-sm">7:00 AM - 10:00 AM & 2:00 PM - 5:00 PM</span>
              </div>
            </div>
          </div>

          {/* Special Hours & Events */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-12 h-12 bg-coffee-600 rounded-lg flex items-center justify-center">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-coffee-900">Special Hours</h3>
            </div>

            <div className="space-y-4 mb-8">
              {specialHours.map((item, index) => (
                <div
                  key={index}
                  className="p-4 bg-gradient-to-r from-cream-50 to-coffee-50 rounded-lg"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-coffee-900">{item.date}</span>
                    <span className="text-coffee-700">{item.hours}</span>
                  </div>
                  <p className="text-sm text-coffee-600">{item.note}</p>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-coffee-600 to-coffee-800 rounded-lg p-6 text-white">
              <h4 className="font-semibold mb-3">Coffee Happy Hour</h4>
              <p className="text-cream-200 text-sm mb-3">
                Join us every weekday from 2:00 PM - 4:00 PM for our happy hour specials!
              </p>
              <ul className="text-cream-200 text-sm space-y-1">
                <li>• 20% off all specialty drinks</li>
                <li>• Buy 2 pastries, get 1 free</li>
                <li>• Free refills on drip coffee</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Current Status */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center space-x-3 bg-white px-8 py-4 rounded-full shadow-lg">
            <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse"></div>
            <span className="font-medium text-coffee-900">We're currently open!</span>
            <span className="text-coffee-600">Come visit us today</span>
          </div>
        </div>

        {/* Contact for Special Requests */}
        <div className="mt-12 bg-white rounded-2xl p-8 shadow-lg text-center">
          <h3 className="text-xl font-bold text-coffee-900 mb-4">
            Need us outside regular hours?
          </h3>
          <p className="text-coffee-700 mb-6">
            We offer catering services and can accommodate private events. 
            Contact us to discuss your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:5551234567"
              className="bg-coffee-600 text-white px-6 py-3 rounded-lg hover:bg-coffee-700 transition-colors duration-200 font-medium"
            >
              Call (555) 123-COFFEE
            </a>
            <a
              href="mailto:hello@thecoffeespot.com"
              className="border-2 border-coffee-600 text-coffee-600 px-6 py-3 rounded-lg hover:bg-coffee-600 hover:text-white transition-colors duration-200 font-medium"
            >
              Email Us
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}



