import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Noor Al Haya | Elegant Abayas',
  description: 'Premium modest fashion — Abayas crafted with grace, elegance, and comfort. Order directly on WhatsApp.',
  keywords: 'abaya, modest fashion, islamic clothing, pakistan, hijab',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="grain">{children}</body>
    </html>
  )
}
