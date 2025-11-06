import type { Metadata } from 'next'
import { Courier_Prime } from 'next/font/google'
import './globals.css'

const courierPrime = Courier_Prime({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-courier'
})

export const metadata: Metadata = {
  title: 'Chips Masterclass: The Complete Guide',
  description: 'Master everything about computer chips, processors, and AI hardware',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={courierPrime.className}>{children}</body>
    </html>
  )
}
