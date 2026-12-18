import { useState } from 'react'
import { Button, Text } from '@radix-ui/themes'
import { useAuth } from '../hooks/useAuth'
import AuthLayout from '../layouts/AuthLayout'

function HomePage() {
  const { user, logout } = useAuth()
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  if (!user) return null

  async function handleLogout() {
    if (isLoggingOut) return
    setIsLoggingOut(true)
    await logout()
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
