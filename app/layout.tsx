import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Vansh Jaitly | Machine Learning & Automation Engineer',
  description: 'Computer Science student specializing in Machine Learning, Automation, and Data Systems. Building intelligent automation systems and scalable data-driven solutions.',
  keywords: ['Machine Learning', 'Automation', 'Data Systems', 'Python', 'CRM', 'Data Pipelines'],
  authors: [{ name: 'Vansh Jaitly' }],
  openGraph: {
    title: 'Vansh Jaitly | Machine Learning & Automation Engineer',
    description: 'Building intelligent automation systems and scalable data-driven solutions.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
