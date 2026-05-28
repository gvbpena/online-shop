import { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import {
  Button,
  Divider,
  Group,
  SimpleGrid,
  Stepper,
  Text,
  TextInput,
  Title,
} from '@mantine/core'
import { useMediaQuery } from '@mantine/hooks'
import { IconArrowLeft, IconCircleCheck } from '@tabler/icons-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { formatPrice } from '../data/products'

export function CheckoutPage() {
  const isMobile = useMediaQuery('(max-width: 639px)')
  const { items, subtotal, clearCart } = useCart()
  const { user } = useAuth()
  const [step, setStep] = useState(0)
  const [placed, setPlaced] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
  })

  useEffect(() => {
    if (user) {
      setForm((f) => ({
        ...f,
        name: user.name,
        email: user.email,
      }))
    }
  }, [user])

  const shipping = subtotal >= 100 ? 0 : 10
  const total = subtotal + (items.length > 0 ? shipping : 0)

  if (items.length === 0 && !placed) {
    return <Navigate to="/cart" replace />
  }

  if (placed) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-700">
          <IconCircleCheck size={48} stroke={1.5} />
        </div>
        <Title order={2} className="font-display mb-2 text-2xl">
          Order confirmed
        </Title>
        <Text className="mb-8 text-muted" size="sm">
          Confirmation sent to {form.email}
        </Text>
        <Button component={Link} to="/shop" color="dark" size="lg" radius="md" className="font-medium">
          Continue shopping
        </Button>
      </div>
    )
  }

  const canContinue =
    form.name.trim() && form.email.trim() && form.address.trim() && form.city.trim()

  const placeOrder = () => {
    setPlaced(true)
    clearCart()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="safe-bottom mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <Button
        component={Link}
        to="/cart"
        variant="subtle"
        color="gray"
        size="sm"
        leftSection={<IconArrowLeft size={16} />}
        mb="lg"
        className="-ml-2"
      >
        Back
      </Button>

      <Title order={1} className="font-display mb-6 text-2xl sm:mb-8 sm:text-3xl">
        Checkout
      </Title>

      <Stepper
        active={step}
        onStepClick={setStep}
        color="dark"
        mb="xl"
        orientation={isMobile ? 'vertical' : 'horizontal'}
        className="checkout-stepper"
      >
        <Stepper.Step label="Shipping" />
        <Stepper.Step label="Review" />
      </Stepper>

      {step === 0 && (
        <div className="vercel-panel space-y-4 p-4 sm:p-6">
          <TextInput
            label="Full name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.currentTarget.value })}
          />
          <TextInput
            label="Email"
            required
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.currentTarget.value })}
          />
          <TextInput
            label="Address"
            required
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.currentTarget.value })}
          />
          <SimpleGrid cols={{ base: 1, xs: 2 }} spacing="md">
            <TextInput
              label="City"
              required
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.currentTarget.value })}
            />
            <TextInput
              label="ZIP"
              value={form.zip}
              onChange={(e) => setForm({ ...form, zip: e.currentTarget.value })}
            />
          </SimpleGrid>
          <Button
            fullWidth
            size="lg"
            color="dark"
            radius="md"
            disabled={!canContinue}
            onClick={() => setStep(1)}
            className="mt-2 font-medium"
          >
            Continue
          </Button>
        </div>
      )}

      {step === 1 && (
        <div className="space-y-4">
          <div className="vercel-panel p-4 sm:p-6">
            <Text fw={600} mb="md">
              Order summary
            </Text>
            {items.map(({ product, quantity, size }) => (
              <Group key={`${product.id}-${size}`} justify="space-between" mb="sm">
                <Text size="sm">
                  {product.name} · {size} × {quantity}
                </Text>
                <Text size="sm" fw={500}>
                  {formatPrice(product.price * quantity)}
                </Text>
              </Group>
            ))}
            <Divider my="md" />
            <Group justify="space-between">
              <Text c="dimmed">Shipping</Text>
              <Text>{shipping === 0 ? 'Free' : formatPrice(shipping)}</Text>
            </Group>
            <Group justify="space-between" mt="sm">
              <Text fw={700}>Total</Text>
              <Text fw={800} className="text-ink">
                {formatPrice(total)}
              </Text>
            </Group>
          </div>

          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:gap-3">
            <Button variant="default" onClick={() => setStep(0)} fullWidth className="sm:flex-1">
              Back
            </Button>
            <Button
              color="dark"
              size="lg"
              radius="md"
              className="font-medium sm:flex-1"
              onClick={placeOrder}
              fullWidth
            >
              Place order
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
