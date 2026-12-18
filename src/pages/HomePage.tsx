import { Button, Text } from '@radix-ui/themes'
import { useAuth } from '../hooks/useAuth'
import AuthLayout from '../layouts/AuthLayout'

function HomePage() {
  const { user } = useAuth()

  if (!user) return null

  return (
    <AuthLayout title={`Olá, ${user.name}!`}>
      <Text as="p" align="center" color="gray" style={{ overflowWrap: 'anywhere' }}>
        {user.email}
      </Text>
      <Button type="button" size="3" disabled>
        Sair
      </Button>
    </AuthLayout>
  )
}

export default HomePage
