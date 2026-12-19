import type { Metadata } from 'next'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'
import Navbar from '@/components/Navbar'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Archivo } from 'next/font/google'
import { cn } from '@/lib/utils'

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-sans',
})

export const metadata: Metadata = {
  title: 'rinmeng ♥',
  description: 'Aspiring Software Engineer.',
  openGraph: {
    images: [
      {
        url: 'https://rinm.dev/banner.webp',
        width: 1200,
        height: 630,
        alt: 'rin meng banner',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://rinm.dev/banner.webp'],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <>
      <html
        lang='en'
        suppressHydrationWarning={true}
        className={cn('font-sans', archivo.variable)}
      >
        <body className={`antialiased`}>
          <ThemeProvider
            attribute='class'
            defaultTheme='system'
            enableSystem
            disableTransitionOnChange
          >
            <Navbar />
            {children}
            <Analytics />
            <SpeedInsights />
          </ThemeProvider>
        </body>
      </html>
    </>
  )
}
