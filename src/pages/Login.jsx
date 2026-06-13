import { useState } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { TextField } from '../components/FormFields'
import Button from '../components/Button'
import Seal from '../components/Seal'

export default function Login() {
  const { login, ALLOWED_DOMAIN } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!email.toLowerCase().endsWith(ALLOWED_DOMAIN)) {
      setError(`Only university email addresses ending in ${ALLOWED_DOMAIN} can sign in.`)
      return
    }

    setSubmitting(true)
    try {
      await login(email, password)
      navigate(location.state?.from || '/dashboard', { replace: true })
    } catch (err) {
      setError(err.message || 'Unable to sign in. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <Seal className="h-16 w-16 text-navy-800" />
          <h1 className="mt-4 font-display text-2xl font-semibold text-navy-900">
            Degree Attestation Portal
          </h1>
          <p className="mt-1 text-sm text-navy-500">
            Sign in with your Iqra University email to start or track your attestation request.
          </p>
        </div>

        <div className="seal-frame bg-white p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <TextField
              label="University email"
              type="email"
              placeholder="firstname.lastname@iqra.edu.pk"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              hint={`Must end with ${ALLOWED_DOMAIN}`}
              error={error}
            />
            <TextField
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Button type="submit" variant="primary" className="w-full" disabled={submitting}>
              {submitting ? 'Signing in…' : 'Sign in'}
            </Button>
          </form>

          <p className="mt-5 text-center text-xs text-navy-400">
            Need to verify a degree without signing in?{' '}
            <Link to="/verify" className="font-medium text-navy-700 underline hover:text-gold-600">
              Use the verification page
            </Link>
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-navy-400">
          © {new Date().getFullYear()} Iqra University — Degree Attestation System
        </p>
      </div>
    </div>
  )
}
