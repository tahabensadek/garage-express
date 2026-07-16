import dynamic from 'next/dynamic'
import LenisProvider from '@/components/LenisProvider'
import GppNav from '@/components/gpp/GppNav'
import GppHero from '@/components/gpp/GppHero'
import GppSpecStrip from '@/components/gpp/GppSpecStrip'

// Sous le pli : code-split, toujours rendu côté serveur (SEO)
const GppSystems = dynamic(() => import('@/components/gpp/GppSystems'))
const GppSectors = dynamic(() => import('@/components/gpp/GppSectors'))
const GppProcess = dynamic(() => import('@/components/gpp/GppProcess'))
const GppFinishes = dynamic(() => import('@/components/gpp/GppFinishes'))
const GppCompliance = dynamic(() => import('@/components/gpp/GppCompliance'))
const GppLeadForm = dynamic(() => import('@/components/gpp/GppLeadForm'))
const GppFooter = dynamic(() => import('@/components/gpp/GppFooter'))

export default function GppPage() {
  return (
    <main id="top">
      <LenisProvider />
      <GppNav />
      <GppHero />
      <GppSpecStrip />
      <GppSystems />
      <GppSectors />
      <GppProcess />
      <GppFinishes />
      <GppCompliance />
      <GppLeadForm />
      <GppFooter />
    </main>
  )
}
