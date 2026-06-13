import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useApplication } from '../context/ApplicationContext'
import { PageHeader, Card, Stepper } from '../components/Layout'
import { TextField, SelectField } from '../components/FormFields'
import FileUpload from '../components/FileUpload'
import Button from '../components/Button'

const DEGREE_PROGRAMS = [
  { value: 'bscs', label: 'BS Computer Science (BSCS)' },
  { value: 'se', label: 'Software Engineering' },
  { value: 'cybersecurity', label: 'Cyber Security' },
  { value: 'ai', label: 'Artificial Intelligence' },
]

const CNIC_REGEX = /^\d{5}-\d{7}-\d{1}$/

export default function AttestationForm() {
  const { user } = useAuth()
  const { application, updateForm, updateDocuments, submitApplication } = useApplication()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: application.form.name,
    fatherName: application.form.fatherName,
    cnic: application.form.cnic,
    email: application.form.email || user?.email || '',
    degreeProgram: application.form.degreeProgram,
  })
  const [documents, setDocuments] = useState(application.documents)
  const [errors, setErrors] = useState({})
  const [saved, setSaved] = useState(false)

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    setSaved(false)
  }

  const handleDocChange = (field) => (file) => {
    setDocuments((prev) => ({ ...prev, [field]: file ? file.name : null }))
    setSaved(false)
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Full name is required.'
    if (!form.fatherName.trim()) e.fatherName = "Father's name is required."
    if (!CNIC_REGEX.test(form.cnic)) e.cnic = 'Enter CNIC in the format 12345-1234567-1.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email address.'
    if (!form.degreeProgram) e.degreeProgram = 'Please select a degree program.'

    if (!documents.cnicFront) e.cnicFront = 'CNIC front image is required.'
    if (!documents.cnicBack) e.cnicBack = 'CNIC back image is required.'
    if (!documents.matricCertificate) e.matricCertificate = 'Matriculation certificate is required.'
    if (!documents.interCertificate) e.interCertificate = 'Intermediate certificate is required.'

    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSaveDraft = () => {
    updateForm(form)
    updateDocuments(documents)
    setSaved(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    updateForm(form)
    updateDocuments(documents)
    submitApplication()
    navigate('/payment')
  }

  return (
    <div>
      <PageHeader
        eyebrow="Step 1 of 3"
        title="Degree Attestation Application"
        description="Fill in your details exactly as they appear on your CNIC and academic certificates."
      />

      <Stepper steps={['Application form', 'Payment', 'Degree issuance']} current={0} />

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <h2 className="font-display text-lg font-semibold text-navy-900">Personal information</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <TextField
              label="Full name (as on CNIC)"
              placeholder="e.g. Ayesha Khan"
              value={form.name}
              onChange={handleChange('name')}
              error={errors.name}
              required
            />
            <TextField
              label="Father's name"
              placeholder="e.g. Imran Khan"
              value={form.fatherName}
              onChange={handleChange('fatherName')}
              error={errors.fatherName}
              required
            />
            <TextField
              label="CNIC number"
              placeholder="42201-1234567-1"
              value={form.cnic}
              onChange={handleChange('cnic')}
              error={errors.cnic}
              hint="Format: 12345-1234567-1"
              required
            />
            <TextField
              label="Email address"
              type="email"
              placeholder="firstname.lastname@iqra.edu.pk"
              value={form.email}
              onChange={handleChange('email')}
              error={errors.email}
              required
            />
            <SelectField
              label="Degree program"
              options={DEGREE_PROGRAMS}
              value={form.degreeProgram}
              onChange={handleChange('degreeProgram')}
              error={errors.degreeProgram}
              required
              className="sm:col-span-2"
            />
          </div>
        </Card>

        <Card>
          <h2 className="font-display text-lg font-semibold text-navy-900">Document upload</h2>
          <p className="mt-1 text-sm text-navy-500">
            Upload clear, legible scans or photos of the following documents.
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <FileUpload
                label="CNIC — front side"
                file={documents.cnicFront ? { name: documents.cnicFront } : null}
                onChange={handleDocChange('cnicFront')}
                required
              />
              {errors.cnicFront && <p className="mt-1 text-xs text-red-600">{errors.cnicFront}</p>}
            </div>
            <div>
              <FileUpload
                label="CNIC — back side"
                file={documents.cnicBack ? { name: documents.cnicBack } : null}
                onChange={handleDocChange('cnicBack')}
                required
              />
              {errors.cnicBack && <p className="mt-1 text-xs text-red-600">{errors.cnicBack}</p>}
            </div>
            <div>
              <FileUpload
                label="Matriculation certificate"
                file={documents.matricCertificate ? { name: documents.matricCertificate } : null}
                onChange={handleDocChange('matricCertificate')}
                required
              />
              {errors.matricCertificate && (
                <p className="mt-1 text-xs text-red-600">{errors.matricCertificate}</p>
              )}
            </div>
            <div>
              <FileUpload
                label="Intermediate certificate"
                file={documents.interCertificate ? { name: documents.interCertificate } : null}
                onChange={handleDocChange('interCertificate')}
                required
              />
              {errors.interCertificate && (
                <p className="mt-1 text-xs text-red-600">{errors.interCertificate}</p>
              )}
            </div>
          </div>
        </Card>

        <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
          <p className="text-sm text-navy-400">
            {saved ? 'Draft saved.' : 'Your progress is saved locally as you go.'}
          </p>
          <div className="flex gap-3">
            <Button type="button" variant="outline" onClick={handleSaveDraft}>
              Save draft
            </Button>
            <Button type="submit" variant="primary">
              Save &amp; continue to payment
            </Button>
          </div>
        </div>
      </form>
    </div>
  )
}
