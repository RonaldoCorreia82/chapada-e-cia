import SEO from '../components/seo/SEO'
import { localBusinessSchema } from '../lib/seo'
import HeroSection from '../components/home/HeroSection'
import DestaquesSection from '../components/home/DestaquesSection'
import RoteirosDestaqueSection from '../components/home/RoteirosDestaqueSection'
import TestimonialsSection from '../components/home/TestimonialsSection'
import TransferBanner from '../components/home/TransferBanner'
import CTASection from '../components/home/CTASection'

export default function HomePage() {
  return (
    <>
      <SEO
        canonical="/"
        description="Roteiros exclusivos de ecoturismo na Chapada Diamantina com o Guia Cuinha. Cachoeiras, grutas, trilhas e experiências inesquecíveis em Lençóis, Bahia."
        image="https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200&h=630&fit=crop"
        schema={localBusinessSchema}
      />

      <HeroSection />
      <DestaquesSection />
      <RoteirosDestaqueSection />
      <TestimonialsSection />
      <TransferBanner />
      <CTASection />
    </>
  )
}
