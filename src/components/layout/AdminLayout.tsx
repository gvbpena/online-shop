import { useRef } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Group, Text } from '@mantine/core'
import {
  IconArrowLeft,
  IconDashboard,
  IconPackage,
} from '@tabler/icons-react'
import { Logo } from './Logo'
import { AppNotifications } from '../ui/AppNotifications'
import { AdminBackButton } from '../admin/AdminBackButton'
import { useNotificationsOffset } from '../../hooks/useNotificationsOffset'

const navItems = [
  { to: '/admin', label: 'Dashboard', icon: IconDashboard, end: true },
  { to: '/admin/products', label: 'Products', icon: IconPackage, end: false },
]

function getAdminBackPath(pathname: string): string | null {
  if (pathname === '/admin/products/new') return '/admin/products'
  if (/^\/admin\/products\/[^/]+\/edit$/.test(pathname)) return '/admin/products'
  return null
}

function getPageTitle(pathname: string): string {
  if (pathname === '/admin/products/new') return 'Add product'
  if (/^\/admin\/products\/[^/]+\/edit$/.test(pathname)) return 'Edit product'
  if (pathname.startsWith('/admin/products')) return 'Products'
  return 'Dashboard'
}

export function AdminLayout() {
  const topbarRef = useRef<HTMLElement>(null)
  useNotificationsOffset(topbarRef)
  const location = useLocation()
  const backPath = getAdminBackPath(location.pathname)
  const pageTitle = getPageTitle(location.pathname)

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `admin-nav-link ${isActive ? 'admin-nav-link--active' : ''}`

  return (
    <div className="admin-shell layout-admin flex min-h-screen bg-canvas">
      <aside className="admin-sidebar hidden w-56 shrink-0 border-r border-border bg-surface lg:flex lg:flex-col">
        <div className="border-b border-border px-4 py-5">
          <Logo size="header" />
          <Text size="xs" className="mt-2 font-medium uppercase tracking-widest text-muted">
            Admin
          </Text>
        </div>

        <nav className="flex-1 space-y-1 p-3" aria-label="Admin navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={linkClass}
            >
              <item.icon size={18} stroke={1.5} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-border p-3">
          <Link to="/" className="admin-nav-link admin-nav-link--muted">
            <IconArrowLeft size={16} stroke={1.5} />
            Back to store
          </Link>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header
          ref={topbarRef}
          className="admin-topbar sticky top-0 z-50 border-b border-border bg-canvas/95 backdrop-blur-md"
        >
          <div className="flex h-14 items-center gap-3 px-4 sm:px-6">
            {backPath ? (
              <AdminBackButton to={backPath} label="Back" />
            ) : (
              <div className="flex items-center gap-2 lg:hidden">
                <Logo size="header" />
              </div>
            )}

            <Text
              size="sm"
              fw={600}
              className="font-display hidden truncate sm:block"
            >
              {pageTitle}
            </Text>

            <div className="flex-1" />

            <Group gap="xs" className="lg:hidden">
              {navItems.map((item) => {
                const active = item.end
                  ? location.pathname === item.to
                  : location.pathname.startsWith(item.to)
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-ink text-white'
                        : 'text-muted hover:bg-elevated hover:text-ink'
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </Group>
          </div>
        </header>

        <AppNotifications layout="admin" />

        <main className="flex-1">
          <div key={location.pathname} className="page-enter">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
