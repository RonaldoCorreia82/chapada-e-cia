import SEO from '../components/seo/SEO'
import { breadcrumbSchema } from '../lib/seo'
import { motion } from 'framer-motion'
import { Users, MapPin, Award, Heart, ShieldCheck } from 'lucide-react'
import InternalHero from '../components/ui/InternalHero'
import SectionTitle from '../components/ui/SectionTitle'
import CTASection from '../components/home/CTASection'
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer } from '../lib/animations'
import { roteiros } from '../data/roteiros'
import bannerQuemSomos from '../assets/images/quem-somos/banner-quem-somos.webp'
import fotoCuinha from '../assets/images/quem-somos/cuinha.webp'
import fotoEmilia from '../assets/images/quem-somos/emilia.webp'

const equipe = [
  {
    name: 'Cuinha',
    role: 'Fundador & Guia',
    specialty: 'Mais de 20 anos na Chapada Diamantina',
    image: fotoCuinha,
    bio: 'Cuinha é a alma da Chapada e Cia. Com mais de duas décadas guiando viajantes pelas trilhas, cachoeiras e grutas da Chapada Diamantina, ele carrega um conhecimento profundo da região e uma paixão contagiante por transformar cada passeio em uma memória inesquecível.',
  },
  {
    name: 'Emília',
    role: 'Atendimento & Experiência do Viajante',
    specialty: 'Acolhimento e roteiros personalizados',
    image: fotoEmilia,
    bio: 'Emília trouxe um novo olhar para a Chapada e Cia — sensibilidade, cuidado e uma dedicação genuína ao bem-estar de cada viajante. É ela quem garante que cada experiência seja não apenas segura e bem organizada, mas também verdadeiramente acolhedora.',
  },
]

const numeros = [
  { value: `${roteiros.length}+`, label: 'Roteiros disponíveis' },
  { value: '20+', label: 'Anos de experiência do guia' },
  { value: '4', label: 'Anos de empresa' },
  { value: '100%', label: 'Dedicação a cada viajante' },
]

export default function QuemSomosPage() {
  return (
    <>
      <SEO
        title="Quem Somos — Guia Cuinha e Emília"
        description="Conheça o Guia Cuinha, com mais de 20 anos de experiência, e Emília, fundadores da Chapada e Cia Ecoturismo em Lençóis, Bahia."
        canonical="/quem-somos"
        schema={breadcrumbSchema([
          { name: 'Início', url: '/' },
          { name: 'Quem Somos', url: '/quem-somos' },
        ])}
      />

      <InternalHero
        title="Quem Somos"
        subtitle="Muito além de passeios, entregamos memórias que ficam para sempre"
        image={bannerQuemSomos}
      />

      {/* História */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              variants={fadeInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
            >
              <span className="text-brand-green-light font-semibold uppercase tracking-widest text-sm">Nossa História</span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-green-dark mt-3 mb-6">
                Uma história de paixão com mais de 20 anos na estrada
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  A Chapada &amp; Cia Ecoturismo nasceu há 4 anos, mas carrega uma bagagem muito maior: seu fundador, o Guia Cuinha, atua no turismo há mais de 20 anos, transformando sonhos em experiências inesquecíveis na Chapada Diamantina.
                </p>
                <p>
                  Ao longo dessa jornada, a empresa ganhou ainda mais força com a chegada de Emília, sua companheira, que trouxe um novo olhar, sensibilidade e dedicação ao atendimento — tornando cada experiência ainda mais especial e acolhedora.
                </p>
                <p>
                  Hoje somos especialistas em criar roteiros personalizados, sempre com foco em segurança, conforto e uma verdadeira imersão na cultura e na natureza local. Nosso time é formado por apaixonados pela região, pessoas que conhecem de perto cada trilha, cachoeira e história que fazem da Chapada um destino único no mundo.
                </p>
                <p className="font-medium text-brand-green-dark">
                  Acreditamos que viajar vai muito além de conhecer lugares — é sobre viver momentos que ficam para sempre na memória.
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={fadeInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=700&h=500&fit=crop"
                alt="Trilha na Chapada Diamantina"
                className="rounded-2xl shadow-xl w-full"
              />
              <div className="absolute -bottom-6 -left-6 bg-brand-green text-white p-6 rounded-2xl shadow-xl hidden md:block">
                <p className="font-heading text-4xl font-black">20+</p>
                <p className="text-sm text-white/80 mt-1">anos de experiência<br />na Chapada</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-16 bg-brand-cream">
        <div className="container">
          <SectionTitle title="Nossos Valores" subtitle="O que guia cada decisão que tomamos." />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              { icon: Heart, title: 'Paixão pela Chapada', text: 'Cada trilha que indicamos, cada roteiro que criamos nasce de um amor genuíno por esta terra e pela sua gente.' },
              { icon: ShieldCheck, title: 'Segurança e Conforto', text: 'Roteiros personalizados com foco total na segurança e no bem-estar de cada viajante, do planejamento ao retorno.' },
              { icon: MapPin, title: 'Imersão Verdadeira', text: 'Não vendemos passeios — proporcionamos uma imersão real na cultura, na natureza e nas histórias únicas da Chapada Diamantina.' },
            ].map(({ icon: Icon, title, text }) => (
              <motion.div key={title} variants={fadeInUp} className="bg-white rounded-2xl p-7 shadow-sm text-center">
                <div className="w-14 h-14 bg-brand-green/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Icon size={24} className="text-brand-green" />
                </div>
                <h3 className="font-heading text-lg font-bold text-brand-green-dark mb-2">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Equipe */}
      <section className="py-20 bg-white">
        <div className="container">
          <SectionTitle title="Quem faz acontecer" subtitle="Duas pessoas, uma missão: transformar cada viagem em memória." />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-3xl mx-auto"
          >
            {equipe.map(({ name, role, specialty, image, bio }) => (
              <motion.div key={name} variants={fadeInUp} className="text-center">
                <img
                  src={image}
                  alt={name}
                  className="w-36 h-36 rounded-full object-cover mx-auto mb-5 shadow-md"
                  loading="lazy"
                />
                <h3 className="font-heading text-2xl font-bold text-brand-green-dark">{name}</h3>
                <p className="text-brand-green font-semibold text-sm mt-1 mb-1">{role}</p>
                <p className="text-gray-400 text-xs uppercase tracking-wide mb-4">{specialty}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{bio}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Números */}
      <section className="py-16 bg-brand-green-dark text-white">
        <div className="container">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            {numeros.map(({ value, label }) => (
              <motion.div key={label} variants={fadeInUp}>
                <p className="font-heading text-4xl md:text-5xl font-black text-brand-green-light">{value}</p>
                <p className="text-white/70 mt-2 text-sm">{label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
