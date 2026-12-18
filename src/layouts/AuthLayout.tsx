import type { ReactNode } from 'react'
import { Box, Card, Flex, Heading } from '@radix-ui/themes'

type AuthLayoutProps = {
  title: string
  children: ReactNode
}

function AuthLayout({ title, children }: AuthLayoutProps) {
  return (
    <Flex asChild align="center" justify="center" minHeight="100dvh" p="4">
      <main>
        <Box width="100%" maxWidth="420px">
          <Card size={{ initial: '3', xs: '4' }}>
            <Flex direction="column" gap="5">
              <Heading as="h1" size="6" align="center">
                {title}
              </Heading>
              {children}
            </Flex>
          </Card>
        </Box>
      </main>
    </Flex>
  )
}

export default AuthLayout
