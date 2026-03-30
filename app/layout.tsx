import type { Metadata } from 'next'
import { Cormorant, Syne } from 'next/font/google'

const cormorant = Cormorant({
  subsets: ['latin'],
  weight: ['300', '400'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Meridian — Intelligent Workflow Orchestration',
  description: 'The AI-powered layer between your systems and your goals.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${syne.variable}`}>
      <body style={{ margin: 0, padding: 0, background: '#060E08' }}>{children}</body>
    </html>
  )
}
