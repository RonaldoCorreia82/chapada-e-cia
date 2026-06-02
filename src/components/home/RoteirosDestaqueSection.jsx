import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Clock, Gauge, ArrowRight } from 'lucide-react'
import SectionTitle from '../ui/SectionTitle'
import Badge from '../ui/Badge'
import { featuredRoteiros } from '../../data/roteiros'
import { staggerContainer, scaleIn } from '../../lib/animations'

export default function RoteirosDestaqueSection() {
  return (
    <section className="py-20 bg-white" aria-labelledby="roteiros-destaque-title">
      <div className="container">
        <SectionTitle
          title="Nossos Roteiros em Destaque"
          subtitle="Experiências únicas que definem o melhor da Chapada Diamantina."
          id="roteiros-destaque-title"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {featuredRoteiros.map((roteiro) => (
            <motion.article
              key={roteiro.id}
              variants={scaleIn}
              className="group relative rounded-2xl overflow-hidden h-72 cursor-pointer"
            >
              <img
                src={roteiro.image}
                alt={roteiro.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

              <div className="absolute inset-0 p-6 flex flex-col justify-between">
                <Badge label={roteiro.category} />

                <div>
                  <h3 className="font-heading text-2xl font-bold text-white mb-2 text-shadow">
                    {roteiro.title}
                  </h3>
                  <div className="flex items-center gap-4 text-white/80 text-sm mb-4">
                    <span className="flex items-center gap-1.5">
                      <Clock size={14} /> {roteiro.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Gauge size={14} /> {roteiro.difficulty}
                    </span>
                  </div>
                  <Link
                    to={`/roteiros/${roteiro.slug}`}
                    className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-brand-green transition-colors"
                    aria-label={`Ver detalhes do roteiro ${roteiro.title}`}
                  >
                    Saiba mais <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <div className="text-center mt-10">
          <Link
            to="/roteiros"
            className="inline-flex items-center gap-2 bg-brand-green text-white px-8 py-3 rounded-full font-semibold hover:bg-brand-green-light transition-colors"
          >
            Ver todos os roteiros <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
