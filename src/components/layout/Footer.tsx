import { Link } from 'react-router-dom'
import { Divider, Group, Text, TextInput, Button } from '@mantine/core'
import { IconBrandInstagram, IconBrandTiktok } from '@tabler/icons-react'
import { Logo } from './Logo'

const footerLinks = {
  Shop: [
    { label: 'All', to: '/shop' },
    { label: 'Tops', to: '/shop?category=tops' },
    { label: 'Bottoms', to: '/shop?category=bottoms' },
    { label: 'Outerwear', to: '/shop?category=outerwear' },
    { label: 'Accessories', to: '/shop?category=accessories' },
  ],
  Support: [
    { label: 'Shipping', to: '#' },
    { label: 'Returns', to: '#' },
    { label: 'Contact', to: '#' },
  ],
}

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-canvas">
      <div className="safe-bottom mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 sm:gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo size="footer" />
            <Text size="md" c="dimmed" mt="md" className="max-w-xs">
              Streetwear & culture.
            </Text>
            <Group gap="xs" mt="lg">
              {[IconBrandInstagram, IconBrandTiktok].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-border text-muted transition-colors hover:border-border-hover hover:text-ink"
                  aria-label="Social"
                >
                  <Icon size={16} stroke={1.5} />
                </a>
              ))}
            </Group>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <Text fw={500} size="md" mb="md" className="text-ink">
                {title}
              </Text>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-base text-muted transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <Text fw={500} size="md" mb="md" className="text-ink">
              Newsletter
            </Text>
            <Group gap="xs" className="footer-newsletter-row">
              <TextInput
                placeholder="Email"
                radius="md"
                size="md"
                className="min-w-0 flex-1"
                type="email"
                classNames={{ input: 'h-10 text-base border-border' }}
              />
              <Button color="dark" radius="md" size="md" className="h-10 shrink-0 text-base font-medium">
                Join
              </Button>
            </Group>
          </div>
        </div>

        <Divider my="lg" color="var(--color-border)" />

        <Text size="sm" c="dimmed" ta="center">
          © {new Date().getFullYear()} Vault
        </Text>
      </div>
    </footer>
  )
}
