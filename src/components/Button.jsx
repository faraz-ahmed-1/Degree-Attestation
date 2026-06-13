const variants = {
  primary: 'bg-navy-800 text-parchment-50 hover:bg-navy-700 active:bg-navy-900',
  gold: 'bg-gold-400 text-navy-900 hover:bg-gold-300 active:bg-gold-500',
  outline: 'border border-navy-300 text-navy-800 hover:bg-navy-50',
  ghost: 'text-navy-700 hover:bg-navy-100',
  danger: 'bg-red-600 text-white hover:bg-red-700',
}

export default function Button({
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  disabled = false,
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`focus-ring inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold tracking-wide transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
