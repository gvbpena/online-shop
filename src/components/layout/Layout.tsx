import { useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { TopBanner } from './TopBanner'
import { Header } from './Header'
import { Footer } from './Footer'
import { ScrollRestoration } from './ScrollRestoration'
import { ScrollTopButton } from './ScrollTopButton'
import { AppNotifications } from '../ui/AppNotifications'
import { useNotificationsOffset } from '../../hooks/useNotificationsOffset'

export function Layout() {
  const location = useLocation()
  const headerRegionRef = useRef<HTMLDivElement>(null)
  useNotificationsOffset(headerRegionRef)

  return (
    <div className="layout-store flex min-h-[100dvh] flex-col">
      <ScrollRestoration />
      <div ref={headerRegionRef} className="store-header-region">
        <TopBanner />
        <Header />
      </div>
      <AppNotifications layout="store" />
      <main className="flex-1">
        <div key={location.pathname} className="page-enter">
          <Outlet />
        </div>
      </main>
      <Footer />
      <ScrollTopButton />
    </div>
  )
}
