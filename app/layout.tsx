import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'IBB Log',
  description: 'Intent. Build. Become.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
