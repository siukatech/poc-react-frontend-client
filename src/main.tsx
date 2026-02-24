import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import './i18n';
import { AppConfigProvider } from 'poc-react-frontend-core/app';
import { appConfig } from './config/appConfig';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppConfigProvider appConfig={appConfig} >
      <App />
    </AppConfigProvider>
  </StrictMode>,
)
