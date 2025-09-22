import HeroSection from '@/components/HeroSection'
import FeaturedMenu from '@/components/FeaturedMenu'
import AboutPreview from '@/components/AboutPreview'
import Testimonials from '@/components/Testimonials'
import Newsletter from '@/components/Newsletter'

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <FeaturedMenu />
      <AboutPreview />
      <Testimonials />
      <Newsletter />
    </div>
  )
}



