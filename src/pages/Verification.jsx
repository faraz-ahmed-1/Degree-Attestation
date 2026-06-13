import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card } from '../components/Layout'
import { TextField } from '../components/FormFields'
import Button from '../components/Button'
import Seal from '../components/Seal'

const DEGREE_LABELS = {
  bscs: 'Bachelor of Science in Computer Science',
  se: 'Bachelor of Science in Software Engineering',
  cybersecurity: 'Bachelor of Science in Cyber Security',
  ai: 'Bachelor of Science in Artificial Intelligence',
}

function lookupDegree(query) {
  // Demo lookup against the locally stored application record.
  // In production this would call: GET /api/degrees/verify?id=...
  try {
    const raw = localStorage.getItem('ias_application')
    if (!raw) return null
    const app = JSON.parse(raw)
    if (!app.degree) return null

    const normalized = query.trim().toUpperCase()
    const match =
      normalized === app.degree.id.toUpperCase() ||
      normalized === app.degree.qrData.toUpperCase() ||
      normalized === `IU-DEGREE:${app.degree.id}`.toUpperCase()

    if (!match) return null
    return { degree: app.degree, form: app.form }
  } catch {
    return null
  }
}

export default function Verification() {
  const [query, setQuery] = useState('')
  const [result, setResult] = useState(null) // null = no search yet, 'not_found' or { degree, form }
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!query.trim()) return
    setLoading(true)
    setTimeout(() => {
      const found = lookupDegree(query)
      setResult(found || 'not_found')
      setLoading(false)
    }, 400)
  }

  return (
    <div className="flex min-h-screen flex-col items-center px-4 py-12">
      <div className="w-full max-w-lg">
        <div className="mb-8 flex flex-col items-center text-center">
          <Seal className="h-14 w-14 text-navy-800" />
          <h1 className="mt-4 font-display text-2xl font-semibold text-navy-900">
            Degree Verification
          </h1>
          <p className="mt-1 text-sm text-navy-500">
            Enter a Degree ID or scan the QR code printed on an Iqra University attested degree to
            confirm its authenticity.
          </p>
        </div>

        <Card>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <TextField
              label="Degree ID or QR data"
              placeholder="e.g. IU-7K2P9Q"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1"
            />
            <Button type="submit" disabled={loading} className="sm:mb-0">
              {loading ? 'Checking…' : 'Verify'}
            </Button>
          </form>
        </Card>

        {result && (
          <Card className="mt-6">
            {result === 'not_found' ? (
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
                  ✕
                </div>
                <div>
                  <h2 className="font-display text-lg font-semibold text-navy-900">Not verified</h2>
                  <p className="mt-1 text-sm text-navy-500">
                    No attested degree matches this ID. Double-check the Degree ID or QR data and
                    try again, or contact the registrar's office if you believe this is an error.
                  </p>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                    ✓
                  </div>
                  <div>
                    <h2 className="font-display text-lg font-semibold text-navy-900">
                      Degree verified
                    </h2>
                    <p className="mt-1 text-sm text-navy-500">
                      This degree was issued by Iqra University and recorded on the attestation
                      blockchain ledger.
                    </p>
                  </div>
                </div>

                <dl className="mt-4 grid grid-cols-1 gap-3 border-t border-navy-100 pt-4 sm:grid-cols-2">
                  <Field label="Degree ID" value={result.degree.id} mono />
                  <Field label="Holder name" value={result.form.name} />
                  <Field
                    label="Degree program"
                    value={DEGREE_LABELS[result.form.degreeProgram] || result.form.degreeProgram}
                  />
                  <Field
                    label="Issued on"
                    value={new Date(result.degree.issuedAt).toLocaleDateString('en-GB', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    })}
                  />
                  <Field label="Blockchain tx hash" value={result.degree.txHash} mono className="sm:col-span-2" />
                </dl>
              </div>
            )}
          </Card>
        )}

        <p className="mt-6 text-center text-xs text-navy-400">
          <Link to="/login" className="font-medium text-navy-600 underline hover:text-gold-600">
            Back to sign in
          </Link>
        </p>
      </div>
    </div>
  )
}

function Field({ label, value, mono, className = '' }) {
  return (
    <div className={className}>
      <dt className="text-xs uppercase tracking-wide text-navy-400">{label}</dt>
      <dd className={`mt-0.5 text-sm font-medium text-navy-800 ${mono ? 'break-all font-mono text-xs' : ''}`}>
        {value || '—'}
      </dd>
    </div>
  )
}
