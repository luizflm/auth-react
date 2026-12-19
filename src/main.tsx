import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { Theme } from '@radix-ui/themes'
import { Toaster } from 'sonner'
import '@radix-ui/themes/styles.css'
import './index.css'
import App from './App.tsx'
import { AuthProvider } from './contexts/AuthProvider'
import { me } from './services/authService'
import { getAccessToken } from './utils/tokens'

const initialUser = getAccessToken() ? await me().catch(() => null) : null

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Theme
        appearance="light"
        accentColor="green"
        grayColor="olive"
        radius="medium"
        scaling="100%"
      >
        <AuthProvider initialUser={initialUser}>
          <App />
        </AuthProvider>
        <Toaster
          position="top-right"
          richColors
          closeButton
          duration={5000}
          containerAriaLabel="Notificações"
          toastOptions={{ closeButtonAriaLabel: 'Fechar notificação' }}
        />
      </Theme>
    </BrowserRouter>
  </StrictMode>,
)
