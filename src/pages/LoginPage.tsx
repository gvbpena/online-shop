import { useEffect, useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import {
  Alert,
  Anchor,
  Button,
  PasswordInput,
  Text,
  TextInput,
  Title,
} from '@mantine/core'
import { appNotify } from '../utils/appNotify'
import { useAuth } from '../context/AuthContext'

export function LoginPage() {
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const from =
    (location.state as { from?: string } | null)?.from ?? '/account'

  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true })
    }
  }, [isAuthenticated, from, navigate])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Enter a valid email')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setLoading(true)
    try {
      await login(email, password)
      appNotify({
        title: 'Welcome back',
        message: 'You are now signed in',
        color: 'green',
      })
      navigate(from, { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign in failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-12">
      <Title order={1} className="font-display mb-2 text-center text-3xl">
        Sign in
      </Title>
      <Text c="dimmed" size="sm" ta="center" mb="xl">
        Access your Vault account
      </Text>

      <form
        onSubmit={handleSubmit}
        className="vercel-panel space-y-4 p-6"
      >
        {error && (
          <Alert color="red" variant="light" radius="md">
            {error}
          </Alert>
        )}

        <TextInput
          label="Email"
          placeholder="you@email.com"
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.currentTarget.value)}
        />
        <PasswordInput
          label="Password"
          placeholder="Your password"
          required
          value={password}
          onChange={(e) => setPassword(e.currentTarget.value)}
        />

        <Button
          type="submit"
          fullWidth
          size="md"
          color="dark"
          radius="md"
          loading={loading}
          className="font-medium"
        >
          Sign in
        </Button>

        <Text size="sm" ta="center" c="dimmed">
          No account?{' '}
          <Anchor component={Link} to="/register" fw={600} className="text-ink">
            Create one
          </Anchor>
        </Text>
      </form>

      <Text size="sm" c="dimmed" ta="center" mt="lg">
        Demo: demo@vault.com / demo123
      </Text>
    </div>
  )
}
