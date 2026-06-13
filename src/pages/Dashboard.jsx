import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useApplication } from '../context/ApplicationContext'
import { Card, PageHeader } from '../components/Layout'
import StatusBadge from '../components/StatusBadge'
import Button from '../components/Button'

const DEGREE_LABELS = {
  bscs: 'BS Computer Science',
  se: 'BS Software Engineering',
  cybersecurity: 'BS Cyber Security',
  ai: 'BS Artificial Intelligence',
}

const NEXT_STEP = {
  draft: { text: 'Complete and submit your attestation form to begin processing.', cta: 'Continue application', to: '/application' },
  submitted: { text: 'Your form has been saved. Proceed to payment to continue.', cta: 'Go to payment', to: '/payment' },
  payment_pending: { text: 'Your application is saved. Please complete the payment step.', cta: 'Go to payment', to: '/payment' },
  under_review: { text: 'Your payment was received. The registrar office is reviewing your application.', cta: null, to: null },
  approved: { text: 'Your application has been approved. Your degree certificate is being generated.', cta: null, to: null },
  rejected: { text: 'Your application was rejected. Please review the remarks and resubmit your documents.', cta: 'Edit application', to: '/application' },
  issued: { text: 'Your attested degree is ready for download.', cta: 'View degree', to: '/degree' },
}

function DocumentRow({ label, file }) {
  return (
    <div className="flex items-center justify-between border-b border-navy-50 py-2.5 text-sm last:border-0">
      <span className="text-navy-600">{label}</span>
      {file ? (
        <span className="inline-flex items-center gap-1.5 text-navy-800 font-medium">
          <svg className="h-4 w-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
              clipRule="evenodd"
            />
          </svg>
          {file}
        </span>
      ) : (
        <span className="text-navy-300">Not uploaded</span>
      )}
    </div>
  )
}

export default function Dashboard() {
  const { user } = useAuth()
  const { application, simulateApproval } = useApplication()
  const { status, form, documents, degree } = application
  const next = NEXT_STEP[status]

  return (
    <div>
      <PageHeader
        eyebrow="Student Dashboard"
        title={`Welcome, ${user?.name || 'Student'}`}
        description="Track the progress of your degree attestation request and review what you've submitted so far."
        action={<StatusBadge status={status} />}
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <h2 className="font-display text-lg font-semibold text-navy-900">Application status</h2>
            <p className="mt-2 text-sm text-navy-600">{next?.text}</p>
            {next?.cta && (
              <Link to={next.to} className="mt-4 inline-block">
                <Button variant="gold">{next.cta}</Button>
              </Link>
            )}

            {status === 'under_review' && (
              <div className="mt-4 rounded-md bg-navy-50 p-3 text-xs text-navy-500">
                Demo tip: as there is no live backend connected, click below to simulate the
                registrar approving your request and issuing the degree.
                <div className="mt-2">
                  <Button variant="outline" onClick={simulateApproval}>
                    Simulate approval &amp; degree issuance
                  </Button>
                </div>
              </div>
            )}
          </Card>

          <Card>
            <h2 className="font-display text-lg font-semibold text-navy-900">Submitted information</h2>
            {form.name ? (
              <dl className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Field label="Full name" value={form.name} />
                <Field label="Father's name" value={form.fatherName} />
                <Field label="CNIC" value={form.cnic} />
                <Field label="Email" value={form.email} />
                <Field label="Degree program" value={DEGREE_LABELS[form.degreeProgram] || form.degreeProgram} />
              </dl>
            ) : (
              <p className="mt-2 text-sm text-navy-400">
                You haven't submitted the attestation form yet.{' '}
                <Link to="/application" className="font-medium text-navy-700 underline">
                  Start now
                </Link>
                .
              </p>
            )}
          </Card>

          <Card>
            <h2 className="font-display text-lg font-semibold text-navy-900">Uploaded documents</h2>
            <div className="mt-2">
              <DocumentRow label="CNIC (front)" file={documents.cnicFront} />
              <DocumentRow label="CNIC (back)" file={documents.cnicBack} />
              <DocumentRow label="Matriculation certificate" file={documents.matricCertificate} />
              <DocumentRow label="Intermediate certificate" file={documents.interCertificate} />
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <h2 className="font-display text-lg font-semibold text-navy-900">Payment</h2>
            {application.payment.method ? (
              <dl className="mt-3 space-y-2 text-sm">
                <Field
                  label="Method"
                  value={application.payment.method === 'crypto' ? 'Cryptocurrency' : 'OneLink'}
                />
                <Field label="Screenshot" value={application.payment.screenshotName || '—'} />
              </dl>
            ) : (
              <p className="mt-2 text-sm text-navy-400">No payment submitted yet.</p>
            )}
          </Card>

          {degree && (
            <Card className="bg-navy-800 text-parchment-50">
              <h2 className="font-display text-lg font-semibold">Your degree is ready</h2>
              <p className="mt-1 text-sm text-navy-200">Degree ID: {degree.id}</p>
              <Link to="/degree" className="mt-3 inline-block">
                <Button variant="gold">View degree &amp; QR code</Button>
              </Link>
            </Card>
          )}

          <Card>
            <h2 className="font-display text-lg font-semibold text-navy-900">Need help?</h2>
            <p className="mt-2 text-sm text-navy-500">
              Contact the registrar's office at registrar@iqra.edu.pk or visit the campus help
              desk for queries about your attestation request.
            </p>
          </Card>
        </div>
      </div>
    </div>
  )
}

function Field({ label, value }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-navy-400">{label}</dt>
      <dd className="mt-0.5 text-sm font-medium text-navy-800">{value || '—'}</dd>
    </div>
  )
}
