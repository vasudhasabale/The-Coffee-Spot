'use client'

import { useState } from 'react'
import { Coffee, Heart, Snowflake, Sun } from 'lucide-react'

const categories = [
  {
    id: 'espresso',
    name: 'Espresso Drinks',
    icon: Coffee,
    description: 'Classic espresso-based beverages',
    color: 'from-coffee-500 to-coffee-700'
  },
  {
    id: 'specialty',
    name: 'Specialty Drinks',
    icon: Heart,
    description: 'Unique and creative coffee creations',
    color: 'from-pink-500 to-rose-600'
  },
  {
    id: 'cold',
    name: 'Cold Brew',
    icon: Snowflake,
    description: 'Refreshing cold coffee options',
    color: 'from-blue-500 to-cyan-600'
  },
  {
    id: 'seasonal',
    name: 'Seasonal Specials',
    icon: Sun,
    description: 'Limited-time seasonal offerings',
    color: 'from-orange-500 to-yellow-600'
  }
]

export default function MenuCategories() {
  const [activeCategory, setActiveCategory] = useState('espresso')

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-coffee-900 font-serif mb-4">
            Choose Your Category
          </h2>
          <p className="text-lg text-coffee-700">
            Select a category to explore our menu items
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`relative p-6 rounded-2xl text-left transition-all duration-300 ${
                activeCategory === category.id
                  ? 'ring-4 ring-coffee-300 shadow-xl transform scale-105'
                  : 'hover:shadow-lg hover:scale-102'
              }`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} rounded-2xl opacity-10`}></div>
              
              <div className="relative z-10">
                <div className={`w-12 h-12 bg-gradient-to-br ${category.color} rounded-lg flex items-center justify-center mb-4`}>
                  <category.icon className="h-6 w-6 text-white" />
                </div>
                
                <h3 className="text-xl font-semibold text-coffee-900 mb-2">
                  {category.name}
                </h3>
                
                <p className="text-coffee-600 text-sm">
                  {category.description}
                </p>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-8 text-center">
          <div className="inline-flex items-center space-x-2 bg-coffee-50 px-4 py-2 rounded-full">
            <span className="text-coffee-700 font-medium">
              Currently viewing: <span className="font-semibold">{categories.find(c => c.id === activeCategory)?.name}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}



