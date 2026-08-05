import { useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import SEO from '../components/seo/SEO'
import { touristTripSchema, breadcrumbSchema, SITE_URL } from '../lib/seo'
import { motion, AnimatePresence } from 'framer-motion'
import Lightbox from '../components/ui/Lightbox'
import { Clock, Gauge, CheckCircle2, XCircle, MessageCircle, ArrowLeft, MapPin, Backpack, Info, AlertTriangle } from 'lucide-react'
import Badge from '../components/ui/Badge'
import RoteiroCard from '../components/roteiros/RoteiroCard'
import { getRoteiroBySlug, roteiros } from '../data/roteiros'
import { getWhatsAppLink } from '../lib/whatsapp'
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer } from '../lib/animations'

const galeriaFallback = [
  'https://images.unsplash.com/photo-1518623489648-a173ef7824f3?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&h=400&fit=crop',
]

// Divide a descrição em blocos: ## título, ### subtítulo, listas (- ou *) e parágrafos (linha a linha)
function parseDescriptionBlocks(text) {
  const blocks = []
  let currentList = null

  const flushList = () => {
    if (currentList) {
      blocks.push({ type: 'ul', items: currentList })
      currentList = null
    }
  }

  text.split('\n').forEach((rawLine) => {
    const line = rawLine.trim()
    if (line === '') {
      flushList()
      return
    }
    if (line.startsWith('## ')) {
      flushList()
      blocks.push({ type: 'h3', text: line.slice(3) })
      return
    }
    if (line.startsWith('### ')) {
      flushList()
      blocks.push({ type: 'h4', text: line.slice(4) })
      return
    }
    if (line.startsWith('- ') || line.startsWith('* ')) {
      if (!currentList) currentList = []
      currentList.push(line.slice(2))
      return
    }
    flushList()
    blocks.push({ type: 'p', text: line })
  })
  flushList()
  return blocks
}

export default function RoteiroDetailPage() {
  const { slug } = useParams()
  const roteiro = getRoteiroBySlug(slug)

  if (!roteiro) return <Navigate to="/roteiros" replace />

  const outros = roteiros.filter((r) => r.slug !== slug).sort(() => Math.random() - 0.5).slice(0, 3)
  const whatsappMsg = `Olá! Tenho interesse no roteiro *${roteiro.title}*. Podem me dar mais informações?`
  const galeriaImagens = roteiro.gallery ?? galeriaFallback

  const [lbIndex, setLbIndex] = useState(null)

  return (
    <>
      <SEO
        title={`${roteiro.title} — Roteiro na Chapada Diamantina`}
        description={roteiro.shortDescription}
        canonical={`/roteiros/${roteiro.slug}`}
        image={typeof roteiro.image === 'string' ? roteiro.image : undefined}
        type="website"
        schema={{
          '@context': 'https://schema.org',
          '@graph': [
            touristTripSchema(roteiro),
            breadcrumbSchema([
              { name: 'Início', url: '/' },
              { name: 'Roteiros', url: '/roteiros' },
              { name: roteiro.title, url: `/roteiros/${roteiro.slug}` },
            ]),
          ],
        }}
      />

      {/* Hero */}
      <section
        className="relative h-[50vh] md:h-[60vh] flex items-end pb-12 overflow-hidden"
        style={{ backgroundImage: `url(${roteiro.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        aria-label={`Imagem de destaque do roteiro ${roteiro.title}`}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
        <div className="container relative z-10">
          <Link to="/roteiros" className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm mb-4 transition-colors">
            <ArrowLeft size={16} /> Voltar para Roteiros
          </Link>
          <motion.div variants={fadeInUp} initial="hidden" animate="visible">
            <Badge label={roteiro.category} className="mb-3" />
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-white text-shadow">{roteiro.title}</h1>
            <div className="flex flex-wrap items-center gap-5 mt-4 text-white/80 text-sm">
              <span className="flex items-center gap-2"><Clock size={15} /> {roteiro.duration}</span>
              <span className="flex items-center gap-2"><Gauge size={15} /> Dificuldade: {roteiro.difficulty}</span>
              <span className="flex items-center gap-2"><MapPin size={15} /> Chapada Diamantina, BA</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Conteúdo */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Coluna principal */}
            <div className="lg:col-span-2">
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                className="space-y-10"
              >
                {/* Descrição completa */}
                <motion.div variants={fadeInUp}>
                  <div className="prose prose-lg text-gray-600 leading-relaxed">
                    {parseDescriptionBlocks(roteiro.fullDescription).map((block, i) => {
                      if (block.type === 'h3') {
                        return (
                          <h3 key={i} className="font-heading text-xl font-bold text-black mt-8 mb-3 first:mt-0">
                            {block.text}
                          </h3>
                        )
                      }
                      if (block.type === 'h4') {
                        return (
                          <h4 key={i} className="font-heading text-base font-bold text-black mt-5 mb-2">
                            {block.text}
                          </h4>
                        )
                      }
                      if (block.type === 'ul') {
                        return (
                          <ul key={i} className="list-disc list-inside space-y-1.5 my-4">
                            {block.items.map((item, j) => (
                              <li key={j}>{item}</li>
                            ))}
                          </ul>
                        )
                      }
                      return (
                        <p key={i} className="mb-3">{block.text}</p>
                      )
                    })}
                  </div>
                </motion.div>

                {/* Detalhes do Roteiro */}
                {roteiro.details && roteiro.details.length > 0 && (
                  <motion.div variants={fadeInUp}>
                    <h2 className="font-heading text-2xl font-bold text-brand-green-dark mb-5">Detalhes do Roteiro</h2>
                    <div className="bg-white border border-gray-100 rounded-2xl divide-y divide-gray-100 shadow-sm">
                      {roteiro.details.map(({ label, value }) => (
                        <div key={label} className="flex items-start gap-3 p-4">
                          <Info size={18} className="text-brand-green shrink-0 mt-0.5" />
                          <p className="text-sm text-gray-700">
                            <span className="font-semibold text-brand-green-dark">{label}: </span>
                            {value}
                          </p>
                        </div>
                      ))}
                    </div>
                    {roteiro.warning && (
                      <div className="mt-4 flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-2xl p-4">
                        <AlertTriangle size={18} className="text-amber-500 shrink-0 mt-0.5" />
                        <p className="text-sm text-amber-800">
                          <span className="font-semibold">Atenção: </span>
                          {roteiro.warning}
                        </p>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* Valor do passeio em destaque */}
                <motion.div variants={fadeInUp}>
                  <div className="bg-brand-green text-white rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-widest text-white/80 mb-1">Valor do passeio</p>
                      <p className="font-heading text-3xl md:text-4xl font-black leading-none">
                        R$ {roteiro.price}
                        <span className="ml-2 text-base font-body font-normal text-white/80">por pessoa</span>
                      </p>
                    </div>
                    <a
                      href={getWhatsAppLink(whatsappMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Reservar pelo WhatsApp"
                      className="inline-flex items-center justify-center gap-2 bg-white text-brand-green-dark px-6 py-3 rounded-full font-bold hover:bg-brand-cream transition-colors shrink-0"
                    >
                      <MessageCircle size={18} /> Reservar
                    </a>
                  </div>
                </motion.div>

                {/* Destaques */}
                <motion.div variants={fadeInUp}>
                  <h2 className="font-heading text-2xl font-bold text-brand-green-dark mb-5">Pontos altos do roteiro</h2>
                  <ul className="space-y-3">
                    {roteiro.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-3">
                        <CheckCircle2 size={20} className="text-brand-green shrink-0 mt-0.5" />
                        <span className="text-gray-700">{h}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                {/* Incluído / Não incluído */}
                <motion.div variants={fadeInUp} className="grid sm:grid-cols-2 gap-6">
                  <div className="bg-green-50 rounded-2xl p-6">
                    <h3 className="font-heading text-lg font-bold text-brand-green-dark mb-4">O que está incluído</h3>
                    <ul className="space-y-2">
                      {roteiro.included.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                          <CheckCircle2 size={15} className="text-brand-green shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-red-50 rounded-2xl p-6">
                    <h3 className="font-heading text-lg font-bold text-red-800 mb-4">Não incluído</h3>
                    <ul className="space-y-2">
                      {roteiro.notIncluded.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                          <XCircle size={15} className="text-red-400 shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>

                {/* O que levar */}
                {roteiro.whatToBring && roteiro.whatToBring.length > 0 && (
                  <motion.div variants={fadeInUp}>
                    <h2 className="font-heading text-2xl font-bold text-brand-green-dark mb-5">O que levar</h2>
                    <div className="bg-brand-cream rounded-2xl p-6">
                      <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                        {roteiro.whatToBring.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                            <Backpack size={15} className="text-brand-earth shrink-0 mt-0.5" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}

                {/* Galeria */}
                <motion.div variants={fadeInUp}>
                  <h2 className="font-heading text-2xl font-bold text-brand-green-dark mb-5">
                    Galeria
                    {roteiro.gallery && (
                      <span className="ml-3 text-sm font-body font-normal text-gray-400">
                        {roteiro.gallery.length} fotos
                      </span>
                    )}
                  </h2>
                  <div className={`grid gap-3 ${
                    galeriaImagens.length > 3
                      ? 'grid-cols-2 md:grid-cols-3'
                      : 'grid-cols-3'
                  }`}>
                    {galeriaImagens.map((src, i) => (
                      <button
                        key={i}
                        onClick={() => setLbIndex(i)}
                        aria-label={`Ampliar foto ${i + 1} — ${roteiro.title}`}
                        className="block overflow-hidden rounded-xl group cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green"
                      >
                        <img
                          src={src}
                          alt={`${roteiro.title} — foto ${i + 1}`}
                          className="w-full h-36 md:h-44 object-cover transition-transform duration-300 group-hover:scale-105"
                          loading="lazy"
                        />
                      </button>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 bg-brand-cream rounded-2xl p-7 shadow-sm">
                <h3 className="font-heading text-xl font-bold text-brand-green-dark mb-2">Reserve sua vaga</h3>
                <p className="text-gray-600 text-sm mb-6">Fale com nossa equipe pelo WhatsApp e monte o roteiro ideal para você.</p>

                <div className="space-y-3 mb-6 text-sm text-gray-700">
                  <div className="flex items-center gap-3 bg-white rounded-xl p-3">
                    <Clock size={16} className="text-brand-green" />
                    <span><strong>Duração:</strong> {roteiro.duration}</span>
                  </div>
                  <div className="flex items-center gap-3 bg-white rounded-xl p-3">
                    <Gauge size={16} className="text-brand-green" />
                    <span><strong>Dificuldade:</strong> {roteiro.difficulty}</span>
                  </div>
                  <div className="flex items-center gap-3 bg-white rounded-xl p-3">
                    <Badge label={roteiro.category} />
                  </div>
                </div>

                <a
                  href={getWhatsAppLink(whatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Reservar pelo WhatsApp"
                  className="flex items-center justify-center gap-3 w-full bg-green-500 hover:bg-green-400 text-white py-4 rounded-xl font-bold transition-colors"
                >
                  <MessageCircle size={20} />
                  Reservar pelo WhatsApp
                </a>

                <p className="text-xs text-gray-500 text-center mt-3">Atendimento de seg–sáb, 8h às 18h</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Outros roteiros */}
      <section className="py-16 bg-brand-cream">
        <div className="container">
          <h2 className="font-heading text-2xl font-bold text-brand-green-dark mb-8">Outros roteiros que podem te interessar</h2>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {outros.map((r) => <RoteiroCard key={r.id} roteiro={r} />)}
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lbIndex !== null && (
          <Lightbox
            images={galeriaImagens}
            current={lbIndex}
            onClose={() => setLbIndex(null)}
            onChange={setLbIndex}
          />
        )}
      </AnimatePresence>
    </>
  )
}
