import { Coffee, Heart, Users, Award } from 'lucide-react'

export default function AboutHero() {
  return (
    <section className="bg-gradient-to-br from-coffee-600 to-coffee-800 py-20 bg-cover bg-center bg-no-repeat"
    style={{ backgroundImage: "url('/img_5.jpg')" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          <div className="flex justify-center">
            <Coffee className="h-20 w-20 text-cream-300" />
          </div>
          
          <h1 className="text-4xl lg:text-5xl font-bold text-white font-serif">
            About The Coffee Spot
          </h1>
          
          <p className="text-lg text-cream-200 max-w-3xl mx-auto">
            We're passionate about creating exceptional coffee experiences and building 
            a community where every cup tells a story. Learn more about our journey, 
            our values, and the amazing people behind your favorite coffee.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-cream-300 rounded-full flex items-center justify-center mx-auto mb-4">
                <Coffee className="h-8 w-8 text-coffee-700" />
              </div>
              <div className="text-2xl font-bold text-white">50+</div>
              <div className="text-cream-200 text-sm">Coffee Varieties</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-cream-300 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-coffee-700" />
              </div>
              <div className="text-2xl font-bold text-white">9</div>
              <div className="text-cream-200 text-sm">Years of Passion</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-cream-300 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-coffee-700" />
              </div>
              <div className="text-2xl font-bold text-white">15</div>
              <div className="text-cream-200 text-sm">Team Members</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-cream-300 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-coffee-700" />
              </div>
              <div className="text-2xl font-bold text-white">5★</div>
              <div className="text-cream-200 text-sm">Customer Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}



