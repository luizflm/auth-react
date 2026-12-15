import { useState } from 'react'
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

const fields = [
  { name: 'name', label: 'Nome', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'E-mail', type: 'email', autoComplete: 'email' },
  { name: 'password', label: 'Senha', type: 'password', autoComplete: 'new-password' },
  {
    name: 'confirmPassword',
    label: 'Confirmar senha',
    type: 'password',
    autoComplete: 'new-password',
  },
] as const

function RegisterPage() {
  const [showNotice, setShowNotice] = useState(false)

  return (
    <Flex asChild align="center" justify="center" minHeight="100dvh" p="4">
      <main>
        <Box width="100%" maxWidth="420px">
          <Card size={{ initial: '3', xs: '4' }}>
            <Flex direction="column" gap="5">
              <Heading as="h1" size="6" align="center">
                Criar uma conta
              </Heading>

              <form
                onSubmit={(event) => {
                  event.preventDefault()
                  setShowNotice(true)
                }}
              >
                <Flex direction="column" gap="4">
                  {fields.map(({ name, label, type, autoComplete }) => (
                    <Flex key={name} direction="column" gap="2">
                      <Text as="label" htmlFor={name} size="2" weight="medium">
                        {label}
                      </Text>
                      <TextField.Root
                        id={name}
                        name={name}
                        type={type}
                        autoComplete={autoComplete}
                        size="3"
                        required
                      />
                    </Flex>
                  ))}

                  {showNotice && (
                    <Callout.Root role="status">
                      <Callout.Text>
                        O cadastro ainda não está disponível. Nenhum dado foi enviado.
                      </Callout.Text>
                    </Callout.Root>
                  )}

                  <Button type="submit" size="3" mt="2">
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
