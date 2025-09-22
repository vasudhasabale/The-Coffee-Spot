import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react'

export default function ContactHero() {
  return (
    <section className="bg-gradient-to-br from-coffee-600 to-coffee-800 py-20 bg-cover bg-center bg-no-repeat"
    style={{ backgroundImage: "url('/img_10.png')" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          <h1 className="text-4xl lg:text-5xl font-bold text-white font-serif">
            Get in Touch
          </h1>
          
          <p className="text-lg text-cream-200 max-w-3xl mx-auto">
            We'd love to hear from you! Whether you have questions about our coffee, 
            want to place an order, or just want to say hello, we're here to help.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-cream-300 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8 text-coffee-700" />
              </div>
              <div className="text-white font-semibold mb-1">Call Us</div>
              <div className="text-cream-200 text-sm">(555) 123-COFFEE</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-cream-300 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-8 w-8 text-coffee-700" />
              </div>
              <div className="text-white font-semibold mb-1">Email Us</div>
              <div className="text-cream-200 text-sm">hello@thecoffeespot.com</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-cream-300 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-coffee-700" />
              </div>
              <div className="text-white font-semibold mb-1">Visit Us</div>
              <div className="text-cream-200 text-sm">123 Coffee Street</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-cream-300 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="h-8 w-8 text-coffee-700" />
              </div>
              <div className="text-white font-semibold mb-1">Message Us</div>
              <div className="text-cream-200 text-sm">Use the form below</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}



