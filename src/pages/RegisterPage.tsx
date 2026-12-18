import { useState, type SubmitEvent } from 'react'
import axios from 'axios'
import { Link as RouterLink } from 'react-router'
import {
  Box,
  Button,
  Callout,
  Card,
  Flex,
  Heading,
  Link,
  Text,
  TextField,
} from '@radix-ui/themes'
import { register } from '../services/authService'
import type { RegisterRequest } from '../types/auth'

type RegisterFormData = RegisterRequest & {
  confirmPassword: string
}

const initialFormData: RegisterFormData = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
}

const fields = [
  { name: 'name', label: 'Nome', type: 'text', autoComplete: 'name', minLength: 2 },
  { name: 'email', label: 'E-mail', type: 'email', autoComplete: 'email', maxLength: 255 },
  {
    name: 'password',
    label: 'Senha',
    type: 'password',
    autoComplete: 'new-password',
    minLength: 8,
  },
  {
    name: 'confirmPassword',
    label: 'Confirmar senha',
    type: 'password',
    autoComplete: 'new-password',
  },
] as const

function getRegisterErrorMessage(error: unknown): string {
  const fallback = 'Não foi possível realizar o cadastro.'
  if (!axios.isAxiosError(error)) return fallback

  if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
    return 'O servidor demorou para responder. Tente novamente.'
  }
  if (!error.response) {
    return 'Não foi possível conectar ao servidor.'
  }

  switch (error.response.status) {
    case 400:
      return 'Verifique os dados informados.'
    case 409:
      return 'Este e-mail já está cadastrado.'
    case 422:
      return 'Confira os dados do cadastro e tente novamente.'
    case 429:
      return 'Muitas tentativas de cadastro. Aguarde um pouco e tente novamente.'
    case 500:
      return 'Ocorreu um erro interno. Tente novamente mais tarde.'
    default:
      return error.response.status >= 500
        ? 'O serviço de cadastro está indisponível. Tente novamente mais tarde.'
        : fallback
  }
}

function RegisterPage() {
  const [formData, setFormData] = useState<RegisterFormData>(initialFormData)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isRegistered, setIsRegistered] = useState(false)

  function handleChange(field: keyof RegisterFormData, value: string) {
    setFormData((current) => ({ ...current, [field]: value }))
    setError(null)
    setIsRegistered(false)
  }

  function validateForm(form: HTMLFormElement): string | null {
    const name = formData.name.trim()
    const email = formData.email.trim()
    const { password, confirmPassword } = formData

    // HTML length limits count UTF-16 units, while the API counts Unicode code points.
    const nameLength = Array.from(name).length
    if (!name) return 'Informe seu nome.'
    if (nameLength < 2) return 'O nome deve possuir pelo menos 2 caracteres.'
    if (nameLength > 255) return 'O nome deve possuir até 255 caracteres.'

    if (!email) return 'Informe seu e-mail.'
    const emailInput = form.elements.namedItem('email') as HTMLInputElement
    if (
      email.length > 255 ||
      emailInput.validity.typeMismatch ||
      !/^[^@.]+(?:\.[^@.]+)*@.+\.[a-z]+$/i.test(email)
    ) {
      return 'Informe um e-mail válido.'
    }

    if (!password.trim()) return 'Informe sua senha.'
    if (Array.from(password).length < 8) {
      return 'A senha deve possuir pelo menos 8 caracteres.'
    }
    if (new TextEncoder().encode(password).byteLength > 72) {
      return 'A senha excede o tamanho permitido.'
    }
    if (password !== confirmPassword) return 'As senhas não coincidem.'

    return null
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isLoading) return

    setError(null)
    setIsRegistered(false)

    const validationError = validateForm(event.currentTarget)
    if (validationError) {
      setError(validationError)
      return
    }

    setIsLoading(true)
    try {
      await register({
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
      })
      setFormData(initialFormData)
      setIsRegistered(true)
    } catch (error) {
      setError(getRegisterErrorMessage(error))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Flex asChild align="center" justify="center" minHeight="100dvh" p="4">
      <main>
        <Box width="100%" maxWidth="420px">
          <Card size={{ initial: '3', xs: '4' }}>
            <Flex direction="column" gap="5">
              <Heading as="h1" size="6" align="center">
                Criar uma conta
              </Heading>

              <form onSubmit={handleSubmit} noValidate>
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

                  {isRegistered && (
                    <Callout.Root role="status" color="green">
                      <Callout.Text>Conta criada com sucesso.</Callout.Text>
                    </Callout.Root>
                  )}

                  <Button type="submit" size="3" mt="2" loading={isLoading} disabled={isLoading}>
                    Cadastrar
                  </Button>
                </Flex>
              </form>

              <Text as="p" size="2" align="center">
                Já possui conta?{' '}
                <Link asChild weight="medium">
                  <RouterLink to="/login">Entrar</RouterLink>
                </Link>
              </Text>
            </Flex>
          </Card>
        </Box>
      </main>
    </Flex>
  )
}

export default RegisterPage
