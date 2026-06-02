import { Link } from 'react-router-dom'
import { MessageCircle, MapPin, Phone, Mail, Clock } from 'lucide-react'

function IconInstagram({ size = 20, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}
function IconFacebook({ size = 20, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}
import { getWhatsAppLink } from '../../lib/whatsapp'
import logo from '../../assets/logo_hor.webp'
import { roteiros } from '../../data/roteiros'

const popularRoteiros = roteiros.filter((r) => r.featured)

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-brand-green-dark text-white" aria-label="Rodapé">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Logo + descrição */}
          <div>
            <img src={logo} alt="Chapada e Cia Ecoturismo" className="h-12 w-auto mb-4 brightness-0 invert" />
            <p className="text-white/70 text-sm leading-relaxed">
              Somos especialistas em ecoturismo na Chapada Diamantina. Roteiros exclusivos, guias certificados e experiências que ficam para sempre na memória.
            </p>
          </div>

          {/* Col 2: Links rápidos */}
          <div>
            <h3 className="font-heading text-lg font-bold mb-5 text-brand-green-light">Links Rápidos</h3>
            <ul className="space-y-2">
              {[
                { to: '/', label: 'Início' },
                { to: '/quem-somos', label: 'Quem Somos' },
                { to: '/a-chapada-diamantina', label: 'A Chapada Diamantina' },
                { to: '/roteiros', label: 'Todos os Roteiros' },
                { to: '/pacotes', label: 'Pacotes Especiais' },
                { to: '/transfer', label: 'Transfer' },
                { to: '/blog', label: 'Blog & Dicas' },
                { to: '/faq', label: 'Perguntas Frequentes' },
                { to: '/contato', label: 'Contato' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-white/70 hover:text-brand-green-light transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Roteiros populares */}
          <div>
            <h3 className="font-heading text-lg font-bold mb-5 text-brand-green-light">Roteiros Populares</h3>
            <ul className="space-y-2">
              {popularRoteiros.map((r) => (
                <li key={r.slug}>
                  <Link to={`/roteiros/${r.slug}`} className="text-white/70 hover:text-brand-green-light transition-colors text-sm">
                    {r.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contato */}
          <div>
            <h3 className="font-heading text-lg font-bold mb-5 text-brand-green-light">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-white/70">
                <MapPin size={16} className="mt-0.5 shrink-0 text-brand-green-light" />
                <span>Rua das Pedras, 123 — Lençóis, BA, 46960-000</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/70">
                <Phone size={16} className="shrink-0 text-brand-green-light" />
                <span>(75) 9 9706-3323</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/70">
                <Mail size={16} className="shrink-0 text-brand-green-light" />
                <span>chapadaeciaecoturismo@gmail.com</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/70">
                <Clock size={16} className="shrink-0 text-brand-green-light" />
                <span>Seg–Sáb: 8h às 18h</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/50 text-sm">
            &copy; {year} Chapada e Cia Ecoturismo. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4">
            {/* SUBSTITUIR: links sociais reais */}
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-white/50 hover:text-brand-green-light transition-colors">
              <IconInstagram size={20} />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-white/50 hover:text-brand-green-light transition-colors">
              <IconFacebook size={20} />
            </a>
            <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="text-white/50 hover:text-brand-green-light transition-colors">
              <MessageCircle size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
