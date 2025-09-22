import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Regular Customer',
    content: 'The best coffee in town! The atmosphere is cozy and the baristas are incredibly friendly. I come here every morning before work.',
    rating: 5,
    avatar: '👩‍💼'
  },
  {
    id: 2,
    name: 'Mike Chen',
    role: 'Coffee Enthusiast',
    content: 'Finally found a place that takes coffee seriously. Their single-origin beans and brewing methods are top-notch. Highly recommended!',
    rating: 5,
    avatar: '👨‍💻'
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'Student',
    content: 'Perfect study spot with great wifi and even better coffee. The pastries are amazing too. This is my go-to place for long study sessions.',
    rating: 5,
    avatar: '👩‍🎓'
  },
  {
    id: 4,
    name: 'David Thompson',
    role: 'Business Owner',
    content: 'Great place for meetings and networking. The coffee is consistently excellent and the staff goes above and beyond to make you feel welcome.',
    rating: 5,
    avatar: '👨‍💼'
  }
]

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-coffee-900 font-serif mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-coffee-700 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our amazing customers have to say 
            about their experience at The Coffee Spot.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-gradient-to-br from-cream-50 to-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-coffee-100"
            >
              <div className="flex items-center mb-4">
                <Quote className="h-8 w-8 text-coffee-300" />
                <div className="flex ml-auto">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>
              
              <p className="text-coffee-700 text-sm leading-relaxed mb-6">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center space-x-3">
                <div className="text-2xl">{testimonial.avatar}</div>
                <div>
                  <h4 className="font-semibold text-coffee-900 text-sm">
                    {testimonial.name}
                  </h4>
                  <p className="text-coffee-600 text-xs">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-2 bg-coffee-50 px-6 py-3 rounded-full">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
              ))}
            </div>
            <span className="text-coffee-700 font-medium">
              4.9/5 average rating from 500+ reviews
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}



