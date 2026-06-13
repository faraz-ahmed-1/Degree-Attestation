import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useApplication } from '../context/ApplicationContext'
import { PageHeader, Card, Stepper } from '../components/Layout'
import FileUpload from '../components/FileUpload'
import Button from '../components/Button'

const TABS = [
  { id: 'crypto', label: 'Crypto Payment' },
  { id: 'onelink', label: 'OneLink Payment' },
]

const CRYPTO_ADDRESS = 'bc1qiqrauniv3rsity0att3stati0nfeeexampleaddr'
const FEE = {
  crypto: '0.0021 BTC (≈ PKR 15,000)',
  onelink: 'PKR 15,000',
}

export default function Payment() {
  const { application, submitPayment } = useApplication()
  const navigate = useNavigate()

  const [tab, setTab] = useState('crypto')
  const [screenshot, setScreenshot] = useState(null)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CRYPTO_ADDRESS)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const handleSubmit = () => {
    if (!screenshot) {
      setError('Please upload your payment screenshot before submitting.')
      return
    }
    submitPayment(tab, screenshot.name)
    navigate('/dashboard')
  }

  if (application.status === 'draft') {
    return (
      <Card>
        <p className="text-sm text-navy-600">
          Please complete the{' '}
          <Link to="/application" className="font-medium text-navy-800 underline">
            attestation form
          </Link>{' '}
          before proceeding to payment.
        </p>
      </Card>
    )
  }

  return (
    <div>
      <PageHeader
        eyebrow="Step 2 of 3"
        title="Attestation Fee Payment"
        description="Pay the attestation processing fee using either of the methods below, then upload your payment receipt."
      />

      <Stepper steps={['Application form', 'Payment', 'Degree issuance']} current={1} />

      <Card>
        <div className="flex gap-1 rounded-md bg-navy-50 p-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => {
                setTab(t.id)
                setError('')
              }}
              className={`focus-ring flex-1 rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                tab === t.id ? 'bg-white text-navy-900 shadow-sm' : 'text-navy-500 hover:text-navy-700'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-5">
          {tab === 'crypto' ? (
            <div className="space-y-4">
              <div className="rounded-md border border-navy-100 bg-navy-50 p-4">
                <p className="text-xs uppercase tracking-wide text-navy-400">Attestation fee</p>
                <p className="font-display text-xl font-semibold text-navy-900">{FEE.crypto}</p>
              </div>

              <div>
                <p className="mb-1.5 text-sm font-medium text-navy-800">Send payment to this BTC address</p>
                <div className="flex items-center gap-2 rounded-md border border-navy-200 bg-white p-3">
                  <code className="flex-1 overflow-x-auto whitespace-nowrap font-mono text-xs text-navy-700">
                    {CRYPTO_ADDRESS}
                  </code>
                  <Button variant="outline" onClick={handleCopy} className="px-3 py-1.5 text-xs">
                    {copied ? 'Copied!' : 'Copy'}
                  </Button>
                </div>
              </div>

              <ul className="list-inside list-disc space-y-1 text-sm text-navy-500">
                <li>Only send Bitcoin (BTC) to this address — other tokens may be lost.</li>
                <li>Network confirmation may take 10–60 minutes.</li>
                <li>Keep your transaction ID for reference.</li>
              </ul>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="rounded-md border border-navy-100 bg-navy-50 p-4">
                <p className="text-xs uppercase tracking-wide text-navy-400">Attestation fee</p>
                <p className="font-display text-xl font-semibold text-navy-900">{FEE.onelink}</p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-md border border-navy-200 bg-white p-3 text-sm">
                  <p className="text-xs uppercase tracking-wide text-navy-400">Account title</p>
                  <p className="font-medium text-navy-800">Iqra University — Attestation Fund</p>
                </div>
                <div className="rounded-md border border-navy-200 bg-white p-3 text-sm">
                  <p className="text-xs uppercase tracking-wide text-navy-400">IBAN</p>
                  <p className="font-mono font-medium text-navy-800">PK36 SCBL 0000 0011 2233 4455</p>
                </div>
              </div>

              <ul className="list-inside list-disc space-y-1 text-sm text-navy-500">
                <li>Use the OneLink app or your bank's mobile app to transfer the exact fee.</li>
                <li>Add your CNIC number in the transfer description.</li>
                <li>Payments are usually verified within 1 business day.</li>
              </ul>
            </div>
          )}
        </div>
      </Card>

      <Card className="mt-6">
        <h2 className="font-display text-lg font-semibold text-navy-900">Upload payment screenshot</h2>
        <p className="mt-1 text-sm text-navy-500">
          Upload a screenshot or photo of your {tab === 'crypto' ? 'transaction confirmation' : 'transfer receipt'}.
        </p>
        <div className="mt-3 max-w-md">
          <FileUpload
            label="Payment screenshot"
            file={screenshot}
            onChange={(f) => {
              setScreenshot(f)
              setError('')
            }}
            required
          />
          {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
        </div>

        <div className="mt-6 flex justify-end">
          <Button onClick={handleSubmit}>Submit payment for review</Button>
        </div>
      </Card>
    </div>
  )
}
