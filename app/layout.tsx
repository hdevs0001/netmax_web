import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Inter } from 'next/font/google'
import { SmoothScrollProvider } from '@/components/providers/smooth-scroll-provider'
import { IntroLoader } from '@/components/intro-loader'
import { CustomCursor } from '@/components/custom-cursor'
import { JsonLd } from '@/components/json-ld'
import './globals.css'

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-bricolage',
  display: 'swap',
})
const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
})

const title = 'Industrial Training in Chandigarh | 100% Placement Support | Netmax'
const description =
  'ISO-certified IT training institute in Sector 34A, Chandigarh since 2001. Job-oriented courses in AI, Data Science, DevOps, Full Stack and Cyber Security with 100% placement support, plus AI industrial automation.'

export const metadata: Metadata = {
  metadataBase: new URL('https://netmaxtech.com'),
  title,
  description,
  openGraph: {
    title,
    description,
    type: 'website',
    siteName: 'Netmax Technologies',
    locale: 'en_IN',
    images: [{ url: '/images/hero-student.png', width: 1200, height: 630, alt: 'Netmax Technologies students' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/hero-student.png'] },
}

export const viewport: Viewport = {
  themeColor: '#05201a',
  width: 'device-width',
  initialScale: 1,
}

// Runs before hydration so returning visitors never see the intro overlay.
const introScript = `try{if(localStorage.getItem('netmax_intro_seen')==='1'||window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.dataset.intro='seen'}}catch(e){}`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${inter.variable} bg-forest-900`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ember-500 focus:px-5 focus:py-3 focus:font-semibold focus:text-forest-900"
        >
          Skip to content
        </a>
        <JsonLd />
        <SmoothScrollProvider>
          <IntroLoader />
          <CustomCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  )
}
