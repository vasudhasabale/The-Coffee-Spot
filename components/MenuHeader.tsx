import { Coffee, Clock, Star } from 'lucide-react'

export default function MenuHeader() {
  return (
    <section className="bg-gradient-to-br from-coffee-600 to-coffee-800 py-20 bg-no-repeat bg-cover bg-center"
    style={{ backgroundImage: "url('/img_11.webp')" }}
    >

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      
        <div className="space-y-6">

          <div className="flex justify-center">
            <Coffee className="h-16 w-16 text-cream-300" />
          </div>
          
          <h1 className="text-4xl lg:text-5xl font-bold text-white font-serif">
            Our Menu
          </h1>
          
          <p className="text-lg text-cream-200 max-w-3xl mx-auto">
            Discover our carefully curated selection of premium coffees, specialty drinks, 
            and delicious treats. Each item is crafted with passion and the finest ingredients.
          </p>
          
          <div className="flex flex-wrap justify-center gap-8 text-cream-200 text-sm">
            <div className="flex items-center space-x-2">
              <Star className="h-4 w-4" />
              <span>Premium Quality</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4" />
              <span>Fresh Daily</span>
            </div>
            <div className="flex items-center space-x-2">
              <Coffee className="h-4 w-4" />
              <span>Expertly Crafted</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}



