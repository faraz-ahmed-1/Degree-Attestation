const STATUS_STYLES = {
  draft: { label: 'Draft', classes: 'bg-navy-100 text-navy-600' },
  submitted: { label: 'Submitted', classes: 'bg-blue-100 text-blue-700' },
  under_review: { label: 'Under Review', classes: 'bg-gold-100 text-gold-700' },
  payment_pending: { label: 'Payment Pending', classes: 'bg-orange-100 text-orange-700' },
  approved: { label: 'Approved', classes: 'bg-green-100 text-green-700' },
  rejected: { label: 'Rejected', classes: 'bg-red-100 text-red-700' },
  issued: { label: 'Degree Issued', classes: 'bg-navy-800 text-parchment-50' },
}

export default function StatusBadge({ status }) {
  const s = STATUS_STYLES[status] || STATUS_STYLES.draft
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${s.classes}`}>
      {s.label}
    </span>
  )
}

export { STATUS_STYLES }
