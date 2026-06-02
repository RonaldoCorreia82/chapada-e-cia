import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function Lightbox({ images, current, onClose, onChange }) {
  const total = images.length
  const prev = () => onChange((current - 1 + total) % total)
  const next = () => onChange((current + 1) % total)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape')     onClose()
      if (e.key === 'ArrowLeft')  prev()
      if (e.key === 'ArrowRight') next()
    }
    document.addEventListener('keydown', onKey)
    const scrollY = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = scrollY
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current])

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      className="fixed inset-0 z-[300] flex flex-col items-center justify-center bg-black/92 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Galeria de fotos"
    >
      {/* Botão fechar */}
      <button
        onClick={onClose}
        aria-label="Fechar galeria"
        className="absolute top-4 right-4 z-10 bg-white/10 hover:bg-white/25 text-white rounded-full p-2.5 transition-colors"
      >
        <X size={22} />
      </button>

      {/* Contador */}
      <p
        className="absolute top-5 left-1/2 -translate-x-1/2 text-white/50 text-sm tabular-nums select-none"
        aria-live="polite"
      >
        {current + 1} / {total}
      </p>

      {/* Seta esquerda */}
      {total > 1 && (
        <button
          onClick={(e) => { e.stopPropagation(); prev() }}
          aria-label="Foto anterior"
          className="absolute left-3 md:left-6 z-10 bg-white/10 hover:bg-white/25 text-white rounded-full p-3 transition-colors"
        >
          <ChevronLeft size={26} />
        </button>
      )}

      {/* Imagem principal */}
      <div className="relative flex items-center justify-center w-full h-full px-16 md:px-24 pb-20">
        <AnimatePresence mode="wait">
          <motion.img
            key={current}
            src={images[current]}
            alt={`Foto ${current + 1} de ${total}`}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="max-h-[78vh] max-w-full object-contain rounded-xl shadow-2xl select-none"
            onClick={(e) => e.stopPropagation()}
            draggable={false}
          />
        </AnimatePresence>
      </div>

      {/* Seta direita */}
      {total > 1 && (
        <button
          onClick={(e) => { e.stopPropagation(); next() }}
          aria-label="Próxima foto"
          className="absolute right-3 md:right-6 z-10 bg-white/10 hover:bg-white/25 text-white rounded-full p-3 transition-colors"
        >
          <ChevronRight size={26} />
        </button>
      )}

      {/* Miniaturas */}
      {total > 1 && (
        <div
          className="absolute bottom-3 left-0 right-0 flex justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex gap-2 overflow-x-auto max-w-[92vw] px-3 pb-1 scrollbar-none">
            {images.map((src, i) => (
              <button
                key={i}
                onClick={() => onChange(i)}
                aria-label={`Ver foto ${i + 1}`}
                aria-pressed={i === current}
                className={`shrink-0 w-14 h-10 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                  i === current
                    ? 'border-white scale-105 opacity-100'
                    : 'border-transparent opacity-40 hover:opacity-70'
                }`}
              >
                <img src={src} alt="" className="w-full h-full object-cover" draggable={false} />
              </button>
            ))}
          </div>
        </div>
      )}
    </motion.div>,
    document.body
  )
}
