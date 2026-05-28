import { Hero } from '../components/home/Hero'
import { Categories } from '../components/home/Categories'
import { FeaturedProducts } from '../components/home/FeaturedProducts'
import { LookbookGifs } from '../components/home/LookbookGifs'
import { Newsletter } from '../components/home/Newsletter'

export function HomePage() {
  return (
    <div className="flex flex-col">
      <Hero />
      <Categories />
      <FeaturedProducts />
      <LookbookGifs />
      <Newsletter />
    </div>
  )
}
