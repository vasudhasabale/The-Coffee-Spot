import Link from 'next/link'
import { Heart, Users, Award, Coffee } from 'lucide-react'

const features = [
  {
    icon: Coffee,
    title: 'Premium Beans',
    description: 'We source the finest coffee beans from sustainable farms around the world'
  },
  {
    icon: Heart,
    title: 'Crafted with Love',
    description: 'Every cup is prepared with passion and attention to detail'
  },
  {
    icon: Users,
    title: 'Community Focused',
    description: 'We believe in bringing people together over great coffee'
  },
  {
    icon: Award,
    title: 'Award Winning',
    description: 'Recognized for excellence in coffee quality and customer service'
  }
]

export default function AboutPreview() {
  return (
    <section className="py-20 bg-gradient-to-br from-coffee-50 to-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-coffee-900 font-serif mb-4">
                Our Story
              </h2>
              <p className="text-lg text-coffee-700 leading-relaxed mb-6">
                Founded in 2015, The Coffee Spot began as a dream to create a space where 
                coffee lovers could gather, connect, and enjoy exceptional brews. What started 
                as a small neighborhood cafe has grown into a beloved community hub.
              </p>
              <p className="text-coffee-700 leading-relaxed">
                We're passionate about every aspect of the coffee experience, from sourcing 
                the finest beans to perfecting our brewing techniques. Our commitment to 
                quality and community has made us a favorite destination for coffee enthusiasts.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="space-y-3">
                  <div className="w-12 h-12 bg-coffee-600 rounded-lg flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-coffee-900">{feature.title}</h3>
                  <p className="text-sm text-coffee-700">{feature.description}</p>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="inline-flex items-center space-x-2 border-2 border-coffee-600 text-coffee-600 px-6 py-3 rounded-lg hover:bg-coffee-600 hover:text-white transition-all duration-200 font-semibold"
            >
              <span>Learn More About Us</span>
            </Link>
          </div>

          {/* Image/Visual */}
         
          
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-8">
            
            <div className="relative bg-gradient-to-br from-coffee-100 to-coffee-200 rounded-xl flex flex-col items-center justify-center mb-6 px-6 py-16 overflow-hidden">

              <img
        src="/img_3.jpg"
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover opacity-100"
      />
                <div className="text-center">
                  <Coffee className="h-16 w-16 text-coffee-600 mx-auto mb-4" />

                 
                  <h3 className="text-xl font-semibold text-coffee-800 mb-2">
                    Since 2015
                  </h3>
                  <p className="text-coffee-600 text-sm">
                    Serving the community with passion
                  </p>
                </div>
              </div>

              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-coffee-600">9</div>
                  <div className="text-xs text-coffee-700">Years</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-coffee-600">50K+</div>
                  <div className="text-xs text-coffee-700">Cups Served</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-coffee-600">15</div>
                  <div className="text-xs text-coffee-700">Team Members</div>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -left-4 w-20 h-20 bg-cream-300 rounded-full opacity-60"></div>
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-coffee-200 rounded-full opacity-40"></div>
          </div>
        </div>
      </div>
    </section>
  )
}



