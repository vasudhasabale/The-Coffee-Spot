import { Star, Coffee, Droplets, Flame } from 'lucide-react'

const menuItems = {
  espresso: [
    {
      id: 1,
      name: 'Signature Espresso',
      description: 'Our house blend with rich, bold flavors and a perfect crema',
      price: '$4.50',
      rating: 4.9,
      features: ['Rich & Bold', 'Perfect Crema', 'House Blend'],
      icon: '☕'
    },
    {
      id: 2,
      name: 'Americano',
      description: 'Classic espresso with hot water for a smooth, clean taste',
      price: '$3.95',
      rating: 4.7,
      features: ['Smooth', 'Clean Taste', 'Classic'],
      icon: '🫖'
    },
    {
      id: 3,
      name: 'Cappuccino',
      description: 'Equal parts espresso, steamed milk, and foam',
      price: '$4.75',
      rating: 4.8,
      features: ['Perfect Foam', 'Balanced', 'Traditional'],
      icon: '🥛'
    },
    {
      id: 4,
      name: 'Latte',
      description: 'Smooth espresso with steamed milk and a light foam',
      price: '$5.25',
      rating: 4.9,
      features: ['Creamy', 'Smooth', 'Popular'],
      icon: '☕'
    }
  ],
  specialty: [
    {
      id: 5,
      name: 'Caramel Macchiato',
      description: 'Smooth espresso with vanilla syrup, steamed milk, and caramel drizzle',
      price: '$5.95',
      rating: 4.8,
      features: ['Sweet', 'Caramel Drizzle', 'Vanilla'],
      icon: '🍯'
    },
    {
      id: 6,
      name: 'Mocha Latte',
      description: 'Rich chocolate with espresso and steamed milk, topped with whipped cream',
      price: '$5.75',
      rating: 4.7,
      features: ['Chocolate', 'Rich', 'Whipped Cream'],
      icon: '🍫'
    },
    {
      id: 7,
      name: 'Hazelnut Latte',
      description: 'Espresso with steamed milk and rich hazelnut syrup',
      price: '$5.50',
      rating: 4.6,
      features: ['Hazelnut', 'Nutty', 'Aromatic'],
      icon: '🌰'
    },
    {
      id: 8,
      name: 'Vanilla Bean Latte',
      description: 'Espresso with steamed milk and natural vanilla bean flavor',
      price: '$5.25',
      rating: 4.8,
      features: ['Vanilla Bean', 'Natural', 'Smooth'],
      icon: '🍃'
    }
  ],
  cold: [
    {
      id: 9,
      name: 'Cold Brew Deluxe',
      description: 'Slow-steeped for 12 hours with notes of chocolate and nuts',
      price: '$4.75',
      rating: 4.9,
      features: ['12 Hour Steep', 'Chocolate Notes', 'Smooth'],
      icon: '🧊'
    },
    {
      id: 10,
      name: 'Iced Latte',
      description: 'Espresso with cold milk over ice, perfect for hot days',
      price: '$4.95',
      rating: 4.7,
      features: ['Refreshing', 'Cold Milk', 'Ice'],
      icon: '❄️'
    },
    {
      id: 11,
      name: 'Nitro Cold Brew',
      description: 'Cold brew infused with nitrogen for a creamy, smooth texture',
      price: '$5.25',
      rating: 4.8,
      features: ['Nitrogen Infused', 'Creamy', 'Unique'],
      icon: '💨'
    },
    {
      id: 12,
      name: 'Iced Americano',
      description: 'Espresso with cold water over ice, light and refreshing',
      price: '$3.95',
      rating: 4.6,
      features: ['Light', 'Refreshing', 'Simple'],
      icon: '🧊'
    }
  ],
  seasonal: [
    {
      id: 13,
      name: 'Pumpkin Spice Latte',
      description: 'Seasonal favorite with pumpkin, cinnamon, and steamed milk',
      price: '$5.95',
      rating: 4.9,
      features: ['Pumpkin', 'Cinnamon', 'Seasonal'],
      icon: '🎃'
    },
    {
      id: 14,
      name: 'Peppermint Mocha',
      description: 'Holiday special with peppermint, chocolate, and espresso',
      price: '$6.25',
      rating: 4.8,
      features: ['Peppermint', 'Holiday', 'Chocolate'],
      icon: '🎄'
    },
    {
      id: 15,
      name: 'Maple Latte',
      description: 'Fall-inspired latte with real maple syrup and steamed milk',
      price: '$5.75',
      rating: 4.7,
      features: ['Real Maple', 'Fall', 'Sweet'],
      icon: '🍁'
    },
    {
      id: 16,
      name: 'Coconut Latte',
      description: 'Tropical twist with coconut milk and espresso',
      price: '$5.50',
      rating: 4.6,
      features: ['Coconut Milk', 'Tropical', 'Dairy-Free'],
      icon: '🥥'
    }
  ]
}

export default function MenuItems() {
  return (
    <section className="py-20 bg-gradient-to-br from-cream-50 to-coffee-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {Object.entries(menuItems).map(([category, items]) => (
          <div key={category} className="mb-16">
            <div className="text-center mb-12">
              <h3 className="text-2xl font-bold text-coffee-900 font-serif mb-4 capitalize">
                {category.replace('_', ' ')} Drinks
              </h3>
              <div className="w-24 h-1 bg-coffee-600 mx-auto rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-coffee-100"
                >
                  <div className="text-center mb-4">
                    <div className="text-4xl mb-3">{item.icon}</div>
                    <div className="flex items-center justify-center space-x-1 mb-2">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium text-coffee-700">{item.rating}</span>
                    </div>
                  </div>
                  
                  <h4 className="text-xl font-semibold text-coffee-900 mb-3 text-center">
                    {item.name}
                  </h4>
                  
                  <p className="text-coffee-600 text-sm mb-4 leading-relaxed text-center">
                    {item.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4 justify-center">
                    {item.features.map((feature, index) => (
                      <span
                        key={index}
                        className="bg-coffee-100 text-coffee-700 text-xs font-medium px-2 py-1 rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                  
                  <div className="text-center">
                    <span className="text-2xl font-bold text-coffee-600">{item.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-coffee-900 font-serif mb-4">
              Customize Your Order
            </h3>
            <p className="text-coffee-700 mb-6">
              All our drinks can be customized with alternative milks, extra shots, 
              or different flavor syrups. Just let our baristas know your preferences!
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <Droplets className="h-4 w-4 text-coffee-600" />
                <span>Oat Milk</span>
              </div>
              <div className="flex items-center space-x-2">
                <Droplets className="h-4 w-4 text-coffee-600" />
                <span>Almond Milk</span>
              </div>
              <div className="flex items-center space-x-2">
                <Coffee className="h-4 w-4 text-coffee-600" />
                <span>Extra Shot</span>
              </div>
              <div className="flex items-center space-x-2">
                <Flame className="h-4 w-4 text-coffee-600" />
                <span>Decaf Available</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}



