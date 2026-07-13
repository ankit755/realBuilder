import '../styles/globals.css'
import { Inter } from 'next/font/google'
import { LanguageProvider } from '../context/LanguageContext'

const inter = Inter({ subsets: ['latin'], display: 'swap' })

export default function App({ Component, pageProps }) {
  return (
    <LanguageProvider>
      <div className={inter.className}>
        <Component {...pageProps} />
      </div>
    </LanguageProvider>
  )
}
