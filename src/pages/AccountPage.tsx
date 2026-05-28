import { Link, Navigate } from 'react-router-dom'
import { Button, Text, Title, Divider, Group } from '@mantine/core'
import { IconLogout, IconShoppingBag, IconUser } from '@tabler/icons-react'
import { useAuth } from '../context/AuthContext'

export function AccountPage() {
  const { user, isAuthenticated, logout, isLoading } = useAuth()

  if (isLoading) return null
  if (!isAuthenticated || !user) {
    return <Navigate to="/login" state={{ from: '/account' }} replace />
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-12 sm:px-6">
      <div className="vercel-panel p-8">
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-elevated text-ink">
          <IconUser size={28} stroke={1.5} />
        </div>

        <Title order={1} className="font-display mb-1 text-2xl">
          {user.name}
        </Title>
        <Text c="dimmed" size="sm" mb="xl">
          {user.email}
        </Text>

        <Divider mb="lg" />

        <Group grow>
          <Button
            component={Link}
            to="/shop"
            variant="light"
            color="gray"
            leftSection={<IconShoppingBag size={18} />}
          >
            Shop
          </Button>
          <Button
            component={Link}
            to="/cart"
            variant="light"
            color="gray"
          >
            Bag
          </Button>
        </Group>

        <Button
          variant="subtle"
          color="red"
          fullWidth
          mt="lg"
          leftSection={<IconLogout size={18} />}
          onClick={logout}
        >
          Sign out
        </Button>
      </div>
    </div>
  )
}
