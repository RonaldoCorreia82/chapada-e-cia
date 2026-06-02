import { motion } from 'framer-motion'
import { Disclosure } from '@headlessui/react'
import { ChevronDown, MessageCircle, Compass, CreditCard, ShieldCheck, MapPin, CalendarDays } from 'lucide-react'
import SEO from '../components/seo/SEO'
import { faqSchema, breadcrumbSchema } from '../lib/seo'
import InternalHero from '../components/ui/InternalHero'
import CTASection from '../components/home/CTASection'
import { getWhatsAppLink } from '../lib/whatsapp'
import { fadeInUp, staggerContainer } from '../lib/animations'
import bannerFaq from '../assets/images/blog/banner-blog.webp'

const grupos = [
  {
    icon: Compass,
    title: 'Sobre os passeios e roteiros',
    faqs: [
      {
        question: 'Preciso ter experiência em trilhas para fazer os passeios?',
        answer: 'Não necessariamente. Temos roteiros para todos os perfis — de passeios leves e familiares, como a Cachoeira do Sossego e o Ribeirão do Meio, até travessias avançadas, como o Vale do Pati. Antes de fechar, nossa equipe avalia o seu condicionamento e indica o roteiro ideal para você.',
      },
      {
        question: 'Crianças e idosos podem participar?',
        answer: 'Sim, em vários roteiros. Os passeios classificados como "Fácil" são adequados para famílias com crianças e pessoas com mobilidade reduzida. Para roteiros moderados ou difíceis, avaliamos cada caso individualmente para garantir segurança e conforto.',
      },
      {
        question: 'Os roteiros podem ser personalizados?',
        answer: 'Com certeza. Além dos roteiros e pacotes prontos, montamos itinerários sob medida de acordo com o seu tempo, interesses e ritmo. É só falar com a gente pelo WhatsApp.',
      },
      {
        question: 'Qual o tamanho dos grupos?',
        answer: 'Trabalhamos com grupos reduzidos para garantir um atendimento próximo e seguro. Também oferecemos passeios privativos para quem prefere mais exclusividade.',
      },
    ],
  },
  {
    icon: CreditCard,
    title: 'Reservas e pagamento',
    faqs: [
      {
        question: 'Como faço para reservar um passeio?',
        answer: 'É simples: escolha o roteiro no site e clique em "Reservar pelo WhatsApp", ou fale diretamente com a nossa equipe. Confirmamos a disponibilidade, alinhamos os detalhes e organizamos toda a logística para você.',
      },
      {
        question: 'Quais as formas de pagamento?',
        answer: 'Aceitamos PIX, transferência bancária e cartões. Para reservas, geralmente é solicitado um sinal para garantir a data, com o restante pago conforme combinado. Os valores e condições são confirmados no momento da reserva.',
      },
      {
        question: 'Preciso reservar com antecedência?',
        answer: 'Recomendamos sim, especialmente em alta temporada (julho, dezembro e feriados) e para roteiros com vagas limitadas, como o Vale do Pati e os poços de águas azuis. Quanto antes reservar, mais garantimos a sua data ideal.',
      },
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Segurança e preparação',
    faqs: [
      {
        question: 'Os passeios são seguros?',
        answer: 'Sim. Operamos com guias locais certificados, conhecimento profundo da região e seguro de acidentes pessoais. A segurança é sempre a nossa prioridade, e os roteiros são ajustados às condições do dia.',
      },
      {
        question: 'O que devo levar para os passeios?',
        answer: 'Depende do roteiro, mas o básico inclui calçado adequado, roupa de banho, protetor solar, repelente, água e lanche. Em cada página de roteiro há uma seção "O que levar" com a lista específica. Para travessias, fornecemos a estrutura de acampamento.',
      },
      {
        question: 'E se chover no dia do passeio?',
        answer: 'Alguns roteiros podem ser remarcados ou substituídos por questões de segurança em dias de chuva forte. Nessas situações, nossa equipe entra em contato e busca a melhor alternativa para você.',
      },
    ],
  },
  {
    icon: MapPin,
    title: 'Hospedagem, transporte e logística',
    faqs: [
      {
        question: 'Vocês oferecem transfer e transporte?',
        answer: 'Sim. Temos um serviço de transfer completo, de Salvador a Lençóis e entre as cidades e atrativos da Chapada. Consulte a nossa página de Transfer ou fale conosco para organizar toda a sua locomoção.',
      },
      {
        question: 'O transporte até os passeios está incluído?',
        answer: 'Na maioria dos roteiros, sim — o transporte saindo de Lençóis está incluído. Em cada roteiro, a seção "O que está incluído" detalha exatamente o que faz parte do passeio.',
      },
      {
        question: 'Vocês ajudam com a hospedagem?',
        answer: 'Trabalhamos com pousadas parceiras em Lençóis e podemos orientar a sua escolha. Nas travessias de vários dias, a hospedagem é feita em casas de moradores locais — uma experiência autêntica e acolhedora.',
      },
    ],
  },
  {
    icon: CalendarDays,
    title: 'Melhor época e clima',
    faqs: [
      {
        question: 'Qual a melhor época para visitar a Chapada Diamantina?',
        answer: 'A Chapada é linda o ano todo. A estação seca (abril a setembro) oferece trilhas mais fáceis e águas cristalinas. A estação chuvosa (outubro a março) deixa a vegetação exuberante e as cachoeiras mais cheias e imponentes. Cada período tem o seu encanto.',
      },
      {
        question: 'Quantos dias preciso para conhecer a Chapada?',
        answer: 'Para uma boa experiência, recomendamos de 4 a 7 dias, o que permite conhecer cachoeiras, grutas, poços e mirantes com tranquilidade. Mas mesmo em 2 ou 3 dias é possível viver momentos inesquecíveis.',
      },
    ],
  },
]

const todasAsFaqs = grupos.flatMap((g) => g.faqs)

export default function FAQPage() {
  return (
    <>
      <SEO
        title="Perguntas Frequentes — Chapada Diamantina"
        description="Tire suas dúvidas sobre os passeios, reservas, segurança, transfer e melhor época para visitar a Chapada Diamantina com a Chapada e Cia Ecoturismo."
        canonical="/faq"
        schema={{
          '@context': 'https://schema.org',
          '@graph': [
            breadcrumbSchema([
              { name: 'Início', url: '/' },
              { name: 'Perguntas Frequentes', url: '/faq' },
            ]),
            faqSchema(todasAsFaqs),
          ],
        }}
      />

      <InternalHero
        title="Perguntas Frequentes"
        subtitle="Tudo o que você precisa saber antes da sua aventura"
        image={bannerFaq}
      />

      <section className="py-20 bg-white">
        <div className="container max-w-3xl">
          {grupos.map((grupo, gi) => {
            const Icon = grupo.icon
            return (
              <motion.div
                key={grupo.title}
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                className={gi > 0 ? 'mt-12' : ''}
              >
                <motion.div variants={fadeInUp} className="flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 bg-brand-green/10 rounded-xl flex items-center justify-center">
                    <Icon size={20} className="text-brand-green" />
                  </div>
                  <h2 className="font-heading text-xl font-bold text-brand-green-dark">{grupo.title}</h2>
                </motion.div>

                <div className="space-y-3">
                  {grupo.faqs.map((faq) => (
                    <motion.div key={faq.question} variants={fadeInUp}>
                      <Disclosure>
                        {({ open }) => (
                          <div className="bg-brand-cream rounded-2xl overflow-hidden">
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
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )
          })}

          {/* Ainda com dúvidas */}
          <div className="text-center mt-16 bg-brand-green-dark text-white rounded-2xl p-8">
            <h3 className="font-heading text-2xl font-bold mb-3">Ainda tem dúvidas?</h3>
            <p className="text-white/80 mb-6">Fale com a nossa equipe pelo WhatsApp. Teremos prazer em ajudar a planejar a sua viagem.</p>
            <a
              href={getWhatsAppLink('Olá! Tenho algumas dúvidas sobre os passeios da Chapada e Cia. Podem me ajudar?')}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Tirar dúvidas pelo WhatsApp"
              className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-400 text-white px-8 py-4 rounded-full font-bold transition-colors"
            >
              <MessageCircle size={20} /> Falar no WhatsApp
            </a>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
