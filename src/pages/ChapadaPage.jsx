import SEO from '../components/seo/SEO'
import { breadcrumbSchema, SITE_URL } from '../lib/seo'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Thermometer, Cloud, TreePine, Mountain, Droplets, Sun, AlertTriangle, Backpack } from 'lucide-react'
import InternalHero from '../components/ui/InternalHero'
import SectionTitle from '../components/ui/SectionTitle'
import CTASection from '../components/home/CTASection'
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer } from '../lib/animations'
import bannerChapada from '../assets/images/a-chapada-diamantina/banner-a-chapada-diamantina.webp'
import fotoChapada from '../assets/images/a-chapada-diamantina/a-chapada-diamantina-foto.webp'

const meses = [
  { nome: 'Jan', tipo: 'chuvoso', desc: 'Vegetação exuberante, cachoeiras cheias' },
  { nome: 'Fev', tipo: 'chuvoso', desc: 'Flores silvestres em flor' },
  { nome: 'Mar', tipo: 'chuvoso', desc: 'Cachoeiras no pico do volume' },
  { nome: 'Abr', tipo: 'transição', desc: 'Início da seca, trilhas melhores' },
  { nome: 'Mai', tipo: 'seco', desc: 'Clima ideal para trilhas longas' },
  { nome: 'Jun', tipo: 'seco', desc: 'Temperatura amena, céu limpo' },
  { nome: 'Jul', tipo: 'seco', desc: 'Alta temporada, reservas necessárias' },
  { nome: 'Ago', tipo: 'seco', desc: 'Melhor visibilidade, menor chuva' },
  { nome: 'Set', tipo: 'seco', desc: 'Últimas semanas de seca' },
  { nome: 'Out', tipo: 'transição', desc: 'Primeiras chuvas, natureza renascendo' },
  { nome: 'Nov', tipo: 'chuvoso', desc: 'Vegetação reverdece rapidamente' },
  { nome: 'Dez', tipo: 'chuvoso', desc: 'Alta temporada, Natal na Chapada' },
]

const dicas = [
  { icon: Droplets, text: 'Leve sempre no mínimo 2 litros de água por pessoa para cada trilha' },
  { icon: Sun, text: 'Use protetor solar FPS 50+ e reaplique a cada 2 horas' },
  { icon: Backpack, text: 'Calçados fechados e antiderrapantes são obrigatórios nas trilhas' },
  { icon: Cloud, text: 'O tempo pode mudar rapidamente — leve sempre um impermeável leve' },
  { icon: AlertTriangle, text: 'Nunca saia sem guia local, especialmente em trilhas de difícil acesso' },
  { icon: TreePine, text: 'Respeite a natureza: não deixe lixo, não quebre plantas, não perturbe animais' },
]

const tipoColors = {
  seco: 'bg-amber-100 text-amber-800',
  chuvoso: 'bg-blue-100 text-blue-800',
  transição: 'bg-green-100 text-green-800',
}

export default function ChapadaPage() {
  return (
    <>
      <SEO
        title="A Chapada Diamantina — Fauna, Flora, Clima e Quando Visitar"
        description="Tudo sobre a Chapada Diamantina: localização, fauna, flora, melhor época para visitar, dicas essenciais e por que é um dos destinos mais incríveis do Brasil."
        canonical="/a-chapada-diamantina"
        image="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1200&h=630&fit=crop"
        schema={breadcrumbSchema([
          { name: 'Início', url: '/' },
          { name: 'A Chapada Diamantina', url: '/a-chapada-diamantina' },
        ])}
      />

      <InternalHero
        title="A Chapada Diamantina"
        subtitle="Um dos destinos naturais mais extraordinários do Brasil"
        image={bannerChapada}
      />

      {/* Introdução */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              variants={fadeInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
            >
              <span className="text-brand-green-light font-semibold uppercase tracking-widest text-sm">O Destino</span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-green-dark mt-3 mb-6">
                Paraíso no coração da Bahia
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  A Chapada Diamantina fica localizada no coração da Bahia. Na região está um Parque Nacional que abriga uma bacia hídrica de grande importância para o estado baiano, com nascentes e rios que abastecem boa parte do território. Criado em 1985, o parque reúne uma das paisagens mais diversificadas e espetaculares do Brasil, combinando serras, chapadas, cânions, cachoeiras, cavernas e rios de rara beleza.
                </p>
                <p>
                  O nome vem da combinação de "chapada" — denominação para os planaltos sedimentares da região — com "diamantina", referência à histórica extração de diamantes que marcou profundamente a região nos séculos XVIII e XIX. As cidades de Lençóis, Mucugê, Palmeiras e Ibicoara são os principais centros de visitação.
                </p>
                <p>
                  A cidade de Lençóis, fundada em 1844 durante a corrida do diamante, é a principal porta de entrada do parque. Com seu centro histórico tombado pelo IPHAN, arquitetura colonial preservada e uma vibrante cena cultural, Lençóis é o point central para qualquer aventura na Chapada.
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={fadeInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
            >
              <img
                src={fotoChapada}
                alt="Paisagem da Chapada Diamantina com serras e vegetação"
                className="rounded-2xl shadow-xl w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Fauna e Flora */}
      <section className="py-20 bg-brand-cream">
        <div className="container">
          <SectionTitle title="Fauna e Flora" subtitle="Uma biodiversidade que surpreende a cada passo." />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <motion.div variants={fadeInUp} className="bg-white rounded-2xl p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <TreePine size={22} className="text-brand-green" />
                </div>
                <h3 className="font-heading text-xl font-bold text-brand-green-dark">Flora</h3>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                A Chapada Diamantina é um ponto de convergência de três biomas: Caatinga, Cerrado e Mata Atlântica. Essa sobreposição cria uma diversidade vegetal única, com mais de 2.000 espécies catalogadas.
              </p>
              <p className="text-gray-600 leading-relaxed">
                As sempre-vivas (Sempre-viva diamantinense) são a espécie símbolo da região — flores que mantêm sua forma e cor mesmo depois de secas por anos. As bromélias, orquídeas silvestres, canelas-de-ema e cactos formam uma paleta visual de rara beleza nos campos rupestres.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="bg-white rounded-2xl p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                  <Mountain size={22} className="text-brand-earth" />
                </div>
                <h3 className="font-heading text-xl font-bold text-brand-green-dark">Fauna</h3>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                A fauna da Chapada é igualmente rica e diversificada. Mamíferos como a onça-parda, o lobo-guará, a jaguatirica e o tamanduá-bandeira habitam os recônditos do parque. O local é um paraíso para ornitólogos, com mais de 300 espécies de aves registradas.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Espécies endêmicas como o papo-branco, a choca-diamantinense e o beija-flor-de-asa-larga atraem birdwatchers de todo o mundo. Nos rios, a fauna aquática inclui espécies de peixes únicos da bacia do Rio São Francisco.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Quando Visitar */}
      <section className="py-20 bg-white">
        <div className="container">
          <SectionTitle title="Quando Visitar" subtitle="Cada estação oferece uma experiência diferente e igualmente especial." />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3"
          >
            {meses.map(({ nome, tipo, desc }) => (
              <motion.div
                key={nome}
                variants={fadeInUp}
                className={`rounded-xl p-4 text-center ${tipoColors[tipo]}`}
                title={desc}
              >
                <p className="font-bold text-lg">{nome}</p>
                <p className="text-xs mt-1 capitalize font-medium">{tipo}</p>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { tipo: 'seco', label: 'Estação Seca (Abr–Set)', desc: 'Clima ideal para trilhas, poços e cachoeiras. Alta temporada.' },
              { tipo: 'chuvoso', label: 'Estação Chuvosa (Out–Mar)', desc: 'Vegetação exuberante, cachoeiras cheias e flores em flor.' },
              { tipo: 'transição', label: 'Transição (Abr, Out)', desc: 'Período intermediário com características de ambas as estações.' },
            ].map(({ tipo, label, desc }) => (
              <div key={tipo} className={`rounded-xl p-4 flex items-start gap-3 ${tipoColors[tipo]}`}>
                <div>
                  <p className="font-semibold text-sm">{label}</p>
                  <p className="text-xs mt-1 opacity-80">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dicas Essenciais */}
      <section className="py-20 bg-brand-cream">
        <div className="container">
          <SectionTitle title="Dicas Essenciais" subtitle="Prepare-se bem e aproveite cada momento na Chapada." />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto"
          >
            {dicas.map(({ icon: Icon, text }) => (
              <motion.div key={text} variants={fadeInUp} className="flex items-start gap-4 bg-white rounded-xl p-5 shadow-sm">
                <div className="w-10 h-10 bg-brand-green/10 rounded-lg flex items-center justify-center shrink-0">
                  <Icon size={18} className="text-brand-green" />
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">{text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white text-center">
        <div className="container">
          <h2 className="font-heading text-3xl font-bold text-brand-green-dark mb-4">
            Pronto para descobrir a Chapada?
          </h2>
          <p className="text-gray-600 mb-8">Confira nossos roteiros e encontre a aventura ideal para você.</p>
          <Link
            to="/roteiros"
            className="inline-flex items-center gap-2 bg-brand-green text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-brand-green-light transition-colors"
          >
            Ver todos os roteiros
          </Link>
        </div>
      </section>

      <CTASection />
    </>
  )
}
