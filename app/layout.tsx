import type { Metadata } from 'next'
import { Footer, LastUpdated, Layout, Navbar } from 'nextra-theme-docs'
import { Head, Search } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import 'nextra-theme-docs/style.css'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://guide.trishool.ai'),
  title: {
    default: 'Trishool SN23 Miner Docs',
    template: '%s | Trishool SN23 Miner Docs',
  },
  description: 'Miner-first documentation for Trishool Subnet 23.',
  icons: {
    icon: '/dark-logo-small.png',
    shortcut: '/dark-logo-small.png',
    apple: '/dark-logo-small.png',
  },
}

const navbar = (
  <Navbar
    logo={
      <span className="trishool-brand">
        <img
          src="/dark-logo-small.png"
          alt="Trishool"
          className="trishool-brand__logo"
          width="28"
          height="28"
        />
        <span className="trishool-brand__wordmark">Trishool</span>
      </span>
    }
    projectLink="https://github.com/TrishoolAI/trishool-phase2"
  />
)

const footer = (
  <Footer>
    <span>© 2026 Trishool. Miner documentation for Subnet 23.</span>
  </Footer>
)

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const pageMap = await getPageMap()

  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <Head
        color={{ hue: 212, saturation: 100, lightness: { light: 45, dark: 55 } }}
        backgroundColor={{ light: '#fafafa', dark: '#111111' }}
      />
      <body>
        <Layout
          navbar={navbar}
          footer={footer}
          pageMap={pageMap}
          docsRepositoryBase="https://github.com/TrishoolAI/trishool-phase2/tree/main"
          editLink="Edit this page on GitHub"
          feedback={{
            content: 'Question? Give us feedback',
            link: 'https://github.com/TrishoolAI/trishool-phase2/issues',
          }}
          sidebar={{
            defaultMenuCollapseLevel: 1,
            autoCollapse: true,
          }}
          darkMode={false}
          search={<Search placeholder="Search documentation..." />}
          lastUpdated={<LastUpdated locale="en">Last updated on</LastUpdated>}
        >
          {children}
        </Layout>
      </body>
    </html>
  )
}
