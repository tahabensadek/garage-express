import dynamic from 'next/dynamic'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import SocialProofBar from '@/components/SocialProofBar'
import Problem from '@/components/Problem'
import UrgencyBanner from '@/components/UrgencyBanner'

// Below-fold — code-split, still SSR'd (bon pour SEO)
const Gallery = dynamic(() => import('@/components/Gallery'))
const Benefits = dynamic(() => import('@/components/Benefits'))
const ReturnToService = dynamic(() => import('@/components/ReturnToService'))
const SystemLayers = dynamic(() => import('@/components/SystemLayers'))
const Stats = dynamic(() => import('@/components/Stats'))
const Pricing = dynamic(() => import('@/components/Pricing'))
const Process = dynamic(() => import('@/components/Process'))
const Testimonials = dynamic(() => import('@/components/Testimonials'))
const About = dynamic(() => import('@/components/About'))
const FAQ = dynamic(() => import('@/components/FAQ'))
const FinalCTA = dynamic(() => import('@/components/FinalCTA'))
const Footer = dynamic(() => import('@/components/Footer'))

// Composants lourds + interactifs — pas de SSR, chunk séparé
const ColorSelector = dynamic(() => import('@/components/ColorSelector'), { ssr: false })
const LeadForm = dynamic(() => import('@/components/LeadForm'), { ssr: false })
const StickyMobileBar = dynamic(() => import('@/components/StickyMobileBar'), { ssr: false })
const FloatingCTA = dynamic(() => import('@/components/FloatingCTA'), { ssr: false })

export default function Home() {
  return (
    <main>
      <Navbar />
      <UrgencyBanner />
      <Hero />
      <SocialProofBar />
      <Problem />
      <Gallery />

      <Benefits />
      <ReturnToService />
      <SystemLayers />
      <Stats />

      <ColorSelector />

      <Pricing />
      <Process />

      <Testimonials />

      <About />
      <FAQ />

      <LeadForm />

      <FinalCTA />
      <Footer />
      <StickyMobileBar />
      <FloatingCTA />
    </main>
  )
}
