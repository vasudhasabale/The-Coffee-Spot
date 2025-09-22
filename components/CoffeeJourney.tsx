import { MapPin, Coffee, Leaf, Award, Users, Heart } from 'lucide-react'

const journeySteps = [
  {
    step: '01',
    title: 'Bean Sourcing',
    description: 'We partner with sustainable farms across 12 countries to source the finest coffee beans.',
    icon: MapPin,
    color: 'from-green-500 to-emerald-600'
  },
  {
    step: '02',
    title: 'Quality Testing',
    description: 'Every batch is carefully cupped and tested to ensure it meets our high standards.',
    icon: Award,
    color: 'from-blue-500 to-cyan-600'
  },
  {
    step: '03',
    title: 'Artisan Roasting',
    description: 'Our master roaster carefully develops each bean\'s unique flavor profile.',
    icon: Coffee,
    color: 'from-coffee-500 to-coffee-700'
  },
  {
    step: '04',
    title: 'Expert Brewing',
    description: 'Our trained baristas craft each drink with precision and passion.',
    icon: Heart,
    color: 'from-pink-500 to-rose-600'
  },
  {
    step: '05',
    title: 'Community Service',
    description: 'Every cup is served with a smile and a genuine desire to connect.',
    icon: Users,
    color: 'from-purple-500 to-indigo-600'
  }
]

export default function CoffeeJourney() {
  return (
    <section className="py-20 bg-gradient-to-br from-cream-50 to-coffee-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-coffee-900 font-serif mb-4">
            Our Coffee Journey
          </h2>
          <p className="text-lg text-coffee-700 max-w-3xl mx-auto">
            From farm to cup, every step in our coffee journey is carefully crafted 
            to bring you the most exceptional coffee experience possible.
          </p>
        </div>

        <div className="space-y-12">
          {journeySteps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector line for desktop */}
              {index < journeySteps.length - 1 && (
                <div className="hidden lg:block absolute left-1/2 top-24 w-0.5 h-32 bg-coffee-200 transform -translate-x-1/2"></div>
              )}
              
              <div className="flex flex-col lg:flex-row items-center gap-8">
                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="bg-white rounded-2xl p-8 shadow-lg">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center`}>
                        <step.icon className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <span className="text-sm font-medium text-coffee-500">Step {step.step}</span>
                        <h3 className="text-2xl font-bold text-coffee-900">{step.title}</h3>
                      </div>
                    </div>
                    <p className="text-coffee-700 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Step number circle */}
                <div className={`flex-shrink-0 ${index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="w-24 h-24 bg-coffee-600 rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-2xl font-bold text-white">{step.step}</span>
                  </div>
                </div>

                {/* Visual placeholder */}
                <div className={`flex-1 ${index % 2 === 0 ? 'lg:order-3' : 'lg:order-1'}`}>
                  <div className="bg-gradient-to-br from-coffee-100 to-cream-100 rounded-2xl p-8 h-48 flex items-center justify-center">
                    <div className="text-center">
                      <step.icon className="h-12 w-12 text-coffee-600 mx-auto mb-4" />
                      <h4 className="font-semibold text-coffee-800">{step.title}</h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-coffee-900 font-serif mb-6">
              The Result: Exceptional Coffee
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-coffee-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Leaf className="h-6 w-6 text-coffee-600" />
                </div>
                <h4 className="font-semibold text-coffee-900 mb-2">Sustainable Sourcing</h4>
                <p className="text-sm text-coffee-600">
                  Supporting ethical farming practices worldwide
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-coffee-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Award className="h-6 w-6 text-coffee-600" />
                </div>
                <h4 className="font-semibold text-coffee-900 mb-2">Premium Quality</h4>
                <p className="text-sm text-coffee-600">
                  Rigorous testing ensures every cup is perfect
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-coffee-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-6 w-6 text-coffee-600" />
                </div>
                <h4 className="font-semibold text-coffee-900 mb-2">Crafted with Love</h4>
                <p className="text-sm text-coffee-600">
                  Every drink prepared with passion and care
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}



