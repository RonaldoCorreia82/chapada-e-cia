import SEO from '../components/seo/SEO'
import { faqSchema, breadcrumbSchema } from '../lib/seo'
import { motion } from 'framer-motion'
import { Disclosure } from '@headlessui/react'
import { ChevronDown, Check, MessageCircle, Star } from 'lucide-react'
import InternalHero from '../components/ui/InternalHero'
import SectionTitle from '../components/ui/SectionTitle'
import CTASection from '../components/home/CTASection'
import { getWhatsAppLink } from '../lib/whatsapp'
import { fadeInUp, staggerContainer } from '../lib/animations'
import bannerPacotes from '../assets/images/pacotes-especiais/banner-pacotes.webp'

const pacotes = [
  {
    id: 'iniciante',
    title: 'Pacote Iniciante',
    subtitle: 'Perfeito para a primeira visita',
    duracao: '3 dias / 2 noites',
    preco: 'R$ 890',
    popular: false,
    cor: 'border-gray-200',
    destaque: 'bg-gray-50',
    roteiros: [
      'Parque da Muritiba e Ribeirão do Meio',
      'Cachoeira do Sossego',
      'Morro do Pai Inácio (mirante)',
    ],
    includes: [
      'Guia especializado em todos os dias',
      'Transporte em todos os trajetos',
      '2 noites em pousada parceira',
      'Café da manhã incluído',
      'Seguro de acidentes pessoais',
      'Orientação pré-viagem completa',
    ],
  },
  {
    id: 'aventureiro',
    title: 'Pacote Aventureiro',
    subtitle: 'O mais procurado por nossos clientes',
    duracao: '5 dias / 4 noites',
    preco: 'R$ 1.490',
    popular: true,
    cor: 'border-brand-green',
    destaque: 'bg-brand-green/5',
    roteiros: [
      'Cachoeira da Fumaça Por Baixo',
      'Poço Azul e Poço Encantado',
      'Cachoeira do Buracão',
      'Caverna da Torrinha e Pai Inácio',
      'Gruta Lapa Doce e Pratinha',
    ],
    includes: [
      'Guia especializado em todos os dias',
      'Transporte em todos os trajetos',
      '4 noites em pousada parceira',
      'Café da manhã incluído',
      'Uma refeição típica baiana inclusa',
      'Seguro de acidentes pessoais',
      'Taxas de entrada nos principais atrativos',
    ],
  },
  {
    id: 'completo',
    title: 'Pacote Completo',
    subtitle: 'A experiência máxima da Chapada',
    duracao: '7 dias / 6 noites',
    preco: 'R$ 2.190',
    popular: false,
    cor: 'border-brand-earth',
    destaque: 'bg-brand-earth/5',
    roteiros: [
      'Cachoeira da Fumaça Por Baixo e Por Cima',
      'Poço Azul e Poço Encantado',
      'Cachoeira do Buracão',
      'Vale do Pati (3 dias de travessia)',
      'Gruta Lapa Doce, Pratinha e Pai Inácio',
      'Pantanal Marimbus Roncador',
    ],
    includes: [
      'Guia especializado em todos os dias',
      'Transporte em todos os trajetos',
      '6 noites em pousadas selecionadas',
      'Café da manhã e jantar incluídos',
      'Todas as taxas de entrada',
      'Seguro de acidentes pessoais',
      'Kit boas-vindas Chapada e Cia',
      'Atendimento 24h durante a viagem',
    ],
  },
]

const faqs = [
  {
    question: 'Preciso ter experiência em trilhas para participar dos pacotes?',
    answer: 'Não necessariamente! O Pacote Iniciante foi desenvolvido especialmente para quem está visitando a Chapada pela primeira vez ou tem pouca experiência em trilhas. Os demais pacotes têm níveis progressivos de intensidade, e nossa equipe faz uma consulta prévia para garantir que o pacote escolhido é adequado ao seu perfil.',
  },
  {
    question: 'Como funciona a hospedagem nos pacotes?',
    answer: 'Trabalhamos com pousadas parceiras selecionadas em Lençóis, que oferecem conforto e localização estratégica para as saídas diárias. As pousadas são confirmadas no momento da reserva. Para o Pacote Completo que inclui o Vale do Pati, a hospedagem dentro do vale é feita em casas de moradores locais — uma experiência autêntica e única.',
  },
  {
    question: 'É possível personalizar os roteiros dos pacotes?',
    answer: 'Sim! Os pacotes são uma referência, mas podemos ajustar os roteiros de acordo com seu perfil, data e disponibilidade. Entre em contato via WhatsApp e nossa equipe vai montar uma proposta personalizada para você.',
  },
  {
    question: 'Qual a política de cancelamento?',
    answer: 'Cancelamentos com mais de 15 dias de antecedência recebem reembolso integral. Entre 7 e 14 dias, reembolso de 70%. Com menos de 7 dias, não há reembolso, mas é possível reagendar para outra data mediante disponibilidade.',
  },
  {
    question: 'Os preços são por pessoa ou pelo grupo?',
    answer: 'Os preços indicados são por pessoa, baseados em grupos de 4 a 8 pessoas. Para grupos menores ou individuais, pode haver um ajuste de valor. Para grupos grandes (acima de 8 pessoas), oferecemos condições especiais. Consulte-nos!',
  },
]

export default function PacotesPage() {
  return (
    <>
      <SEO
        title="Pacotes de Ecoturismo na Chapada Diamantina"
        description="Pacotes completos de ecoturismo em Lençóis, Bahia: Iniciante (3 dias), Aventureiro (5 dias) e Completo (7 dias). Guia, transporte e hospedagem incluídos."
        canonical="/pacotes"
        schema={{
          '@context': 'https://schema.org',
          '@graph': [
            breadcrumbSchema([
              { name: 'Início', url: '/' },
              { name: 'Pacotes', url: '/pacotes' },
            ]),
            faqSchema(faqs),
          ],
        }}
      />

      <InternalHero
        title="Pacotes Especiais"
        subtitle="Tudo organizado para você aproveitar ao máximo"
        image={bannerPacotes}
      />

      <section className="py-20 bg-white">
        <div className="container">
          <SectionTitle
            title="Escolha o seu pacote"
            subtitle="Cada pacote é cuidadosamente planejado para oferecer a melhor experiência possível."
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {pacotes.map((pkg) => (
              <motion.div
                key={pkg.id}
                variants={fadeInUp}
                className={`relative rounded-2xl border-2 ${pkg.cor} overflow-hidden flex flex-col`}
              >
                {pkg.popular && (
                  <div className="bg-brand-green text-white text-center py-2 text-sm font-bold flex items-center justify-center gap-2">
                    <Star size={14} fill="white" /> Mais Popular
                  </div>
                )}

                <div className={`p-7 flex-1 ${pkg.destaque}`}>
                  <h3 className="font-heading text-2xl font-bold text-brand-green-dark mb-1">{pkg.title}</h3>
                  <p className="text-gray-500 text-sm mb-2">{pkg.subtitle}</p>
                  <p className="text-brand-green font-medium text-sm mb-6">{pkg.duracao}</p>

                  <div className="mb-6">
                    <p className="font-heading text-3xl font-black text-brand-green-dark">
                      {pkg.preco}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">por pessoa · consultar disponibilidade</p>
                  </div>

                  <div className="mb-6">
                    <p className="font-semibold text-gray-700 text-sm mb-3">Roteiros incluídos:</p>
                    <ul className="space-y-1.5">
                      {pkg.roteiros.map((r) => (
                        <li key={r} className="flex items-start gap-2 text-sm text-gray-600">
                          <span className="text-brand-green mt-0.5">•</span> {r}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="font-semibold text-gray-700 text-sm mb-3">O que inclui:</p>
                    <ul className="space-y-1.5">
                      {pkg.includes.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                          <Check size={14} className="text-brand-green shrink-0 mt-0.5" /> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-5">
                  <a
                    href={getWhatsAppLink(`Olá! Tenho interesse no *${pkg.title}* (${pkg.duracao}). Podem me dar mais informações?`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Solicitar ${pkg.title} pelo WhatsApp`}
                    className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold transition-colors ${
                      pkg.popular
                        ? 'bg-brand-green text-white hover:bg-brand-green-light'
                        : 'border-2 border-brand-green text-brand-green hover:bg-brand-green hover:text-white'
                    }`}
                  >
                    <MessageCircle size={17} /> Solicitar este pacote
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-brand-cream">
        <div className="container max-w-3xl">
          <SectionTitle title="Perguntas Frequentes" subtitle="Tire suas dúvidas sobre nossos pacotes e roteiros." />

          <div className="space-y-3">
            {faqs.map((faq) => (
              <Disclosure key={faq.question}>
                {({ open }) => (
                  <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
                    <Disclosure.Button className="w-full flex items-center justify-between px-6 py-5 text-left font-semibold text-brand-green-dark hover:text-brand-green transition-colors">
                      <span>{faq.question}</span>
                      <ChevronDown
                        size={18}
                        className={`text-brand-green transition-transform duration-200 shrink-0 ml-4 ${open ? 'rotate-180' : ''}`}
                      />
                    </Disclosure.Button>
                    <Disclosure.Panel className="px-6 pb-5 text-gray-600 leading-relaxed text-sm">
                      {faq.answer}
                    </Disclosure.Panel>
                  </div>
                )}
              </Disclosure>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
