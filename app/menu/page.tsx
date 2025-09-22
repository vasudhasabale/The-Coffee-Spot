import MenuHeader from '@/components/MenuHeader'
import MenuCategories from '@/components/MenuCategories'
import MenuItems from '@/components/MenuItems'

export default function MenuPage() {
  return (
    <div className="min-h-screen">
      <MenuHeader />
      <MenuCategories />
      <MenuItems />
    </div>
  )
}



