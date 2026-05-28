import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  ActionIcon,
  Burger,
  Button,
  Drawer,
  Group,
  Indicator,
  Menu,
  Stack,
  Text,
  UnstyledButton,
} from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { IconShoppingBag, IconLogout } from '@tabler/icons-react'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import { SearchBar } from './SearchBar'
import { Logo } from './Logo'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
]

export function Header() {
  const [opened, { toggle, close }] = useDisclosure(false)
  const { itemCount } = useCart()
  const { user, isAuthenticated, logout } = useAuth()
  const location = useLocation()

  const linkClass = (active: boolean) =>
    `text-base transition-colors duration-150 ease-out ${
      active ? 'font-semibold text-ink' : 'text-muted hover:text-ink'
    }`

  const isActive = (to: string) =>
    to === '/'
      ? location.pathname === '/'
      : location.pathname.startsWith('/shop') ||
        location.pathname.startsWith('/product')

  return (
    <>
      <header className="store-header sticky top-0 z-50 border-b border-border bg-canvas/80 backdrop-blur-md transition-[border-color,box-shadow,background-color] duration-200 ease-out">
        <div className="store-header-inner mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 lg:px-8">
          <Group gap="md" className="shrink-0">
            <Burger
              opened={opened}
              onClick={toggle}
              hiddenFrom="md"
              size="sm"
              color="gray"
              variant="subtle"
              aria-label="Menu"
            />
            <Logo size="header" />
          </Group>

          <Group gap="sm" className="shrink-0" wrap="nowrap">
            <Group
              gap="lg"
              className="hidden items-center md:flex"
              aria-label="Main navigation"
            >
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={`shrink-0 ${linkClass(isActive(link.to))}`}
                >
                  {link.label}
                </NavLink>
              ))}
              <SearchBar className="w-44 lg:w-52" />
            </Group>

            <div className="hidden h-5 w-px bg-border md:block" aria-hidden />

            {isAuthenticated && user ? (
              <Menu shadow="md" width={180} position="bottom-end">
                <Menu.Target>
                  <UnstyledButton className="hidden text-base text-muted hover:text-ink sm:block">
                    Account
                  </UnstyledButton>
                </Menu.Target>
                <Menu.Dropdown>
                  <Menu.Label className="text-xs">{user.email}</Menu.Label>
                  <Menu.Item component={Link} to="/account">
                    Profile
                  </Menu.Item>
                  <Menu.Divider />
                  <Menu.Item
                    color="red"
                    leftSection={<IconLogout size={14} />}
                    onClick={logout}
                  >
                    Sign out
                  </Menu.Item>
                </Menu.Dropdown>
              </Menu>
            ) : (
              <Button
                component={Link}
                to="/login"
                variant="outline"
                color="gray"
                size="xs"
                radius="md"
                className="hidden h-8 border-border font-medium sm:flex"
              >
                Sign in
              </Button>
            )}

            <Indicator
              inline
              label={itemCount > 99 ? '99+' : itemCount}
              size={18}
              color="red"
              disabled={itemCount === 0}
              offset={6}
              zIndex={10}
              className="cart-indicator"
            >
              <ActionIcon
                component={Link}
                to="/cart"
                variant="outline"
                color="gray"
                size="lg"
                radius="md"
                aria-label={`Bag${itemCount > 0 ? `, ${itemCount} items` : ''}`}
                className="touch-target border-border text-ink"
              >
                <IconShoppingBag size={18} stroke={1.5} />
              </ActionIcon>
            </Indicator>
          </Group>
        </div>
      </header>

      <Drawer
        opened={opened}
        onClose={close}
        position="right"
        size="xs"
        padding="md"
        title={<Text size="sm" fw={500}>Menu</Text>}
        styles={{
          content: {
            paddingBottom: 'max(1rem, env(safe-area-inset-bottom))',
          },
        }}
      >
        <Stack gap="lg" mt="md">
          <Stack gap="md">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={close}
                className={`text-base ${isActive(link.to) ? 'font-semibold text-ink' : 'text-muted'}`}
              >
                {link.label}
              </Link>
            ))}
          </Stack>

          <SearchBar onSearch={close} />

          <Stack gap="md">
            {isAuthenticated ? (
              <>
                <Link to="/account" onClick={close} className="text-base text-ink">
                  Account
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    logout()
                    close()
                  }}
                  className="text-left text-base text-muted hover:text-ink"
                >
                  Sign out
                </button>
              </>
            ) : (
              <Link to="/login" onClick={close} className="text-base text-ink">
                Sign in
              </Link>
            )}
            <Link to="/cart" onClick={close} className="text-base text-ink">
              Bag {itemCount > 0 && `(${itemCount})`}
            </Link>
          </Stack>
        </Stack>
      </Drawer>
    </>
  )
}
