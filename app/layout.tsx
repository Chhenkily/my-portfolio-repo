import type { Metadata } from 'next'
import { Inter, Fira_Code } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
})

const firaCode = Fira_Code({ 
  subsets: ["latin"],
  variable: '--font-fira-code'
})

export const metadata: Metadata = {
  title: 'Alex Chen | Full Stack Developer & Designer',
  description: 'Portfolio of Alex Chen - A passionate Full Stack Developer and UI/UX Designer crafting beautiful, accessible, and performant digital experiences.',
  keywords: ['Full Stack Developer', 'UI/UX Designer', 'React', 'Next.js', 'TypeScript', 'Portfolio'],
  authors: [{ name: 'Alex Chen' }],
  openGraph: {
    title: 'Alex Chen | Full Stack Developer & Designer',
    description: 'Portfolio of Alex Chen - A passionate Full Stack Developer and UI/UX Designer crafting beautiful, accessible, and performant digital experiences.',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${firaCode.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased bg-background">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
