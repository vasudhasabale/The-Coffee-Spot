import ContactHero from '@/components/ContactHero'
import ContactInfo from '@/components/ContactInfo'
import ContactForm from '@/components/ContactForm'
import LocationMap from '@/components/LocationMap'
import BusinessHours from '@/components/BusinessHours'

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <ContactHero />
      <ContactInfo />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
        <ContactForm />
        <LocationMap />
      </div>
      <BusinessHours />
    </div>
  )
}



