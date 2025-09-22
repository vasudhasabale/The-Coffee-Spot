import Link from 'next/link'
import { Coffee, ArrowRight, Star } from 'lucide-react'

const featuredItems = [
  {
    id: 1,
    name: 'Signature Espresso',
    description: 'Our house blend with rich, bold flavors and a perfect crema',
    price: '$4.50',
    image: '🍃',
    rating: 4.9,
    category: 'Espresso'
  },
  {
    id: 2,
    name: 'Caramel Macchiato',
    description: 'Smooth espresso with vanilla syrup, steamed milk, and caramel drizzle',
    price: '$5.25',
    image: '🥛',
    rating: 4.8,
    category: 'Specialty'
  },
  {
    id: 3,
    name: 'Cold Brew Deluxe',
    description: 'Slow-steeped for 12 hours with notes of chocolate and nuts',
    price: '$4.75',
    image: '🧊',
    rating: 4.9,
    category: 'Cold Brew'
  },
  {
    id: 4,
    name: 'Vanilla Latte',
    description: 'Classic espresso with steamed milk and natural vanilla flavor',
    price: '$4.95',
    image: '🍃',
    rating: 4.7,
    category: 'Latte'
  }
]

export default function FeaturedMenu() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-coffee-900 font-serif mb-4">
            Featured Menu Items
          </h2>
          <p className="text-lg text-coffee-700 max-w-2xl mx-auto">
            Discover our most popular drinks, carefully crafted by our expert baristas 
            using premium ingredients and traditional techniques.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {featuredItems.map((item) => (
            <div
              key={item.id}
              className="bg-gradient-to-br from-cream-50 to-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-coffee-100"
            >
              <div className="text-center mb-4">
                <div className="text-4xl mb-3">{item.image}</div>
                <span className="bg-coffee-100 text-coffee-700 text-xs font-medium px-2 py-1 rounded-full">
                  {item.category}
                </span>
              </div>
              
              <h3 className="text-xl font-semibold text-coffee-900 mb-2">
                {item.name}
              </h3>
              
              <p className="text-coffee-600 text-sm mb-4 leading-relaxed">
                {item.description}
              </p>
              
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-medium text-coffee-700">{item.rating}</span>
                </div>
                <span className="text-lg font-bold text-coffee-600">{item.price}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/menu"
            className="inline-flex items-center space-x-2 bg-coffee-600 text-white px-8 py-4 rounded-lg hover:bg-coffee-700 transition-all duration-200 font-semibold group"
          >
            <Coffee className="h-5 w-5" />
            <span>View Full Menu</span>
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  )
}
