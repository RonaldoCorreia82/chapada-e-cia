import { motion } from 'framer-motion'
import { ShieldCheck, Map, UserCheck } from 'lucide-react'
import SectionTitle from '../ui/SectionTitle'
import { staggerContainer, fadeInUp } from '../../lib/animations'

const destaques = [
  {
    icon: UserCheck,
    title: 'Guias Certificados',
    description: 'Todos os nossos guias possuem certificação profissional, conhecimento profundo da região e primeiros socorros. Sua segurança é nossa prioridade.',
  },
  {
    icon: Map,
    title: 'Roteiros Exclusivos',
    description: 'Mais de 19 roteiros cuidadosamente elaborados para diferentes perfis de viajantes. Da aventura intensa ao passeio em família, temos o roteiro ideal para você.',
  },
  {
    icon: ShieldCheck,
    title: 'Segurança Total',
    description: 'Operamos com seguro de acidentes pessoais, equipamentos de segurança e comunicação de emergência em todas as saídas. Aventura com responsabilidade.',
  },
]

export default function DestaquesSection() {
  return (
    <section className="py-20 bg-brand-cream" aria-labelledby="destaques-title">
      <div className="container">
        <SectionTitle
          title="Por que escolher a Chapada e Cia?"
          subtitle="Mais de uma década levando viajantes pelas trilhas mais belas do Brasil com excelência e segurança."
          id="destaques-title"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {destaques.map(({ icon: Icon, title, description }) => (
            <motion.div
              key={title}
              variants={fadeInUp}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow text-center"
            >
              <div className="w-16 h-16 bg-brand-green/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Icon size={28} className="text-brand-green" />
              </div>
              <h3 className="font-heading text-xl font-bold text-brand-green-dark mb-3">{title}</h3>
              <p className="text-gray-600 leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
