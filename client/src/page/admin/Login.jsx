import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'

const Login = () => {
  const { login } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!email.trim() || !password) {
      setErrorMessage('Email and password are required.')
      return
    }

    setIsSubmitting(true)
    setErrorMessage('')

    try {
      await login(email.trim(), password)
      navigate('/admin', { replace: true })
    } catch (error) {
      setErrorMessage(error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClass =
    'theme-input w-full rounded-lg px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20'

  return (
    <section className="page-bg min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md surface-bg border theme-border rounded-2xl p-8">
        <h1 className="text-2xl font-bold main-text mb-2">Admin Login</h1>
        <p className="muted-text mb-6">Sign in to manage your portfolio.</p>

        {errorMessage && (
          <p className="mb-6 rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-red-400">
            {errorMessage}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div>
            <label htmlFor="email" className="block text-sm muted-text mb-2">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm muted-text mb-2">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputClass}
            />

            <Link
              to="/admin/forgot-password"
              className="inline-block mt-3 text-sm muted-text hover:text-purple-400 transition"
            >
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full px-6 py-3 rounded-lg bg-purple-600 hover:bg-purple-700 disabled:opacity-60 text-white font-semibold transition"
          >
            {isSubmitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </section>
  )
}

export default Login