import { motion } from 'framer-motion'
import { Disclosure } from '@headlessui/react'
import { Plane, MapPin, Car, ShieldCheck, Clock, Users, Wrench, CheckCircle2, MessageCircle, ChevronDown, ArrowRight } from 'lucide-react'
import SEO from '../components/seo/SEO'
import { breadcrumbSchema } from '../lib/seo'
import InternalHero from '../components/ui/InternalHero'
import SectionTitle from '../components/ui/SectionTitle'
import CTASection from '../components/home/CTASection'
import { getWhatsAppLink } from '../lib/whatsapp'
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer } from '../lib/animations'
import bannerTransfer from '../assets/images/transfer/banner-transfer.webp'
import introTransfer from '../assets/images/transfer/intro-transfer.webp'

const rotasLongas = [
  { de: 'Salvador', para: 'Lençóis' },
  { de: 'Lençóis', para: 'Feira de Santana' },
  { de: 'Lençóis', para: 'Valença' },
  { de: 'Vitória da Conquista', para: 'Lençóis' },
]

const rotasIntermunicipais = [
  { de: 'Lençóis', para: 'Palmeiras (Vale do Capão)' },
  { de: 'Lençóis', para: 'Mucugê' },
  { de: 'Lençóis', para: 'Vinícola Uvva' },
  { de: 'Lençóis', para: 'Guiné (Vale do Pati)' },
]

const vantagens = [
  { icon: Users, title: 'Motoristas locais', text: 'Condutores experientes que conhecem cada estrada da Chapada Diamantina.' },
  { icon: ShieldCheck, title: 'Segurança em primeiro lugar', text: 'Pontualidade e segurança são prioridades em cada trajeto que realizamos.' },
  { icon: Clock, title: 'Flexibilidade de horários', text: 'Adaptamos os horários à sua viagem, inclusive para voos e chegadas noturnas.' },
  { icon: Wrench, title: 'Veículos revisados', text: 'Frota confortável e mantida em dia para uma viagem tranquila do início ao fim.' },
]

const faqs = [
  {
    question: 'Como funciona o pagamento do transfer?',
    answer: 'Para confirmar a reserva, pedimos um sinal de 30% do valor (via PIX ou transferência bancária) e o restante é pago no primeiro dia do serviço. Também aceitamos cartão de débito à vista sem juros e cartão de crédito com parcelamento (com juros — consulte as condições).',
  },
  {
    question: 'É possível parcelar?',
    answer: 'Sim! Oferecemos parcelamento mensal no PIX e parcelamento no cartão de crédito. Fale com nossa equipe pelo WhatsApp para encontrarmos a melhor forma de pagamento para você.',
  },
  {
    question: 'Qual a política de cancelamento?',
    answer: 'Em caso de cancelamento, o sinal de 30% não é reembolsável, pois reserva o veículo e o motorista para a sua data. O restante do valor não é cobrado caso o serviço não seja realizado.',
  },
  {
    question: 'O transfer atende voos com chegada de madrugada?',
    answer: 'Sim. Trabalhamos com flexibilidade de horários e podemos organizar o transfer de acordo com o horário do seu voo, inclusive em chegadas noturnas ou de madrugada. Basta nos informar os detalhes na reserva.',
  },
  {
    question: 'Posso combinar o transfer com um roteiro de passeio?',
    answer: 'Com certeza! Podemos integrar o transfer aos nossos roteiros e pacotes, organizando toda a logística da sua viagem na Chapada Diamantina de ponta a ponta. Consulte-nos para um planejamento personalizado.',
  },
]

const incluido = [
  'Veículo confortável e revisado',
  'Motorista local e experiente',
  'Acompanhamento e suporte durante o trajeto',
  'Flexibilidade de horários conforme sua viagem',
]

function RotaCard({ de, para }) {
  const msg = `Olá! Gostaria de um transfer de *${de}* para *${para}*. Podem me passar valores e disponibilidade?`
  return (
    <motion.div
      variants={fadeInUp}
      className="group flex items-center justify-between gap-4 bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-10 h-10 bg-brand-green/10 rounded-xl flex items-center justify-center shrink-0">
          <MapPin size={18} className="text-brand-green" />
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-brand-green-dark truncate">{de}</p>
          <p className="text-xs text-gray-400 flex items-center gap-1">
            <ArrowRight size={11} /> {para}
          </p>
        </div>
      </div>
      <a
        href={getWhatsAppLink(msg)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Solicitar transfer de ${de} para ${para}`}
        className="shrink-0 text-sm font-semibold text-brand-green border-2 border-brand-green rounded-full px-4 py-1.5 hover:bg-brand-green hover:text-white transition-colors"
      >
        Reservar
      </a>
    </motion.div>
  )
}

export default function TransferPage() {
  return (
    <>
      <SEO
        title="Transfer na Chapada Diamantina — Salvador, Lençóis e Região"
        description="Serviço de transfer com conforto, segurança e pontualidade na Chapada Diamantina. Salvador ↔ Lençóis, transfers intermunicipais e logística completa da sua viagem."
        canonical="/transfer"
        schema={breadcrumbSchema([
          { name: 'Início', url: '/' },
          { name: 'Transfer', url: '/transfer' },
        ])}
      />

      <InternalHero
        title="Transfer"
        subtitle="Conforto, segurança e praticidade do aeroporto à sua aventura"
        image={bannerTransfer}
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
              <span className="text-brand-green-light font-semibold uppercase tracking-widest text-sm">Chegue sem preocupações</span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-green-dark mt-3 mb-6">
                Toda a logística da sua viagem, por nossa conta
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Chegar à Chapada Diamantina e se locomover entre as cidades e os atrativos pode ser um desafio para quem não conhece a região. Por isso, oferecemos um serviço de transfer pensado para que você aproveite cada momento da viagem sem se preocupar com o transporte.
                </p>
                <p>
                  Do desembarque em Salvador até a chegada em Lençóis, dos deslocamentos entre cidades aos pontos de partida das trilhas, cuidamos de toda a logística com conforto, segurança e pontualidade. Nossos motoristas são locais e conhecem cada estrada da Chapada como ninguém.
                </p>
                <p className="font-medium text-brand-green-dark">
                  Você relaxa e curte a paisagem — a estrada é com a gente.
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
                src={introTransfer}
                alt="Serviço de transfer da Chapada e Cia na estrada da Chapada Diamantina"
                className="rounded-2xl shadow-xl w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Rotas */}
      <section className="py-20 bg-brand-cream">
        <div className="container">
          <SectionTitle
            title="Rotas atendidas"
            subtitle="Transfers de longa distância e deslocamentos dentro da Chapada Diamantina."
          />

          <div className="grid lg:grid-cols-2 gap-10">
            {/* Longas distâncias */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 bg-brand-green/10 rounded-xl flex items-center justify-center">
                  <Plane size={20} className="text-brand-green" />
                </div>
                <h3 className="font-heading text-xl font-bold text-brand-green-dark">Aeroporto e longas distâncias</h3>
              </div>
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                className="space-y-3"
              >
                {rotasLongas.map((r) => <RotaCard key={`${r.de}-${r.para}`} {...r} />)}
              </motion.div>
            </div>

            {/* Intermunicipais */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 bg-brand-green/10 rounded-xl flex items-center justify-center">
                  <Car size={20} className="text-brand-green" />
                </div>
                <h3 className="font-heading text-xl font-bold text-brand-green-dark">Explorando a Chapada</h3>
              </div>
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                className="space-y-3"
              >
                {rotasIntermunicipais.map((r) => <RotaCard key={`${r.de}-${r.para}`} {...r} />)}
              </motion.div>
            </div>
          </div>

          <p className="text-center text-gray-500 text-sm mt-10">
            Não encontrou seu trajeto?{' '}
            <a
              href={getWhatsAppLink('Olá! Gostaria de um transfer na Chapada Diamantina. Podem me ajudar com o trajeto e os valores?')}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-green font-semibold hover:underline"
            >
              Fale com a gente
            </a>{' '}
            — montamos a rota que você precisa.
          </p>
        </div>
      </section>

      {/* Vantagens */}
      <section className="py-20 bg-white">
        <div className="container">
          <SectionTitle title="Por que viajar com a gente" subtitle="Cada detalhe pensado para a sua tranquilidade." />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {vantagens.map(({ icon: Icon, title, text }) => (
              <motion.div key={title} variants={fadeInUp} className="bg-brand-cream rounded-2xl p-7 text-center">
                <div className="w-14 h-14 bg-brand-green/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Icon size={24} className="text-brand-green" />
                </div>
                <h3 className="font-heading text-lg font-bold text-brand-green-dark mb-2">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{text}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* O que está incluído */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="max-w-2xl mx-auto mt-12 bg-green-50 rounded-2xl p-7"
          >
            <h3 className="font-heading text-lg font-bold text-brand-green-dark mb-4 text-center">O que está incluído</h3>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
              {incluido.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                  <CheckCircle2 size={16} className="text-brand-green shrink-0 mt-0.5" /> {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-brand-cream">
        <div className="container max-w-3xl">
          <SectionTitle title="Perguntas Frequentes" subtitle="Tudo o que você precisa saber sobre o nosso transfer." />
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

          <div className="text-center mt-10">
            <a
              href={getWhatsAppLink('Olá! Quero reservar um transfer na Chapada Diamantina. Podem me ajudar?')}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Reservar transfer pelo WhatsApp"
              className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-400 text-white px-8 py-4 rounded-full font-bold text-lg transition-colors"
            >
              <MessageCircle size={20} /> Reserve seu transfer agora
            </a>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
