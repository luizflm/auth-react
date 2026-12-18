import { useEffect, useState, type SubmitEvent } from 'react'
import axios from 'axios'
import { Navigate, Link as RouterLink, useLocation, useNavigate } from 'react-router'
import { Button, Callout, Flex, Link, Text, TextField } from '@radix-ui/themes'
import { useAuth } from '../hooks/useAuth'
import AuthLayout from '../layouts/AuthLayout'
import type { LoginRequest } from '../types/auth'
import { required, validateEmail, validatePasswordByteLength } from '../utils/validators'

const fields = [
  { name: 'email', label: 'E-mail', type: 'email', autoComplete: 'username', maxLength: 255 },
  { name: 'password', label: 'Senha', type: 'password', autoComplete: 'current-password' },
] as const

function validateForm({ email, password }: LoginRequest, emailMismatch: boolean): string | null {
  return (
    validateEmail(email, emailMismatch) ??
    required(password, 'Informe sua senha.') ??
    validatePasswordByteLength(password)
  )
}

function getLoginErrorMessage(error: unknown): string {
  const fallback = 'Não foi possível entrar. Tente novamente.'
  if (!axios.isAxiosError(error)) return fallback

  if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
    return 'O servidor demorou para responder. Tente novamente.'
  }
  if (!error.response) return 'Não foi possível conectar ao servidor.'
  if (error.config?.url === '/me') {
    return 'Não foi possível carregar seus dados. Tente novamente.'
  }

  switch (error.response.status) {
    case 400:
      return 'Verifique os dados informados.'
    case 401:
      return 'E-mail ou senha inválidos.'
    case 500:
      return 'Ocorreu um erro interno. Tente novamente mais tarde.'
    default:
      return fallback
  }
}

function LoginPage() {
  const { login, isAuthenticated, logoutUnconfirmed } = useAuth()
  const { state } = useLocation()
  const navigate = useNavigate()
  const registeredEmail = typeof state?.registeredEmail === 'string' ? state.registeredEmail : ''
  const [formData, setFormData] = useState<LoginRequest>({ email: registeredEmail, password: '' })
  const [showRegistrationSuccess, setShowRegistrationSuccess] = useState(Boolean(registeredEmail))
  const [error, setError] = useState<string | null>(
    logoutUnconfirmed && !registeredEmail
      ? 'Você saiu nesta aba, mas o servidor não confirmou o encerramento da sessão.'
      : null,
  )
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (registeredEmail && !isAuthenticated) {
      navigate('/login', { replace: true, state: null })
    }
  }, [registeredEmail, isAuthenticated, navigate])

  function handleChange(field: keyof LoginRequest, value: string) {
    setFormData((current) => ({ ...current, [field]: value }))
    setError(null)
    setShowRegistrationSuccess(false)
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isLoading) return

    setShowRegistrationSuccess(false)
    const emailInput = event.currentTarget.elements.namedItem('email') as HTMLInputElement
    const credentials = { ...formData, email: formData.email.trim() }
    const validationError = validateForm(credentials, emailInput.validity.typeMismatch)
    setError(validationError)
    if (validationError) return

    setIsLoading(true)
    try {
      await login(credentials)
    } catch (error) {
      setError(getLoginErrorMessage(error))
    } finally {
      setIsLoading(false)
    }
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  return (
    <AuthLayout title="Entrar na sua conta">
      {showRegistrationSuccess && (
        <Callout.Root role="status" color="green">
          <Callout.Text>Conta criada com sucesso! Faça login para continuar.</Callout.Text>
        </Callout.Root>
      )}

      <form method="post" onSubmit={handleSubmit} noValidate>
        <Flex direction="column" gap="4">
          {fields.map(({ name, label, ...inputProps }) => (
            <Flex key={name} direction="column" gap="2">
              <Text as="label" htmlFor={name} size="2" weight="medium">
                {label}
              </Text>
              <TextField.Root
                id={name}
                name={name}
                {...inputProps}
                value={formData[name]}
                onChange={(event) => handleChange(name, event.currentTarget.value)}
                disabled={isLoading}
                size="3"
                required
              />
            </Flex>
          ))}

          {error && (
            <Callout.Root role="alert" color="red">
              <Callout.Text>{error}</Callout.Text>
            </Callout.Root>
          )}

          <Button type="submit" size="3" mt="2" loading={isLoading} disabled={isLoading}>
            Entrar
          </Button>
        </Flex>
      </form>

      <Text as="p" size="2" align="center">
        Não possui conta?{' '}
        <Link asChild weight="medium">
          <RouterLink to="/register">Cadastre-se</RouterLink>
        </Link>
      </Text>
    </AuthLayout>
  )
}

export default LoginPage
