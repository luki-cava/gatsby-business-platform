import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Gatsby | Risk Translation & Hedging Platform',
  description: 'Transform prediction market insights into portfolio protection',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gatsby-bg-primary min-h-screen antialiased">
        {children}
      </body>
    </html>
  )
}
