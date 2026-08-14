import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'SamenOntzorgen Audit Dashboard',
  description: 'Aantoonbaar en toetsbaar: zo laten we per opdracht zien dat een zelfstandige aan de geldende criteria voldoet.',
  openGraph: {
    title: 'SamenOntzorgen Audit Dashboard',
    description: 'Aantoonbaar en toetsbaar: zo laten we per opdracht zien dat een zelfstandige aan de geldende criteria voldoet.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={inter.variable}>
      <body className="bg-[#FAFAFA] text-[#2C3E50] font-sans min-h-screen">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
