import '@/styles/globals.css'
import '@/styles/portfolio.css'
import { SessionProvider } from 'next-auth/react'
import { NextSeo } from 'next-seo'

export default function App({ Component, pageProps: { session, ...pageProps } }) {
  return (
    <main>
      <NextSeo
        title="Akamjot Kanwar — Math Student &amp; Trader"
        description='Akamjot Kanwar — mathematics student at the University of Toronto, software engineer, and futures trader.'
        canonical='https://www.topjatt.com/'
        openGraph={{
          url: 'https://www.topjatt.com/',
          title:
            "Akamjot Kanwar — Math Student &amp; Trader",
          description:
            'Mathematics, markets, and code.',
          images: [
            {
              url: '/icon.png',
              width: 500,
              height: 500,
              alt: 'Akamjot Kanwar',
              type: 'image/png'
            }
          ],
          siteName: 'Akamjot Kanwar'
        }}
      />
      <SessionProvider session={session}>
        <Component {...pageProps} />

      </SessionProvider>
    </main>
  )
}