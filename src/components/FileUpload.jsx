import { useRef, useState } from 'react'

export default function FileUpload({ label, file, onChange, accept = 'image/*,.pdf', required }) {
  const inputRef = useRef(null)
  const [dragOver, setDragOver] = useState(false)

  const handleFiles = (files) => {
    if (files && files[0]) onChange(files[0])
  }

  return (
    <div>
      <span className="mb-1.5 block text-sm font-medium text-navy-800">
        {label}
        {required && <span className="ml-1 text-gold-600">*</span>}
      </span>
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault()
          setDragOver(true)
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragOver(false)
          handleFiles(e.dataTransfer.files)
        }}
        className={`focus-ring flex cursor-pointer flex-col items-center justify-center rounded-md border-2 border-dashed px-4 py-6 text-center transition-colors ${
          dragOver ? 'border-gold-400 bg-gold-50' : 'border-navy-200 bg-white hover:border-navy-300'
        }`}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
      >
        <svg className="mb-2 h-8 w-8 text-navy-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 7.5L12 3m0 0L7.5 7.5M12 3v13.5"
          />
        </svg>
        {file ? (
          <p className="truncate text-sm font-medium text-navy-800 max-w-full">{file.name}</p>
        ) : (
          <>
            <p className="text-sm font-medium text-navy-700">Click to upload or drag and drop</p>
            <p className="mt-0.5 text-xs text-navy-400">PNG, JPG or PDF up to 5MB</p>
          </>
        )}
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>
      {file && (
        <button
          type="button"
          onClick={() => onChange(null)}
          className="mt-1.5 text-xs font-medium text-red-500 hover:text-red-600"
        >
          Remove file
        </button>
      )}
    </div>
  )
}
