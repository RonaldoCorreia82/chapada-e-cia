import { useState } from 'react'
import SEO from '../components/seo/SEO'
import { itemListSchema, breadcrumbSchema } from '../lib/seo'
import { motion } from 'framer-motion'
import InternalHero from '../components/ui/InternalHero'
import RoteiroGrid from '../components/roteiros/RoteiroGrid'
import { roteiros } from '../data/roteiros'
import bannerRoteiros from '../assets/images/nossos-roteiros/banner-nossos-roteiros.webp'

const categorias = ['Todos', 'Cachoeira', 'Caverna', 'Trilha', 'Arqueológico', 'Multi-dias']

export default function RoteirosPage() {
  const [categoriaAtiva, setCategoriaAtiva] = useState('Todos')

  const filtrados = categoriaAtiva === 'Todos'
    ? roteiros
    : roteiros.filter((r) => r.category === categoriaAtiva)

  return (
    <>
      <SEO
        title="Roteiros na Chapada Diamantina — Cachoeiras, Grutas e Trilhas"
        description={`Explore ${roteiros.length} roteiros exclusivos na Chapada Diamantina: cachoeiras, grutas, trilhas, sítios arqueológicos e travessias de vários dias com o Guia Cuinha.`}
        canonical="/roteiros"
        image="https://images.unsplash.com/photo-1518623489648-a173ef7824f3?w=1200&h=630&fit=crop"
        schema={{
          '@context': 'https://schema.org',
          '@graph': [
            breadcrumbSchema([
              { name: 'Início', url: '/' },
              { name: 'Roteiros', url: '/roteiros' },
            ]),
            itemListSchema(roteiros),
          ],
        }}
      />

      <InternalHero
        title="Nossos Roteiros"
        subtitle={`${roteiros.length} opções para todos os perfis de aventureiros`}
        image={bannerRoteiros}
      />

      <section className="py-16 bg-white">
        <div className="container">

          {/* Texto introdutório — melhora proporção texto/HTML e contexto SEO */}
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="font-heading text-2xl font-bold text-brand-green-dark mb-4">
              Cada roteiro, uma história diferente
            </h2>
            <p className="text-gray-600 leading-relaxed">
              A Chapada Diamantina concentra uma diversidade natural única no Brasil: cachoeiras de até 340 metros, grutas com formações milenares, poços de água cristalina, trilhas de alta montanha e um patrimônio arqueológico de mais de 6.000 anos. Nossos roteiros foram criados pelo Guia Cuinha com mais de 20 anos de experiência para oferecer segurança, autenticidade e imersão total na natureza. Escolha a categoria abaixo e encontre a aventura feita para você.
            </p>
          </div>

          {/* Filtros */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap gap-2 justify-center mb-12"
            role="group"
            aria-label="Filtrar roteiros por categoria"
          >
            {categorias.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoriaAtiva(cat)}
                aria-pressed={categoriaAtiva === cat}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 border-2 ${
                  categoriaAtiva === cat
                    ? 'bg-brand-green border-brand-green text-white'
                    : 'border-gray-200 text-gray-600 hover:border-brand-green hover:text-brand-green'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Resultado */}
          <p className="text-center text-gray-500 text-sm mb-8">
            {filtrados.length} roteiro{filtrados.length !== 1 ? 's' : ''} encontrado{filtrados.length !== 1 ? 's' : ''}
          </p>

          <RoteiroGrid roteiros={filtrados} />
        </div>
      </section>
    </>
  )
}
