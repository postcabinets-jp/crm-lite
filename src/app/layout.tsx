import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: "CRM Lite | POSTCABINETS",
  description: "Track contacts, companies, and deals on a pipeline board. 顧客・会社・商談をボードで管理するCRMです。",
  openGraph: {
    title: "CRM Lite",
    description: "Track contacts, companies, and deals on a pipeline board. 顧客・会社・商談をボードで管理するCRMです。",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ja" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster />
      </body>
    </html>
  )
}
