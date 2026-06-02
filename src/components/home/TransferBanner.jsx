import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Car, ArrowRight } from 'lucide-react'
import { fadeInUp } from '../../lib/animations'
import transferImg from '../../assets/images/transfer/transfer-banner.webp'

export default function TransferBanner() {
  return (
    <section className="py-12 bg-white" aria-labelledby="transfer-banner-title">
      <div className="container">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          <Link
            to="/transfer"
            aria-label="Conheça nosso serviço de transfer"
            className="group grid sm:grid-cols-[200px_1fr] md:grid-cols-[280px_1fr] items-stretch rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
          >
            {/* Imagem */}
            <div className="relative h-32 sm:h-auto overflow-hidden">
              <img
                src={transferImg}
                alt="Serviço de transfer na Chapada Diamantina"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
            </div>

            {/* Conteúdo */}
            <div className="flex items-center justify-between gap-4 bg-brand-cream p-6 md:px-8">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-brand-green/10 rounded-xl flex items-center justify-center shrink-0 mt-0.5">
                  <Car size={18} className="text-brand-green" />
                </div>
                <div>
                  <p className="text-brand-green-light font-semibold uppercase tracking-widest text-xs mb-1">
                    Transfer
                  </p>
                  <h3 id="transfer-banner-title" className="font-heading text-lg md:text-xl font-bold text-brand-green-dark">
                    Precisa de transporte na Chapada?
                  </h3>
                  <p className="text-gray-600 text-sm mt-1 hidden sm:block">
                    Do aeroporto às trilhas, cuidamos de toda a sua logística com conforto e segurança.
                  </p>
                </div>
              </div>

              <span className="shrink-0 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green group-hover:gap-2.5 transition-all">
                <span className="hidden md:inline">Saiba mais</span>
                <ArrowRight size={16} />
              </span>
            </div>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
