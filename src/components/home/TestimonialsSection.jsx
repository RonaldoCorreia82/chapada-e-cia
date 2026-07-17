import { motion } from 'framer-motion'
import { Star, ExternalLink } from 'lucide-react'
import SectionTitle from '../ui/SectionTitle'
import { staggerContainer, fadeInUp } from '../../lib/animations'

const GOOGLE_REVIEWS_URL = 'https://share.google/6ysSxnTwdo6blGv6o'

const testimonials = [
  {
    name: 'Janneken S.',
    source: 'Avaliação verificada',
    text: 'Vista linda, e os guias ofereceram piqueniques saudáveis nos melhores locais. Uma experiência incrível na Chapada.',
    rating: 5,
  },
  {
    name: 'Laura C.',
    source: 'Avaliação verificada',
    text: 'Muito profissional e atencioso, respondiam sempre as nossas dúvidas. Recomendo demais a Chapada e Cia!',
    rating: 5,
  },
  {
    name: 'Isabela P.',
    source: 'Avaliação verificada',
    text: 'Conhecimento detalhado da região, e ainda registraram tudo com imagens de drone. Superou as expectativas.',
    rating: 5,
  },
]

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-brand-cream-dark" aria-labelledby="depoimentos-title">
      <div className="container">
        <SectionTitle
          title="O que nossos viajantes dizem"
          subtitle="Nota 5,0 de quem viveu a Chapada Diamantina com a gente."
          id="depoimentos-title"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {testimonials.map(({ name, source, text, rating }) => (
            <motion.div
              key={name}
              variants={fadeInUp}
              className="bg-white rounded-2xl p-8 shadow-sm"
            >
              <div className="flex gap-1 mb-4" role="img" aria-label={`Avaliação: ${rating} de 5 estrelas`}>
                {Array.from({ length: rating }).map((_, i) => (
                  <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <blockquote className="text-gray-600 leading-relaxed mb-6 italic">
                &ldquo;{text}&rdquo;
              </blockquote>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green font-bold text-lg shrink-0">
                  {name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-brand-green-dark">{name}</p>
                  <p className="text-sm text-gray-500">{source}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Link para o perfil de avaliações no Google */}
        <div className="text-center mt-10">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ver todas as avaliações no Google"
            className="inline-flex items-center gap-2 text-brand-green font-semibold hover:underline"
          >
            Ver todas as avaliações no Google <ExternalLink size={15} />
          </a>
        </div>
      </div>
    </section>
  )
}
