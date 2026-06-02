const categoryColors = {
  Cachoeira: 'bg-sky-100 text-sky-800',
  Caverna: 'bg-amber-100 text-amber-800',
  Trilha: 'bg-green-100 text-green-800',
  Arqueológico: 'bg-orange-100 text-orange-800',
  'Multi-dias': 'bg-purple-100 text-purple-800',
  Dicas: 'bg-blue-100 text-blue-800',
  Natureza: 'bg-emerald-100 text-emerald-800',
  Cultura: 'bg-pink-100 text-pink-800',
  Trilhas: 'bg-lime-100 text-lime-800',
}

export default function Badge({ label, variant = 'auto', className = '' }) {
  const colorClass = variant === 'auto' ? (categoryColors[label] || 'bg-gray-100 text-gray-700') : variant
  return (
    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wide ${colorClass} ${className}`}>
      {label}
    </span>
  )
}
