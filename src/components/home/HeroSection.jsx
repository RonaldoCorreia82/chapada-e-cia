import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { fadeInUp, staggerContainer } from '../../lib/animations'
import { getWhatsAppLink } from '../../lib/whatsapp'
import heroImage from '../../assets/images/vale-do-pati-5-dias/vale-do-pati-5-dias-21.webp'

const HERO_IMAGE = heroImage

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundImage: `url(${HERO_IMAGE})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      aria-label="Seção principal"
    >
      {/* Overlay gradiente */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

      <div className="container relative z-10 text-center pt-20">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto"
        >
          <motion.p variants={fadeInUp} className="text-brand-green-light font-semibold uppercase tracking-widest text-sm mb-4">
            Chapada Diamantina, Bahia
          </motion.p>

          <motion.h1
            variants={fadeInUp}
            className="font-heading text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight text-shadow mb-6"
          >
            Descubra a Magia da<br />
            <span className="text-brand-green-light italic">Chapada Diamantina</span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Roteiros exclusivos, guias especializados e experiências inesquecíveis na Bahia. Natureza, aventura e autenticidade em cada trilha.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/roteiros"
              className="bg-brand-green text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-brand-green-light transition-all duration-200 active:scale-95"
            >
              Ver Roteiros
            </Link>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-brand-green-dark transition-all duration-200 active:scale-95"
            >
              Fale Conosco
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 flex flex-col items-center gap-1"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      >
        <span className="text-xs uppercase tracking-widest font-medium">Explore</span>
        <ChevronDown size={20} />
      </motion.div>
    </section>
  )
}
