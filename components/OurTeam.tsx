import { Coffee, Award, Heart, Users } from 'lucide-react'

const teamMembers = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Founder & Head Barista',
    bio: 'Coffee enthusiast with 15+ years of experience. Sarah travels the world to source the finest beans.',
    avatar: '👩‍💼',
    specialties: ['Espresso', 'Latte Art', 'Bean Sourcing'],
    experience: '15 years'
  },
  {
    id: 2,
    name: 'Mike Chen',
    role: 'Master Roaster',
    bio: 'Expert in the art of roasting with a passion for bringing out the best in every bean.',
    avatar: '👨‍💻',
    specialties: ['Roasting', 'Quality Control', 'Blending'],
    experience: '12 years'
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'Senior Barista',
    bio: 'Creates beautiful latte art and specializes in signature drinks that wow our customers.',
    avatar: '👩‍🎓',
    specialties: ['Latte Art', 'Specialty Drinks', 'Customer Service'],
    experience: '8 years'
  },
  {
    id: 4,
    name: 'David Thompson',
    role: 'Coffee Curator',
    bio: 'Responsible for our rotating selection of single-origin coffees and seasonal specials.',
    avatar: '👨‍💼',
    specialties: ['Single Origins', 'Seasonal Blends', 'Coffee Education'],
    experience: '10 years'
  },
  {
    id: 5,
    name: 'Lisa Park',
    role: 'Pastry Chef',
    bio: 'Creates delicious pastries and treats that perfectly complement our coffee selection.',
    avatar: '👩‍🍳',
    specialties: ['Pastries', 'Baking', 'Menu Development'],
    experience: '6 years'
  },
  {
    id: 6,
    name: 'James Wilson',
    role: 'Customer Experience Manager',
    bio: 'Ensures every customer feels welcome and has an exceptional experience at The Coffee Spot.',
    avatar: '👨‍💼',
    specialties: ['Customer Service', 'Team Training', 'Operations'],
    experience: '7 years'
  }
]

export default function OurTeam() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-coffee-900 font-serif mb-4">
            Meet Our Team
          </h2>
          <p className="text-lg text-coffee-700 max-w-3xl mx-auto">
            Our passionate team of coffee professionals brings together decades of experience 
            and a shared love for exceptional coffee. Get to know the people behind your 
            favorite drinks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="bg-gradient-to-br from-cream-50 to-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-coffee-100"
            >
              <div className="text-center mb-6">
                <div className="text-4xl mb-4">{member.avatar}</div>
                <h3 className="text-xl font-semibold text-coffee-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-coffee-600 font-medium mb-2">{member.role}</p>
                <div className="flex items-center justify-center space-x-2 text-sm text-coffee-500">
                  <Award className="h-4 w-4" />
                  <span>{member.experience}</span>
                </div>
              </div>
              
              <p className="text-coffee-700 text-sm leading-relaxed mb-4 text-center">
                {member.bio}
              </p>
              
              <div className="space-y-2">
                <h4 className="font-medium text-coffee-900 text-sm">Specialties:</h4>
                <div className="flex flex-wrap gap-2">
                  {member.specialties.map((specialty, index) => (
                    <span
                      key={index}
                      className="bg-coffee-100 text-coffee-700 text-xs font-medium px-2 py-1 rounded-full"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-coffee-600 to-coffee-800 rounded-2xl p-8 text-center text-white">
          <div className="max-w-3xl mx-auto">
            <div className="flex justify-center mb-6">
              <Users className="h-12 w-12 text-cream-300" />
            </div>
            <h3 className="text-2xl font-bold font-serif mb-4">
              Join Our Coffee Family
            </h3>
            <p className="text-cream-200 mb-6 leading-relaxed">
              We're always looking for passionate coffee lovers to join our team. 
              If you share our love for exceptional coffee and community, we'd love to hear from you.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <Heart className="h-4 w-4 text-cream-300" />
                <span>Passionate about coffee</span>
              </div>
              <div className="flex items-center space-x-2">
                <Coffee className="h-4 w-4 text-cream-300" />
                <span>Quality focused</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-cream-300" />
                <span>Community minded</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}



