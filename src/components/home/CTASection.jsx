import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { fadeInUp, staggerContainer } from '../../lib/animations'
import { getWhatsAppLink } from '../../lib/whatsapp'
import ctaImage from '../../assets/images/home/cta-aventura.webp'

export default function CTASection() {
  return (
    <section
      className="relative py-24 overflow-hidden"
      style={{ backgroundImage: `url(${ctaImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      aria-labelledby="cta-title"
    >
      <div className="absolute inset-0 bg-brand-green-dark/85" />

      <div className="container relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="text-center max-w-2xl mx-auto"
        >
          <motion.h2
            variants={fadeInUp}
            id="cta-title"
            className="font-heading text-4xl md:text-5xl font-bold text-white mb-6"
          >
            Pronto para sua aventura?
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-white/80 text-lg mb-10 leading-relaxed">
            Entre em contato agora e nossos especialistas vão montar o roteiro perfeito para você. Atendimento personalizado, sem compromisso.
          </motion.p>
          <motion.a
            variants={fadeInUp}
            href={getWhatsAppLink('Olá! Quero planejar minha viagem à Chapada Diamantina. Podem me ajudar?')}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Falar com a equipe Chapada e Cia pelo WhatsApp"
            className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-400 text-white px-10 py-5 rounded-full font-bold text-lg transition-all duration-200 active:scale-95 shadow-xl"
          >
            <MessageCircle size={22} />
            Falar com a Equipe
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
