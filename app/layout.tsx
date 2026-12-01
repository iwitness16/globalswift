import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import Script from 'next/script'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-sans',
})
const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  title: 'GlobalSwift Mails | Worldwide Freight & Package Tracking',
  description:
    'GlobalSwift Mails delivers fast, secure air, sea, road and rail freight forwarding with real-time package tracking across the world.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/images/logo.png',
        type: 'image/png',
      },
    ],
    apple: '/images/logo.png',
    shortcut: '/images/logo.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  userScalable: true,
  themeColor: '#12203f',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background light" style={{ colorScheme: 'light' }}>
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        <Toaster />
        {process.env.NODE_ENV === 'production' && <Analytics />}

        {/* Smartsupp Live Chat — key must be set before loader runs */}
        <Script id="smartsupp-config" strategy="beforeInteractive">{`
          var _smartsupp = _smartsupp || {};
          _smartsupp.key = '49d02766efd1491e48f7c710bbc22e594198713c';
        `}</Script>
        <Script
          src="https://www.smartsuppchat.com/loader.js?"
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}
