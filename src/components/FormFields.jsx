export function TextField({ label, error, hint, className = '', required, ...props }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-medium text-navy-800">
        {label}
        {required && <span className="ml-1 text-gold-600">*</span>}
      </span>
      <input
        className={`focus-ring block w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-navy-300 ${
          error ? 'border-red-400' : 'border-navy-200'
        }`}
        required={required}
        {...props}
      />
      {hint && !error && <span className="mt-1 block text-xs text-navy-400">{hint}</span>}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  )
}

export function SelectField({ label, error, options, className = '', required, ...props }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-medium text-navy-800">
        {label}
        {required && <span className="ml-1 text-gold-600">*</span>}
      </span>
      <select
        className={`focus-ring block w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-navy-900 ${
          error ? 'border-red-400' : 'border-navy-200'
        }`}
        required={required}
        {...props}
      >
        <option value="">Select an option</option>
        {options.map((opt) => (
          <option key={opt.value ?? opt} value={opt.value ?? opt}>
            {opt.label ?? opt}
          </option>
        ))}
      </select>
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  )
}
