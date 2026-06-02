import { useState } from 'react'
import SEO from '../components/seo/SEO'
import { breadcrumbSchema } from '../lib/seo'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react'

function IconInstagram({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}
function IconFacebook({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}
import InternalHero from '../components/ui/InternalHero'
import { roteiros } from '../data/roteiros'
import { getWhatsAppLink, WHATSAPP_NUMBER } from '../lib/whatsapp'
import { fadeInLeft, fadeInRight } from '../lib/animations'
import bannerContato from '../assets/images/blog/banner-blog.webp'

const initialForm = { nome: '', email: '', telefone: '', roteiro: '', mensagem: '' }

export default function ContatoPage() {
  const [form, setForm] = useState(initialForm)
  const [enviado, setEnviado] = useState(false)

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const roteiroLabel = form.roteiro || 'não especificado'
    const msg = `Olá! Me chamo *${form.nome}*.\n\n📧 E-mail: ${form.email}\n📱 Telefone: ${form.telefone}\n🗺️ Roteiro de interesse: *${roteiroLabel}*\n\n💬 Mensagem: ${form.mensagem}`
    window.open(getWhatsAppLink(msg), '_blank')
    setEnviado(true)
    setForm(initialForm)
    setTimeout(() => setEnviado(false), 4000)
  }

  return (
    <>
      <SEO
        title="Entre em Contato — Lençóis, Bahia"
        description="Fale com a Chapada e Cia Ecoturismo pelo WhatsApp ou e-mail. Planeje seu roteiro personalizado em Lençóis, Bahia, com o Guia Cuinha."
        canonical="/contato"
        schema={breadcrumbSchema([
          { name: 'Início', url: '/' },
          { name: 'Contato', url: '/contato' },
        ])}
      />

      <InternalHero
        title="Entre em Contato"
        subtitle="Nossa equipe está pronta para planejar sua aventura"
        image={bannerContato}
      />

      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Formulário */}
            <motion.div
              variants={fadeInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
            >
              <h2 className="font-heading text-2xl font-bold text-brand-green-dark mb-2">Mande uma mensagem</h2>
              <p className="text-gray-600 mb-8 text-sm">
                Preencha o formulário abaixo. Ao clicar em Enviar, você será redirecionado para o WhatsApp com sua mensagem pré-preenchida.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="nome" className="block text-sm font-medium text-gray-700 mb-1.5">Nome completo *</label>
                    <input
                      id="nome"
                      name="nome"
                      type="text"
                      required
                      value={form.nome}
                      onChange={handleChange}
                      placeholder="Seu nome"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">E-mail *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="seu@email.com"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="telefone" className="block text-sm font-medium text-gray-700 mb-1.5">Telefone / WhatsApp</label>
                  <input
                    id="telefone"
                    name="telefone"
                    type="tel"
                    value={form.telefone}
                    onChange={handleChange}
                    placeholder="(00) 00000-0000"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="roteiro" className="block text-sm font-medium text-gray-700 mb-1.5">Roteiro de interesse</label>
                  <select
                    id="roteiro"
                    name="roteiro"
                    value={form.roteiro}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-green transition-all"
                  >
                    <option value="">Selecione um roteiro (opcional)</option>
                    {roteiros.map((r) => (
                      <option key={r.id} value={r.title}>{r.title}</option>
                    ))}
                    <option value="Pacote Iniciante">Pacote Iniciante</option>
                    <option value="Pacote Aventureiro">Pacote Aventureiro</option>
                    <option value="Pacote Completo">Pacote Completo</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="mensagem" className="block text-sm font-medium text-gray-700 mb-1.5">Mensagem *</label>
                  <textarea
                    id="mensagem"
                    name="mensagem"
                    required
                    rows={5}
                    value={form.mensagem}
                    onChange={handleChange}
                    placeholder="Conte um pouco sobre sua viagem: datas, número de pessoas, interesses..."
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-3 w-full bg-green-500 hover:bg-green-400 text-white py-4 rounded-xl font-bold text-base transition-colors"
                  aria-label="Enviar mensagem pelo WhatsApp"
                >
                  <MessageCircle size={20} />
                  {enviado ? 'Redirecionando para o WhatsApp...' : 'Enviar pelo WhatsApp'}
                </button>
              </form>
            </motion.div>

            {/* Informações de contato */}
            <motion.div
              variants={fadeInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              className="space-y-8"
            >
              <div>
                <h2 className="font-heading text-2xl font-bold text-brand-green-dark mb-6">Informações</h2>
                <div className="space-y-4">
                  {[
                    { icon: MapPin, label: 'Endereço', value: 'Rua das Pedras, 123 — Centro\nLençóis, BA — CEP 46960-000' },
                    { icon: Phone, label: 'Telefone', value: '(75) 9 9706-3323' },
                    { icon: Mail, label: 'E-mail', value: 'chapadaeciaecoturismo@gmail.com' },
                    { icon: Clock, label: 'Atendimento', value: 'Segunda a Sábado: 8h às 18h\nDomingos: 9h às 13h' },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-start gap-4 bg-brand-cream rounded-xl p-5">
                      <div className="w-10 h-10 bg-brand-green/10 rounded-lg flex items-center justify-center shrink-0">
                        <Icon size={18} className="text-brand-green" />
                      </div>
                      <div>
                        <p className="font-semibold text-brand-green-dark text-sm">{label}</p>
                        {value.split('\n').map((line, i) => (
                          <p key={i} className="text-gray-600 text-sm">{line}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Redes sociais */}
              <div>
                <h3 className="font-semibold text-brand-green-dark mb-4">Siga nas redes sociais</h3>
                <div className="flex gap-3">
                  {[
                    { icon: IconInstagram, label: 'Instagram', href: 'https://instagram.com' },
                    { icon: IconFacebook, label: 'Facebook', href: 'https://facebook.com' },
                    { icon: MessageCircle, label: 'WhatsApp', href: getWhatsAppLink() },
                  ].map(({ icon: Icon, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="w-12 h-12 bg-brand-green/10 rounded-xl flex items-center justify-center text-brand-green hover:bg-brand-green hover:text-white transition-all"
                    >
                      <Icon size={20} />
                    </a>
                  ))}
                </div>
              </div>

              {/* Google Maps */}
              <div>
                <h3 className="font-semibold text-brand-green-dark mb-4">Localização</h3>
                <div className="rounded-2xl overflow-hidden shadow-sm h-64">
                  <iframe
                    title="Localização da Chapada e Cia em Lençóis, Bahia"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15502.987!2d-41.389!3d-12.560!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x727b2a2a3b41a45%3A0x6d6f3d3e3f3f3f3f!2sLen%C3%A7%C3%B3is%2C%20BA!5e0!3m2!1spt-BR!2sbr!4v1"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
