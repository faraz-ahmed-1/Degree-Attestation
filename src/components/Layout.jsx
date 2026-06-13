export function Card({ children, className = '' }) {
  return (
    <div className={`rounded-lg border border-navy-100 bg-white p-5 shadow-sm sm:p-6 ${className}`}>
      {children}
    </div>
  )
}

export function PageHeader({ eyebrow, title, description, action }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && (
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">{eyebrow}</p>
        )}
        <h1 className="font-display text-2xl font-semibold text-navy-900 sm:text-3xl">{title}</h1>
        {description && <p className="mt-1.5 max-w-2xl text-sm text-navy-500">{description}</p>}
      </div>
      {action && <div className="flex-shrink-0">{action}</div>}
    </div>
  )
}

export function Stepper({ steps, current }) {
  return (
    <ol className="mb-8 flex items-center w-full">
      {steps.map((step, idx) => {
        const isComplete = idx < current
        const isActive = idx === current
        return (
          <li key={step} className={`flex items-center ${idx !== steps.length - 1 ? 'flex-1' : ''}`}>
            <div className="flex flex-col items-center text-center">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-semibold ${
                  isComplete
                    ? 'border-gold-400 bg-gold-400 text-navy-900'
                    : isActive
                      ? 'border-navy-800 text-navy-800'
                      : 'border-navy-200 text-navy-300'
                }`}
              >
                {isComplete ? '✓' : idx + 1}
              </div>
              <span
                className={`mt-1.5 hidden text-xs font-medium sm:block ${
                  isActive || isComplete ? 'text-navy-800' : 'text-navy-300'
                }`}
              >
                {step}
              </span>
            </div>
            {idx !== steps.length - 1 && (
              <div className={`mx-2 h-0.5 flex-1 ${isComplete ? 'bg-gold-400' : 'bg-navy-200'}`} />
            )}
          </li>
        )
      })}
    </ol>
  )
}
