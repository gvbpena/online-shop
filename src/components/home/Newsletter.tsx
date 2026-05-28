import { Link } from 'react-router-dom'
import { Button, Text, TextInput, Title } from '@mantine/core'

export function Newsletter() {
  return (
    <section className="pb-16 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="newsletter-panel relative overflow-hidden rounded-xl border border-cyan-dark/30 px-6 py-14 sm:px-12 sm:py-16">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <Title order={2} className="font-display mb-3 text-3xl text-white sm:text-4xl">
                Get first access to drops
              </Title>
              <Text className="max-w-md text-base text-white/75">
                New releases, restocks, and exclusive offers — straight to your inbox.
              </Text>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <TextInput
                placeholder="Email address"
                radius="md"
                size="md"
                className="flex-1 lg:max-w-xs"
                type="email"
                classNames={{
                  input:
                    'h-11 text-base border-white/20 bg-white/10 text-white placeholder:text-white/50',
                }}
              />
              <Button
                radius="md"
                size="md"
                variant="white"
                color="dark"
                className="h-11 shrink-0 px-7 text-base font-medium text-ink"
              >
                Subscribe
              </Button>
            </div>
          </div>
          <Text size="sm" className="mt-6 text-white/55">
            Or{' '}
            <Link
              to="/shop"
              className="text-accent-cyan font-medium underline-offset-2 hover:underline"
            >
              shop the latest collection
            </Link>
          </Text>
        </div>
      </div>
    </section>
  )
}
