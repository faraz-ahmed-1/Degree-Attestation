import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useApplication } from '../context/ApplicationContext'
import { PageHeader, Card } from '../components/Layout'
import Button from '../components/Button'
import Seal from '../components/Seal'

const DEGREE_LABELS = {
  bscs: 'Bachelor of Science in Computer Science',
  se: 'Bachelor of Science in Software Engineering',
  cybersecurity: 'Bachelor of Science in Cyber Security',
  ai: 'Bachelor of Science in Artificial Intelligence',
}

export default function DegreeView() {
  const { user } = useAuth()
  const { application } = useApplication()
  const { degree, form, status } = application

  if (!degree || status !== 'issued') {
    return (
      <div>
        <PageHeader eyebrow="Step 3 of 3" title="Your Degree" />
        <Card>
          <p className="text-sm text-navy-600">
            Your attested degree hasn't been issued yet. Once your application is approved by the
            registrar, your digital degree and blockchain certificate will appear here.
          </p>
          <Link to="/dashboard" className="mt-4 inline-block">
            <Button variant="outline">Back to dashboard</Button>
          </Link>
        </Card>
      </div>
    )
  }

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=8&data=${encodeURIComponent(
    degree.qrData,
  )}`

  return (
    <div>
      <PageHeader
        eyebrow="Step 3 of 3"
        title="Your Attested Degree"
        description="This is your tamper-evident digital degree. The QR code and blockchain hash can be used by anyone to verify its authenticity."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="seal-frame bg-parchment-50 p-6 sm:p-10">
            <div className="flex flex-col items-center text-center">
              <Seal className="h-16 w-16 text-navy-800" verified />
              <p className="mt-3 text-xs uppercase tracking-[0.25em] text-gold-600">
                Iqra University — Official Attestation
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold text-navy-900 sm:text-3xl">
                {form.name || user?.name}
              </h2>
              <p className="mt-1 text-sm text-navy-500">S/D/o {form.fatherName || '—'}</p>

              <p className="mt-6 text-sm text-navy-600">has been awarded the degree of</p>
              <p className="mt-1 font-display text-xl font-semibold text-navy-900">
                {DEGREE_LABELS[form.degreeProgram] || form.degreeProgram}
              </p>

              <div className="mt-6 grid w-full grid-cols-2 gap-4 border-t border-navy-100 pt-4 text-left sm:grid-cols-3">
                <div>
                  <p className="text-xs uppercase tracking-wide text-navy-400">Degree ID</p>
                  <p className="font-mono text-sm font-medium text-navy-800">{degree.id}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-navy-400">CNIC</p>
                  <p className="font-mono text-sm font-medium text-navy-800">{form.cnic || '—'}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-navy-400">Issued on</p>
                  <p className="text-sm font-medium text-navy-800">
                    {new Date(degree.issuedAt).toLocaleDateString('en-GB', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap justify-end gap-3">
            <Button variant="outline" onClick={() => window.print()}>
              Download / Print
            </Button>
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="flex flex-col items-center text-center">
            <h3 className="font-display text-base font-semibold text-navy-900">Verification QR code</h3>
            <img
              src={qrUrl}
              alt={`QR code encoding degree ID ${degree.id}`}
              className="mt-3 h-44 w-44 rounded-md border border-navy-100 bg-white p-2"
              width={220}
              height={220}
            />
            <p className="mt-3 text-xs text-navy-400">
              Scan this code or share the Degree ID on the public verification page.
            </p>
            <Link to="/verify" className="mt-3 w-full">
              <Button variant="ghost" className="w-full">
                Open verification page
              </Button>
            </Link>
          </Card>

          <Card>
            <h3 className="font-display text-base font-semibold text-navy-900">Blockchain record</h3>
            <p className="mt-1 text-sm text-navy-500">
              A hash of this degree record has been written to the attestation blockchain ledger
              for tamper-proof verification.
            </p>
            <div className="mt-3 rounded-md border border-navy-100 bg-navy-50 p-3">
              <p className="text-xs uppercase tracking-wide text-navy-400">Transaction hash</p>
              <p className="mt-1 break-all font-mono text-xs text-navy-700">{degree.txHash}</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
