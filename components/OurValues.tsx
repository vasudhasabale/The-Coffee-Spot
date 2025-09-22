import { Heart, Award, Leaf, Users, Coffee, Star } from 'lucide-react'

const values = [
  {
    icon: Coffee,
    title: 'Quality First',
    description: 'We source only the finest beans and maintain the highest standards in every cup we serve.',
    color: 'from-coffee-500 to-coffee-700'
  },
  {
    icon: Heart,
    title: 'Passion Driven',
    description: 'Our love for coffee drives everything we do, from bean selection to customer service.',
    color: 'from-pink-500 to-rose-600'
  },
  {
    icon: Leaf,
    title: 'Sustainability',
    description: 'We are committed to environmentally responsible practices and supporting ethical farming.',
    color: 'from-green-500 to-emerald-600'
  },
  {
    icon: Users,
    title: 'Community Focus',
    description: 'We believe coffee brings people together and strive to create meaningful connections.',
    color: 'from-blue-500 to-cyan-600'
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'We continuously improve our craft and never settle for anything less than exceptional.',
    color: 'from-yellow-500 to-orange-600'
  },
  {
    icon: Star,
    title: 'Innovation',
    description: 'We embrace new techniques and flavors while respecting traditional coffee culture.',
    color: 'from-purple-500 to-indigo-600'
  }
]

export default function OurValues() {
  return (
    <section className="py-20 bg-gradient-to-br from-cream-50 to-coffee-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-coffee-900 font-serif mb-4">
            Our Values
          </h2>
          <p className="text-lg text-coffee-700 max-w-3xl mx-auto">
            These core principles guide everything we do at The Coffee Spot. 
            They shape our decisions, our relationships, and our commitment to excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-coffee-100"
            >
              <div className="text-center mb-6">
                <div className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                
                <h3 className="text-xl font-semibold text-coffee-900 mb-3">
                  {value.title}
                </h3>
                
                <p className="text-coffee-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-coffee-900 font-serif mb-6">
              Our Commitment to You
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-coffee-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Coffee className="h-6 w-6 text-coffee-600" />
                </div>
                <h4 className="font-semibold text-coffee-900 mb-2">Fresh Every Day</h4>
                <p className="text-sm text-coffee-600">
                  We roast our beans daily to ensure maximum freshness and flavor
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-coffee-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-6 w-6 text-coffee-600" />
                </div>
                <h4 className="font-semibold text-coffee-900 mb-2">Personal Touch</h4>
                <p className="text-sm text-coffee-600">
                  Every drink is crafted with care and attention to your preferences
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-coffee-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-coffee-600" />
                </div>
                <h4 className="font-semibold text-coffee-900 mb-2">Community Hub</h4>
                <p className="text-sm text-coffee-600">
                  A welcoming space where everyone feels at home and connected
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
