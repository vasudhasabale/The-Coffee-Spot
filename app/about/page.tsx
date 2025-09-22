import AboutHero from '@/components/AboutHero'
import OurStory from '@/components/OurStory'
import OurTeam from '@/components/OurTeam'
import OurValues from '@/components/OurValues'
import CoffeeJourney from '@/components/CoffeeJourney'

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <AboutHero />
      <OurStory />
      <OurValues />
      <OurTeam />
      <CoffeeJourney />
    </div>
  )
}



