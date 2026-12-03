import { HomeHero } from '@/components/public/home-hero'
import { HowItWorks } from '@/components/public/how-it-works'
import { ExploreSections } from '@/components/public/explore-sections'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'
export default function HomePage() {
  return <main id="main-content"><HomeHero /><HowItWorks /><ExploreSections /></main>
}
