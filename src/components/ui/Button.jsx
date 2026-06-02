const variants = {
  primary: 'bg-brand-green text-white hover:bg-brand-green-light active:scale-95',
  secondary: 'border-2 border-white text-white hover:bg-white hover:text-brand-green-dark active:scale-95',
  'secondary-dark': 'border-2 border-brand-green text-brand-green hover:bg-brand-green hover:text-white active:scale-95',
  ghost: 'text-brand-green hover:underline active:scale-95',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  as: Tag = 'button',
  ...props
}) {
  return (
    <Tag
      className={`
        inline-flex items-center justify-center gap-2 rounded-full font-semibold
        transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green
        ${variants[variant]} ${sizes[size]} ${className}
      `}
      {...props}
    >
      {children}
    </Tag>
  )
}
