import { Link } from 'react-router-dom'
import Button from '../components/Button'
import Seal from '../components/Seal'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <Seal className="h-14 w-14 text-navy-300" />
      <h1 className="mt-4 font-display text-3xl font-semibold text-navy-900">Page not found</h1>
      <p className="mt-2 text-sm text-navy-500">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/dashboard" className="mt-5">
        <Button>Back to dashboard</Button>
      </Link>
    </div>
  )
}
