import { useState } from 'react'
import { Button, Text } from '@radix-ui/themes'
import { toast } from 'sonner'
import { useAuth } from '../hooks/useAuth'
import AuthLayout from '../layouts/AuthLayout'
import { logout } from '../services/authService'
import { getAccessToken, setAccessToken } from '../utils/tokens'

function HomePage() {
  const { user, setUser } = useAuth()
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  if (!user) return null

  async function handleLogout() {
    if (isLoggingOut) return
    setIsLoggingOut(true)

    try {
      if (getAccessToken()) await logout()
    } catch {
      toast.warning('Você saiu nesta aba, mas o servidor não confirmou o encerramento da sessão.')
    } finally {
      setAccessToken(null)
      setUser(null)
    }
  }

  return (
    <AuthLayout title={`Olá, ${user.name}!`}>
      <Text as="p" align="center" color="gray" style={{ overflowWrap: 'anywhere' }}>
        {user.email}
      </Text>
      <Button
        type="button"
        size="3"
        onClick={handleLogout}
        loading={isLoggingOut}
        disabled={isLoggingOut}
      >
        Sair
      </Button>
    </AuthLayout>
  )
}

export default HomePage
